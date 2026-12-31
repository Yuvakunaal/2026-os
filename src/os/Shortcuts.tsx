import { useEffect, useRef } from 'react';
import { APPS } from '../apps/registry';
import { Mini } from './Pix';
import { useTitleDrag } from './useTitleDrag';
import { APP_KEYS, CONTROL_KEYS } from './keys';

export function Shortcuts({ onClose }: { onClose(): void }) {
  const x = useRef<HTMLButtonElement>(null);
  const drag = useTitleDrag();
  useEffect(() => { x.current!.focus() }, []);
  return (
    <section id="keys" className="panel" role="dialog" aria-label="Keyboard shortcuts">
      <header className="head" {...drag}>
        <span className="ti"><Mini name="os" size={26} /></span><b>Keyboard shortcuts</b>
        <button ref={x} className="x" aria-label="Close" onClick={onClose}><Mini name="close" size={18} /></button>
      </header>
      <div className="lists">
        <dl><dt>Open</dt>{APPS.map((a) => <dd key={a.name}><kbd>{APP_KEYS[a.name]}</kbd>{a.name}</dd>)}</dl>
        <dl><dt>Controls</dt>{CONTROL_KEYS.map(([k, d]) => <dd key={k}><kbd>{k}</kbd>{d}</dd>)}</dl>
      </div>
      <p>Letters are off while you type, and while the game is on screen.</p>
    </section>
  );
}
