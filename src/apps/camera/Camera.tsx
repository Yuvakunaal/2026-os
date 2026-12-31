import { useCallback, useEffect, useRef, useState } from 'react';
import { drawPreview } from '../../engine/desktop';
import { useAway } from '../../os/os';
import { play } from '../../os/sound';
import { printable } from '../backup/disk';
import { applyFilter, dateLabel, drawPhoto, drawStage, FILTERS, FRAMES, LAYOUT, MAX_CAPTION, SHOT_H, SHOT_W, type Filter, type Frame } from './photo';
import './camera.css';

const POSES: Parameters<typeof drawPreview>[1][] = [{ bag: true }, { bag: true, closed: true }, { body: 'up', legs: 'stand' }, { body: 'swing', legs: 'a' }, { bag: true, legs: 'tuck', body: 'up' }];

const blank = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };

/** The camera's picture, cropped to the frame and mirrored like a mirror. */
function grab(video: HTMLVideoElement) {
  const c = blank(SHOT_W, SHOT_H), g = c.getContext('2d')!;
  const want = SHOT_W / SHOT_H, vw = video.videoWidth, vh = video.videoHeight;
  const sw = Math.min(vw, vh * want), sh = sw / want;
  g.translate(SHOT_W, 0); g.scale(-1, 1);
  g.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, SHOT_W, SHOT_H);
  return c;
}

/** Last Photo of 2026. The camera opens only on a button press and nothing leaves the device. */
export default function Camera() {
  const [shot, setShot] = useState<HTMLCanvasElement | null>(null); // null: the mascot poses
  const [live, setLive] = useState<'off' | 'asking' | 'on'>('off');
  const [refused, setRefused] = useState(false);
  const [pose, setPose] = useState(0);
  const [frame, setFrame] = useState<Frame>('Polaroid');
  const [filter, setFilter] = useState<Filter>('Pixel');
  const [caption, setCaption] = useState('See you, 2026');
  const [withCaption, setWithCaption] = useState(true);
  const [date] = useState(() => dateLabel(new Date()));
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
  useEffect(() => {
    if (live !== 'on') return;
    video.current!.srcObject = stream.current;
    void video.current!.play().catch(() => { /* shown again by the next press */ });
  }, [live]);

  const snap = () => {
    if (!video.current?.videoWidth) return;
    setShot(grab(video.current));
    stop();
    setLive('off');
    play('tick');
  };
  const mascot = () => { stop(); setLive('off'); setShot(null); if (!shot && live === 'off') setPose((pose + 1) % POSES.length) };

  const text = withCaption ? printable(caption).text : '';
  /* The finished photo at `k` pixels per art pixel: the preview and the download are one drawing. */
  const render = useCallback((c: HTMLCanvasElement, k: number) => {
    const picture = blank(SHOT_W, SHOT_H), g = picture.getContext('2d', { willReadFrequently: true })!;
    if (shot) g.drawImage(shot, 0, 0);
    else {
      const him = blank(28, 36);
      drawPreview(him.getContext('2d')!, POSES[pose]);
      drawStage(g, him);
    }
    const data = g.getImageData(0, 0, SHOT_W, SHOT_H);
    applyFilter(data.data, SHOT_W, filter);
    g.putImageData(data, 0, 0);
    const L = LAYOUT[frame];
    c.width = L.w * k; c.height = L.h * k;
    const out = c.getContext('2d')!;
    out.setTransform(k, 0, 0, k, 0, 0);
    drawPhoto(out, picture, frame, text, date);
  }, [shot, pose, filter, frame, text, date]);

  useEffect(() => render(canvas.current!, 4), [render, live]);

  const download = () => {
    const c = blank(1, 1);
    render(c, 8);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = '2026-last-photo.png';
    a.click();
    play('saved');
  };

  return (
    <div className="paper cameraapp">
      <div className="view">
        <canvas ref={canvas} hidden={live === 'on'} role="img" aria-label={'Your photo: ' + (shot ? 'from the camera' : 'the character posing') + (text ? ', captioned ' + text : '')} />
        {live === 'on' && <video ref={video} muted playsInline aria-label="Camera preview" />}
      </div>
      <div className="controls">
        <div className="shoot">
          {live === 'on'
            ? <button className="btn primary" onClick={snap}>Take photo</button>
            : <button className="btn" onClick={open} disabled={live === 'asking'}>{live === 'asking' ? 'Waiting' : shot ? 'Retake' : 'Use camera'}</button>}
          <button className="btn" onClick={mascot}>{shot || live !== 'off' ? 'Use mascot' : 'Change pose'}</button>
        </div>
        <p className="soft note" aria-live="polite">{refused ? 'No camera. Pose the mascot instead.' : 'Nothing is uploaded.'}</p>
        <fieldset>
          <legend className="soft">Frame</legend>
          {FRAMES.map((f) => <button key={f} className="btn" aria-pressed={frame === f} onClick={() => setFrame(f)}>{f}</button>)}
        </fieldset>
        <fieldset>
          <legend className="soft">Filter</legend>
          {FILTERS.map((f) => <button key={f} className="btn" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
        </fieldset>
        <label className="soft" htmlFor="caption">Caption</label>
        <input id="caption" type="text" maxLength={MAX_CAPTION} value={caption} autoComplete="off" onChange={(e) => setCaption(e.target.value)} />
        <button className="btn" aria-pressed={withCaption} onClick={() => setWithCaption(!withCaption)}>{withCaption ? 'Caption on' : 'Caption off'}</button>
        <button className="btn primary" onClick={download}>Download PNG</button>
      </div>
    </div>
  );
}
