import { useEffect, useRef } from 'react';
import { Mini } from '../Pix';
import { useTitleDrag } from '../useTitleDrag';
import { yearEnded } from '../yearEnd';
import './warning.css';

/** Shown once per visit, after the start-up screen. */
export function Warning({ onOkay, onEverything }: { onOkay(): void; onEverything(): void }) {
  const okay = useRef<HTMLButtonElement>(null);
  const drag = useTitleDrag();
  useEffect(() => {
    okay.current!.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onOkay() };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [onOkay]);

  return (
    <div className="modal">
      <section id="notice" className="panel" role="alertdialog" aria-modal="true" aria-labelledby="ntitle" aria-describedby="ntext">
        <header className="head" {...drag}>
          <span className="ti"><Mini name="os" size={26} /></span><b>System notice</b>
          <button className="x" aria-label="Close" onClick={onOkay}><Mini name="close" size={18} /></button>
        </header>
        <div className="paper">
          {yearEnded()
            ? <h2 id="ntitle">You are revisiting<em>31 December 2026.</em></h2>
            : <h2 id="ntitle">2026 shuts down<em>At midnight.</em></h2>}
          <p id="ntext" className="soft">Back up what matters.</p>
          <div className="choices">
            <button ref={okay} className="btn primary" onClick={onOkay}>Okay</button>
            <button className="btn" onClick={onEverything}>Show everything</button>
          </div>
        </div>
      </section>
    </div>
  );
}
