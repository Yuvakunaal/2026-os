import { useEffect, useRef, useState } from 'react';
import { useOS } from '../../os/os';
import { play } from '../../os/sound';
import { finePointer } from '../../os/motion';
import { COLOURS, DISK_H, DISK_W, drawDisk, printable } from './disk';
import './backup.css';

/* Kept in memory for this visit only; it is never stored or sent. */
let memory = '', chosen = 0;

export default function Backup() {
  const { shutdown } = useOS();
  const [text, setText] = useState(memory);
  const [colour, setColour] = useState(chosen);
  const [saved, setSaved] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const clean = printable(text);

  useEffect(() => { memory = text; chosen = colour }, [text, colour]);
  useEffect(() => { if (finePointer()) input.current!.focus() }, []);

  // one art pixel is a whole number of screen pixels, as large as the space allows
  useEffect(() => {
    const box = stage.current!, c = canvas.current!;
    const draw = () => {
      const dpr = devicePixelRatio || 1;
      const k = Math.max(1, Math.floor(Math.min((box.clientHeight) / DISK_H, (box.clientWidth - (matchMedia('(pointer: coarse)').matches ? 130 : 110)) / DISK_W, 3) * dpr));
      c.width = DISK_W * k; c.height = DISK_H * k;
      c.style.width = c.width / dpr + 'px'; c.style.height = c.height / dpr + 'px';
      drawDisk(c.getContext('2d')!, COLOURS[colour]![1], printable(text).text, k);
    };
    const watch = new ResizeObserver(draw);
    watch.observe(box);
    return () => watch.disconnect();
  }, [text, colour]);

  const download = () => {
    const c = document.createElement('canvas');
    c.width = DISK_W * 8; c.height = DISK_H * 8;
    drawDisk(c.getContext('2d')!, COLOURS[colour]![1], clean.text, 8);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = '2026-backup.png';
    a.click();
    play('saved');
    setSaved(true);
  };

  return (
    <div className="paper backupapp">
      <h2>One disk left.</h2>
      <label htmlFor="memory" className="soft">What would you save from your 2026?</label>
      <input ref={input} id="memory" type="text" maxLength={40} value={text} autoComplete="off" placeholder="One memory"
        aria-describedby="memnote" onChange={(e) => { setText(e.target.value); setSaved(false) }} />
      <p id="memnote" className="soft note" aria-live="polite">
        {clean.dropped ? 'Some characters cannot go on the disk.' : saved ? 'Saved to your downloads.' : ''}
      </p>
      <div className="stage" ref={stage}>
        <canvas ref={canvas} role="img" aria-label={'Floppy disk labelled ' + (clean.text || 'nothing yet') + ', 2026'} />
        <fieldset>
          <legend className="vh">Disk colour</legend>
          {COLOURS.map(([name, hex], i) => (
            <label key={name} style={{ background: hex }}>
              <input type="radio" name="disk" checked={colour === i} onChange={() => setColour(i)} />
              <span className="vh">{name}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="choices">
        <button className="btn primary" onClick={download}>Download disk</button>
        <button className="btn" onClick={shutdown}>Shut down</button>
      </div>
    </div>
  );
}
