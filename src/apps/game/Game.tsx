import { useEffect, useRef } from 'react';
import { useOS } from '../../os/os';
import './game.css';

/** The approved game, in its own page. Closing the window unloads it. */
export default function Game() {
  const os = useOS();
  const frame = useRef<HTMLIFrameElement>(null);
  const act = useRef(os);

  useEffect(() => { act.current = os });
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow || e.data?.type !== 'os2026') return;
      if (e.data.action === 'milestones') act.current.openApp('Inbox');
      if (e.data.action === 'desktop') act.current.closeApp();
    };
    addEventListener('message', hear);
    return () => removeEventListener('message', hear);
  }, []);

  return (
    <>
      <iframe ref={frame} className="gameframe" title="It Looked Easy, a platform game" src={import.meta.env.BASE_URL + 'game.html'}
        allow="fullscreen" onLoad={() => frame.current?.contentWindow?.focus()} />
      <p className="gamebar"><span>Level 1</span><span>Skip after 3 falls</span></p>
    </>
  );
}
