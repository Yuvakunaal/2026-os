import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { drawPreview } from '../../engine/desktop';
import { finePointer } from '../../os/motion';
import { useOS } from '../../os/os';
import { complete, run, type Effect, type Out } from './commands';
import './terminal.css';

type Line = { id: number; cmd: string } | { id: number; out: Out };
let nextId = 0;
const history: string[] = [];

function Mascot() {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => drawPreview(c.current!.getContext('2d')!), []);
  return <canvas ref={c} width={28} height={36} aria-hidden="true" />;
}

function Output({ out }: { out: Out }) {
  switch (out.kind) {
    case 'text': return <p className={out.tone}>{out.text}</p>;
    case 'table': return ( // the pixel font is not fixed width, so columns need a real table
      <table className={out.head.length ? 'ruled' : ''}>
        {out.head.length > 0 && <thead><tr>{out.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>}
        <tbody>{out.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    );
    case 'links': return <p>{out.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</p>;
    case 'neofetch': return <div className="fetch"><Mascot /><dl>{out.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>;
    case 'matrix': return <pre className="matrix" aria-label="Green digits raining">{out.rows.map((r, i) => <span key={i} style={{ animationDelay: i * 120 + 'ms' }}>{r + '\n'}</span>)}</pre>;
  }
}

export default function Terminal() {
  const os = useOS();
  const [lines, setLines] = useState<Line[]>(() => [{ id: nextId++, out: { kind: 'text', text: '2026 OS shell. Type help.', tone: 'ok' } }]);
  const [value, setValue] = useState('');
  const [back, setBack] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLDivElement>(null);

  useEffect(() => { if (finePointer()) input.current!.focus() }, []);
  // show the newest command from its first line
  useEffect(() => {
    const box = screen.current!, cmd = last.current;
    box.scrollTop = cmd ? Math.min(cmd.offsetTop - 8, box.scrollHeight - box.clientHeight) : 0;
  }, [lines]);

  const apply = (e: Effect) => {
    if (e.do === 'open') os.openApp((e.app[0]!.toUpperCase() + e.app.slice(1)) as Parameters<typeof os.openApp>[0]);
    if (e.do === 'theme') os.update({ theme: e.theme === 'toggle' ? (os.cfg.theme === 'dark' ? 'light' : 'dark') : e.theme });
    if (e.do === 'time') os.setTime(e.minutes);
    if (e.do === 'list') os.showList();
  };

  const submit = (command: string) => {
    const cmd = command.trim();
    setValue('');
    setBack(0);
    if (!cmd) return;
    history.push(cmd);
    const result = run(cmd);
    if (result.effect?.do === 'clear') return setLines([]);
    setLines((l) => [...l.slice(-60), { id: nextId++, cmd }, ...result.out.map((out) => ({ id: nextId++, out }))]);
    if (result.effect) apply(result.effect);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab' && !e.shiftKey) {
      const done = complete(value);
      if (done !== value) { e.preventDefault(); setValue(done) }
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const n = Math.max(0, Math.min(history.length, back + (e.key === 'ArrowUp' ? 1 : -1)));
      setBack(n);
      setValue(n ? history[history.length - n]! : '');
    }
  };

  const lastCmd = lines.reduce((found, l) => ('cmd' in l ? l.id : found), -1);

  return (
    <div className="term" onClick={(e) => { if (finePointer() && !getSelection()?.toString() && !(e.target as Element).closest('a,button,pre')) input.current!.focus() }}>
      <div className="screen" ref={screen}>
        <div role="log" aria-live="polite">
          {lines.map((l) => ('cmd' in l
            ? <div key={l.id} className="cmd" ref={l.id === lastCmd ? last : undefined}>{'> ' + l.cmd}</div>
            : <Output key={l.id} out={l.out} />))}
        </div>
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); submit(value) }}>
          <span aria-hidden="true">&gt;</span>
          <input ref={input} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKey} aria-label="Command"
            autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} maxLength={80} enterKeyHint="go" />
        </form>
      </div>
      <div className="chips">
        {([['Help', 'help'], ['Ls', 'ls'], ['SQL', 'SELECT * FROM milestones;'], ['Theme', 'theme']] as const).map(([label, cmd]) => (
          <button key={label} className="btn" onClick={() => submit(cmd)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
