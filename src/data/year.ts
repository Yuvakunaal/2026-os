/* Every fact, story and link. Only true things go here.
   An empty field hides its block on the site; never fill one with a guess. */

export interface Link { label: string; url: string }
export interface Stat { value: string; label: string }
export interface Project { name: string; short: string; summary: string; stack: string[]; numbers: Stat[]; broke?: string; fixed?: string; note?: string; links: Link[] }
export interface Skill { name: string; done?: boolean; january?: string; now?: string }
export interface Mail { from: string; subject: string; when: string; body: string; links?: Link[]; attach?: 'memory' | 'january' }
export interface Task { name: string; cpu: number; status: string; line: string }
export interface BinItem { file: string; line: string }
/** A broken file: put its four pieces in order to read `lines`. */
export interface Memory { file: string; lines: string[] }
/** January-you asks `question`. `shown` ones are already in the chat when it opens. */
export interface Chat { question: string; answer: string; shown?: boolean }
export interface Exhibit { title: string; lines: string[]; link?: Link }

export interface Pastime { id: 'cricket' | 'watch' | 'chess' | 'ai' | 'video'; title: string; line: string }
/** `youtube` is the video id. Nothing is loaded from YouTube until the song is pressed. */
export interface Song { title: string; from?: string; youtube: string }
export interface Playlist { name: string; title: string; color: string; songs: Song[] }
export interface Year {
  hobbies: { pastimes: Pastime[]; playlists: Playlist[] };
  /** `about` and `shell` are what the terminal prints */
  owner: { name: string; role: string; links: Link[]; about: string[]; shell: string };
  projects: Project[];
  skills: Skill[];
  certificates: string[];
  mail: Mail[];
  tasks: Task[];
  bin: BinItem[];
  memories: Memory[];
  january: Chat[];
  /** pages inside the browser */
  news: { headline: [string, string]; stories: string[] };
  exhibits: Exhibit[];
  wayback: string[];
  goals: [string, string, string];
}

const github = (repo: string): Link => ({ label: 'Open GitHub', url: 'https://github.com/Yuvakunaal/' + repo });
const live = (url: string): Link => ({ label: 'Open live site', url });
const PAPER = 'https://doi.org/10.1007/978-3-032-31119-1_35';

