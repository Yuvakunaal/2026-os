import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ACC, HAIR, JACKET, PANTS, ROOM, SHOES, defaults, type Config } from '../engine/config';
import { drawPreview } from '../engine/desktop';
import { Mini } from './Pix';
import { useTitleDrag } from './useTitleDrag';
import type { ConfigStore } from './useConfig';

type Value = string | number | boolean;
type Option = [value: Value, label: string, colour?: string];
type Group = [label: string, key: keyof Config, options: Option[]];

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
const list = (...a: string[]): Option[] => a.map((v) => [v, cap(v)]);
const swatches = (o: Record<string, string | [string, string]>): Option[] => Object.entries(o).map(([k, v]) => [k, k, Array.isArray(v) ? v[0] : v]);

const TABS: [string, Group[]][] = [
  ['Look', [['Theme', 'theme', list('dark', 'light')], ['Sky', 'sky', list('live', 'morning', 'day', 'sunset', 'night')], ['Weather', 'weather', list('clear', 'rain', 'snow', 'petals', 'fireflies')], ['Room colour', 'room', list(...Object.keys(ROOM))], ['Accent', 'accent', swatches(ACC)]]],
  ['Me', [['Jacket', 'jacket', swatches(JACKET)], ['Hair', 'hair', swatches(HAIR)], ['Trousers', 'pants', swatches(PANTS)], ['Shoes', 'shoes', swatches(SHOES)], ['Glasses', 'glasses', list('none', 'black', 'gold', 'red')], ['On my head', 'hat', [['none', 'Nothing'], ['cap', 'Cap'], ['beanie', 'Beanie'], ['phones', 'Headphones']]], ['Buddy', 'pet', [['cat', 'Cat'], ['dog', 'Dog'], ['duck', 'Duck'], ['none', 'No one']]]]],
  ['Desktop', [['Icon size', 'size', [[.8, 'Small'], [1, 'Medium'], [1.25, 'Large']]], ['Icon style', 'style', [['tile', 'Tiles'], ['plain', 'Plain']]], ['Icon names', 'labels', [[true, 'Show'], [false, 'Hide']]], ['Clock', 'clock', [[12, '12 hour'], [24, '24 hour']]], ['Animation', 'motion', [['full', 'Lively'], ['calm', 'Calm']]], ['Start-up screen', 'boot', [[true, 'On'], [false, 'Off']]]]],
];

export function Customize({ open, onClose, onShowList, onShortcuts, cfg, update }: Pick<ConfigStore, 'cfg' | 'update'> & { open: boolean; onClose(): void; onShowList(): void; onShortcuts(): void }) {
  const [tab, setTab] = useState(0);
  const me = useRef<HTMLCanvasElement>(null);
  const pages = useRef<HTMLDivElement>(null);
  const drag = useTitleDrag();
  const [sure, setSure] = useState(false);
  if (sure && !open) setSure(false);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose });
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!(e.target as Element).closest('#custom, #start, #theme')) close.current() };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  useLayoutEffect(() => { drawPreview(me.current!.getContext('2d')!) }, [cfg, open]);
  useLayoutEffect(() => { pages.current!.scrollTop = 0 }, [tab]);

  const surprise = () => {
    const patch: Record<string, Value> = {};
    TABS.slice(0, 2).forEach(([, groups]) => groups.forEach(([, k, options]) => {
      if (k !== 'theme' && k !== 'sky') patch[k] = options[Math.floor(Math.random() * options.length)]![0];
    }));
    update(patch as Partial<Config>);
  };

  return (
    <section id="custom" className="panel" hidden={!open} aria-label="Customize">
      <header className="head" {...drag}>
        <span className="ti"><Mini name="os" size={26} /></span><b>Customize</b>
        <button className="x" id="cx" aria-label="Close" onClick={onClose}><Mini name="close" size={18} /></button>
      </header>
      <nav id="tabs" role="tablist">
        {TABS.map(([name], i) => <button key={name} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>{name}</button>)}
      </nav>
      <div id="pages" ref={pages}>
        {TABS.map(([name, groups], i) => (
          <div key={name} hidden={tab !== i}>
            {name === 'Me' && <canvas ref={me} id="me" width={28} height={36} aria-label="Preview of my character" />}
            {groups.map(([label, k, options]) => (
              <div className="row" key={k}>
                <span>{label}</span>
                {options.map(([v, l, colour]) => {
                  const on = String(cfg[k]) === String(v);
                  return (
                    <button key={String(v)} className={(colour ? 'sw' : 'btn opt') + (on ? ' on' : '')} aria-pressed={on}
                      style={colour ? { background: colour } : undefined} aria-label={colour ? label + ' ' + l : undefined} title={colour ? cap(l) : undefined}
                      onClick={() => update({ [k]: v })}>{colour ? '' : l}</button>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
      <footer>
        <button id="surprise" className="btn" onClick={surprise}>Surprise me</button>
        <button id="tidy" className="btn" onClick={() => update({ pos: {} })}>Tidy icons</button>
        <button id="reset" className="btn ghost" onClick={() => { if (sure) update(defaults()); setSure(!sure) }} onBlur={() => setSure(false)}>{sure ? 'Press again to reset' : 'Reset all'}</button>
        <button id="shortcuts" className="btn ghost" onClick={onShortcuts}>Shortcuts (?)</button>
        <button id="everything" className="btn ghost" onClick={onShowList}>Show everything</button>
      </footer>
    </section>
  );
}
