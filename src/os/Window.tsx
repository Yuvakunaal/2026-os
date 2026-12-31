import type { CSSProperties, ReactNode, Ref } from 'react';
import { Mini } from './Pix';
import { useTitleDrag } from './useTitleDrag';

interface Props { ref?: Ref<HTMLElement>; open: boolean; title: string; icon: ReactNode; onClose(): void; closeRef?: Ref<HTMLButtonElement>; className?: string; style?: CSSProperties; children: ReactNode }

export function Window({ ref, open, title, icon, onClose, closeRef, className = '', style, children }: Props) {
  const drag = useTitleDrag();
  return (
    <section ref={ref} id="win" tabIndex={-1} className={'panel ' + className} hidden={!open} style={style} role="dialog" aria-labelledby="wtitle">
      <header className="head" {...drag}>
        <span className="ti">{icon}</span>
        <b id="wtitle">{title}</b>
        <button ref={closeRef} className="x" id="wx" aria-label="Close" onClick={onClose}><Mini name="close" size={18} /></button>
      </header>
      {children}
    </section>
  );
}
