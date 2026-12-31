import { useEffect, useRef, useState } from 'react';
import { YEAR } from '../../data/year';
import { reducedMotion } from '../../os/motion';
import { play } from '../../os/sound';
import './skills.css';

const skills = YEAR.skills;
const comparable = skills.some((s) => s.january || s.now);
let installedThisVisit = false;

/** Bars fill one after another, about 250 ms each. */
export default function Skills() {
  const [count, setCount] = useState(() => (installedThisVisit || reducedMotion() ? skills.length : 0));
  const [picked, setPicked] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const follow = useRef(true);

  useEffect(() => {
    if (count >= skills.length) { installedThisVisit = true; return }
    // keep the bar being filled on screen until the visitor scrolls for themselves
    const box = list.current!, row = box.children[count] as HTMLElement;
    if (follow.current) {
      const below = row.offsetTop + row.offsetHeight - box.offsetTop - box.clientHeight;
      if (below > box.scrollTop) box.scrollTop = below;
    }
    const t = setTimeout(() => { if (skills[count]!.done !== false) play('tick'); setCount(count + 1) }, 250);
    return () => clearTimeout(t);
  }, [count]);

  const leave = () => { follow.current = false };
  const p = picked === null ? null : skills[picked]!;

  return (
    <div className="paper skillapp">
      <h2 className="big">What I learned in 2026</h2>
      <ul ref={list} onWheel={leave} onTouchStart={leave} onPointerDown={leave} onKeyDown={leave} tabIndex={0} aria-label="Installed skills">
        {skills.map((s, i) => {
          const state = s.done === false ? 'off' : i < count ? 'done' : i === count ? 'filling' : 'waiting';
          const row = (
            <>
              <span className="name">{s.name}</span>
              <span className={'bar ' + state} aria-hidden="true"><i /></span>
              <span className="state">{state === 'done' ? 'Done' : state === 'off' ? '' : '...'}</span>
            </>
          );
          return (
            <li key={s.name}>
              {s.january || s.now ? <button aria-pressed={picked === i} onClick={() => setPicked(picked === i ? null : i)}>{row}</button> : <div>{row}</div>}
            </li>
          );
        })}
        {YEAR.certificates.length > 0 && <li className="certs"><h3>Certificates and practice</h3>{YEAR.certificates.map((c) => <p key={c}>{c}</p>)}</li>}
      </ul>
      {comparable && (
        <div className="compare" aria-live="polite">
          {p ? <>{p.january && <p><span className="soft">January:</span> {p.january}</p>}{p.now && <p><span className="soft">Now:</span> {p.now}</p>}</>
            : <p>Tap a skill: January me vs now me</p>}
        </div>
      )}
    </div>
  );
}
