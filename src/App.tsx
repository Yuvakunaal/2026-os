import { useCallback, useEffect, useState } from 'react';
import { Boot } from './os/Boot';
import { Desktop } from './os/Desktop';
import { Ending } from './os/ending/Ending';
import { ListView } from './os/list/ListView';
import { play, unlockSound } from './os/sound';
import { Warning } from './os/warning/Warning';
import { useConfig } from './os/useConfig';
import { visitGet, visitSet } from './os/visit';

/** After a notice or page closes, the keyboard is back on the desktop. */
const toDesktop = () => requestAnimationFrame(() => document.querySelector<HTMLElement>('.ic')?.focus({ preventScroll: true }));

export default function App() {
  const config = useConfig();
  const [booting, setBooting] = useState(() => config.cfg.boot && !visitGet('boot'));
  const [warn, setWarn] = useState(() => !visitGet('warn'));
  const [list, setList] = useState(false);
  const [ending, setEnding] = useState<'none' | 'shutdown' | '2027'>('none');

  useEffect(unlockSound, []);

  const booted = useCallback(() => setBooting(false), []);
  const okay = useCallback(() => { play('tick'); visitSet('warn'); setWarn(false); toDesktop() }, []);
  const everything = useCallback(() => { visitSet('warn'); setWarn(false); setList(true) }, []);
  const showList = useCallback(() => setList(true), []);
  const closeList = useCallback(() => { setList(false); toDesktop() }, []);

  const notice = warn && !booting;
  const blocked = booting || notice || list || ending !== 'none';
  const shutdown = useCallback(() => { play('close'); setEnding('shutdown') }, []);
  const dark = useCallback(() => setEnding('2027'), []);

  return (
    <>
      {ending !== '2027' && (
        <div inert={blocked}>
          <Desktop {...config} blocked={blocked} onShowList={showList} onShutdown={shutdown} />
        </div>
      )}
      {notice && <Warning onOkay={okay} onEverything={everything} />}
      {list && <ListView onClose={closeList} />}
      {ending !== 'none' && <Ending onDark={dark} />}
      {booting && <Boot onDone={booted} />}
    </>
  );
}
