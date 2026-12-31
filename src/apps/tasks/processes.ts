import { YEAR } from '../../data/year';
import type { Slot } from '../../engine/scenes/day';

export interface Process { name: string; cpu: number | null; status: string; line: string; ends: boolean }

export interface Machine { now: Date; opened: number; apps: number; slot: Slot; pet: string }

const percent = (n: number) => Math.max(0, Math.min(100, Math.floor(n * 100)));

/** My own list from the data file if there is one; otherwise what this computer can truthfully say about itself. */
export function processes({ now, opened, apps, slot, pet }: Machine): Process[] {
  if (YEAR.tasks.length) return YEAR.tasks.map((t) => ({ ...t, ends: true }));
  const start = new Date(2026, 0, 1).getTime(), end = new Date(2027, 0, 1).getTime();
  const year = percent((now.getTime() - start) / (end - start));
  const day = percent((now.getHours() * 60 + now.getMinutes()) / 1440);
  const list: Process[] = [
    { name: 'year_2026.exe', cpu: year, status: year < 100 ? 'Running' : 'Finishing', line: 'year_2026: "You cannot end me early. Wait for midnight."', ends: false },
    { name: 'day.exe', cpu: day, status: slot[3], line: 'day: "I am not skippable. Try the clock in the taskbar."', ends: false },
    { name: 'shutdown.exe', cpu: percent(opened / apps), status: opened < apps ? 'Waiting' : 'Ready', line: opened < apps ? 'shutdown: "Open a few more apps first. Or use Backup now."' : 'shutdown: "Ready when you are. The Backup disk is waiting."', ends: false },
  ];
  if (pet !== 'none') list.push({ name: pet + '.exe', cpu: null, status: 'Napping', line: pet + ': "No."', ends: false });
  list.push({ name: 'curiosity.exe', cpu: null, status: 'Running', line: 'curiosity: "You opened the task manager. So I moved in with you."', ends: true });
  return list;
}
