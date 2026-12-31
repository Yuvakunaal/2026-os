/* The little animated pictures in the Hobbies window: 96 x 60 art pixels, floor at y = 52. */
import { O, R, B, disc, blob } from './draw';
import { setBlink, setCtx, x } from './state';
import { FRIEND, arm, kid, mirror, say, sitter } from './sprites';
import { word } from './furniture';

export const SCENE_W = 96, SCENE_H = 60;
export type SceneName = 'cricket' | 'watch' | 'chess' | 'ai' | 'video';

const back = (wall: string, floor: string) => { R(0, 0, 96, 52, wall); R(0, 52, 96, 8, floor); R(0, 52, 96, 1, '#ffffff30') };
const ball = (a: number, b: number) => { blob(a, b, 1, '#ef5d6c'); R(a - 1, b - 1, 1, 1, '#ffd0d0') };

/* the desktop's chair, at this smaller picture's height */
const stool = (a: number, c = '#4f5b8c') => { B(a, 30, 3, 15, c); B(a, 44, 15, 2, c); R(a + 2, 46, 2, 6, O); R(a + 12, 46, 2, 6, O) };
const DRAW: Record<SceneName, (t: number) => void> = {
  cricket(t) {
    back('#8fd3e8', '#57bd84');
    disc(82, 10, 5, '#ffd166');
    [[12, 12], [56, 7]].forEach(([a, b]) => { const c = (a! + t * 3) % 110 - 8; disc(c, b!, 3, '#fff'); disc(c + 5, b! + 1, 4, '#fff'); disc(c + 10, b!, 3, '#fff') });
    R(22, 52, 70, 3, '#e0c07a');
    [8, 11, 14].forEach((a) => B(a, 38, 1, 14, '#fbf3e4')); R(8, 37, 7, 1, '#a9673f');
    const p = t % 2.2, swing = p > .95 && p < 1.5;
    kid(20, 30, { closed: false });
    // the bat: down while waiting, swung up after the ball arrives
    const hx = swing ? 37 : 34, hy = swing ? 38 : 45;
    arm(20, 30, hx, hy);
    for (let i = 0; i < 12; i++) { const bx = hx + 1 + (swing ? i * .75 : i * .25), by = hy + (swing ? -i * .8 : i * .55); R(bx - 1, by - 1, 4, 4, O) }
    for (let i = 0; i < 12; i++) { const bx = hx + 1 + (swing ? i * .75 : i * .25), by = hy + (swing ? -i * .8 : i * .55); R(bx, by, 2, 2, i < 3 ? '#5c3b28' : '#e0a84e') }
    if (p < .95) { const k = p / .95, bx = 94 - k * 52; ball(bx, k < .65 ? 26 + (k / .65) * 23 : 49 - ((k - .65) / .35) * 6) }
    else { const k = (p - .95) / .9; if (k < 1) ball(44 + k * 56, 42 - k * 46 + k * k * 14) }
    if (p > 1.3) say('six!', 66, 16);
  },
  watch(t) {
    back('#2c3566', '#4a3550');
    R(8, 8, 18, 14, O); R(9, 9, 16, 12, '#10173a'); disc(20, 13, 3, '#f4efd0');
    // a sofa: tall back, one deep seat, short feet
    B(7, 30, 7, 19, '#b73d55'); R(8, 31, 5, 1, '#ffffff33'); B(9, 44, 23, 5, '#cf4d63'); R(10, 45, 21, 1, '#ffffff33'); R(9, 50, 2, 2, O); R(29, 50, 2, 2, O);
    sitter(14, 25, {});
    // the television shows a tiny match
    B(54, 16, 36, 26, '#10142c'); R(56, 18, 32, 22, '#2f8a4e'); R(68, 22, 8, 16, '#e0c07a');
    R(70, 23, 1, 3, '#fff'); R(73, 23, 1, 3, '#fff'); R(71, 34, 2, 3, '#4f86c6'); R(71, 33, 2, 1, '#f0b48a');
    const k = (t % 1.6) / 1.6;
    R(k < .6 ? 72 : 72 + (k - .6) * 36, k < .6 ? 24 + k * 18 : 35 - (k - .6) * 30, 1, 1, '#fff');
    B(66, 43, 12, 3, '#39436b'); B(60, 46, 24, 6, '#6e3823');
    B(44, 47, 9, 4, '#4f86c6'); [45, 47, 49, 51].forEach((a, i) => R(a, 45 + (i % 2), 2, 2, '#ffe9a8'));
    if (t % 6 > 4.4) say('out!', 40, 8);
  },
  chess(t) {
    back('#3d4a7a', '#8a5636');
    // the board seen from above, with a knight and a bishop taking turns
    const bx = 34, by = 3;
    B(bx - 1, by - 1, 30, 30, '#6e3823');
    for (let i = 0; i < 49; i++) R(bx + (i % 7) * 4, by + Math.floor(i / 7) * 4, 4, 4, i % 2 ? '#8c5a3c' : '#f1dcb4');
    const piece = (c: number, r: number, dark: boolean) => { const a = bx + c * 4 + 1, b = by + r * 4 + 1; R(a - 1, b, 4, 3, dark ? '#fbf3e4' : O); R(a, b - 1, 2, 4, dark ? '#1b1426' : '#fff') };
    const step = Math.floor(t / 1.1) % 4;
    [[0, 0], [3, 0], [6, 0], [1, 1], [4, 1], [5, 1]].forEach(([c, r]) => piece(c!, r!, true));
    [[0, 6], [3, 6], [6, 6], [1, 5], [2, 5], [5, 5]].forEach(([c, r]) => piece(c!, r!, false));
    const knight = [[4, 6], [3, 4], [3, 4], [4, 6]][step]!, rival = [[2, 1], [2, 1], [3, 3], [3, 3]][step]!;
    piece(knight[0]!, knight[1]!, false); piece(rival[0]!, rival[1]!, true);
    R(bx + knight[0]! * 4, by + knight[1]! * 4 + 3, 4, 1, '#6fd6b5');
    stool(9);
    mirror(76, () => stool(65, '#6b5b95'));
    sitter(12, 25, {});
    mirror(76, () => sitter(68, 25, { pal: FRIEND }));
    B(36, 43, 24, 3, '#b8703f'); R(39, 46, 2, 6, '#6e3823'); R(55, 46, 2, 6, '#6e3823');
    B(40, 40, 16, 2, '#f1dcb4'); [42, 46, 51].forEach((a) => R(a, 38, 1, 2, '#fbf3e4')); [44, 49, 53].forEach((a) => R(a, 38, 1, 2, '#1b1426'));
    if (step < 2) arm(12, 25, 40 + step * 2, 38); else mirror(76, () => arm(68, 25, 96 + (step - 2) * 2, 38, FRIEND));
  },
  ai(t) {
    back('#141a3d', '#232a55');
    for (let i = 0; i < 22; i++) if ((i + Math.floor(t * 3)) % 6) R((i * 37) % 94 + 1, (i * 19) % 40 + 2, 1, 1, '#9fb0dd');
    const hop = (phase: number) => Math.round(Math.abs(Math.sin(t * 2.6 + phase)) * 7);
    const blink = (t % 3.3) > 3.1;
    const face = (cx: number, cy: number) => { [-4, 3].forEach((d) => { if (blink) R(cx + d, cy, 2, 1, '#1b1426'); else { R(cx + d, cy - 1, 2, 3, '#1b1426'); R(cx + d, cy - 1, 1, 1, '#fff') } }); R(cx - 1, cy + 3, 3, 1, '#1b1426') };
    const feet = (cx: number, y: number) => { B(cx - 6, y, 3, 2, '#1b1426'); B(cx + 4, y, 3, 2, '#1b1426') };
    // Claude's pet: a warm sunburst
    const cy = 34 - hop(0), turn = Math.floor(t * 4) % 2 ? .26 : 0;
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + turn, len = i % 2 ? 13 : 15; for (let r = 7; r <= len; r++) { R(26 + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 3, 3, O) } }
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + turn, len = i % 2 ? 13 : 15; for (let r = 7; r <= len; r++) R(26 + Math.cos(a) * r, cy + Math.sin(a) * r, 1, 1, '#e8875f') }
    blob(26, cy, 9, '#d97757'); R(21, cy - 6, 4, 1, '#f3b79a'); face(26, cy); feet(26, cy + 13 > 50 ? 50 : cy + 13);
    // GPT's pet: a round green knot
    const gy = 34 - hop(1.6);
    blob(70, gy, 11, '#10a37f');
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + t * .8; blob(Math.round(70 + Math.cos(a) * 11), Math.round(gy + Math.sin(a) * 11), 3, '#19c297') }
    disc(70, gy, 9, '#10a37f'); R(65, gy - 7, 5, 1, '#8ff0d2'); face(70, gy); feet(70, gy + 14 > 50 ? 50 : gy + 14);
    word('claude', 17, 55, '#f3b79a'); word('gpt', 66, 55, '#8ff0d2');
    if (t % 4 < 1.6) say(t % 8 < 4 ? 'hi!' : 'try me', 48, 6);
  },
  video(t) {
    back('#7b5ea7', '#4f3f73');
    B(40, 8, 48, 32, '#10142c'); R(42, 10, 44, 22, '#8fd3e8'); R(42, 27, 44, 5, '#57bd84');
    // a squash and stretch ball being animated
    const k = (t % 1.4) / 1.4, h = Math.abs(Math.sin(k * 3.1416)), land = h < .25;
    const a = 46 + ((t % 5.6) / 5.6) * 36, b = 25 - h * 11;
    if (land) { R(a - 3, b - 1, 7, 4, O); R(a - 2, b, 5, 2, '#ef5d6c') } else blob(Math.round(a), Math.round(b), 2, '#ef5d6c');
    for (let i = 0; i < 9; i++) R(43 + i * 5, 34, 4, 4, Math.floor(t * 4) % 9 === i ? '#ffd166' : '#5c6490');
    R(62, 40, 4, 5, '#39436b'); B(54, 45, 20, 2, '#39436b');
    B(8, 45, 80, 3, '#b8703f'); R(12, 48, 2, 4, '#6e3823'); R(82, 48, 2, 4, '#6e3823');
    stool(7);
    sitter(10, 25, {});
    B(30, 43, 10, 2, '#c3c9e6');
    arm(10, 25, 32 + Math.round(Math.sin(t * 6) * 2), 41);
    B(76, 41, 11, 4, '#fbf3e4'); R(76, 38, 11, 2, O); [77, 81, 85].forEach((i) => R(i, 38, 2, 2, '#fff'));
  },
};

