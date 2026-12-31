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
      w.style.bottom = 'auto';
      w.style.left = Math.max(0, Math.min(innerWidth - w.offsetWidth, e.clientX - start.current[0])) + 'px';
      w.style.top = Math.max(0, Math.min(innerHeight - 50 - w.offsetHeight, e.clientY - start.current[1])) + 'px';
    },
    onPointerUp: stop,
    onPointerCancel: stop,
  };
}
