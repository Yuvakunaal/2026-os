import { useEffect, useRef, useState } from 'react';
import type { Playlist } from '../../data/year';
import { useAway } from '../../os/os';
import { muted as osMuted, onSound } from '../../os/sound';
import { Disc } from './Art';
import { ENDED, HOST, PLAYING, clock, loadYouTube, watchUrl, type YTPlayer } from './youtube';

/** A button face drawn in whole pixels on a 9 x 9 grid. */
const FACES = {
  play: 'M2 1h2v1h2v1h1v1h1v1H7v1H6v1H4v1H2z',
  pause: 'M2 1h2v7H2zM5 1h2v7H5z',
  next: 'M1 1h1v1h1v1h1v1h1v1H4v1H3v1H2v1H1zM6 1h2v7H6z',
  prev: 'M8 1H7v1H6v1H5v1H4v1h1v1h1v1h1v1h1zM1 1h2v7H1z',
  sound: 'M0 3h2V2h1V1h1v7H3V7H2V6H0zM6 2h1v5H6zM8 1h1v7H8z',
  mute: 'M0 3h2V2h1V1h1v7H3V7H2V6H0zM5 2h1v1h1v1h1V3h1v1H8v1h1v1H8V5H7v1H6v1H5V6h1V5h1V4H6V3H5z',
  shuffle: 'M0 2h3v1h1v1h1v1h1v1h1V5h1v1h1v1H8v1H7V7H5V6H4V5H3V4H2V3H0zM0 6h2V5h1v2H0zM6 3V2h1V1h1v1h1v1H8v1H7V3z',
  repeat: 'M2 1h4V0h1v1h1v1H7v1H6V2H2v2H1V2h1zM7 5h1v2H7v1H3v1H2V8H1V7h1V6h1v1h4z',
};
const Face = ({ name }: { name: keyof typeof FACES }) => <svg viewBox="0 0 9 9" aria-hidden="true" shapeRendering="crispEdges"><path d={FACES[name]} fill="currentColor" /></svg>;

interface Props { list: Playlist; index: number; nonce: number; onPick(i: number): void; onPlaying(on: boolean): void; onClose(): void }

