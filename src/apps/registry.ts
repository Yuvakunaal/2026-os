import { lazy, type ComponentType } from 'react';
import type { AppName } from '../engine/icons';

/** `View` is loaded the first time its window opens. An entry without one is not built yet.
    `title` is the window's title bar; `w` and `h` are its size in text sizes (em). */
export interface App { name: AppName; title?: string; w?: number; h?: number; line: string; chips: string[]; View?: ComponentType }

/** One entry per desktop icon, in icon order. */
export const APPS: App[] = [
  { name: 'Projects', line: 'What I built, what broke, how I fixed it.', chips: ['QueryVerdict', 'AI Interviewer', 'Queryathan'], View: lazy(() => import('./projects/Projects')) },
  { name: 'Skills', title: 'Skill installer', w: 31.5, h: 26, line: 'Install what I learned, one skill at a time.', chips: ['SQL', 'Snowflake', 'Python', 'TypeScript'], View: lazy(() => import('./skills/Skills')) },
  { name: 'Inbox', w: 37, h: 28, line: 'My year as mail. The newest one is unread.', chips: ['Graduation', 'Bug Smash', 'Data Engineer'], View: lazy(() => import('./inbox/Inbox')) },
  { name: 'Game', title: 'Game: It looked easy', w: 48, h: 34, line: 'It Looked Easy: a tiny platformer that lies to you.', chips: ['5 levels', '4 surprises', '1 door'], View: lazy(() => import('./game/Game')) },
  { name: 'Terminal', w: 41, h: 30, line: 'A shell for the whole computer, not only SQL.', chips: ['help', 'neofetch', 'select', 'theme'], View: lazy(() => import('./terminal/Terminal')) },
  { name: 'Browser', w: 41, h: 32, line: 'Pages that only exist inside 2026.', chips: ['news.2026', 'museum.bugs', 'tiny.joys'], View: lazy(() => import('./browser/Browser')) },
  { name: 'Tasks', title: 'Task manager', w: 36, h: 28, line: 'What is running in my head right now.', chips: ['Curiosity', 'Overthinking', 'Juice break'], View: lazy(() => import('./tasks/Tasks')) },
  { name: 'Bin', title: 'Recycle bin', w: 34, h: 27, line: 'Not coming with me to 2027.', chips: ['Drag', 'Drop', 'Empty'], View: lazy(() => import('./bin/Bin')) },
  { name: 'Camera', title: 'Camera: last photo of 2026', w: 46, h: 33, line: 'Take the last photo of 2026 and keep it.', chips: ['Frames', 'Filters', 'Captions'], View: lazy(() => import('./camera/Camera')) },
  { name: 'Backup', w: 30, h: 28, line: 'One disk left. What would you save?', chips: ['One memory', 'One floppy'], View: lazy(() => import('./backup/Backup')) },
  { name: 'Hobbies', w: 46, h: 33, line: 'What I do when the laptop is not asking for anything.', chips: ['Cricket', 'Chess', 'Phonk'], View: lazy(() => import('./hobbies/Hobbies')) },
  { name: 'Notepad', w: 56, h: 38, line: 'Write something down and keep it as a PDF.', chips: ['Ruled', 'Fonts', 'PDF'], View: lazy(() => import('./notepad/Notepad')) },
];
