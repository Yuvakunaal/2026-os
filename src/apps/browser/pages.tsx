import { useEffect, useRef, useState } from 'react';
import { YEAR } from '../../data/year';
import { drawCat, drawPreview } from '../../engine/desktop';
import { play } from '../../os/sound';
import { HOME, skyAt } from './address';

export interface PageProps { address: string; go(to: string): void }

type Box = (x: number, y: number, w: number, h: number, c: string) => void;
const boxes = (g: CanvasRenderingContext2D): Box => (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h) };

/** A canvas drawn once, in art pixels. */
function Art({ w, h, draw, label, className }: { w: number; h: number; draw(g: CanvasRenderingContext2D): void; label: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext('2d')!;
    g.imageSmoothingEnabled = false;
    draw(g);
  }, [draw]);
  return <canvas ref={ref} width={w} height={h} className={className} role="img" aria-label={label} />;
}

function character(pose: Parameters<typeof drawPreview>[1]) {
  const c = document.createElement('canvas');
  c.width = 28; c.height = 36;
  drawPreview(c.getContext('2d')!, pose);
  return c;
}

/* ---------- news.2026 ---------- */
const frontPicture = (g: CanvasRenderingContext2D) => {
  const R = boxes(g);
  R(0, 0, 64, 40, '#151d3b');
  R(0, 34, 64, 6, '#2b3763'); R(0, 34, 64, 1, '#6fd6b5');
  R(29, 34, 11, 6, '#070a16');
  R(46, 17, 11, 17, '#070a16'); R(47, 18, 9, 16, '#9a5634'); R(54, 26, 1, 2, '#ffd166');
  g.drawImage(character({ bag: true }), 2, 4);
};

export function News() {
  const { headline, stories } = YEAR.news;
  return (
    <article className="news">
      <h2>The 2026 times</h2>
      <p className="edition"><span>Year-end edition</span><span>One copy only</span></p>
      <p className="lead">{headline[0]}</p>
      <h3>{headline[1]}</h3>
      <div className="columns">
        <Art w={64} h={40} draw={frontPicture} label="The student beside a hole in the floor, with the door just ahead" />
        <div>
          {stories.map((s) => <p key={s}>{s}</p>)}
          <p className="teal">Weather: Sweet lime</p>
        </div>
      </div>
    </article>
  );
}

/* ---------- museum.bugs ---------- */
const bug = (g: CanvasRenderingContext2D) => {
  const R = boxes(g);
  R(0, 0, 84, 58, '#070a16'); R(1, 1, 82, 56, '#d0eaf2'); R(5, 4, 2, 40, '#ffffff');
  for (const [y, x, w] of [[24, 34, 5], [32, 33, 4], [40, 35, 4]] as const) { R(x, y, w, 1, '#1f2747'); R(84 - x - w, y, w, 1, '#1f2747') }
  for (let j = -9; j <= 9; j++) { const w = Math.round(Math.sqrt(81 - j * j)); R(42 - w, 31 + j, w * 2, 1, '#6fd6b5') }
  for (let j = -5; j <= 5; j++) { const w = Math.round(Math.sqrt(25 - j * j)); R(42 - w, 19 + j, w * 2, 1, '#24706a') }
  R(1, 52, 82, 5, '#c9b486');
};