export function Deck({ list, index, nonce, onPick, onPlaying, onClose }: Props) {
  const song = list.songs[index]!;
  const box = useRef<HTMLDivElement>(null), player = useRef<YTPlayer | null>(null), ready = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [volume, setVolume] = useState(70);
  const [mute, setMute] = useState(osMuted);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'blocked' | 'offline'>('loading');

  // a new song starts from zero (set while rendering, so the old time never flashes)
  const [seen, setSeen] = useState(nonce);
  if (seen !== nonce) {
    setSeen(nonce); setAt(0); setLength(0); setDrag(null);
    setState((q) => q === 'blocked' ? 'ready' : q === 'offline' ? 'loading' : q);
  }

  const step = (by: 1 | -1) => {
    const n = list.songs.length;
    if (shuffle && n > 1) return onPick((index + 1 + Math.floor(Math.random() * (n - 1))) % n);
    onPick((index + by + n) % n);
  };
  // the player calls back long after it was made, so it reads the newest values from here
  const away = useAway();
  const live = useRef({ step, repeat, volume, mute, away, id: song.youtube });
  useEffect(() => { live.current = { step, repeat, volume, mute, away, id: song.youtube } });
  // YouTube only plays where it can be seen: pause while minimized, carry on when back
  const resume = useRef(false);
  useEffect(() => {
    if (!ready.current) return;
    if (away) { resume.current ||= playing; player.current!.pauseVideo() }
    else if (resume.current) { resume.current = false; player.current!.playVideo() }
  }, [away]); // eslint-disable-line react-hooks/exhaustive-deps

  const loudness = () => {
    const p = player.current;
    if (!p || !ready.current) return;
    p.setVolume(live.current.volume);
    if (live.current.mute) p.mute(); else p.unMute();
  };
  useEffect(loudness, [volume, mute]);
  useEffect(() => onSound(() => setMute(osMuted())), []);

  // make the player on the first song, then reuse it
  useEffect(() => {
    if (player.current && ready.current) { player.current.loadVideoById(song.youtube); return }
    if (player.current) return;
    let gone = false;
    loadYouTube().then((YT) => {
      if (gone || player.current || !box.current) return;
      const slot = document.createElement('div');
      box.current.replaceChildren(slot);
      const first = live.current.id;
      player.current = new YT.Player(slot, {
        width: '100%', height: '100%', host: HOST, videoId: first,
        playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: () => { ready.current = true; setState('ready'); loudness(); if (live.current.id !== first) player.current!.loadVideoById(live.current.id); else player.current!.playVideo() },
          onStateChange: (e) => {
            if (e.data === PLAYING && live.current.away) { resume.current = true; player.current!.pauseVideo(); return }
            setPlaying(e.data === PLAYING);
            if (e.data === PLAYING) setState('ready');
            if (e.data === ENDED) { if (live.current.repeat) { player.current!.seekTo(0, true); player.current!.playVideo() } else live.current.step(1) }
          },
          onError: () => { setPlaying(false); setState('blocked') },
        },
      });
    }).catch(() => { if (!gone) setState('offline') });
    return () => { gone = true };
  }, [song.youtube, nonce]);

  useEffect(() => () => { ready.current = false; player.current?.destroy(); player.current = null }, []);
  useEffect(() => { onPlaying(playing) }, [playing, onPlaying]);
  useEffect(() => () => onPlaying(false), [onPlaying]);
  useEffect(() => {
    const id = setInterval(() => {
      if (!ready.current || !player.current) return;
      setAt(player.current.getCurrentTime() || 0);
      setLength(player.current.getDuration() || 0);
    }, 300);
    return () => clearInterval(id);
  }, []);

  const toggle = () => { if (!ready.current) return; if (playing) player.current!.pauseVideo(); else player.current!.playVideo() };
  const seek = (v: number, done: boolean) => {
    if (!ready.current) return;
    setDrag(done ? null : v);
    if (done) setAt(v);
    player.current!.seekTo(v, done);
  };
  const here = drag ?? at;

  return (
    <section className="deck" aria-label="Music player">
      <button className="shut" onClick={onClose} aria-label="Stop the music and close the player">×</button>
      <div className="now">
        <Disc color={list.color} spin={playing} />
        <p aria-live="polite">
          <b>{song.title}</b>
          <span>{song.from ?? list.name}</span>
        </p>
      </div>
      <div className="screen"><div ref={box} />
        {state !== 'ready' && <p>{state === 'loading' ? 'Putting the disc in...' : state === 'blocked' ? 'This one will not play here.' : 'YouTube could not be reached.'}</p>}
      </div>
      <div className="seek">
        <span>{clock(here)}</span>
        <input type="range" aria-label="Position in the song" aria-valuetext={clock(here) + ' of ' + clock(length)} min={0} max={Math.max(1, Math.floor(length))} value={Math.floor(here)} disabled={!length}
          onChange={(e) => seek(+e.target.value, false)} onPointerUp={(e) => seek(+e.currentTarget.value, true)} onKeyUp={(e) => seek(+e.currentTarget.value, true)} />
        <span>{clock(length)}</span>
      </div>
      <div className="keys">
        <button className="btn" aria-label="Shuffle" aria-pressed={shuffle} onClick={() => setShuffle(!shuffle)}><Face name="shuffle" /></button>
        <button className="btn" aria-label="Previous song" onClick={() => step(-1)}><Face name="prev" /></button>
        <button className="btn primary big" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}><Face name={playing ? 'pause' : 'play'} /></button>
        <button className="btn" aria-label="Next song" onClick={() => step(1)}><Face name="next" /></button>
        <button className="btn" aria-label="Repeat this song" aria-pressed={repeat} onClick={() => setRepeat(!repeat)}><Face name="repeat" /></button>
      </div>
      <div className="vol">
        <button className="btn" aria-label="Mute" aria-pressed={mute} onClick={() => setMute(!mute)}><Face name={mute ? 'mute' : 'sound'} /></button>
        <input type="range" aria-label="Volume" min={0} max={100} value={volume} onChange={(e) => { setVolume(+e.target.value); setMute(false) }} />
        <a href={watchUrl(song.youtube)} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
      </div>
    </section>
  );
}
