import { useEffect, useState } from 'react';
import { NextYear } from './NextYear';
import './ending.css';

/** 2026 switches off, then 2027 starts. */
export function Ending({ onDark }: { onDark(): void }) {
  const [next, setNext] = useState(false);

  useEffect(() => {
    if (next) return;
    const go = () => setNext(true);
    // wait a moment, so the press that shut down does not also skip the goodbye
    const arm = setTimeout(() => { addEventListener('keydown', go); addEventListener('pointerdown', go) }, 900);
    const auto = setTimeout(go, 5200);
    return () => { clearTimeout(arm); clearTimeout(auto); removeEventListener('keydown', go); removeEventListener('pointerdown', go) };
  }, [next]);

  useEffect(() => { if (next) onDark() }, [next, onDark]);

  if (next) return <NextYear />;
  return (
    <div id="shutdown" role="status">
      <p className="safe">It is now safe to leave 2026.</p>
      <span className="cursor" aria-hidden="true" />
      <p className="local">Nothing typed here left your device</p>
    </div>
  );
}
