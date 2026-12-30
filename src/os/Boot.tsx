import { useEffect, useState } from 'react';
import { KEY } from '../engine/config';
import { Mini } from './Pix';

/** About two seconds, any key or tap skips, once per visit. */
export function Boot() {
  const [state, setState] = useState<'on' | 'out' | 'gone'>('on');

  useEffect(() => {
    try { sessionStorage.setItem(KEY + 'boot', '1') } catch { /* private mode */ }
    let fade = 0;
    const done = () => { removeEventListener('keydown', done); setState('out'); fade = setTimeout(() => setState('gone'), 360) };
    const timer = setTimeout(done, 1700);
    addEventListener('keydown', done);
    document.getElementById('boot')?.addEventListener('pointerdown', done, { once: true });
    return () => { clearTimeout(timer); clearTimeout(fade); removeEventListener('keydown', done) };
  }, []);

  if (state === 'gone') return null;
  return (
    <div id="boot" className={state === 'out' ? 'out' : ''}>
      <Mini name="os" size={96} id="logo" />
      <h1>2026 OS</h1>
      <p>Last day before shutdown</p>
      <div className="load"><i /></div>
      <small>Press any key to skip</small>
    </div>
  );
}
