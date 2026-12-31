import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { APPS } from '../apps/registry';
import { createDesktop, type Desktop as Engine, type View } from '../engine/desktop';
import type { AppName } from '../engine/icons';
import { DAY, slot as slotAt, type Slot } from '../engine/scenes/day';
import { fly } from './fly';
import { AwayContext, OSContext, type OS } from './os';
import { Overview, type OpenApp } from './Overview';
import { snapshot, type Shot } from './snapshot';
import { play } from './sound';
import { visitGet, visitSet } from './visit';
import { Customize } from './Customize';
import { Icons } from './Icons';
import { Tile } from './Pix';
import { Taskbar } from './Taskbar';
import { ThemeSwitch } from './ThemeSwitch';
import { TimeMenu } from './TimeMenu';
import { Window } from './Window';
import type { ConfigStore } from './useConfig';

interface Props extends ConfigStore { blocked: boolean; onShowList(): void; onShutdown(): void }

/** Opening all of these makes Backup pulse: every app but Backup itself. */
const METERED = APPS.filter((a) => a.name !== 'Backup').map((a) => a.name);
const seen = (): AppName[] => { try { return JSON.parse(visitGet('apps') ?? '[]') as AppName[] } catch { return [] } };

export function Desktop({ blocked, onShowList, onShutdown, ...config }: Props) {
  const { cfg, cfgRef, update } = config;
  const [view, setView] = useState<View | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [time, setTime] = useState('');
  const [picked, setPicked] = useState<number | null>(null);
  // every running app stays mounted; `front` is the one on screen, the rest are minimized
  const [wins, setWins] = useState<{ name: AppName; n: number }[]>([]);
  const [front, setFront] = useState<AppName | null>(null);
  const [maxed, setMaxed] = useState<AppName[]>([]);
  const [overview, setOverview] = useState(false);
  const [pictures, setPictures] = useState<ReadonlyMap<AppName, Shot>>(new Map());
  const [focusAsk, setFocusAsk] = useState(0);
  const [custom, setCustom] = useState(false);
  const [menu, setMenu] = useState(false);
  const [opened, setOpened] = useState(seen);
  const meter = METERED.filter((n) => opened.includes(n)).length;

  const canvas = useRef<HTMLCanvasElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const nodes = useRef(new Map<AppName, HTMLElement>());
  const shots = useRef(new Map<AppName, Shot>());
  const tray = useRef<HTMLButtonElement>(null);
  const flyIn = useRef(false);
  const serial = useRef(0);
  const winClose = useRef<HTMLButtonElement>(null);
  const icons = useRef<(HTMLButtonElement | null)[]>([]);
  const engine = useRef<Engine | null>(null);
  const hold = useRef(0);

  useEffect(() => {
    const d = createDesktop(canvas.current!, cfgRef.current, { onSlot: setSlot, onClock: setTime });
    engine.current = d;
    const resize = () => setView(d.resize(bar.current!.offsetHeight));
    resize();
    addEventListener('resize', resize);
    return () => { removeEventListener('resize', resize); d.destroy(); engine.current = null };
  }, [cfgRef]);

  useEffect(() => { engine.current?.setConfig(cfg) }, [cfg]);

  /** Keep a picture of the window on screen, for the open-apps view. */
  const capture = useCallback(() => {
    const el = front && nodes.current.get(front);
    if (el && el.offsetWidth) shots.current.set(front, snapshot(el));
  }, [front]);

  const openCustom = useCallback((v: boolean) => {
    setCustom(v);
    if (v) { capture(); setMenu(false); setOverview(false); setFront(null) }
  }, [capture]);

  /** Open an app, or bring it back if it is already running. */
  const openName = (name: AppName) => {
    const running = wins.some((w) => w.name === name);
    setCustom(false);
    setMenu(false);
    setOverview(false);
    play('open');
    if (front !== name || overview) {
      if (front !== name) capture();
      flyIn.current = running;
    }
    if (!running) setWins([...wins, { name, n: ++serial.current }]);
    setFront(name);
    setFocusAsk((q) => q + 1);
    if (!opened.includes(name)) {
      const next = [...opened, name];
      visitSet('apps', JSON.stringify(next));
      setOpened(next);
    }
  };
  const openApp = (i: number) => openName(APPS[i]!.name);

  const closeApp = useCallback((name: AppName) => {
    shots.current.delete(name);
    setPictures((m) => { const next = new Map(m); next.delete(name); return next });
    setWins((l) => l.filter((w) => w.name !== name));
    setMaxed((l) => l.filter((n) => n !== name));
    setFront((f) => (f === name ? null : f));
    play('close');
  }, []);
  const closeFront = useCallback(() => {
    if (!front) return;
    closeApp(front);
    icons.current[APPS.findIndex((a) => a.name === front)]?.focus();
  }, [front, closeApp]);
  const closeAll = useCallback(() => { shots.current.clear(); setPictures(new Map()); setWins([]); setMaxed([]); setFront(null) }, []);

  const minimize = () => {
    const el = front && nodes.current.get(front);
    if (!el) return;
    capture();
    play('close');
    void fly(el, tray.current!, 'away', cfg.motion === 'calm').then(() => {
      setFront((f) => (f === front ? null : f));
      tray.current!.focus();
    });
  };
  const toggleMax = (name: AppName) => setMaxed((l) => (l.includes(name) ? l.filter((n) => n !== name) : [...l, name]));

  const dismiss = useCallback(() => { setOverview(false); tray.current?.focus() }, []);
  const showOverview = () => {
    if (overview) return dismiss();
    capture();
    setPictures(new Map(shots.current));
    setCustom(false);
    setMenu(false);
    play('open');
    setOverview(true);
  };

  // a window coming back grows out of the open-apps button
  useLayoutEffect(() => {
    const el = front && !overview && flyIn.current && nodes.current.get(front);
    if (!overview) flyIn.current = false;
    if (el) void fly(el, tray.current!, 'back', cfgRef.current.motion === 'calm');
  }, [front, overview, focusAsk, cfgRef]);
  useEffect(() => { if (front && !overview) winClose.current?.focus() }, [front, overview, focusAsk]);
  // if the focused control goes away or is switched off, the keyboard stays in the window
  useEffect(() => {
    const w = front && !overview ? nodes.current.get(front) : null;
    if (!w) return;
    let frame = 0;
    const watch = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const a = document.activeElement;
        if (!w.hidden && (a === document.body || (a && w.contains(a) && a.matches(':disabled')))) w.focus({ preventScroll: true });
      });
    });
    watch.observe(w, { subtree: true, childList: true, attributes: true, attributeFilter: ['disabled'] });
    return () => { watch.disconnect(); cancelAnimationFrame(frame) };
  }, [front, overview]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key !== 'Escape' || blocked) return;
      if (overview) return dismiss();
      setCustom(false); setMenu(false); closeFront();
    };
    const down = (e: globalThis.PointerEvent) => { if (!(e.target as Element).closest('#menu,#timebtn')) setMenu(false) };
    addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => { removeEventListener('keydown', key); document.removeEventListener('pointerdown', down) };
  }, [overview, dismiss, closeFront, blocked]);

  const pick = (from: number | null) => {
    setPicked(from);
    setMenu(false);
    if (from === null) return engine.current?.setTime('live');
    // jump to the middle of the picked part of the day
    const d = DAY.find((q) => q[0] === from)!;
    engine.current?.setTime((d[0] + Math.floor(((d[1] - d[0] + 1440) % 1440) / 2)) % 1440);
  };

  // apps call these; a ref keeps the functions current without re-rendering the open app
  const actions = useRef({ openName, closeFront, closeAll, onShowList, onShutdown });
  useEffect(() => { actions.current = { openName, closeFront, closeAll, onShowList, onShutdown } });
  const os = useMemo<OS>(() => ({
    cfg,
    update,
    openApp: (name: AppName) => actions.current.openName(name),
    closeApp: () => actions.current.closeFront(),
    showList: () => actions.current.onShowList(),
    shutdown: () => { actions.current.closeAll(); actions.current.onShutdown() },
    setTime: (m) => {
      setPicked(m === null ? null : slotAt(m)[0][0]);
      engine.current?.setTime(m ?? 'live');
    },
  }), [cfg, update]);

  const release = () => clearTimeout(hold.current);
  const running: OpenApp[] = wins.map((w) => {
    const app = APPS.find((a) => a.name === w.name)!;
    return { name: w.name, title: app.title ?? app.name, shot: pictures.get(w.name), last: front === w.name };
  });

  return (
    <OSContext.Provider value={os}>
      <div id="desk" ref={desk} onContextMenu={(e) => {
        // a mouse keeps the browser's own menu (Inspect); only a long press opens Customize
        const by = (e.nativeEvent as globalThis.PointerEvent).pointerType;
        if (by === 'touch' || by === 'pen') { e.preventDefault(); openCustom(true) }
      }}>
        <canvas id="c" ref={canvas} role="img" aria-label="Pixel desktop showing the current part of my day"
          onPointerDown={() => { setMenu(false); hold.current = setTimeout(() => openCustom(true), 600) }}
          onPointerUp={release} onPointerLeave={release} onPointerCancel={release} />
        <Icons {...config} view={view} desk={desk} buttons={icons} onOpen={openApp} pulse={meter === METERED.length ? 'Backup' : undefined} />
      </div>
      <ThemeSwitch light={cfg.theme === 'light'} onToggle={() => update({ theme: cfg.theme === 'dark' ? 'light' : 'dark' })} />
      <Customize open={custom} cfg={cfg} update={update} onShowList={() => { openCustom(false); onShowList() }} onClose={() => { openCustom(false); start.current!.focus() }} />
      {front && !overview && <div className="scrim" />}
      <div className={overview ? 'windows unseen' : 'windows'}>
        {wins.map((w) => {
          const app = APPS.find((a) => a.name === w.name)!, on = front === w.name;
          return (
            <AwayContext.Provider key={w.n} value={!on || overview || blocked}>
              <Window ref={(el) => { if (el) nodes.current.set(w.name, el); else nodes.current.delete(w.name) }} open={on} max={maxed.includes(w.name)}
                title={app.title ?? app.name} icon={<Tile name={app.name} size={26} read={app.name === 'Inbox' && cfg.mailRead} />}
                closeRef={on ? winClose : undefined} onClose={closeFront} onMinimize={minimize} onMaximize={() => toggleMax(w.name)}
                className={app.View ? 'app app-' + app.name.toLowerCase() : ''}
                style={{ '--w': (app.w ?? 40) + 'em', '--h': (app.h ?? 24.4) + 'em' } as CSSProperties}>
                {app.View ? (
                  <Suspense fallback={<div className="paper" />}><app.View /></Suspense>
                ) : (
                  <div className="body">
                    <Tile name={app.name} id="wicon" />
                    <h2 id="wname">{app.name}</h2>
                    <p id="wline">{app.line}</p>
                    <ul id="wchips">{app.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                    <small>This app is not built yet.</small>
                  </div>
                )}
              </Window>
            </AwayContext.Provider>
          );
        })}
      </div>
      {overview && <Overview apps={running} onPick={openName} onClose={closeApp} onCloseAll={closeAll} onDismiss={dismiss} />}
      <TimeMenu open={menu} picked={picked} clock={cfg.clock} onPick={pick} />
      <Taskbar slot={slot} time={time} customOpen={custom} menuOpen={menu} startRef={start} barRef={bar}
        running={wins.length} overview={overview} trayRef={tray} onTray={showOverview}
        onStart={() => openCustom(!custom)} onTime={() => { if (!menu) { setCustom(false); setOverview(false) } setMenu(!menu) }} />
    </OSContext.Provider>
  );
}
