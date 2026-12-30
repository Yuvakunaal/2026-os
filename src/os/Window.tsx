import type { ReactNode, Ref } from 'react';
import { Mini } from './Pix';
import { useTitleDrag } from './useTitleDrag';

interface Props { ref?: Ref<HTMLElement>; open: boolean; title: string; icon: ReactNode; onClose(): void; closeRef?: Ref<HTMLButtonElement>; children: ReactNode }

export function Window({ ref, open, title, icon, onClose, closeRef, children }: Props) {
  const drag = useTitleDrag();
  return (
    <section ref={ref} id="win" className="panel" hidden={!open} aria-labelledby="wtitle">
      <header className="head" {...drag}>
        <span className="ti">{icon}</span>
        <b id="wtitle">{title}</b>
        <button ref={closeRef} className="x" id="wx" aria-label="Close" onClick={onClose}><Mini name="close" size={18} /></button>
      </header>
      {children}
    </section>
  );
}
