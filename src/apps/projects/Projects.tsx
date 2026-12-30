import { useEffect, useRef, useState } from 'react';
import { YEAR } from '../../data/year';
import './projects.css';

/** List on the left, details on the right. Phones show one at a time, list first. */
export default function Projects() {
  const [picked, setPicked] = useState(0);
  const [reading, setReading] = useState(false);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const back = useRef<HTMLButtonElement>(null);
  const detail = useRef<HTMLElement>(null);
  const was = useRef(false);
  const p = YEAR.projects[picked]!;

  // on phones the other half is hidden, so focus follows the one on screen
  useEffect(() => {
    if (was.current === reading) return;
    was.current = reading;
    (reading ? back.current : rows.current[picked])?.focus();
  }, [reading, picked]);
  useEffect(() => { detail.current!.scrollTop = 0 }, [picked, reading]);

  return (
    <div className={'paper projects' + (reading ? ' reading' : '')}>
      <ul className="plist">
        {YEAR.projects.map((q, i) => (
          <li key={q.name}>
            <button ref={(el) => { rows.current[i] = el }} aria-current={i === picked} onClick={() => { setPicked(i); setReading(true) }}>{q.short}</button>
          </li>
        ))}
      </ul>
      <article className="pdetail" ref={detail} aria-label={p.name} tabIndex={-1}>
        <button ref={back} className="btn pback" onClick={() => setReading(false)}>&lt; Back</button>
        <h2 className={p.name.length > 14 ? 'long' : ''}>{p.name}</h2>
        {p.summary && <p className="soft">{p.summary}</p>}
        <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        {p.note && <p className="soft">{p.note}</p>}
        {(p.broke || p.fixed) && (
          <div className="block">
            {p.broke && <><h3 className="broke">What broke</h3><p>{p.broke}</p></>}
            {p.fixed && <><h3 className="fixed">How I fixed it</h3><p>{p.fixed}</p></>}
          </div>
        )}
        {p.numbers.length > 0 && (
          <dl className="block stats">
            {p.numbers.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.value}</dd></div>)}
          </dl>
        )}
        <div className="links">
          {p.links.map((l) => <a key={l.url} className="btn primary" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
        </div>
      </article>
    </div>
  );
}
