import { useId, type CSSProperties, type ReactNode, type Ref } from 'react';
import { Mini } from './Pix';
import { useTitleDrag } from './useTitleDrag';

interface Props {
  ref?: Ref<HTMLElement>; open: boolean; max: boolean; title: string; icon: ReactNode; className?: string; style?: CSSProperties; children: ReactNode;
  onClose(): void; onMinimize(): void; onMaximize(): void; closeRef?: Ref<HTMLButtonElement>;
}

/** One app's window. `open` is false while it is minimized: it stays alive, only unseen. */
export function Window({ ref, open, max, title, icon, onClose, onMinimize, onMaximize, closeRef, className = '', style, children }: Props) {
  const drag = useTitleDrag(), label = useId();
  return (
    <section ref={ref} id={open ? 'win' : undefined} tabIndex={-1} className={'panel ' + className + (max ? ' max' : '')} hidden={!open} style={style} role="dialog" aria-labelledby={label}>
      <header className="head" {...drag} onDoubleClick={(e) => { if (!(e.target as Element).closest('button')) onMaximize() }}>
        <span className="ti">{icon}</span>
        <b id={label}>{title}</b>
        <button className="wbtn wmin" aria-label="Minimize" title="Minimize" onClick={onMinimize}><Mini name="min" size={18} /></button>
        <button className="wbtn wmax" aria-label={max ? 'Restore size' : 'Full screen'} title={max ? 'Restore size' : 'Full screen'} aria-pressed={max} onClick={onMaximize}><Mini name={max ? 'restore' : 'max'} size={18} /></button>
        <button ref={closeRef} className="x" id={open ? 'wx' : undefined} aria-label="Close" title="Close" onClick={onClose}><Mini name="close" size={18} /></button>
      </header>
      {children}
    </section>
  );
}
