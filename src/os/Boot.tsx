import { useEffect, useState } from 'react';
import { Mini } from './Pix';
import { visitSet } from './visit';

/** About two seconds, any key or tap skips, once per visit. */
export function Boot({ onDone }: { onDone(): void }) {
  const [state, setState] = useState<'on' | 'out' | 'gone'>('on');

  useEffect(() => {
    visitSet('boot');
    let fade = 0;
    const done = () => { if (fade) return; removeEventListener('keydown', done); clearTimeout(timer); setState('out'); fade = setTimeout(() => { setState('gone'); onDone() }, 360) };
    const timer = setTimeout(done, 1700);
    addEventListener('keydown', done);
    document.getElementById('boot')?.addEventListener('pointerdown', done, { once: true });
    return () => { clearTimeout(timer); clearTimeout(fade); removeEventListener('keydown', done) };
  }, [onDone]);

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
