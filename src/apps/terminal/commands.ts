import { YEAR } from '../../data/year';
import type { Link } from '../../data/year';

/** What a command prints. Everything is shown as text, never as markup. */
export type Out =
  | { kind: 'text'; text: string; tone?: 'ok' | 'bad' | 'dim' }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'links'; links: Link[] }
  | { kind: 'neofetch'; rows: [string, string][] }
  | { kind: 'matrix'; rows: string[] };

/** What a command asks the computer to do. */
export type Effect =
  | { do: 'open'; app: string }
  | { do: 'theme'; theme: 'dark' | 'light' | 'toggle' }
  | { do: 'time'; minutes: number | null }
  | { do: 'list' }
  | { do: 'clear' };

export interface Result { out: Out[]; effect?: Effect }

export const APP_NAMES = ['projects', 'skills', 'inbox', 'game', 'terminal', 'browser', 'tasks', 'bin', 'camera', 'backup', 'hobbies'];
const ALIASES: Record<string, string> = { netscope: 'browser', 'recycle bin': 'bin', 'task manager': 'tasks', music: 'hobbies' };
export const COMMANDS = ['help', 'ls', 'cat', 'select', 'git', 'neofetch', 'open', 'theme', 'time', 'list', 'sudo', 'matrix', 'juice', 'rm', 'clear'];

const HELP: [string, string][] = [
  ['help', 'this list'], ['ls', 'apps and files'], ['cat about.txt', 'who this is'],
  ['SELECT * FROM projects', 'also skills, milestones'], ['git log --2026', 'the year in commits'], ['neofetch', 'about this machine'],
  ['open game', 'open any app'], ['theme light', 'or dark'], ['time 17:30', 'or time live'], ['list', 'everything on one page'],
  ['sudo hire kunaal', 'say hello'], ['matrix', ''], ['juice', ''], ['clear', 'empty the screen'],
];

const text = (t: string, tone?: 'ok' | 'bad' | 'dim'): Out => ({ kind: 'text', text: t, tone });
const say = (t: string, tone?: 'ok' | 'bad' | 'dim'): Result => ({ out: [text(t, tone)] });

interface Table { cols: string[]; rows: string[][] }
function tables(): Record<string, Table> {
  return {
    projects: { cols: ['name', 'summary', 'stack'], rows: YEAR.projects.map((p) => [p.name, p.summary, p.stack.join(', ')]) },
    skills: { cols: ['name'], rows: YEAR.skills.filter((s) => s.done !== false).map((s) => [s.name]) },
    milestones: { cols: ['month', 'what'], rows: YEAR.mail.map((m) => [m.when, m.subject]) },
  };
}

function select(input: string): Result {
  const q = /^select\s+(.+?)\s+from\s+(\w+)(?:\s+limit\s+(\d+))?\s*;?$/i.exec(input);
  if (!q) return say('Try: SELECT * FROM projects; (LIMIT works, WHERE does not yet)', 'bad');
  const [, what, from, limit] = q, table = tables()[from!.toLowerCase()];
  if (!table) return say('No table "' + from + '". Tables: projects, skills, milestones.', 'bad');
  const cols = what!.trim() === '*' ? table.cols : what!.split(',').map((c) => c.trim().toLowerCase());
  const missing = cols.find((c) => !table.cols.includes(c));
  if (missing !== undefined) return say('No column "' + missing + '". Columns: ' + table.cols.join(', ') + '.', 'bad');
  const rows = table.rows.slice(0, limit ? Number(limit) : undefined).map((r) => cols.map((c) => r[table.cols.indexOf(c)]!));
  return { out: [{ kind: 'table', head: cols, rows }, text(rows.length + (rows.length === 1 ? ' row' : ' rows'), 'dim')] };
}