export function Museum() {
  return (
    <div className="museum">
      {YEAR.exhibits.map((x, i) => (
        <figure key={x.title}>
          <Art w={84} h={58} draw={bug} label="A small green bug in a glass case" />
          <figcaption>
            <span className="plate">Exhibit {i + 1}</span>
            <h2>{x.title}</h2>
            {x.lines.map((l) => <p key={l} className="soft">{l}</p>)}
            {x.link && <a className="btn" href={x.link.url} target="_blank" rel="noopener noreferrer">{x.link.label}</a>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ---------- tiny.joys ---------- */
const BUBBLES = 32;

export function Joys() {
  const [popped, setPopped] = useState<boolean[]>(() => Array(BUBBLES).fill(false));
  const [purr, setPurr] = useState(0);
  const [rain, setRain] = useState(false);
  const pop = (i: number) => {
    if (popped[i]) return;
    play('tick');
    setPopped(popped.map((p, j) => p || j === i));
  };
  return (
    <div className={'joys' + (rain ? ' raining' : '')}>
      <div className="bubbles" role="group" aria-label="Bubble wrap">
        {popped.map((p, i) => <button key={i} aria-label={'Bubble ' + (i + 1) + (p ? ', popped' : '')} aria-disabled={p} className={p ? 'popped' : ''} onClick={() => pop(i)} />)}
      </div>
      <div className="petting">
        <button className="cat" aria-label="Pet the cat" onClick={() => { play('open'); setPurr(purr + 1) }}>
          <Art w={24} h={18} draw={drawCat} label="" />
        </button>
        <p className="teal" aria-live="polite">{purr ? 'Purr'.concat('r'.repeat(Math.min(purr - 1, 8))) : ''}</p>
      </div>
      <p>Pop bubbles. Pet the cat.</p>
      <div className="choices">
        <button className="btn" onClick={() => setPopped(Array(BUBBLES).fill(false))}>New sheet</button>
        <button className="btn" aria-pressed={rain} onClick={() => setRain(!rain)}>{rain ? 'Stop the rain' : 'Make it rain'}</button>
      </div>
      {rain && <div className="rain" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ left: (i * 137) % 100 + '%', top: (i * 53) % 90 + '%', animationDelay: -(i % 9) / 10 + 's' }} />)}</div>}
    </div>
  );
}

/* ---------- sky.tonight ---------- */
/** Places of the stars, in percent of the sky. */
const STARS: [number, number][] = [[10, 26], [24, 62], [33, 18], [47, 46], [58, 14], [66, 70], [76, 36], [90, 18], [88, 66], [14, 80]];

export function Sky() {
  const [sky] = useState(() => skyAt(new Date().getHours()));
  const [picked, setPicked] = useState<number[]>([]);
  const points = picked.map((i) => STARS[i]!.join(',')).join(' ');
  return (
    <div className="skypage">
      <div className="sky" style={{ background: `linear-gradient(${sky.top} 0 34%, color-mix(in srgb, ${sky.top} 50%, ${sky.low}) 34% 68%, ${sky.low} 68%)` }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={points} /></svg>
        {STARS.map(([x, y], i) => (
          <button key={i} style={{ left: x + '%', top: y + '%' }} aria-label={'Star ' + (i + 1)} aria-pressed={picked.includes(i)}
            onClick={() => { if (picked[picked.length - 1] !== i) { play('tick'); setPicked([...picked, i]) } }} />
        ))}
      </div>
      <p>{sky.name} where you are. Tap stars to draw.</p>
      <button className="btn" onClick={() => setPicked([])} disabled={!picked.length}>Clear</button>
    </div>
  );
}

/* ---------- wayback.this ---------- */
export function Wayback() {
  return (
    <div className="wayback">
      <h2>How this place changed</h2>
      <ol>{YEAR.wayback.map((w) => <li key={w}>{w}</li>)}</ol>
    </div>
  );
}

/* ---------- anywhere else ---------- */
export function Lost({ address, go }: PageProps) {
  const [wave, setWave] = useState(false);
  const me = useRef<HTMLCanvasElement>(null);
  useEffect(() => { drawPreview(me.current!.getContext('2d')!, wave ? { body: 'up' } : { bag: true }) }, [wave]);
  return (
    <div className="lost">
      <h2>You are off the map.</h2>
      <p className="soft">{address} did not make it into 2026.</p>
      <button className="stranger" aria-label="Say hello to him" onClick={() => { play('open'); setWave(!wave) }}><canvas ref={me} width={28} height={36} /></button>
      <p aria-live="polite">{wave ? 'You found him, though.' : 'Someone else is lost too.'}</p>
      <button className="btn primary" onClick={() => go(HOME)}>Back to the news</button>
    </div>
  );
}