/** Draw one picture at time `t` (seconds). The canvas must be SCENE_W x SCENE_H. */
export function drawScene(ctx: CanvasRenderingContext2D, name: SceneName, t: number) {
  const keep = x;
  setCtx(ctx);
  setBlink((t % 3.9) > 3.76);
  ctx.imageSmoothingEnabled = false;
  DRAW[name](t);
  setBlink(false);
  setCtx(keep);
}

export const DISC = 48;
/** A compact disc in whole pixels. `frame` 0 to 15 turns it. */
export function drawDisc(ctx: CanvasRenderingContext2D, color: string, frame: number) {
  const turn = frame / 16 * 6.2832, c = DISC / 2 - .5;
  ctx.clearRect(0, 0, DISC, DISC);
  for (let j = 0; j < DISC; j++) for (let i = 0; i < DISC; i++) {
    const dx = i - c, dy = j - c, r = Math.hypot(dx, dy);
    if (r > 23.6 || r < 2.2) continue;
    const a = Math.atan2(dy, dx) - turn, shine = Math.abs(Math.sin(a));
    let k: string;
    if (r > 22.4 || r < 3.4) k = O;
    else if (r < 4.6) k = '#dfe4f6';
    else if (r < 10) k = color;
    else if (r < 11) k = O;
    else if (shine < .2) k = '#eef2ff';
    else if (shine < .42) k = '#8fd3e8';
    else if (Math.floor(r) % 3 === 0) k = '#2b3458';
    else k = '#3b4470';
    ctx.fillStyle = k;
    ctx.fillRect(i, j, 1, 1);
  }
  // a mark on the label, so the turning can be seen
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.round(c + Math.cos(turn) * 7 - 1), Math.round(c + Math.sin(turn) * 7 - 1), 2, 2);
}
