import { useEffect, useRef, useState } from 'react';
import { YEAR, type Chat, type Memory } from '../../data/year';
import { play } from '../../os/sound';
import { ATTACHMENTS, type Kind } from './attach';

const START = [2, 0, 3, 1];

function Broken({ memory }: { memory: Memory }) {
  const [order, setOrder] = useState(START);
  const [first, setFirst] = useState<number | null>(null);
  const solved = order.every((v, i) => v === i);

  const arrange = (next: number[]) => {
    setOrder(next);
    setFirst(null);
    play(next.every((v, i) => v === i) ? 'unlock' : 'tick');
  };
  const tap = (i: number) => {
    if (first === null) { play('tick'); return setFirst(i) }
    if (first === i) return setFirst(null);
    const next = [...order];
    [next[first], next[i]] = [next[i]!, next[first]!];
    arrange(next);
  };

  return (
    <div className="broken">
      <h2 className="big">{memory.file}</h2>
      <p className="soft">{solved ? 'Repaired.' : 'Is corrupted. Tap two pieces to swap them.'}</p>
      <div className="pieces">
        {order.map((v, i) => (
          <button key={v} className={'p' + v} aria-pressed={first === i} aria-label={'Piece ' + (v + 1) + ', now in place ' + (i + 1)} disabled={solved} onClick={() => tap(i)}>{v + 1}</button>
        ))}
      </div>
      <div className="reveal" aria-live="polite">
        {solved ? memory.lines.map((l) => <p key={l}>{l}</p>) : <p className="soft">The words come back when the pieces are in order.</p>}
      </div>
      {!solved && <button className="btn primary" onClick={() => arrange([0, 1, 2, 3])}>Repair</button>}
    </div>
  );
}

function January({ chat }: { chat: Chat[] }) {
  const [asked, setAsked] = useState<Chat[]>(() => chat.filter((c) => c.shown));
  const log = useRef<HTMLDivElement>(null);
  const left = chat.filter((c) => !asked.includes(c));
  useEffect(() => { log.current!.scrollTop = log.current!.scrollHeight }, [asked]);

  return (
    <div className="january">
      <div className="log" ref={log} role="log" tabIndex={0} aria-label="Chat with January you">
        {asked.map((c) => [
          <p key={c.question} className="them"><span className="vh">January you: </span>{c.question}</p>,
          <p key={c.answer} className="me"><span className="vh">You: </span>{c.answer}</p>,
        ])}
      </div>
      <div className="replies">
        {left.length > 0 && <p className="soft">Pick a reply</p>}
        {left.map((c) => <button key={c.question} className="btn" onClick={() => { play('tick'); setAsked([...asked, c]) }}>{c.question}</button>)}
      </div>
    </div>
  );
}

export function Attachment({ kind, onBack }: { kind: Kind; onBack(): void }) {
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => back.current!.focus(), []);
  return (
    <div className="paper attachment">
      <header>
        <button ref={back} className="btn" onClick={onBack}>Back to mail</button>
        <b>{ATTACHMENTS[kind].title}</b>
      </header>
      {kind === 'memory' ? <Broken memory={YEAR.memories[0]!} /> : <January chat={YEAR.january} />}
    </div>
  );
}
