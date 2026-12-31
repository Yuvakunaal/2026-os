import { useEffect, useRef, useState } from 'react';
import { YEAR } from '../../data/year';
import './list.css';

const out = { target: '_blank', rel: 'noopener noreferrer' };

/** Everything on one plain scrolling page, so nothing has to be played to be read. */
export function ListView({ onClose }: { onClose(): void }) {
  const [plain, setPlain] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    page.current!.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [onClose]);
  const { owner, projects, mail, skills, hobbies } = YEAR;
  const learned = skills.filter((s) => s.done !== false);

  return (
    <div id="list" className={'paper' + (plain ? ' plain' : '')} role="dialog" aria-modal="true" aria-labelledby="ltitle">
      <header>
        <b>2026 OS</b>
        <button className="btn" aria-pressed={plain} onClick={() => setPlain(!plain)}>Plain font</button>
        <button className="btn primary" onClick={onClose}>Back to desktop</button>
      </header>
      <div className="page" ref={page} tabIndex={0}>
        <article>
          <h1 id="ltitle">{owner.name}: my 2026</h1>
          <p className="soft">{owner.role}</p>
          <p className="row-links">{owner.links.map((l) => <a key={l.url} href={l.url} {...out}>{l.label}</a>)}</p>

          <h2>Projects</h2>
          {projects.map((p) => (
            <section key={p.name}>
              <h3>{p.name}</h3>
              {p.summary && <p>{p.summary}</p>}
              <p className="soft">{p.stack.join(', ')}{p.note ? '. ' + p.note : ''}</p>
              {p.broke && <p><strong>What broke:</strong> {p.broke}</p>}
              {p.fixed && <p><strong>How I fixed it:</strong> {p.fixed}</p>}
              {p.numbers.length > 0 && <p>{p.numbers.map((n) => n.value + ' ' + n.label.toLowerCase()).join(', ')}</p>}
              <p className="row-links">{p.links.map((l) => <a key={l.url} href={l.url} {...out}>{l.label}</a>)}</p>
            </section>
          ))}

          <h2>Experience</h2>
          {mail.map((m) => (
            <section key={m.subject}>
              <h3>{m.when}: {m.subject}</h3>
              <p className="soft">{m.from}</p>
              {m.body && <p>{m.body}</p>}
              {m.links && <p className="row-links">{m.links.map((l) => <a key={l.url} href={l.url} {...out}>{l.label}</a>)}</p>}
            </section>
          ))}

          <h2>Hobbies</h2>
          <ul>{hobbies.pastimes.map((h) => <li key={h.id}>{h.title}</li>)}</ul>
          {hobbies.playlists.map((l) => (
            <section key={l.name}>
              <h3>{l.title}</h3>
              <ul>{l.songs.map((q) => <li key={q.youtube}><a href={'https://www.youtube.com/watch?v=' + q.youtube} {...out}>{q.title}</a>{q.from ? ' (' + q.from + ')' : ''}</li>)}</ul>
            </section>
          ))}

          {learned.length > 0 && <><h2>Skills</h2><ul className="skills">{learned.map((s) => <li key={s.name}>{s.name}</li>)}</ul></>}
        </article>
      </div>
    </div>
  );
}
