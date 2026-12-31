import { useCallback, useEffect, useRef, useState } from 'react';
import { drawPreview } from '../../engine/desktop';
import { useAway } from '../../os/os';
import { play } from '../../os/sound';
import { printable } from '../backup/disk';
import { applyFilter, autoLevels, brighten, dateLabel, drawPhoto, drawStage, FILTERS, FINE, FRAMES, sizeOf, MAX_CAPTION, SHOT_H, SHOT_W, STICKERS, type Filter, type Frame, type Sticker } from './photo';
import { LAST_DAY, yearEnded } from '../../os/yearEnd';
import './camera.css';

const POSES: Parameters<typeof drawPreview>[1][] = [{ bag: true }, { bag: true, closed: true }, { body: 'up', legs: 'stand' }, { body: 'swing', legs: 'a' }, { bag: true, legs: 'tuck', body: 'up' }];

const blank = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };

/** The camera's picture, cropped to the frame and mirrored like a mirror. */
function grab(video: HTMLVideoElement) {
  const w = SHOT_W * FINE, h = SHOT_H * FINE, c = blank(w, h), g = c.getContext('2d')!;
  const want = SHOT_W / SHOT_H, vw = video.videoWidth, vh = video.videoHeight;
  const sw = Math.min(vw, vh * want), sh = sw / want;
  g.translate(w, 0); g.scale(-1, 1);
  g.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, w, h);
  return c;
}

/** The picture before its frame: the webcam shot or the posing character, filtered. */
function develop(shot: HTMLCanvasElement | null, pose: number, filter: Filter, light: number, chunky: boolean) {
  const size = shot && !chunky ? FINE : 1;
  const picture = blank(SHOT_W * size, SHOT_H * size), g = picture.getContext('2d', { willReadFrequently: true })!;
  if (shot) g.drawImage(shot, 0, 0, picture.width, picture.height);
  else {
    const him = blank(28, 36);
    drawPreview(him.getContext('2d')!, POSES[pose]);
    drawStage(g, him);
  }
  const data = g.getImageData(0, 0, picture.width, picture.height);
  if (shot) autoLevels(data.data);
  brighten(data.data, light);
  applyFilter(data.data, picture.width, filter);
  g.putImageData(data, 0, 0);
  return picture;
}

const lit = (c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 !== 3 && v > 50);

/** A filter's button shows what it would do to the picture there now. */
function Swatch({ source, pose, filter, light }: { source: HTMLCanvasElement | null; pose: number; filter: Filter; light: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { ref.current!.getContext('2d')!.drawImage(develop(source, pose, filter, light, true), 0, 0) }, [source, pose, filter, light]);
  return <canvas ref={ref} width={SHOT_W} height={SHOT_H} aria-hidden="true" />;
}

