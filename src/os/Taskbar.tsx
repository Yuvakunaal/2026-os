import { useSyncExternalStore, type Ref } from 'react';
import type { Slot } from '../engine/scenes/day';
import { Battery } from './Battery';
import { Mini } from './Pix';
import { muted, onSound, play, setMuted } from './sound';

interface Props { slot: Slot | null; time: string; customOpen: boolean; menuOpen: boolean; startRef: Ref<HTMLButtonElement>; barRef: Ref<HTMLElement>; onStart(): void; onTime(): void; running: number; overview: boolean; trayRef: Ref<HTMLButtonElement>; onTray(): void }

export function Taskbar({ slot, time, customOpen, menuOpen, startRef, barRef, onStart, onTime, running, overview, trayRef, onTray }: Props) {
  const off = useSyncExternalStore(onSound, muted);
  return (
    <footer id="bar" ref={barRef}>
      <button ref={startRef} id="start" className="btn primary" aria-expanded={customOpen} aria-keyshortcuts="C" title="Customize (press C)" onClick={onStart}><Mini name="os" /><span>2026 OS</span></button>
      <div id="now" aria-live="polite">
        <span id="nowicon">{slot && <Mini name={slot[5]} />}</span>
        <b id="nowname">{slot?.[3]}</b>
        <span id="nowline">{slot?.[4]}</span>
      </div>
      <button ref={trayRef} id="tray" className="btn" aria-expanded={overview} aria-label={'Open apps: ' + running} title="Open apps" onClick={onTray}>
        <Mini name="windows" />{running > 0 && <b>{running}</b>}
      </button>
      <Battery />
      <button id="snd" className="btn" aria-label="Sound" aria-pressed={!off} title={off ? 'Sound is off' : 'Sound is on'}
        onClick={() => { setMuted(!off); play('tick') }}><Mini name={off ? 'mute' : 'sound'} /></button>
      <button id="timebtn" className="btn" aria-expanded={menuOpen} aria-label="Choose a time of day" onClick={onTime}><span id="time">{time}</span></button>
    </footer>
  );
}
