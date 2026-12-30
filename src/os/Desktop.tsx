import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { APPS } from '../apps/registry';
import { createDesktop, type Desktop as Engine, type View } from '../engine/desktop';
import { DAY, type Slot } from '../engine/scenes/day';
import { Customize } from './Customize';
import { Icons } from './Icons';
import { Tile } from './Pix';
import { Taskbar } from './Taskbar';
import { ThemeSwitch } from './ThemeSwitch';
import { TimeMenu } from './TimeMenu';
import { Window } from './Window';
import type { ConfigStore } from './useConfig';

export function Desktop(config: ConfigStore) {
  const { cfg, cfgRef, update } = config;
  const [view, setView] = useState<View | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [time, setTime] = useState('');
  const [picked, setPicked] = useState<number | null>(null);
  const [app, setApp] = useState<{ i: number; open: boolean; n: number }>({ i: 0, open: false, n: 0 });
  const [custom, setCustom] = useState(false);
  const [menu, setMenu] = useState(false);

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
    setApp((a) => ({ i, open: true, n: a.n + 1 }));
  };
  useEffect(() => { if (app.open) winClose.current!.focus() }, [app.open, app.n]);
  const closeWin = useCallback(() => {
    if (!win.current || win.current.hidden) return;
    win.current.hidden = true;
    setApp((a) => { icons.current[a.i]?.focus(); return { ...a, open: false } });
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { openCustom(false); setMenu(false); closeWin() } };
    const down = (e: globalThis.PointerEvent) => { if (!(e.target as Element).closest('#menu,#timebtn')) setMenu(false) };
    addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => { removeEventListener('keydown', key); document.removeEventListener('pointerdown', down) };
  }, [openCustom, closeWin]);

  const pick = (from: number | null) => {
    setPicked(from);
    setMenu(false);
    if (from === null) return engine.current?.setTime('live');
    // jump to the middle of the picked part of the day
    const d = DAY.find((q) => q[0] === from)!;
    engine.current?.setTime((d[0] + Math.floor(((d[1] - d[0] + 1440) % 1440) / 2)) % 1440);
  };

  const release = () => clearTimeout(hold.current);
  const current = APPS[app.i]!;

  return (
    <>
      <div id="desk" ref={desk} onContextMenu={(e) => { e.preventDefault(); openCustom(true) }}>
        <canvas id="c" ref={canvas} role="img" aria-label="Pixel desktop showing the current part of my day"
          onPointerDown={() => { setMenu(false); hold.current = setTimeout(() => openCustom(true), 600) }}
          onPointerUp={release} onPointerLeave={release} onPointerCancel={release} />
        <Icons {...config} view={view} desk={desk} buttons={icons} onOpen={openApp} />
      </div>
      <ThemeSwitch light={cfg.theme === 'light'} onToggle={() => update({ theme: cfg.theme === 'dark' ? 'light' : 'dark' })} />
      <Customize open={custom} cfg={cfg} update={update} onClose={() => { openCustom(false); start.current!.focus() }} />
      {app.open && <div className="scrim" />}
      <Window ref={win} open={app.open} title={current.name} icon={<Tile name={current.name} size={26} />} closeRef={winClose} onClose={closeWin}
        className={current.View ? 'app' : ''}>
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
      <Taskbar slot={slot} time={time} customOpen={custom} menuOpen={menu} startRef={start} barRef={bar}
        onStart={() => openCustom(!custom)} onTime={() => { if (!menu) setCustom(false); setMenu(!menu) }} />
    </>
  );
}
