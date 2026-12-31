import { useState, type ComponentType, type FormEvent } from 'react';
import { HOME, normalise, PAGES } from './address';
import { Joys, Lost, Museum, News, Sky, Wayback, type PageProps } from './pages';
import './browser.css';

const PAGE: Record<string, ComponentType<PageProps>> = { 'news.2026': News, 'museum.bugs': Museum, 'tiny.joys': Joys, 'sky.tonight': Sky, 'wayback.this': Wayback };

/** The browser: pages that exist only inside this computer. Nothing loads from the internet. */
export default function Browser() {
  const [{ history, at }, setNav] = useState({ history: [HOME], at: 0 });
  const [typed, setTyped] = useState(HOME);
  const address = history[at]!;
  const Page = PAGE[address] ?? Lost;

  const show = (next: number, list = history) => { setNav({ history: list, at: next }); setTyped(list[next]!) };
  const go = (to: string) => {
    if (to === address) return setTyped(to);
    const list = [...history.slice(0, at + 1), to];
    show(list.length - 1, list);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); go(normalise(typed)) };

  return (
    <div className="paper browserapp">
      <div className="tools">
        <button className="btn" aria-label="Back" disabled={at === 0} onClick={() => show(at - 1)}>&lt;</button>
        <button className="btn" aria-label="Forward" disabled={at === history.length - 1} onClick={() => show(at + 1)}>&gt;</button>
        <form onSubmit={submit}>
          <input type="text" aria-label="Address" value={typed} maxLength={40} autoComplete="off" autoCapitalize="off" spellCheck={false}
            enterKeyHint="go" onChange={(e) => setTyped(e.target.value)} onFocus={(e) => e.target.select()} />
        </form>
        <nav aria-label="Bookmarks">
          {PAGES.map(([label, to]) => <button key={to} className="btn" aria-current={to === address ? 'page' : undefined} aria-label={label + ', ' + to} onClick={() => go(to)}>{label}</button>)}
        </nav>
      </div>
      <div className="page" key={address}>
        <Page address={address} go={go} />
      </div>
    </div>
  );
}
