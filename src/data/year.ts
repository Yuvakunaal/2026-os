/* Every fact, story and link. Only true things go here.
   An empty field hides its block on the site; never fill one with a guess. */

export interface Link { label: string; url: string }
export interface Stat { value: string; label: string }
export interface Project { name: string; short: string; summary: string; stack: string[]; numbers: Stat[]; broke?: string; fixed?: string; note?: string; links: Link[] }
export interface Skill { name: string; done?: boolean; january?: string; now?: string }
export interface Mail { from: string; subject: string; when: string; body: string; links?: Link[] }
export interface Task { name: string; cpu: number; status: string; line: string }
export interface BinItem { file: string; line: string }
export interface Memory { pieces: string[]; text: string }
export interface Chat { question: string; answer: string }

export interface Year {
  /** `about` and `shell` are what the terminal prints */
  owner: { name: string; role: string; links: Link[]; about: string[]; shell: string };
  projects: Project[];
  skills: Skill[];
  mail: Mail[];
  tasks: Task[];
  bin: BinItem[];
  memories: Memory[];
  january: Chat[];
  goals: [string, string, string];
}

const github = (repo: string): Link => ({ label: 'Open GitHub', url: 'https://github.com/Yuvakunaal/' + repo });

export const YEAR: Year = {
  owner: { name: 'Kunaal', role: 'Data Engineer', links: [{ label: 'GitHub', url: 'https://github.com/Yuvakunaal' }],
    about: ['Kunaal. Data Engineer at LTM.', 'B.E. in AI and Data Science, CBIT, May 2026. CGPA 9.16.'],
    shell: 'SQL, Python, TypeScript',
  },

  projects: [
    {
      name: 'QueryVerdict', short: 'QueryVerdict', summary: 'A SQL workspace in the browser',
      stack: ['TypeScript', 'React', 'DuckDB-WASM', 'Python', 'Playwright'],
      numbers: [{ value: '969', label: 'Unit tests' }, { value: '1,068', label: 'Browser runs' }, { value: '11', label: 'Debug tasks' }],
      links: [github('queryverdict')],
    },
    {
      name: 'Local AI Interviewer', short: 'Interviewer', summary: '',
      stack: ['Python', 'FastAPI', 'React', 'Ollama', 'Whisper'],
      numbers: [{ value: '780+', label: 'Tests' }],
      links: [github('local-ai-interviewer')],
    },
    {
      name: 'Query Forge AI', short: 'Query Forge', summary: '',
      stack: ['Python', 'FastAPI', 'MySQL', 'Ollama'],
      numbers: [{ value: '200-600 ms', label: 'Local roundtrips' }],
      links: [github('queryforgeai')],
    },
    {
      name: 'Fulfillment Data Platform', short: 'Fulfillment', summary: '',
      stack: ['Snowflake', 'Snowpipe', 'AWS S3', 'IDMC'],
      numbers: [], note: 'Team of 5',
      links: [{ label: 'Open Drive folder', url: 'https://drive.google.com/drive/folders/1aL2Fh-1C8T06_TcVIcIrVrys4ZAkOHjd' }],
    },
  ],

  skills: ['Snowflake', 'Advanced SQL', 'Window functions', 'CTEs', 'DuckDB', 'MySQL', 'SQLite', 'ETL/ELT',
    'Medallion architecture', 'Dimensional modeling', 'SCD Type 2', 'Streams and Tasks', 'IDMC', 'AWS S3',
    'Prompt engineering', 'RAG', 'Agentic AI', 'Ollama', 'Python', 'TypeScript', 'JavaScript', 'FastAPI', 'React',
    'REST APIs', 'Pytest', 'Playwright', 'GitHub Actions', 'Docker'].map((name) => ({ name, done: true })),

  mail: [
    { from: 'CBIT', subject: 'You graduated', when: 'May', body: 'B.E. in AI and Data Science, CBIT. CGPA 9.16.' },
    {
      from: 'DEV', subject: 'You won Best Use of Google AI', when: 'Summer', body: 'DEV Summer Bug Smash.',
      links: [
        { label: 'Pull request', url: 'https://github.com/n8n-io/n8n/pull/34360' },
        { label: 'Winners', url: 'https://dev.to/devteam/congrats-to-the-summer-bug-smash-winners-50ei' },
      ],
    },
    { from: 'LTM', subject: 'Training starts', when: 'Aug', body: 'Graduate Apprentice training, August to November. Snowflake and IDMC.' },
    { from: 'Snowflake', subject: 'SnowPro Core certified', when: '2026', body: 'SnowPro Core Certified.' },
    { from: 'LTM', subject: 'Welcome, Data Engineer', when: 'Dec', body: 'Data Engineer at LTM.' },
  ],

  tasks: [],
  bin: [],
  memories: [],
  january: [],
  goals: ['', '', ''],
};