/** Last Photo of 2026. The camera opens only on a button press and nothing leaves the device. */
export default function Camera() {
  const [shot, setShot] = useState<HTMLCanvasElement | null>(null); // null: the mascot poses
  const [live, setLive] = useState<'off' | 'asking' | 'on'>('off');
  const [refused, setRefused] = useState(false);
  const [pose, setPose] = useState(0);
  const [frame, setFrame] = useState<Frame>('Polaroid');
  const [filter, setFilter] = useState<Filter>('Pixel');
  const [sticker, setSticker] = useState<Sticker>('None');
  const [light, setLight] = useState(0);
  const [chunky, setChunky] = useState(false);
  const [caption, setCaption] = useState('See you, 2026');
  const [withCaption, setWithCaption] = useState(true);
  const [date, setDate] = useState(() => dateLabel(yearEnded() ? LAST_DAY : new Date()));
  const [withDate, setWithDate] = useState(true);
  const [sample, setSample] = useState<HTMLCanvasElement | null>(null); // a recent live frame, for the filter buttons
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const wanted = useRef(false);

  const stop = useCallback(() => {
    wanted.current = false;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }, []);
  useEffect(() => stop, [stop]);
  // the webcam never stays on behind a minimized window
  const away = useAway();
  if (away && live !== 'off') setLive('off');
  useEffect(() => { if (away) stop() }, [away, stop]);

  const open = async () => {
    setSample(null);
    wanted.current = true;
    setRefused(false);
    setLive('asking');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      if (!wanted.current) return s.getTracks().forEach((t) => t.stop()); // closed or cancelled while asking
      stream.current = s;
      setLive('on');
    } catch {
      if (!wanted.current) return;
      stop();
      setLive('off');
      setRefused(true);
    }
  };
  const text = withCaption ? printable(caption).text : '';
  const when = withDate ? printable(date).text : '';
  /* The finished photo at `k` pixels per art pixel: the preview and the download are one drawing. */
  const render = useCallback((c: HTMLCanvasElement, k: number, source: HTMLCanvasElement | null) => {
    const L = sizeOf(frame, { caption: text, date: when }), w = L.w * k, h = L.h * k;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
    const out = c.getContext('2d')!;
    out.setTransform(k, 0, 0, k, 0, 0);
    drawPhoto(out, develop(source, pose, filter, light, chunky), frame, { caption: text, date: when, sticker });
  }, [pose, filter, light, chunky, frame, text, when, sticker]);

  useEffect(() => { if (live !== 'on') render(canvas.current!, 4, shot) }, [render, shot, live]);

  // while the camera is open, the preview is the finished photo, filter, frame and all
  useEffect(() => {
    if (live !== 'on') return;
    const v = video.current!;
    v.srcObject = stream.current;
    void v.play().catch(() => { /* shown again by the next press */ });
    let ticks = 0;
    const timer = setInterval(() => {
      if (!v.videoWidth) return;
      const now = grab(v);
      render(canvas.current!, 4, now);
      // a webcam starts black: wait for a picture before showing it on the filter buttons
      if (ticks % 20 === 0 && lit(now)) { setSample(now); ticks++ } else if (ticks % 20) ticks++;
    }, 80);
    return () => clearInterval(timer);
  }, [live, render]);

  const snap = () => {
    if (!video.current?.videoWidth) return;
    setShot(grab(video.current));
    stop();
    setLive('off');
    play('tick');
  };
  const mascot = () => { stop(); setLive('off'); setShot(null); if (!shot && live === 'off') setPose((pose + 1) % POSES.length) };

  const download = () => {
    const c = blank(1, 1);
    render(c, 8, shot);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = '2026-last-photo.png';
    a.click();
    play('saved');
  };

  const source = live === 'on' ? sample : shot;
  const line = (id: string, label: string, value: string, set: (v: string) => void, on: boolean, toggle: (v: boolean) => void) => (
    <div className="line">
      <label className="soft" htmlFor={id}>{label}</label>
      <input id={id} type="text" maxLength={MAX_CAPTION} value={value} autoComplete="off" disabled={!on} onChange={(e) => set(e.target.value)} />
      <button className="btn" aria-pressed={on} aria-label={'Show the ' + label.toLowerCase()} onClick={() => toggle(!on)}>{on ? 'On' : 'Off'}</button>
    </div>
  );

  return (
    <div className="paper cameraapp">
      <div className="view">
        <canvas ref={canvas} role="img" aria-label={'Your photo: ' + (live === 'on' ? 'live from the camera' : shot ? 'from the camera' : 'the character posing') + (text ? ', captioned ' + text : '')} />
        {live === 'on' && <video ref={video} className="feed" muted playsInline aria-hidden="true" />}
      </div>
      <div className="controls">
        <div className="shoot">
          {live === 'on'
            ? <button className="btn primary" onClick={snap}>Take photo</button>
            : <button className="btn" onClick={open} disabled={live === 'asking'}>{live === 'asking' ? 'Waiting' : shot ? 'Retake' : 'Use camera'}</button>}
          <button className="btn" onClick={mascot}>{shot || live !== 'off' ? 'Use mascot' : 'Change pose'}</button>
        </div>
        <p className="soft note" aria-live="polite">{refused ? 'No camera. Pose the mascot instead.' : 'Nothing is uploaded.'}</p>
        <fieldset className="swatches">
          <legend className="soft">Filter</legend>
          {FILTERS.map((f) => (
            <button key={f} className="btn" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              <Swatch source={source} pose={pose} filter={f} light={light} /><span>{f}</span>
            </button>
          ))}
        </fieldset>
        <fieldset className="three">
          <legend className="soft">Light</legend>
          <button className="btn" onClick={() => setLight(Math.max(-3, light - 1))} disabled={light === -3}>Darker</button>
          <button className="btn" onClick={() => setLight(0)} aria-label={'Light ' + light + ', reset'}>{light > 0 ? '+' + light : light}</button>
          <button className="btn" onClick={() => setLight(Math.min(3, light + 1))} disabled={light === 3}>Brighter</button>
        </fieldset>
        {(shot || live === 'on') && (
          <fieldset>
            <legend className="soft">Pixels</legend>
            <button className="btn" aria-pressed={!chunky} onClick={() => setChunky(false)}>Fine</button>
            <button className="btn" aria-pressed={chunky} onClick={() => setChunky(true)}>Chunky</button>
          </fieldset>
        )}
        <fieldset className="three">
          <legend className="soft">Frame</legend>
          {FRAMES.map((f) => <button key={f} className="btn" aria-pressed={frame === f} onClick={() => setFrame(f)}>{f}</button>)}
        </fieldset>
        <fieldset className="three">
          <legend className="soft">Stickers</legend>
          {STICKERS.map((f) => <button key={f} className="btn" aria-pressed={sticker === f} onClick={() => setSticker(f)}>{f}</button>)}
        </fieldset>
        {line('caption', 'Caption', caption, setCaption, withCaption, setWithCaption)}
        {line('dateline', 'Date line', date, setDate, withDate, setWithDate)}
        <button className="btn primary save" onClick={download}>Download PNG</button>
      </div>
    </div>
  );
}
