import { useEffect, useRef, useState, type FormEvent } from 'react';
import { reducedMotion } from '../../os/motion';
import { Tile } from '../../os/Pix';
import { play } from '../../os/sound';
import { MAX_ADDED, MAX_NAME, junk, loadAdded, saveAdded } from './files';
import './bin.css';

let emptiedThisVisit = false;

export default function Bin() {
  const [added, setAdded] = useState(loadAdded);
  const [emptied, setEmptied] = useState(emptiedThisVisit);
  const [picked, setPicked] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [crunch, setCrunch] = useState<'no' | 'now' | 'done'>('no');
  const field = useRef<HTMLInputElement>(null);
  const timer = useRef(0);
  const files = junk(added, emptied);
  const file = picked === null ? null : files[picked];

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (adding) field.current!.focus() }, [adding]);

  const empty = () => {
    setPicked(null);
    setAdding(false);
    setCrunch('now');
    play('crunch');
    timer.current = window.setTimeout(() => {
      emptiedThisVisit = true;
      setEmptied(true);
      setAdded([]);
      saveAdded([]);
      setCrunch('done');
    }, reducedMotion() ? 0 : 900);
  };

  const add = (e: FormEvent) => {
    e.preventDefault();
    const clean = name.trim().slice(0, MAX_NAME);
    if (!clean || added.length >= MAX_ADDED) return;
    const next = [...added, clean];
    setAdded(next);
    saveAdded(next);
    setName('');
    setAdding(false);
    setCrunch('no');
  };

  return (
    <div className="paper binapp">
      <h2>Not coming with me to 2027</h2>
      <ul className={crunch === 'now' ? 'falling' : ''}>
        {files.map((f, i) => (
          <li key={i + f.file}>
            <button aria-pressed={picked === i} onClick={() => setPicked(i)}>
              <span className="doc" aria-hidden="true"><i /><i /><i /></span>
              <span>{f.file}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={'bin' + (crunch === 'now' ? ' shake' : '')}>
        <Tile name="Bin" size={96} />
        {crunch !== 'no' && <b aria-hidden="true">Crunch!</b>}
      </div>
      <p className="line" aria-live="polite">
        {file ? file.line : crunch === 'done' ? 'Bin emptied.' : files.length ? 'Tap a file.' : 'Nothing in here yet.'}
      </p>
      {adding ? (
        <form onSubmit={add}>
          <label className="vh" htmlFor="junk">Name of the file to leave behind</label>
          <input ref={field} id="junk" type="text" maxLength={MAX_NAME} value={name} autoComplete="off" placeholder="Doubt.tmp" onChange={(e) => setName(e.target.value)} />
          <button className="btn primary" type="submit" disabled={!name.trim()}>Add</button>
        </form>
      ) : (
        <div className="choices">
          <button className="btn primary" disabled={!files.length || crunch === 'now'} onClick={empty}>Empty bin</button>
          <button className="btn" disabled={added.length >= MAX_ADDED || crunch === 'now'} onClick={() => { setAdding(true); setPicked(null) }}>Add your own</button>
        </div>
      )}
    </div>
  );
}
