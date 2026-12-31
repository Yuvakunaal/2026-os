export interface Config {
  theme: 'dark' | 'light'; sky: 'live' | 'morning' | 'day' | 'sunset' | 'night';
  weather: 'clear' | 'rain' | 'snow' | 'petals' | 'fireflies'; room: string; size: number; labels: boolean;
  style: 'tile' | 'plain'; jacket: string; hair: string; pants: string; shoes: string;
  glasses: 'none' | 'black' | 'gold' | 'red'; hat: 'none' | 'cap' | 'beanie' | 'phones';
  pet: 'cat' | 'dog' | 'duck' | 'none'; accent: string; clock: 12 | 24; motion: 'full' | 'calm'; boot: boolean;
  /** the newest mail has been opened */
  mailRead?: boolean;
  /** dragged icon places, as fractions of the art size */
  pos: Record<number, [number, number]>;
}
export const ROOM:Record<string,string|null>={classic:null,rose:'#ff5d8f30',forest:'#2f8a4e38',ocean:'#2f7fd038',sunset:'#ff8a3a30'};
export const JACKET:Record<string,[string,string]>={teal:['#2bb3a3','#1d857d'],coral:['#ff6b6b','#c94a52'],blue:['#4f86c6','#36639a'],violet:['#8a6fc7','#66509b'],gold:['#e0a84e','#b88430'],ink:['#3b4470','#262d50']};
export const HAIR:Record<string,[string,string]>={black:['#241a2e','#4a3554'],brown:['#4a2c1d','#75462c'],auburn:['#7a2f28','#a8493a'],blond:['#b9852f','#e0ae52']};
export const PANTS:Record<string,string>={denim:'#39436b',black:'#22243a',khaki:'#8a7a52',maroon:'#6e2f45'};
export const SHOES:Record<string,string>={red:'#ff6b6b',white:'#e9edf8',yellow:'#ffc23d',green:'#3fb57f'};
export const ACC:Record<string,string>={mint:'#6fd6b5',gold:'#ffd166',coral:'#ff8a8a',sky:'#8fd3e8',violet:'#b9a6ff'};
export const KEY='os2026';
export const DEF:Config={theme:'dark',sky:'live',weather:'clear',room:'classic',size:1,labels:true,style:'tile',jacket:'teal',hair:'black',pants:'denim',shoes:'red',glasses:'none',hat:'none',pet:'cat',accent:'mint',clock:12,motion:'full',boot:true,pos:{}};

export const defaults = (): Config => JSON.parse(JSON.stringify(DEF));
export function loadConfig(): Config {
  const c = defaults();
  try { Object.assign(c, JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? {}) } catch { /* private mode */ }
  return c;
}
export function saveConfig(c: Config) {
  try { localStorage.setItem(KEY, JSON.stringify(c)) } catch { /* private mode */ }
}

export const fmt = (m: number, clock: 12 | 24) => {
  const h = Math.floor(m / 60), mm = String(Math.floor(m % 60)).padStart(2, '0');
  return clock === 24 ? String(h).padStart(2, '0') + ':' + mm : ((h + 11) % 12 + 1) + ':' + mm + (h < 12 ? ' AM' : ' PM');
};
