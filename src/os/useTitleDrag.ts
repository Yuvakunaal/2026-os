import { useRef, type PointerEvent } from 'react';

/** Windows move by their title bar. Spread the result on the window's header. */
export function useTitleDrag() {
  const start = useRef<[number, number] | null>(null);
  const stop = () => { start.current = null };
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0 || (e.target as Element).closest('button')) return;
      // full-screen windows stay put
      if (e.currentTarget.parentElement!.offsetWidth >= innerWidth) return;
      const r = e.currentTarget.parentElement!.getBoundingClientRect();
      start.current = [e.clientX - r.left, e.clientY - r.top];
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (!start.current) return;
      const w = e.currentTarget.parentElement!;
      w.style.transform = 'none';
      w.style.right = w.style.bottom = 'auto';
      const x = Math.max(0, Math.min(innerWidth - w.offsetWidth, e.clientX - start.current[0]));
      const y = Math.max(0, Math.min(innerHeight - 50 - w.offsetHeight, e.clientY - start.current[1]));
      // `left` and `top` count from a different place for each kind of window, so move by the difference
      const at = w.getBoundingClientRect(), css = getComputedStyle(w);
      w.style.left = (parseFloat(css.left) || 0) + x - at.left + 'px';
      w.style.top = (parseFloat(css.top) || 0) + y - at.top + 'px';
    },
    onPointerUp: stop,
    onPointerCancel: stop,
  };
}
