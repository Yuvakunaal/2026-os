import { useEffect, useRef } from 'react';
import type { AppName } from '../../engine/icons';
import { Mini, Tile } from '../Pix';
import { useTitleDrag } from '../useTitleDrag';
import { yearEnded } from '../yearEnd';
import './about.css';

type Entry = [name: AppName, what: string];
const GROUPS: [heading: string, apps: Entry[]][] = [
  ['My year', [
    ['Projects', 'What I built, what broke and how I fixed it'],
    ['Skills', 'What I learned in 2026'],
    ['Inbox', 'The big moments, as mail'],
    ['Hobbies', 'Cricket, chess, AI tools and music'],
  ]],
  ['Play around', [
    ['Game', 'A five-level platformer that lies to you'],
    ['Terminal', 'Type help and explore'],
    ['Browser', 'Web pages that only exist in 2026'],
    ['Tasks', 'What is running in my head'],
  ]],
  ['Take something with you', [
    ['Camera', 'The last photo of 2026'],
    ['Notepad', 'Write a note and save it as a PDF'],
    ['Bin', 'What is not coming to 2027'],
    ['Backup', 'Save one memory, then shut down'],
  ]],
];

/** What this site is, for someone who has just arrived. Every line opens its app. */
export function About({ onOpen, onEverything, onClose }: { onOpen(name: AppName): void; onEverything(): void; onClose(): void }) {
  const box = useRef<HTMLDialogElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  const drag = useTitleDrag();
  useEffect(() => {
    const d = box.current!;
    d.showModal();
    done.current!.focus({ preventScroll: true });
    d.querySelector('.paper')!.scrollTop = 0;
    return () => d.close();
  }, []);

  return (
    <dialog ref={box} id="about" className="panel" aria-labelledby="atitle"
      onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => { if (e.target === box.current) onClose() }}>
      <header className="head" {...drag}>
        <span className="ti"><Mini name="os" size={26} /></span><b>About this computer</b>
        <button className="x" aria-label="Close" onClick={onClose}><Mini name="close" size={18} /></button>
      </header>
      <div className="paper">
        <h2 id="atitle">My 2026, as a tiny computer.</h2>
        <p>This is Kunaal's year-end website. Instead of a list, everything I built, learned and enjoyed in 2026
          is inside the apps on this desktop. The person at the bottom lives my day by your clock{yearEnded()
            ? '. The year has ended, and this computer keeps its last day so you can still look around.'
            : ', and at midnight this computer switches off.'}</p>
        {GROUPS.map(([heading, apps]) => (
          <section key={heading}>
            <h3>{heading}</h3>
            <ul>{apps.map(([name, what]) => (
              <li key={name}>
                <button onClick={() => onOpen(name)}>
                  <Tile name={name} size={36} plain />
                  <span><b>{name}</b>{what}</span>
                </button>
              </li>
            ))}</ul>
          </section>
        ))}
        <p className="soft">Press any line to open it. The <b>2026 OS</b> button changes the look, and <b>?</b> lists the keys.
          No login, and what you write stays in your browser.</p>
      </div>
      <footer>
        <button ref={done} className="btn primary" onClick={onClose}>Start exploring</button>
        <button className="btn" onClick={onEverything}>Show everything</button>
      </footer>
    </dialog>
  );
}