export const YEAR: Year = {
  owner: { name: 'Kunaal', role: 'Data Engineer', links: [
      { label: 'GitHub', url: 'https://github.com/Yuvakunaal' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/boggavarapu-yuva-satya-kunaal-127817290/' },
      { label: 'DEV', url: 'https://dev.to/yuva_kunaal' },
      { label: 'Portfolio', url: 'https://kunaal-portfolio.vercel.app/' },
    ],
    about: ['Kunaal. Data Engineer at LTM.', 'B.E. in AI and Data Science, CBIT, May 2026. CGPA 9.16.', 'SnowPro Core certified. One published paper, in Springer LNNS.'],
    shell: 'SQL, Python, TypeScript',
  },

  projects: [
    {
      name: 'QueryVerdict', short: 'QueryVerdict', summary: 'A SQL workspace in the browser that measures what your query did to your rows',
      stack: ['TypeScript', 'React', 'DuckDB-WASM', 'Python', 'Playwright'],
      numbers: [{ value: '969', label: 'Unit tests' }, { value: '1,068', label: 'Browser runs' }, { value: '11', label: 'Debug tasks' }, { value: '59K+', label: 'TypeScript lines' }],
      broke: 'A total measured before HAVING or LIMIT was shown as the query’s own.',
      fixed: 'Query checks no longer present it that way.',
      links: [github('queryverdict')],
    },
    {
      name: 'Local AI Interviewer', short: 'Interviewer', summary: 'Private mock interviews, graded by an AI on your own computer',
      stack: ['Python', 'FastAPI', 'React', 'Ollama', 'Whisper'],
      numbers: [{ value: '780+', label: 'Tests' }, { value: '70/70', label: 'Answer pairs ranked right' }, { value: '56', label: 'Labelled answers' }],
      broke: 'On Windows, start could report that the backend never answered while the app was running.',
      fixed: 'The health check now waits 10 seconds instead of 2.',
      links: [github('local-ai-interviewer')],
    },
    {
      name: 'Queryathan', short: 'Queryathan', summary: 'A game for learning real pandas and SQL, run in your browser',
      stack: ['React', 'TypeScript', 'Pyodide', 'sql.js', 'Playwright'],
      numbers: [{ value: '9', label: 'Worlds' }, { value: '45', label: 'Cases' }],
      broke: 'A result table drawn while its pane was hidden collapsed to a sliver.',
      fixed: 'Rows are now a fixed height and never measured.',
      links: [live('https://queryathan.vercel.app'), github('queryathan')],
    },
    {
      name: 'AI Flowchart Studio', short: 'Flowchart', summary: 'Plain English into flowcharts, through four AI agent stages',
      stack: ['FastAPI', 'Gemini', 'Mermaid.js', 'JavaScript'],
      numbers: [{ value: '4', label: 'Agent stages' }, { value: '50', label: 'Undo steps' }],
      broke: 'The lazy-loaded diagram library drew an empty box and threw a syntax error.',
      fixed: 'Turned off its auto-scan and renamed the container.',
      links: [live('https://ai-flowchart-studio.vercel.app'), github('AI-Flowchart-Studio')],
    },
    {
      name: 'CommitAI', short: 'CommitAI', summary: 'Writes commit messages from your staged changes with a local model',
      stack: ['Python', 'Ollama', 'Gemma 4', 'Rich'],
      numbers: [], note: 'Built for the DEV Gemma 4 Challenge',
      links: [github('CommitAI')],
    },
    {
      name: 'Repository File Count', short: 'Repo Count', summary: 'See what is inside a GitHub repository without cloning it',
      stack: ['TypeScript', 'React', 'TanStack Start', 'Tailwind CSS'],
      numbers: [],
      broke: 'Renamed repositories made the pull request counts and search fail.',
      fixed: 'It now looks up the current name first and uses that everywhere.',
      links: [live('https://repo-file-count.vercel.app/'), github('repo-count-pro')],
    },
    {
      name: 'Kunaal’s Illustrations', short: 'Illustrations', summary: 'An agent skill that turns article ideas into hand-drawn illustrations',
      stack: ['Agent Skill', 'Gemini', 'Antigravity'],
      numbers: [],
      links: [github('kunaal-illustrations')],
    },
    {
      name: 'Fulfillment Data Platform', short: 'Fulfillment', summary: 'A Medallion data platform on Snowflake, our training capstone',
      stack: ['Snowflake', 'Snowpipe', 'AWS S3', 'IDMC'],
      numbers: [{ value: '4', label: 'Dimensions' }, { value: '4', label: 'Facts' }],
      note: 'Team of 5. I built the Silver layer for order events and designed the Gold layer. Also SQL marts, Snowpark risk scoring, RBAC, masking and secure views.',
      links: [{ label: 'Open Drive folder', url: 'https://drive.google.com/drive/folders/1aL2Fh-1C8T06_TcVIcIrVrys4ZAkOHjd' }],
    },
    {
      name: 'Query Forge AI', short: 'Query Forge', summary: 'Plain language into SQL, checked against your schema',
      stack: ['Python', 'FastAPI', 'MySQL', 'Ollama', 'Mistral'],
      numbers: [{ value: '200–600', label: 'ms roundtrips' }], note: 'Built in September 2025.',
      links: [github('QueryForgeAI')],
    },
  ],

  skills: ['Snowflake', 'Advanced SQL', 'Window functions', 'CTEs', 'DuckDB', 'MySQL', 'SQLite', 'ETL/ELT',
    'Medallion architecture', 'Snowpipe', 'Dynamic Tables', 'Snowpark', 'RBAC', 'Streamlit', 'Dimensional modeling', 'SCD Type 2', 'Streams and Tasks', 'IDMC', 'AWS S3',
    'Prompt engineering', 'RAG', 'Agentic AI', 'Ollama', 'Python', 'TypeScript', 'JavaScript', 'FastAPI', 'React',
    'REST APIs', 'Pytest', 'Playwright', 'GitHub Actions', 'Docker',
    'AI agent evaluation', 'Model comparison', 'AI rubric testing', 'LLM output evaluation', 'Coding task design', 'Test and grader development',
    'Behavioral issue analysis', 'Data annotation', 'Quality assurance', 'Technical writing', 'LLMs', 'Claude Code', 'Codex', 'Cursor AI',
    'Query optimization', 'Stored procedures', 'Distributed data processing', 'Data pipelines', 'Git',
    'Critical thinking', 'Attention to detail', 'Guideline adherence', 'Written and spoken English'].map((name) => ({ name, done: true })),

  certificates: [
    'SnowPro Core Certified, Snowflake',
    'Best Use of Google AI, DEV Summer Bug Smash 2026',
    'Generative AI and Agentic AI workshop, IIT (4 days)',
    'Salesforce Associate AI certification',
    'HackerRank Python, 5 star',
    'LeetCode, 200+ problems',
  ],

  mail: [
    { from: 'CBIT', subject: 'You graduated', when: 'May', body: 'B.E. in AI and Data Science, CBIT. CGPA 9.16.', attach: 'january' },
    {
      from: 'Springer', subject: 'Your paper is published', when: 'Jul',
      body: 'GodForge: execution-driven workflow automation in VS Code. With three co-authors, in Springer LNNS, pages 369 to 386.',
      links: [{ label: 'Read the paper', url: PAPER }],
    },
    {
      from: 'DEV', subject: 'You won Best Use of Google AI', when: 'Summer', body: 'DEV Summer Bug Smash.',
      links: [
        { label: 'Pull request', url: 'https://github.com/n8n-io/n8n/pull/34360' },
        { label: 'Winners', url: 'https://dev.to/devteam/congrats-to-the-summer-bug-smash-winners-50ei' },
        { label: 'Write-up', url: 'https://dev.to/yuva_kunaal/when-batching-your-ai-agents-makes-them-read-each-others-mail-2n33' },
      ],
    },
    {
      from: 'Agenta', subject: 'Your pull request was merged', when: 'Jul',
      body: 'Open source. Added a regression test and 11 acceptance tests for the file listing and export endpoints of Agenta mounts. A test-only change.',
      links: [{ label: 'Pull request', url: 'https://github.com/Agenta-AI/agenta/pull/5455' }],
    },
    { from: 'LTM', subject: 'Your joining letter', when: 'Jul', body: 'It arrived after May and June of waiting. Training starts in August.' },
    { from: 'LTM', subject: 'Training starts', when: 'Aug', body: 'Graduate Apprentice training, August to November. Snowflake and IDMC. Advanced SQL, star-schema design and SCD Types 1, 2 and 3.', attach: 'memory' },
    { from: 'Snowflake', subject: 'SnowPro Core certified', when: '2026', body: 'SnowPro Core Certified.' },
    { from: 'LTM', subject: 'Welcome, Data Engineer', when: 'Dec', body: 'Data Engineer at LTM.' },
  ],

  hobbies: {
    pastimes: [
      { id: 'cricket', title: 'Playing cricket', line: 'Bat first, think later.' },
      { id: 'watch', title: 'Watching cricket', line: 'From the sofa, every ball.' },
      { id: 'chess', title: 'Chess', line: 'One more game.' },
      { id: 'ai', title: 'Exploring AI tools', line: 'Trying them out and using them.' },
      { id: 'video', title: 'Animation videos', line: 'Making things move.' },
    ],
    playlists: [
      { name: 'Phonk', title: 'Kunaal’s phonk playlist', color: '#ef5d6c', songs: [
        { title: 'Funk Mandala (Slowed)', youtube: 'tXEI5SLw0zY' },
        { title: 'Montagem Ahora (Super Slowed)', youtube: '-LDJhBsDj7A' },
        { title: 'Siente Dance (Super Slowed)', youtube: 'eC9BxShhBws' },
        { title: 'Montagem Zora (Slowed)', youtube: 'CN6qAcGdTuE' },
      ] },
      { name: 'Romantic', title: 'Kunaal’s romantic playlist', color: '#f27ba0', songs: [
        { title: 'Humnava Mere', youtube: 'TmRgK-pXH9c' },
        { title: 'Mehabooba', from: 'KGF Chapter 2, Telugu', youtube: 'AYVrjD8bHiI' },
        { title: 'Tujh Mein Rab Dikhta Hai', from: 'Rab Ne Bana Di Jodi', youtube: '86WU4_ftWmY' },
        { title: 'Padi Padi Leche', from: 'Padi Padi Leche Manasu', youtube: 'NhH6-iRyZkI' },
        { title: 'Humsafar', from: 'Saiyaara', youtube: 'D9DiMnlpFK8' },
        { title: 'Krishna and Sathyabhama', from: 'Sammathame, Telugu', youtube: 'ItHiyJlSVhw' },
      ] },
      { name: 'BGMs', title: 'Kunaal’s BGM playlist', color: '#ffb648', songs: [
        { title: 'Motion Poster Rap: Undercover Unit Theme', from: 'O.M: Operation Mole', youtube: 'sa6MLWyH_50' },
        { title: 'Veezha Veera', from: 'O.M: Operation Mole', youtube: 'wkz07LzGpcY' },
        { title: 'Raga of Revenge', from: 'DC', youtube: 'NAkQVL61BRI' },
        { title: 'Jailer Theme', from: 'Jailer', youtube: 'BJXT3L1U5C0' },
      ] },
    ],
  },

  tasks: [],
  bin: [],
  memories: [],
  january: [
    { question: 'Hey. Do we finish the degree?', answer: 'Yes. In May. 9.16.', shown: true },
    { question: 'And after that?', answer: 'Data Engineer. It looked easier than it was.', shown: true },
    { question: 'Do we win anything?', answer: 'Best Use of Google AI, in the DEV Summer Bug Smash.' },
  ],
  news: {
    headline: ['Local student walks to door,', 'Floor disagrees'],
    stories: ['B.E. in AI and Data Science. Finished in May.', 'Bug Smash: Best Use of Google AI.', 'GodForge paper published by Springer.'],
  },
  // The pull request below was closed without being merged, so nothing here says it shipped.
  exhibits: [{
    title: 'The silent batch bug',
    lines: ['n8n AI Agent: batch items shared tool-call history.', 'It never shouted.'],
    link: { label: 'Read the pull request', url: 'https://github.com/n8n-io/n8n/pull/34360' },
  }],
  wayback: [
    'It began with a floppy character.',
    'A new desktop was approved, then rebuilt in React.',
    'Projects, Skills, Inbox and the game moved in.',
    'Backup, shutdown and 2027 arrived.',
    'The browser, the camera and two more levels opened.',
  ],
  goals: ['', '', ''],
};
