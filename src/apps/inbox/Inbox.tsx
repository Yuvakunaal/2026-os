import { useEffect, useRef, useState } from 'react';
import { YEAR } from '../../data/year';
import { useOS } from '../../os/os';
import './inbox.css';

const mail = YEAR.mail;
const newest = mail.length - 1;

/** The year as mail. The newest one is selected, and unread until it is opened. */
export default function Inbox() {
  const { cfg, update } = useOS();
  const [picked, setPicked] = useState(newest);
  const list = useRef<HTMLUListElement>(null);
  const m = mail[picked];
  useEffect(() => { list.current!.scrollTop = list.current!.scrollHeight }, []);

  const read = (i: number) => {
    setPicked(i);
    if (i === newest && !cfg.mailRead) update({ mailRead: true });
  };

  return (
    <div className="paper inboxapp">
      <ul ref={list} aria-label="Mail">
        {mail.map((x, i) => {
          const unread = i === newest && !cfg.mailRead;
          return (
            <li key={x.subject}>
              <button aria-current={i === picked} className={unread ? 'unread' : ''} onClick={() => read(i)}
                aria-label={(unread ? 'Unread. ' : '') + x.from + ': ' + x.subject + ', ' + x.when}>
                <i aria-hidden="true" /><span className="from">{x.from}</span><span className="subject">{x.subject}</span><span className="when">{x.when}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {m && (
        <article aria-live="polite">
          <p className="soft">From: {m.from}</p>
          <h2 className="big">{m.subject}</h2>
          {m.body && <p>{m.body}</p>}
          {m.links && <p className="links">{m.links.map((l) => <a key={l.url} className="btn" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</p>}
        </article>
      )}
    </div>
  );
}
