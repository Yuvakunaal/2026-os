/* The canvas desktop. No React here: createDesktop() runs the loop until destroy(). */
import type { Config } from './config';
import { ACC, HAIR, JACKET, PANTS, SHOES, fmt } from './config';
import { BLINK, H, S, W, cfg, setBlink, setCfg, setCtx, setView, short, tall, x } from './state';
import { COL, clearStamps, kid } from './sprites';
import { clearSkies, sky, weather } from './sky';
import { PET, pet } from './pet';
import { home, title } from './layout';
import { SC } from './scenes/scenes';
import { slot, type Slot } from './scenes/day';

const SKY = { morning: 390, day: 720, sunset: 1080, night: 1350 };
const now = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes() };

export interface View { W: number; H: number; S: number; tall: boolean; short: boolean }
export interface Events { onSlot(s: Slot): void; onClock(text: string): void }

/** Use a config for everything drawn from now on: colours, weather, buddy, icon places. */
export function applyConfig(c: Config) {
  setCfg(c);
  [COL.t, COL.T] = JACKET[c.jacket] ?? JACKET.teal!;
  [COL.h, COL.H] = HAIR[c.hair] ?? HAIR.black!;
  COL.p = PANTS[c.pants] ?? PANTS.denim!;
  COL.r = SHOES[c.shoes] ?? SHOES.red!;
  clearStamps();
}
export const accent = (c: Config) => ACC[c.accent] ?? ACC.mint!;

/** The character on its own (28 x 36): the Customize preview and the 2027 screen. */
export function drawPreview(ctx: CanvasRenderingContext2D, pose: Parameters<typeof kid>[2] = {}) {
  const keep = x;
  setCtx(ctx);
  ctx.clearRect(0, 0, 28, 36);
  kid(7, 9, pose);
  setCtx(keep);
}

/** The cat on its own, whatever pet the visitor chose. Needs a 24 x 18 canvas. */
export function drawCat(ctx: CanvasRenderingContext2D) {
  const keep = x, own = cfg;
  setCtx(ctx);
  setCfg({ ...own, pet: 'cat' });
  ctx.clearRect(0, 0, 24, 18);
  ctx.save();
  ctx.translate(0, -72);
  pet(3, 0);
  ctx.restore();
  setCfg(own);
  setCtx(keep);
}

export function createDesktop(canvas: HTMLCanvasElement, config: Config, events: Events) {
  const ctx = canvas.getContext('2d')!;
  let mins = now(), live = true, lastT = 0, raf = 0, shownSlot = -1, shownTime = '';
  setCtx(ctx);
  applyConfig(config);

  function frame(m: number, t: number) {
    lastT = t;
    setCtx(ctx);
    const tt = cfg.motion === 'calm' ? t * .2 : t;
    ctx.imageSmoothingEnabled = false;
    const [d, p] = slot(Math.floor(m)), out = ['commute', 'home', 'friends'].includes(d[2]);
    sky(cfg.sky === 'live' ? m : SKY[cfg.sky], tt, out);
    setBlink((tt % 3.9) > 3.76);
    ctx.save();
    ctx.translate(Math.round(W / 2 - 192), H - 200);
    ctx.scale(2, 2);
    SC[d[2]]!(tt, p, m);
    if (PET[d[2]] != null) pet(PET[d[2]]!, tt);
    ctx.restore();
    if (BLINK) setBlink(false);
    weather(tt);
    if (!tall && !short && !Object.keys(cfg.pos).length && cfg.labels && cfg.size === 1) {
      title('MY YEAR', home(0)[0] + 30, home(0)[1] - 15);
      title('PLAY', home(4)[0] + 60, home(4)[1] - 15);
    }
    const time = fmt(m, cfg.clock);
    if (shownTime !== time) { shownTime = time; events.onClock(time) }
    if (shownSlot !== d[0]) { shownSlot = d[0]; events.onSlot(d) }
  }
  const redraw = () => frame(mins, lastT);
  // reduced motion: a still picture that still follows the clock
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const loop = (ms: number) => {
    if (live) mins = now();
    frame(mins, still.matches ? 0 : ms / 1000);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return {
    redraw,
    setTime(m: number | 'live') {
      live = m === 'live';
      mins = m === 'live' ? now() : m;
      redraw();
    },
    setConfig(c: Config) {
      applyConfig(c);
      redraw();
    },
    /** Fit the art to the window above the taskbar. Whole device pixels per art pixel. */
    resize(barHeight: number): View {
      const vw = innerWidth, vh = innerHeight - barHeight, dpr = devicePixelRatio || 1;
      document.documentElement.style.setProperty('--f', (vw < 640 ? Math.max(1, Math.round(1.3 * dpr)) * 10 / dpr : Math.ceil(1.5 * dpr) * 10 / dpr) + 'px');
      const isTall = vw < 640, isShort = !isTall && vh < 440, bw = isTall ? 196 : 384, bh = isTall ? 330 : 250;
      let n = Math.floor(Math.min(vw * dpr / bw, vh * dpr / bh));
      if (n < 1) n = Math.min(vw * dpr / bw, vh * dpr / bh);
      const scale = n / dpr;
      setView({ W: Math.ceil(vw / scale), H: Math.ceil(vh / scale), S: scale, tall: isTall, short: isShort });
      canvas.width = W;
      canvas.height = H;
      canvas.style.width = W * S + 'px';
      canvas.style.height = H * S + 'px';
      canvas.parentElement!.style.height = vh + 'px';
      clearSkies();
      redraw();
      return { W, H, S, tall, short };
    },
    destroy() {
      cancelAnimationFrame(raf);
    },
  };
}
export type Desktop = ReturnType<typeof createDesktop>;
