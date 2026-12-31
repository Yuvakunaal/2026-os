import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { drawMini, drawTile, type AppName, type MiniName } from '../engine/icons';

/** Small 12 x 12 pixel icon. */
export function Mini({ name, size = 24, id }: { name: MiniName; size?: number; id?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { drawMini(ref.current!.getContext('2d')!, name) }, [name]);
  const style: CSSProperties = { width: size, height: size, imageRendering: 'pixelated', flex: 'none' };
  return <canvas ref={ref} id={id} width={12} height={12} style={style} aria-hidden="true" />;
}

/** 30 x 30 app tile. */
export function Tile({ name, size, plain, read, id }: { name: AppName; size?: number; plain?: boolean; read?: boolean; id?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!;
    g.clearRect(0, 0, 30, 30);
    drawTile(g, name, 1, 0, plain, read);
  }, [name, plain, read]);
  return <canvas ref={ref} id={id} width={30} height={30} style={size ? { width: size, height: size } : undefined} aria-hidden="true" />;
}
