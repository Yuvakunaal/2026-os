import { fmt } from '../engine/config';
import { DAY } from '../engine/scenes/day';
import { Mini } from './Pix';

/** null = live local time, otherwise the start minute of a picked part of the day. */
export function TimeMenu({ open, picked, clock, onPick }: { open: boolean; picked: number | null; clock: 12 | 24; onPick(start: number | null): void }) {
  const items = [
    { key: null, icon: 'live' as const, name: 'Right now', range: 'Live' },
    ...DAY.map((d) => ({ key: d[0], icon: d[5], name: d[3], range: fmt(d[0], clock) + ' - ' + fmt(d[1], clock) })),
  ];
  return (
    <nav id="menu" className="panel" hidden={!open} aria-label="Choose a time of day">
      {items.map((i) => (
        <button key={i.name} className={picked === i.key ? 'on' : ''} onClick={() => onPick(i.key)}>
          <Mini name={i.icon} /><b>{i.name}</b><i>{i.range}</i>
        </button>
      ))}
    </nav>
  );
}
