import { useEffect, useState } from 'react';

interface BatteryManager extends EventTarget { level: number; charging: boolean }
type Power = { level: number; charging: boolean };

/** The real charge of this computer, read in the browser and sent nowhere. Chrome and Edge tell;
    Safari and Firefox do not, and then nothing is shown rather than a made-up number. */
function useBattery() {
  const [power, setPower] = useState<Power | null>(null);
  useEffect(() => {
    let battery: BatteryManager | undefined, gone = false;
    const read = () => setPower({ level: battery!.level, charging: battery!.charging });
    const ask = (navigator as Navigator & { getBattery?(): Promise<BatteryManager> }).getBattery;
    ask?.call(navigator).then((b) => {
      if (gone) return;
      battery = b;
      read();
      b.addEventListener('levelchange', read);
      b.addEventListener('chargingchange', read);
    }, () => {});
    return () => {
      gone = true;
      battery?.removeEventListener('levelchange', read);
      battery?.removeEventListener('chargingchange', read);
    };
  }, []);
  return power;
}

/** Five blocks, one for every fifth of the charge: 0 to 20% is one, 81 to 100% is five. */
export function Battery() {
  const power = useBattery();
  if (!power) return null;
  const percent = Math.round(power.level * 100);
  const blocks = Math.max(1, Math.ceil(percent / 20));
  const words = 'Battery ' + percent + '%' + (power.charging ? ', charging' : '');
  return (
    <div id="battery" role="img" aria-label={words} title={words} className={(power.charging ? 'charging' : '') + (percent <= 20 ? ' low' : '')}>
      <span className="cells">
        {Array.from({ length: 5 }, (_, i) => <i key={i} className={i < blocks ? 'on' : ''} />)}
        {power.charging && <svg viewBox="0 0 5 7" aria-hidden="true"><path d="M2 0h3L3 3h2L1 7l1-3H0z" /></svg>}
      </span>
      <b>{percent}%</b>
    </div>
  );
}
