import { useCallback, useEffect, useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import { APPS } from '../apps/registry';
import type { View } from '../engine/desktop';
import { home } from '../engine/layout';
import { Tile } from './Pix';
import type { ConfigStore } from './useConfig';

interface Props extends ConfigStore { view: View | null; desk: RefObject<HTMLDivElement | null>; buttons: RefObject<(HTMLButtonElement | null)[]>; onOpen(i: number): void; pulse?: string }
interface Drag { x: number; y: number; dx: number; dy: number; d: DOMRect; moved: boolean }

export function Icons({ view, desk, buttons, onOpen, pulse, cfg, cfgRef, update, save }: Props) {
  const drag = useRef<Drag | null>(null);

  const place = useCallback(() => {
    if (!view) return;
    const { W, H, S } = view, c = cfgRef.current, k = S * c.size, vh = H * S;
    buttons.current.forEach((b, i) => {
      if (!b) return;
      const p = c.pos[i], [hx, hy] = home(i), cx = p ? p[0] * W : hx, y = p ? p[1] * H : hy, w = 30 * k;
      const art = b.firstChild as HTMLCanvasElement;
      art.style.width = art.style.height = w + 'px';
      const bw = Math.max(b.offsetWidth, w), bh = b.offsetHeight;
      b.style.left = Math.max(bw / 2 + 2, Math.min(W * S - bw / 2 - 2, cx * S)) + 'px';
      b.style.top = Math.max(2, Math.min(vh - bh - 4, y * S)) + 'px';
    });
  }, [view, buttons, cfgRef]);

  useLayoutEffect(place, [place, cfg.pos, cfg.size, cfg.labels]);
  useEffect(() => { let live = true; document.fonts.ready.then(() => { if (live) place() }); return () => { live = false } }, [place]);

  /** Snap to an 8 art-pixel grid and remember the place as a fraction of the screen. */
  const moveTo = (i: number, px: number, py: number) => {
    if (!view) return;
    const { W, H, S } = view, g = 8, cx = Math.round(px / S / g) * g, y = Math.round(py / S / g) * g;
    update({ pos: { ...cfgRef.current.pos, [i]: [Math.max(16, Math.min(W - 16, cx)) / W, Math.max(4, Math.min(H - 40, y)) / H] } }, false);
  };

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    const b = e.currentTarget, r = b.getBoundingClientRect(), d = desk.current!.getBoundingClientRect();
    drag.current = { x: e.clientX, y: e.clientY, dx: e.clientX - (r.left + r.width / 2), dy: e.clientY - r.top, d, moved: false };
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
    if (s.moved) save(); else onOpen(i);
  };
  const onPointerCancel = (e: PointerEvent<HTMLButtonElement>) => { drag.current = null; e.currentTarget.classList.remove('drag') };
  const onKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(i); return }
    const d = ({ ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] } as Record<string, [number, number]>)[e.key];
    if (!d || !e.shiftKey || !view) return;
    e.preventDefault();
    const { W, H, S } = view, p = cfgRef.current.pos[i], [hx, hy] = home(i);
    moveTo(i, ((p ? p[0] * W : hx) + d[0]) * S, ((p ? p[1] * H : hy) + d[1]) * S);
    save();
  };

  return (
    <div id="icons">
      {APPS.map(({ name }, i) => (
        <button key={name} ref={(el) => { buttons.current[i] = el }} className={name === pulse ? 'ic pulse' : 'ic'}
          aria-label={name + (name === pulse ? '. Ready: every app has been opened' : '') + '. Shift and arrow keys move it.'}
          onPointerDown={onPointerDown} onPointerMove={(e) => onPointerMove(i, e)} onPointerUp={(e) => onPointerUp(i, e)}
          onPointerCancel={onPointerCancel} onKeyDown={(e) => onKeyDown(i, e)}>
          <Tile name={name} plain={cfg.style === 'plain'} read={name === 'Inbox' && cfg.mailRead} />
          <span hidden={!cfg.labels}>{name}</span>
        </button>
      ))}
    </div>
  );
}
