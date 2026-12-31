import { useEffect, useRef } from 'react';
import { DISC, SCENE_H, SCENE_W, drawDisc, drawScene, type SceneName } from '../../engine/hobbies';
import { reducedMotion } from '../../os/motion';
import { useAway, useOS } from '../../os/os';

/** Call `draw` with the time in seconds, about `fps` times a second, unless motion is reduced. */
function useTicker(draw: (t: number) => void, fps: number, on: boolean) {
  const fn = useRef(draw);
  useEffect(() => { fn.current = draw });
  useEffect(() => {
    fn.current(1);
    if (!on) return;
    const start = performance.now(), id = setInterval(() => fn.current((performance.now() - start) / 1000), 1000 / fps);
    return () => clearInterval(id);
  }, [fps, on]);
}

export function Scene({ name }: { name: SceneName }) {
  const canvas = useRef<HTMLCanvasElement>(null), { cfg } = useOS(), away = useAway();
  useTicker((t) => drawScene(canvas.current!.getContext('2d')!, name, cfg.motion === 'calm' ? t * .3 : t), 14, !reducedMotion() && !away);
  return <canvas ref={canvas} width={SCENE_W} height={SCENE_H} aria-hidden="true" />;
}

export function Disc({ color, spin }: { color: string; spin: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null), frame = useRef(2), { cfg } = useOS(), away = useAway();
  useTicker(() => { drawDisc(canvas.current!.getContext('2d')!, color, frame.current % 16); if (spin) frame.current++ }, cfg.motion === 'calm' ? 5 : 14, spin && !reducedMotion() && !away);
  useEffect(() => { drawDisc(canvas.current!.getContext('2d')!, color, frame.current % 16) }, [color]);
  return <canvas ref={canvas} width={DISC} height={DISC} aria-hidden="true" />;
}
