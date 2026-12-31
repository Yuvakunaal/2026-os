import { reducedMotion } from './motion';

/** Shrink a window into a button, or grow it back out of it, in whole steps. */
export function fly(el: HTMLElement, button: HTMLElement, way: 'away' | 'back', calm: boolean): Promise<void> {
  if (calm || reducedMotion()) return Promise.resolve();
  const from = el.getBoundingClientRect(), to = button.getBoundingClientRect();
  const dx = to.left + to.width / 2 - from.left - from.width / 2, dy = to.top + to.height / 2 - from.top - from.height / 2;
  const own = getComputedStyle(el).transform, base = own === 'none' ? '' : own;
  const frames = [
    { transform: base || 'none', opacity: 1 },
    { transform: 'translate(' + dx + 'px,' + dy + 'px) ' + base + ' scale(.06)', opacity: .35 },
  ];
  const run = el.animate(way === 'away' ? frames : frames.reverse(), { duration: 260, easing: 'steps(8)' });
  return run.finished.then(() => {}, () => {});
}
