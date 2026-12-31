import { useCallback, useEffect, useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import { APPS } from '../apps/registry';
import type { View } from '../engine/desktop';
import { home } from '../engine/layout';
import { Tile } from './Pix';
import { APP_KEYS } from './keys';
import type { ConfigStore } from './useConfig';

interface Props extends ConfigStore { view: View | null; desk: RefObject<HTMLDivElement | null>; buttons: RefObject<(HTMLButtonElement | null)[]>; onOpen(i: number): void; pulse?: string }
interface Box { l: number; t: number; w: number; h: number }
const hits = (a: Box, b: Box, gap = 0) => a.l < b.l + b.w + gap && b.l < a.l + a.w + gap && a.t < b.t + b.h + gap && b.t < a.t + a.h + gap;

/** The nearest free spot to where `want` asks to be, or `want` itself if the screen is full. */
function free(want: Box, taken: Box[], width: number, height: number, gap: number): Box {
  if (!taken.some((o) => hits(want, o, gap))) return want;
  let best = want, near = Infinity;
  for (let t = 2; t <= height - want.h - 4; t += 6) for (let l = 2; l <= width - want.w - 2; l += 6) {
    const far = (l - want.l) ** 2 + (t - want.t) ** 2, spot = { ...want, l, t };
    if (far < near && !taken.some((o) => hits(spot, o, gap))) { near = far; best = spot }
  }
  return best;
}

interface Drag { i: number; x: number; y: number; dx: number; dy: number; d: DOMRect; moved: boolean }

export function Icons({ view, desk, buttons, onOpen, pulse, cfg, cfgRef, update, save }: Props) {
  const drag = useRef<Drag | null>(null);

  /** `last` is the icon being moved: it gives way to the others, so two icons never share a place. */
  const place = useCallback((last?: number) => {
    if (!view) return;
    const { W, H, S } = view, c = cfgRef.current, k = S * c.size, vh = H * S;
    // the day/night switch and the info button, wherever this screen puts them
    const taken: Box[] = ['theme', 'info'].flatMap((id) => {
      const e = document.getElementById(id);
      return e ? [{ l: e.offsetLeft - 4, t: e.offsetTop - 2, w: e.offsetWidth + 8, h: e.offsetHeight + 4 }] : [];
    });
    const order = buttons.current.map((_, i) => i).sort((a, b) => Number(a === last) - Number(b === last));
    order.forEach((i) => {
      const b = buttons.current[i];
      if (!b) return;
      const p = c.pos[i], [hx, hy] = home(i), cx = p ? p[0] * W : hx, y = p ? p[1] * H : hy, w = 30 * k;
      const art = b.firstChild as HTMLCanvasElement;
      art.style.width = art.style.height = w + 'px';
      const bw = Math.max(b.offsetWidth, w), bh = b.offsetHeight;
      const want = { l: Math.max(2, Math.min(W * S - bw - 2, cx * S - bw / 2)), t: Math.max(2, Math.min(vh - bh - 4, y * S)), w: bw, h: bh };
      const spot = free(want, taken, W * S, vh, i === last ? 4 : 0);
      taken.push(spot);
      b.style.left = spot.l + spot.w / 2 + 'px';
      b.style.top = spot.t + 'px';
    });
  }, [view, buttons, cfgRef]);

  useLayoutEffect(() => { place(drag.current?.i) }, [place, cfg.pos, cfg.size, cfg.labels]);
  useEffect(() => { let live = true; document.fonts.ready.then(() => { if (live) place() }); return () => { live = false } }, [place]);

  /** Snap to an 8 art-pixel grid and remember the place as a fraction of the screen. */
  const moveTo = (i: number, px: number, py: number, g = 8) => {
    if (!view) return;
    const { W, H, S } = view, cx = g ? Math.round(px / S / g) * g : px / S, y = g ? Math.round(py / S / g) * g : py / S;
    update({ pos: { ...cfgRef.current.pos, [i]: [Math.max(16, Math.min(W - 16, cx)) / W, Math.max(4, Math.min(H - 40, y)) / H] } }, false);
  };

  /** Move a just-dropped icon off any other, and remember where it ended up. */
  const settle = (i: number) => {
    place(i);
    const b = buttons.current[i];
    if (view && b) moveTo(i, parseFloat(b.style.left), parseFloat(b.style.top), 0);
    save();
  };

  const onPointerDown = (i: number, e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return; // only the main button drags or opens
    const b = e.currentTarget, r = b.getBoundingClientRect(), d = desk.current!.getBoundingClientRect();
    drag.current = { i, x: e.clientX, y: e.clientY, dx: e.clientX - (r.left + r.width / 2), dy: e.clientY - r.top, d, moved: false };
    b.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (i: number, e: PointerEvent<HTMLButtonElement>) => {
    const s = drag.current;
    if (!s) return;
    if (Math.hypot(e.clientX - s.x, e.clientY - s.y) > 5) s.moved = true;
    if (s.moved) { e.currentTarget.classList.add('drag'); moveTo(i, e.clientX - s.dx - s.d.left, e.clientY - s.dy - s.d.top) }
  };
  const onPointerUp = (i: number, e: PointerEvent<HTMLButtonElement>) => {
    const s = drag.current;
    if (!s) return;
    drag.current = null;
    e.currentTarget.classList.remove('drag');
    if (s.moved) settle(i); else onOpen(i);
  };
  const onPointerCancel = (e: PointerEvent<HTMLButtonElement>) => { drag.current = null; e.currentTarget.classList.remove('drag') };
  const onKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(i); return }
    const d = ({ ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] } as Record<string, [number, number]>)[e.key];
    if (!d || !e.shiftKey || !view) return;
    e.preventDefault();
    const { S } = view, b = buttons.current[i]!;
    const x0 = parseFloat(b.style.left), y0 = parseFloat(b.style.top);
    const gone = () => (parseFloat(b.style.left) - x0) * d[0] + (parseFloat(b.style.top) - y0) * d[1] > 0;
    // keep stepping until it has gone that way, so an icon in the way is jumped over
    let went = false;
    for (let n = 1; n <= 60 && !went; n++) {
      moveTo(i, x0 + d[0] * n * S, y0 + d[1] * n * S);
      place(i);
      went = gone();
    }
    if (!went) { moveTo(i, x0, y0, 0); place(i) }
    settle(i);
  };

  return (
    <div id="icons">
      {APPS.map(({ name }, i) => (
        <button key={name} ref={(el) => { buttons.current[i] = el }} className={name === pulse ? 'ic pulse' : 'ic'}
          aria-label={name + (name === pulse ? '. Ready: every app has been opened' : '') + '. Shift and arrow keys move it.'}
          onPointerDown={(e) => onPointerDown(i, e)} aria-keyshortcuts={APP_KEYS[name]} title={name + ' (press ' + APP_KEYS[name] + ')'} onPointerMove={(e) => onPointerMove(i, e)} onPointerUp={(e) => onPointerUp(i, e)}
          onPointerCancel={onPointerCancel} onKeyDown={(e) => onKeyDown(i, e)}>
          <Tile name={name} plain={cfg.style === 'plain'} read={name === 'Inbox' && cfg.mailRead} />
          <span hidden={!cfg.labels}>{name}</span>
        </button>
      ))}
    </div>
  );
}
