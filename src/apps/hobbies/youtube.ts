/* YouTube's official embedded player. Its script is added only when a song is first pressed. */
export interface YTPlayer {
  playVideo(): void; pauseVideo(): void; loadVideoById(id: string): void; seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number; getDuration(): number; setVolume(v: number): void; mute(): void; unMute(): void; destroy(): void;
}
export interface YTOptions {
  width: string; height: string; host: string; videoId: string; playerVars: Record<string, number>;
  events: { onReady(): void; onStateChange(e: { data: number }): void; onError(): void };
}
type YTGlobal = { Player: new (el: HTMLElement, o: YTOptions) => YTPlayer };
declare global { interface Window { YT?: YTGlobal; onYouTubeIframeAPIReady?: () => void } }

export const ENDED = 0, PLAYING = 1, PAUSED = 2;
export const HOST = 'https://www.youtube-nocookie.com';
export const watchUrl = (id: string) => 'https://www.youtube.com/watch?v=' + id;

let loading: Promise<YTGlobal> | null = null;
export function loadYouTube(): Promise<YTGlobal> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return (loading ??= new Promise((ok, fail) => {
    const script = document.createElement('script');
    const lost = () => { loading = null; script.remove(); fail(new Error('YouTube did not load')) };
    const late = setTimeout(lost, 12000);
    window.onYouTubeIframeAPIReady = () => { clearTimeout(late); ok(window.YT!) };
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => { clearTimeout(late); lost() };
    document.head.append(script);
  }));
}
export const clock = (s: number) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
