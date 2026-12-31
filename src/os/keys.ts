import type { AppName } from '../engine/icons';

/** One letter opens each app. */
export const APP_KEYS: Record<AppName, string> = {
  Projects: 'P', Skills: 'S', Inbox: 'I', Game: 'G', Terminal: 'T', Browser: 'B',
  Tasks: 'K', Bin: 'R', Camera: 'F', Backup: 'U', Hobbies: 'H', Notepad: 'N',
};
/** Everything else, in the order the help panel lists it. */
export const CONTROL_KEYS: [key: string, does: string][] = [
  ['A', 'About this website'], ['C', 'Customize'], ['D', 'Day or night'], ['L', 'Clock and scenes'], ['M', 'Sound on or off'],
  ['O', 'Open apps view'], ['E', 'Show everything'], [']', 'Next window'], ['[', 'Previous window'],
  ['-', 'Minimize window'], ['=', 'Full screen or restore'], ['Esc', 'Close window'], ['?', 'This list'],
];
