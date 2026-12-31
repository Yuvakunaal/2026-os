import { useSyncExternalStore, type Ref } from 'react';
import type { Slot } from '../engine/scenes/day';
import { Mini } from './Pix';
import { muted, onSound, play, setMuted } from './sound';

interface Props { meter: number; meterMax: number; slot: Slot | null; time: string; customOpen: boolean; menuOpen: boolean; startRef: Ref<HTMLButtonElement>; barRef: Ref<HTMLElement>; onStart(): void; onTime(): void; running: number; overview: boolean; trayRef: Ref<HTMLButtonElement>; onTray(): void }

export function Taskbar({ meter, meterMax, slot, time, customOpen, menuOpen, startRef, barRef, onStart, onTime, running, overview, trayRef, onTray }: Props) {
  // five blocks, one for every fifth of the apps opened; an empty meter still shows the first
  const bars = Math.max(1, Math.ceil(meter / meterMax * 5));
  const off = useSyncExternalStore(onSound, muted);
  return (
    <footer id="bar" ref={barRef}>
      <button ref={startRef} id="start" className="btn primary" aria-expanded={customOpen} onClick={onStart}><Mini name="os" /><span>2026 OS</span></button>
      <div id="now" aria-live="polite">
        <span id="nowicon">{slot && <Mini name={slot[5]} />}</span>
        <b id="nowname">{slot?.[3]}</b>
        <span id="nowline">{slot?.[4]}</span>
      </div>
      <button ref={trayRef} id="tray" className="btn" aria-expanded={overview} aria-label={'Open apps: ' + running} title="Open apps" onClick={onTray}>
        <Mini name="windows" />{running > 0 && <b>{running}</b>}
      </button>
      <div id="meter" role="meter" aria-label="Shutdown meter: apps opened" aria-valuemin={0} aria-valuemax={meterMax} aria-valuenow={meter}
        title={'Shutdown meter: ' + meter + ' of ' + meterMax + ' apps opened'}>
        {Array.from({ length: 5 }, (_, i) => <i key={i} className={i < bars ? 'on' : ''} />)}
      </div>
      <button id="snd" className="btn" aria-label="Sound" aria-pressed={!off} title={off ? 'Sound is off' : 'Sound is on'}
        onClick={() => { setMuted(!off); play('tick') }}><Mini name={off ? 'mute' : 'sound'} /></button>
      <button id="timebtn" className="btn" aria-expanded={menuOpen} aria-label="Choose a time of day" onClick={onTime}><span id="time">{time}</span></button>
    </footer>
  );
}