export function run(raw: string): Result {
  const input = raw.trim();
  if (!input) return { out: [] };
  const lower = input.toLowerCase().replace(/\s+/g, ' ');
  const [cmd, ...args] = lower.split(' ');
  const rest = args.join(' ');

  switch (cmd) {
    case 'help': return { out: [{ kind: 'table', head: [], rows: HELP.map(([a, b]) => [a, b]) }, text('Tab completes. Up and down repeat.', 'dim')] };
    case 'ls': return say(APP_NAMES.map((a) => a + '.app').join('  ') + '\nabout.txt');
    case 'cat':
      if (rest === 'about.txt') return { out: YEAR.owner.about.map((l) => text(l)) };
      return say(rest ? 'cat: ' + rest + ': no such file. Try about.txt.' : 'cat what? Try: cat about.txt', 'bad');
    case 'select': return select(input);
    case 'git':
      if (!rest.startsWith('log')) return say('Only git log works here.', 'bad');
      return { out: [{ kind: 'table', head: [], rows: [...YEAR.mail].reverse().map((m) => ['* ' + m.when, m.subject + ' (' + m.from + ')']) }] };
    case 'neofetch':
      return { out: [{ kind: 'neofetch', rows: [['OS', '2026 (ends soon)'], ['Host', YEAR.owner.name], ['Shell', YEAR.owner.shell], ['Uptime', '12 months']] }] };
    case 'open': {
      const app = ALIASES[rest] ?? rest.replace(/\.app$/, '');
      if (app === 'terminal') return say('You are already in it.', 'dim');
      if (!APP_NAMES.includes(app)) return say(rest ? 'No app called "' + rest + '". Try ls.' : 'open what? Try: open game', 'bad');
      return { out: [text('Opening ' + app + '...', 'ok')], effect: { do: 'open', app } };
    }
    case 'theme':
      if (rest && rest !== 'dark' && rest !== 'light') return say('Themes: dark, light.', 'bad');
      return { out: [text(rest ? 'Theme: ' + rest + '.' : 'Theme switched.', 'ok')], effect: { do: 'theme', theme: (rest || 'toggle') as 'dark' | 'light' | 'toggle' } };
    case 'time': {
      if (rest === 'live') return { out: [text('Back to the live clock.', 'ok')], effect: { do: 'time', minutes: null } };
      const t = /^(\d{1,2}):(\d{2})$/.exec(rest), h = Number(t?.[1]), m = Number(t?.[2]);
      if (!t || h > 23 || m > 59) return say('Use time HH:MM (24 hour) or time live.', 'bad');
      return { out: [text('Time set to ' + rest + '. Close this window to look.', 'ok')], effect: { do: 'time', minutes: h * 60 + m } };
    }
    case 'list': return { out: [], effect: { do: 'list' } };
    case 'sudo':
      if (rest !== 'hire kunaal') return say('sudo: only "sudo hire kunaal" is allowed here.', 'bad');
      return { out: [text('Permission granted.', 'ok'), text('Say hello:'), { kind: 'links', links: YEAR.owner.links }] };
    case 'matrix':
      return { out: [{ kind: 'matrix', rows: Array.from({ length: 8 }, () => Array.from({ length: 30 }, () => (Math.random() < .5 ? ' ' : Math.random() < .5 ? '0' : '1')).join('')) }] };
    case 'juice': return { out: [text('Juice break. Close this window and look.', 'ok')], effect: { do: 'time', minutes: 18 * 60 + 30 } };
    case 'rm':
      if (/^-(rf|fr) (\/ ?)?2026\/?$/.test(rest)) return say('Permission denied. Try the recycle bin.', 'bad');
      return say('rm: nothing here can be removed. Try the recycle bin.', 'bad');
    case 'clear': return { out: [], effect: { do: 'clear' } };
    default: return say(cmd + ': command not found. Type help.', 'bad');
  }
}

/** Tab completion: the whole line if exactly one thing fits, else what the choices share. */
export function complete(line: string): string {
  const parts = line.split(' '), last = parts[parts.length - 1]!.toLowerCase(), first = parts[0]!.toLowerCase();
  let choices = COMMANDS;
  if (parts.length > 1) {
    const prev = parts[parts.length - 2]!.toLowerCase();
    choices = prev === 'from' ? Object.keys(tables()) : first === 'open' ? APP_NAMES : first === 'theme' ? ['dark', 'light']
      : first === 'cat' ? ['about.txt'] : first === 'select' ? ['from'] : [];
  }
  const fit = choices.filter((c) => c.startsWith(last));
  if (!fit.length || !last) return line;
  let common = fit[0]!;
  for (const c of fit) while (!c.startsWith(common)) common = common.slice(0, -1);
  parts[parts.length - 1] = common + (fit.length === 1 ? ' ' : '');
  return parts.join(' ');
}
