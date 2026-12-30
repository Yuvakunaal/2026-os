import type { Config } from './config';
import { DEF } from './config';

/* Shared drawing state. The art code reads these as live bindings, as the reference read globals. */
export let x: CanvasRenderingContext2D;
export let cfg: Config = DEF;
export let W = 384, H = 240, S = 3, tall = false, short = false;
export let BLINK = false;

export const setCtx = (c: CanvasRenderingContext2D) => { x = c };
export const setCfg = (c: Config) => { cfg = c };
export const setBlink = (v: boolean) => { BLINK = v };
export const setView = (v: { W: number; H: number; S: number; tall: boolean; short: boolean }) => { ({ W, H, S, tall, short } = v) };
