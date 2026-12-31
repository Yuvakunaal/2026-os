import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { APPS } from '../apps/registry';
import { createDesktop, type Desktop as Engine, type View } from '../engine/desktop';
import type { AppName } from '../engine/icons';
import { DAY, slot as slotAt, type Slot } from '../engine/scenes/day';
import { OSContext, type OS } from './os';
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

/** Apps that count towards the shutdown meter: all but Backup itself. */
const METERED = APPS.filter((a) => a.name !== 'Backup').map((a) => a.name);
const seen = (): AppName[] => { try { return JSON.parse(visitGet('apps') ?? '[]') as AppName[] } catch { return [] } };

export function Desktop({ blocked, onShowList, onShutdown, ...config }: Props) {
  const { cfg, cfgRef, update } = config;
  const [view, setView] = useState<View | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [time, setTime] = useState('');
  const [picked, setPicked] = useState<number | null>(null);
  const [app, setApp] = useState<{ i: number; open: boolean; n: number }>({ i: 0, open: false, n: 0 });
  const [custom, setCustom] = useState(false);
  const [menu, setMenu] = useState(false);
  const [opened, setOpened] = useState(seen);
  const meter = METERED.filter((n) => opened.includes(n)).length;

  const canvas = useRef<HTMLCanvasElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const win = useRef<HTMLElement>(null);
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

  const openCustom = useCallback((v: boolean) => {
    setCustom(v);
    if (v) { setMenu(false); setApp((a) => ({ ...a, open: false })) }
  }, []);
  const openApp = (i: number) => {
    const w = win.current!;
    w.style.left = w.style.top = w.style.transform = '';
    setCustom(false);
    setMenu(false);
    play('open');
    setApp((a) => ({ i, open: true, n: a.n + 1 }));
    const name = APPS[i]!.name;
    if (!opened.includes(name)) {
      const next = [...opened, name];
      visitSet('apps', JSON.stringify(next));
      setOpened(next);
    }
  };
  useEffect(() => { if (app.open) winClose.current!.focus() }, [app.open, app.n]);
  // if the focused control goes away or is switched off, the keyboard stays in the window
  useEffect(() => {
    if (!app.open) return;
    const w = win.current!;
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
  }, [app.open, app.n]);
  const closeWin = useCallback(() => {
    if (!win.current || win.current.hidden) return;
    win.current.hidden = true;
    play('close');
    setApp((a) => { icons.current[a.i]?.focus(); return { ...a, open: false } });
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && !blocked) { openCustom(false); setMenu(false); closeWin() } };
    const down = (e: globalThis.PointerEvent) => { if (!(e.target as Element).closest('#menu,#timebtn')) setMenu(false) };
    addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => { removeEventListener('keydown', key); document.removeEventListener('pointerdown', down) };
  }, [openCustom, closeWin, blocked]);

  const pick = (from: number | null) => {
    setPicked(from);
    setMenu(false);
    if (from === null) return engine.current?.setTime('live');
    // jump to the middle of the picked part of the day
    const d = DAY.find((q) => q[0] === from)!;
    engine.current?.setTime((d[0] + Math.floor(((d[1] - d[0] + 1440) % 1440) / 2)) % 1440);
  };

  // apps call these; a ref keeps the functions current without re-rendering the open app
  const actions = useRef({ openApp, closeWin, onShowList, onShutdown });
  useEffect(() => { actions.current = { openApp, closeWin, onShowList, onShutdown } });
  const os = useMemo<OS>(() => ({
    cfg,
    update,
    openApp: (name: AppName) => actions.current.openApp(APPS.findIndex((a) => a.name === name)),
    closeApp: () => actions.current.closeWin(),
    showList: () => actions.current.onShowList(),
    shutdown: () => { actions.current.closeWin(); actions.current.onShutdown() },
    setTime: (m) => {
      setPicked(m === null ? null : slotAt(m)[0][0]);
      engine.current?.setTime(m ?? 'live');
    },
  }), [cfg, update]);

  const release = () => clearTimeout(hold.current);
  const current = APPS[app.i]!;

  return (
    <OSContext.Provider value={os}>
      <div id="desk" ref={desk} onContextMenu={(e) => { e.preventDefault(); openCustom(true) }}>
        <canvas id="c" ref={canvas} role="img" aria-label="Pixel desktop showing the current part of my day"
          onPointerDown={() => { setMenu(false); hold.current = setTimeout(() => openCustom(true), 600) }}
          onPointerUp={release} onPointerLeave={release} onPointerCancel={release} />
        <Icons {...config} view={view} desk={desk} buttons={icons} onOpen={openApp} pulse={meter === METERED.length ? 'Backup' : undefined} />
      </div>
      <ThemeSwitch light={cfg.theme === 'light'} onToggle={() => update({ theme: cfg.theme === 'dark' ? 'light' : 'dark' })} />
      <Customize open={custom} cfg={cfg} update={update} onShowList={() => { openCustom(false); onShowList() }} onClose={() => { openCustom(false); start.current!.focus() }} />
      {app.open && <div className="scrim" />}
      <Window ref={win} open={app.open} title={current.title ?? current.name} icon={<Tile name={current.name} size={26} read={current.name === 'Inbox' && cfg.mailRead} />}
        closeRef={winClose} onClose={closeWin} className={current.View ? 'app app-' + current.name.toLowerCase() : ''}
        style={{ '--w': (current.w ?? 40) + 'em', '--h': (current.h ?? 24.4) + 'em' } as CSSProperties}>
        {current.View ? (
          app.open && <Suspense fallback={<div className="paper" />}><current.View key={app.n} /></Suspense>
        ) : (
          <div className="body">
            <Tile name={current.name} id="wicon" />
            <h2 id="wname">{current.name}</h2>
            <p id="wline">{current.line}</p>
            <ul id="wchips">{current.chips.map((c) => <li key={c}>{c}</li>)}</ul>
            <small>This app is not built yet.</small>
          </div>
        )}
      </Window>
      <TimeMenu open={menu} picked={picked} clock={cfg.clock} onPick={pick} />
      <Taskbar meter={meter} meterMax={METERED.length} slot={slot} time={time} customOpen={custom} menuOpen={menu} startRef={start} barRef={bar}
        onStart={() => openCustom(!custom)} onTime={() => { if (!menu) setCustom(false); setMenu(!menu) }} />
    </OSContext.Provider>
  );
}
