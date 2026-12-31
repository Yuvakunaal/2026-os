import { useEffect, useRef, useState } from 'react';
import { YEAR } from '../../data/year';
import { drawPreview } from '../../engine/desktop';
import { visitClear } from '../visit';

/** Sky, sun and ground, one art pixel to `k` screen pixels. */
function paint(c: HTMLCanvasElement) {
  const k = innerWidth > 700 ? 3 : 2;
  const W = Math.ceil(innerWidth / k), H = Math.ceil(innerHeight / k);
  c.width = W; c.height = H;
  c.style.width = W * k + 'px'; c.style.height = H * k + 'px';
  const g = c.getContext('2d')!;
  const R = (x: number, y: number, w: number, h: number, col: string) => { g.fillStyle = col; g.fillRect(x, y, w, h) };
  const ground = H - Math.max(24, Math.round(H * .12));
  const bands: [number, string][] = [[0, '#8fd3e8'], [Math.round(H * .32), '#b9e7e5'], [Math.round(H * .66), '#fbe6c2']];
  bands.forEach(([y, col], i) => {
    R(0, y, W, H - y, col);
    if (i) for (let x = 0; x < W; x += 2) { R(x, y - 1, 1, 1, col); R(x + 1, y, 1, 1, bands[i - 1]![1]) }
  });
  const disc = (cx: number, cy: number, r: number, col: string) => {
    for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); R(cx - w, cy + y, w * 2, 1, col) }
  };
  // on a narrow screen the sun tucks into the corner, clear of the words
  const narrow = innerWidth <= 640;
  const r = narrow ? 8 : 17, sx = narrow ? W - r - 8 : Math.round(W * .86), sy = narrow ? r + 7 : r + Math.round(H * .08);
  disc(sx, sy, r + 5, '#fde9b0'); disc(sx, sy, r, '#ffd166');
  R(0, ground, W, H - ground, '#2f7f6c'); R(0, ground, W, 2, '#6fd6b5');
  for (let x = 3; x < W; x += 13) R(x, ground + 7 + (x % 3) * 3, 2, 3, '#27695a');
}

export function NextYear() {
  const sky = useRef<HTMLCanvasElement>(null);
  const me = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [installing, setInstalling] = useState<number[]>([]);

  useEffect(() => {
    const draw = () => paint(sky.current!);
    draw();
    drawPreview(me.current!.getContext('2d')!, { bag: true, closed: true });
    title.current!.focus();
    addEventListener('resize', draw);
    return () => removeEventListener('resize', draw);
  }, []);

  const restart = () => { visitClear('boot', 'warn', 'apps'); location.reload() };

  return (
    <main id="next">
      <canvas ref={sky} className="sky" aria-hidden="true" />
      <div className="scroll">
        <h1 ref={title} tabIndex={-1}>2027 OS</h1>
        <p>New computer. Nothing installed yet.</p>
        <ul>
          {YEAR.goals.map((goal, i) => (
            <li key={i}>
              <span className="slot" aria-hidden="true">?</span>
              {goal ? (
                <>
                  <b>{goal}</b>
                  <button className="btn" aria-disabled={installing.includes(i)} aria-label={(installing.includes(i) ? 'Installing ' : 'Install ') + goal}
                    onClick={() => { if (!installing.includes(i)) setInstalling([...installing, i]) }}>{installing.includes(i) ? 'Installing...' : 'Install'}</button>
                </>
              ) : <span className="vh">Empty slot</span>}
            </li>
          ))}
        </ul>
        <canvas ref={me} className="me" width={28} height={36} role="img" aria-label="Me, smiling, with a bag" />
      </div>
      <button className="btn restart" onClick={restart}>Restart</button>
    </main>
  );
}
