import { useEffect, useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent } from 'react';
import type { AppName } from '../engine/icons';
import { Mini, Tile } from './Pix';
import type { Shot } from './snapshot';
import './overview.css';

export interface OpenApp { name: AppName; title: string; shot?: Shot; last: boolean }
interface Props { apps: OpenApp[]; onPick(name: AppName): void; onClose(name: AppName): void; onCloseAll(): void; onDismiss(): void }

/** The picture of one window, scaled to fit its card. */
function Thumb({ shot }: { shot?: Shot }) {
  const box = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = box.current!;
    if (!shot) return;
    const fit = () => {
      const k = Math.min(el.clientWidth / shot.width, el.clientHeight / shot.height);
      node.style.transform = 'translate(-50%,-50%) scale(' + k + ')';
    };
    const node = shot.node;
    el.append(node);
    shot.scrolls.forEach(([e, top, left]) => { e.scrollTop = top; e.scrollLeft = left });
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => { watch.disconnect(); node.remove() };
  }, [shot]);
  return <span className="thumb" ref={box} aria-hidden="true" inert />;
}

/** Every open app as a small live-looking picture, like the app switcher of a desktop computer. */
export function Overview({ apps, onPick, onClose, onCloseAll, onDismiss }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const cards = () => [...root.current!.querySelectorAll<HTMLButtonElement>('.card>.pick')];
  useEffect(() => {
    const list = cards();
    (list[apps.findIndex((a) => a.last)] ?? list[0] ?? root.current!).focus();
  }, [apps.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (e: KeyboardEvent) => {
    const list = cards(), at = list.indexOf(document.activeElement as HTMLButtonElement);
    if (at < 0) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return onClose(apps[at]!.name) }
    const across = list.filter((c) => c.offsetParent && c.getBoundingClientRect().top === list[0]!.getBoundingClientRect().top).length || 1;
    const step = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -across, ArrowDown: across } as Record<string, number>)[e.key];
    if (!step) return;
    e.preventDefault();
    list[Math.max(0, Math.min(list.length - 1, at + step))]!.focus();
  };

  return (
    <div id="overview" ref={root} tabIndex={-1} role="dialog" aria-label="Open apps" onKeyDown={move}
      onClick={(e) => { if (!(e.target as Element).closest('.card,button')) onDismiss() }}>
      <header>
        <h2>Open apps</h2>
        {apps.length > 1 && <button className="btn" onClick={onCloseAll}>Close all</button>}
        <button className="btn primary" onClick={onDismiss}>Done</button>
      </header>
      {apps.length === 0 ? (
        <p className="none"><Mini name="windows" size={72} />Nothing is open. Pick an app from the desktop.</p>
      ) : (
        <ul className={apps.length === 1 ? 'one' : ''}>
          {apps.map((a, i) => (
            <li key={a.name} className={'card' + (a.last ? ' last' : '')} style={{ '--i': i } as CSSProperties}>
              <button className="pick" onClick={() => onPick(a.name)} aria-label={'Open ' + a.title}>
                <Thumb shot={a.shot} />
                <span className="name"><Tile name={a.name} size={30} />{a.title}</span>
              </button>
              <button className="shut" onClick={() => onClose(a.name)} aria-label={'Close ' + a.title}><Mini name="close" size={14} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
