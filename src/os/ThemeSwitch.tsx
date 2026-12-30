import { Mini } from './Pix';

export function ThemeSwitch({ light, onToggle }: { light: boolean; onToggle(): void }) {
  return (
    <button id="theme" role="switch" aria-label="Light theme" aria-checked={light} onClick={onToggle}>
      <span className="knob"><Mini name={light ? 'sun' : 'moon'} size={18} /></span>
    </button>
  );
}
