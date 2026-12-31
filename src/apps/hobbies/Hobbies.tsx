import { useCallback, useState } from 'react';
import { YEAR } from '../../data/year';
import { Disc, Scene } from './Art';
import { Deck } from './Deck';
import './hobbies.css';

export default function Hobbies() {
  const { pastimes, playlists } = YEAR.hobbies;
  const [tab, setTab] = useState<number | null>(null);
  const [now, setNow] = useState<{ list: number; i: number; n: number } | null>(null);
  const [spinning, setSpinning] = useState(false);
  const onPlaying = useCallback((on: boolean) => setSpinning(on), []);
  const put = (list: number, i: number) => setNow((q) => ({ list, i, n: (q?.n ?? 0) + 1 }));
  const shown = tab === null ? null : playlists[tab]!;

  return (
    <div className="paper hobbyapp">
      <nav aria-label="Hobbies and playlists">
        <button aria-pressed={tab === null} onClick={() => setTab(null)}>Hobbies</button>
        {playlists.map((l, i) => <button key={l.name} aria-pressed={tab === i} onClick={() => setTab(i)}>{l.name}</button>)}
      </nav>
      <div className={'split' + (now ? ' playing' : '')}>
        <div className="side">
          {shown === null ? (
            <>
              <ul className="scenes">
                {pastimes.map((h) => (
                  <li key={h.id}><Scene name={h.id} /><h3>{h.title}</h3><p className="soft">{h.line}</p></li>
                ))}
              </ul>
              <h2>Listening to music</h2>
              <ul className="cds">
                {playlists.map((l, i) => (
                  <li key={l.name}>
                    <button onClick={() => setTab(i)}>
                      <Disc color={l.color} spin />
                      <span>{l.name}</span>
                      <small>{l.songs.length} songs</small>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <h2>{shown.title}</h2>
              <ol className="tracks">
                {shown.songs.map((q, i) => {
                  const on = now?.list === tab && now.i === i;
                  return (
                    <li key={q.youtube}>
                      <button aria-current={on} onClick={() => put(tab!, i)}>
                        {on && spinning ? <span className="bars" aria-label="playing"><i /><i /><i /></span> : <span className="num">{i + 1}</span>}
                        <span className="name">{q.title}{q.from && <small>{q.from}</small>}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="soft small">Press a song. It plays in YouTube’s own player, which is loaded only then. The music belongs to its owners.</p>
            </>
          )}
        </div>
        {now && <Deck list={playlists[now.list]!} index={now.i} nonce={now.n} onPick={(i) => put(now.list, i)} onPlaying={onPlaying} onClose={() => setNow(null)} />}
      </div>
    </div>
  );
}
