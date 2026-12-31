import { useEffect, useRef, useState } from 'react';
import { useAway, useOS } from '../../os/os';
import './game.css';

/** The approved game, in its own page. Closing the window unloads it. */
export default function Game() {
  const os = useOS();
  const frame = useRef<HTMLIFrameElement>(null);
  const act = useRef(os);
  const [level, setLevel] = useState(1);

  useEffect(() => { act.current = os });
  // the game waits while its window cannot be seen
  const away = useAway(), slept = useRef(false);
  useEffect(() => {
    if (!away && !slept.current) return;
    slept.current = away;
    frame.current?.contentWindow?.postMessage({ type: 'os2026', action: away ? 'sleep' : 'wake' }, location.origin);
    if (!away) requestAnimationFrame(() => requestAnimationFrame(() => frame.current?.contentWindow?.focus()));
  }, [away]);
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow || e.data?.type !== 'os2026') return;
      // going elsewhere on the computer leaves full screen first
      if (e.data.action !== 'level' && document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      if (e.data.action === 'milestones') act.current.openApp('Inbox');
      if (e.data.action === 'desktop') act.current.closeApp();
      if (e.data.action === 'level' && [1, 2, 3, 4, 5].includes(e.data.n)) setLevel(e.data.n);
    };
    addEventListener('message', hear);
    return () => removeEventListener('message', hear);
  }, []);

  return (
    <>
      <iframe ref={frame} className="gameframe" title="It Looked Easy, a platform game" src={import.meta.env.BASE_URL + 'game.html'}
        allow="fullscreen" onLoad={() => frame.current?.contentWindow?.focus()} />
      <p className="gamebar"><span>Level {level} of 5</span><span>Skip appears after 3 falls</span></p>
    </>
  );
}
