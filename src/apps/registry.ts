import { lazy, type ComponentType } from 'react';
import type { AppName } from '../engine/icons';

/** `View` is loaded the first time its window opens. An entry without one is not built yet. */
export interface App { name: AppName; line: string; chips: string[]; View?: ComponentType }

/** One entry per desktop icon, in icon order. */
export const APPS: App[] = [
  { name: 'Projects', line: 'What I built, what broke, how I fixed it.', chips: ['QueryVerdict', 'AI Interviewer', 'Query Forge'], View: lazy(() => import('./projects/Projects')) },
  { name: 'Skills', line: 'Install what I learned, one skill at a time.', chips: ['SQL', 'Snowflake', 'Python', 'TypeScript'] },
  { name: 'Inbox', line: 'My year as mail. The newest one is unread.', chips: ['Graduation', 'Bug Smash', 'Data Engineer'] },
  { name: 'Game', line: 'It Looked Easy: a tiny platformer that lies to you.', chips: ['3 levels', '4 surprises', '1 door'] },
  { name: 'Terminal', line: 'A shell for the whole computer, not only SQL.', chips: ['help', 'neofetch', 'select', 'theme'] },
  { name: 'Browser', line: 'Netscope: pages that only exist inside 2026.', chips: ['news.2026', 'museum.bugs', 'tiny.joys'] },
  { name: 'Tasks', line: 'What is running in my head right now.', chips: ['Curiosity', 'Overthinking', 'Juice break'] },
  { name: 'Bin', line: 'Not coming with me to 2027.', chips: ['Drag', 'Drop', 'Empty'] },
  { name: 'Camera', line: 'Take the last photo of 2026 and keep it.', chips: ['Frames', 'Filters', 'Captions'] },
  { name: 'Backup', line: 'One disk left. What would you save?', chips: ['One memory', 'One floppy'] },
];
