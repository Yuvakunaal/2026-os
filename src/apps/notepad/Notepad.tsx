import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { drawPreview } from '../../engine/desktop';
import { useAway, useOS } from '../../os/os';
import { play } from '../../os/sound';
import { buildPdf } from './pdf';
import { FONTS, INKS, PAPERS, RULES, SIZES, drawPages, fileName, inkOf, loadNote, packPage, saveNote, words, type Note } from './paper';
import './notepad.css';

const PROMPTS = [
  'One thing 2026 taught me: ', 'The best day of this year was ', 'Someone I want to thank: ', 'In 2027 I will finally ',
  'A small habit to keep: ', 'What I am leaving behind: ', 'Dear me, a year from now, ',
];
const today = () => new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/** Your character, for the corner of the last page. */
function buddy() {
  const c = document.createElement('canvas');
  c.width = 28; c.height = 36;
  drawPreview(c.getContext('2d')!);
  return c;
}

export default function Notepad() {
  const { cfg } = useOS();
  const away = useAway();
  const [note, setNote] = useState(loadNote);
  const [pages, setPages] = useState<string[] | null>(null);
  const [status, setStatus] = useState('');
  const [wipe, setWipe] = useState(false);
  const prompt = useRef(0);
  const box = useRef<HTMLTextAreaElement>(null);

  const set = (patch: Partial<Note>) => setNote((n) => ({ ...n, ...patch }));
  useEffect(() => { const t = setTimeout(() => saveNote(note), 250); return () => clearTimeout(t) }, [note]);
  // nothing is lost if the window or the tab is closed mid-word
  const latest = useRef(note);
  useEffect(() => { latest.current = note }, [note]);
  useEffect(() => {
    const keep = () => saveNote(latest.current);
    addEventListener('pagehide', keep);
    return () => { removeEventListener('pagehide', keep); keep() };
  }, []);

  const render = async () => {
    await Promise.all([document.fonts.load('40px OS2026'), document.fonts.ready]);
    return drawPages(note, today(), cfg && buddy());
  };
  const preview = async () => {
    setPages((await render()).map((c) => c.toDataURL('image/png')));
    play('open');
  };
  const save = async () => {
    setStatus('Making your PDF...');
    try {
      const packed = [];
      for (const page of await render()) packed.push(await packPage(page));
      const url = URL.createObjectURL(new Blob([buildPdf(packed, note.title || 'My note')], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName(note.title);
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setStatus(`Saved ${a.download}: ${packed.length} ${packed.length === 1 ? 'page' : 'pages'}.`);
      play('saved');
    } catch {
      setStatus('This browser could not make the PDF. Try the latest Chrome, Edge, Safari or Firefox.');
    }
  };

  const keys = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); void save() }
    // Escape first leaves the text box; a second one closes the window
    else if (e.key === 'Escape' && (e.target as Element).matches('textarea, input')) {
      e.stopPropagation();
      (e.target as HTMLElement).closest<HTMLElement>('.panel')?.focus();
    } else if (note.clicks && !away && (e.target as Element).matches('textarea') && (e.key.length === 1 || e.key === 'Enter' || e.key === 'Backspace')) play('tick');
  };

  const line = Math.round(SIZES[note.size].screen * 1.7);
  const sheet = {
    '--bg-paper': PAPERS[note.paper].bg, '--rule-line': PAPERS[note.paper].line, '--note-ink': inkOf(note),
    '--line': line + 'px', '--note-size': SIZES[note.size].screen + 'px', '--note-font': FONTS[note.font].family,
  } as CSSProperties;

  const group = <K extends 'rule' | 'paper' | 'font' | 'size' | 'ink'>(label: string, key: K, options: [Note[K], string, string?][]) => (
    <div className="set" role="group" aria-label={label}>
      <span className="soft">{label}</span>
      {options.map(([v, name, colour]) => (
        <button key={v} className={colour ? 'dot' : 'btn'} aria-pressed={note[key] === v} title={name}
          aria-label={colour ? label + ' ' + name : undefined} style={colour ? { background: colour } : undefined}
          onClick={() => set({ [key]: v })}>{colour ? '' : name}</button>
      ))}
    </div>
  );
  const toggle = (label: string, key: 'margin' | 'date' | 'buddy' | 'clicks') => (
    <button className="btn" aria-pressed={note[key]} onClick={() => set({ [key]: !note[key] })}>{label}</button>
  );

  if (pages) return (
    <div className="paper noteapp preview" onKeyDown={keys}>
      <div className="bar">
        <button className="btn" autoFocus onClick={() => setPages(null)}>&lt; Keep writing</button>
        <span className="soft" role="status">{status || `${pages.length} ${pages.length === 1 ? 'page' : 'pages'}`}</span>
        <button className="btn primary" onClick={() => void save()}>Save as PDF</button>
      </div>
      <div className="pages">{pages.map((src, i) => <img key={i} src={src} alt={'Page ' + (i + 1)} />)}</div>
    </div>
  );

  return (
    <div className="paper noteapp" onKeyDown={keys}>
      <div className={`sheet ${note.rule}${note.margin ? ' margin' : ''}`} style={sheet}>
        <input type="text" className="title" aria-label="Title" placeholder="Title" maxLength={60} value={note.title} onChange={(e) => { setStatus(''); set({ title: e.target.value }) }} />
        <textarea ref={box} aria-label="Your note" placeholder="Start typing. It stays in this browser." spellCheck value={note.text}
          onChange={(e) => { setStatus(''); set({ text: e.target.value }) }} />
        <p className="count">{words(note.text)} words, {note.text.length} letters</p>
      </div>
      <div className="tools">
        <div className="bar">
          <button className="btn primary" onClick={() => void save()}>Save as PDF</button>
          <button className="btn" onClick={() => void preview()}>Preview</button>
        </div>
        <p className="soft" role="status">{status}</p>
        {group('Page', 'rule', RULES.map((r) => [r, cap(r)]))}
        {group('Paper', 'paper', Object.entries(PAPERS).map(([k, p]) => [k as Note['paper'], k, p.bg]))}
        {group('Font', 'font', Object.entries(FONTS).map(([k, f]) => [k as Note['font'], f.label]))}
        {group('Size', 'size', [['S', 'Small'], ['M', 'Medium'], ['L', 'Large']])}
        {group('Ink', 'ink', Object.keys(INKS).map((k) => [k as Note['ink'], k, inkOf({ ink: k as Note['ink'], paper: 'cream' })]))}
        <div className="set" role="group" aria-label="Extras">
          <span className="soft">Extras</span>
          {toggle('Margin line', 'margin')}{toggle('Date', 'date')}{toggle('My character', 'buddy')}{toggle('Key clicks', 'clicks')}
        </div>
        <div className="set">
          <button className="btn" onClick={() => {
            const p = PROMPTS[prompt.current++ % PROMPTS.length]!;
            set({ text: note.text + (note.text && !note.text.endsWith('\n') ? '\n' : '') + p });
            requestAnimationFrame(() => { box.current!.focus(); box.current!.setSelectionRange(9e9, 9e9); box.current!.scrollTop = box.current!.scrollHeight });
          }}>Give me a line</button>
          <button className="btn" disabled={!note.text && !note.title} onBlur={() => setWipe(false)}
            onClick={() => { if (wipe) set({ title: '', text: '' }); setWipe(!wipe) }}>{wipe ? 'Press again to erase' : 'New page'}</button>
        </div>
      </div>
    </div>
  );
}
