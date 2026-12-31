import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/desktop.css';
import './styles/windows.css';
import App from './App';

// no right-click menu anywhere; a finger in a text box keeps its menu, so a phone can still paste
addEventListener('contextmenu', (e) => {
  if ((e as PointerEvent).pointerType === 'touch' && (e.target as Element).closest('input, textarea')) return;
  e.preventDefault();
}, true);

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
