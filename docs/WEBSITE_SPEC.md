# 2026 OS

<p class="sub">Last Day Before Shutdown</p>

![The desktop at 1 AM, taken from the built desktop](os/00_hero.png)

<p class="cap">The desktop at 1 AM, taken from the built desktop</p>

**An original pixel-art computer that switches off forever at midnight.** It holds Kunaal's 2026. You watch a day of his life, open the apps, back up one thing of your own, and see 2027 boot.

**Built with Vite, React and TypeScript.** A static website: no server, database, login or live AI. Hosted on GitHub Pages.

| Label | Meaning |
|---|---|
| **BUILT** | Finished and approved in `reference/`. Port it without changing how it looks or behaves |
| **TO BUILD** | Described here, with a design picture to follow |

Pictures of app windows are **design drawings** over the real desktop. Match their layout, colours and mood.

Approved desktop preview: https://claude.ai/code/artifact/40ebb0bc-3b2a-4ec5-b61f-873bbcd6c8a6 (private to the owner; `reference/day.html` is the same version)

<div class="pb"></div>

## 1. The idea

Retro desktops have won before, so a pretty desktop alone will not stand out. This one is **alive, has a deadline and has an ending**.

1. **Boot:** the old computer wakes up.
2. **Warning:** 2026 shuts down at midnight.
3. **Desktop:** the little character lives the current hour of the day.
4. **Apps:** open them in any order.
5. **Back up:** save one memory of your own.
6. **Shutdown, then 2027:** an almost empty computer with goals to install.

### What makes it unique
| Feature | Why people remember it |
|---|---|
| A desktop that lives your day | Visit at 1 AM and he is still working |
| A trick platformer as an app | The year looked easy. It was not |
| A terminal that controls the OS | Developers will try things for minutes |
| A browser with pages that exist only here | Small wonders, not only a resume |
| A recycle bin for what you leave behind | Honest, and a little moving |
| A last photo and a floppy to keep | Visitors leave with something of theirs |
| A real ending | 2026 shuts down, 2027 boots |

### Design rules
1. It must not look machine made: one hand-drawn style, few colours, real stories.
2. Give things room. Nothing crowded, one window at a time.
3. Every item answers **"What changed in me this year?"**
4. No login, database, live AI or tracking. A visitor's text and photo never leave their device.
5. Only true facts. No invented numbers, skill levels or stories.
6. A judge can reach everything without beating anything.

<div class="pb"></div>

## 2. Start of the visit

### 2.1 Boot (BUILT)
![Boot: any key skips](os/01_boot.png)

<p class="cap">Optional richer boot: loading line with the character</p>

The first tap also unlocks sound.

### 2.2 Midnight warning (TO BUILD)
![Okay starts the visit; Show everything opens the plain list view](os/02_warning.png)

<p class="cap">Okay starts the visit; Show everything opens the plain list view</p>

Show once per visit, after the boot. Both buttons close it; focus moves to it when it opens and returns to the desktop after. The list view is one plain scrolling page with every project, skill, experience item and link, so a judge can read everything without playing.


<div class="pb"></div>

## 3. The desktop (BUILT)

![Light theme at 8:55 AM](os/03_desktop.png)

<p class="cap">Light theme at 8:55 AM</p>

| Area | What is there |
|---|---|
| Left group, **My Year** | Projects, Skills, Inbox, Game |
| Right group, **Play** | Terminal, Browser, Tasks, Camera |
| On the floor | Recycle Bin (left corner), Backup (right corner) |
| Sky | Sun or moon, clouds, birds by day, shooting star at night |
| Bottom half | The character, living the current hour |
| Top right | Light / dark switch, remembered |
| Taskbar | What he is doing now, and the time |

**Full window (BUILT):** the desktop fills the browser on any screen, with no border. A sideways phone gets its own two-row layout.

**Move anything (BUILT):** drag any icon, or a window by its title bar. Icon places are remembered. By keyboard, Shift and the arrow keys move the focused icon.

In the preview an app opens a window that says what it will hold; the app itself is still to build.

### The interface kit (BUILT)

| Piece | What it looks like |
|---|---|
| Font | Our own 5 × 7 pixel font, capitals and lowercase, used for every word |
| App icons | Ten hand-made shaded tiles, one colour each |
| Small icons | One for each part of the day, plus sun, moon, close and the OS mark |
| Windows | Rounded, striped title bar with the app's icon, coral close button |
| Buttons | Raised, press down on click, accent colour when chosen |
| Start-up | OS mark, loading bar, about 2 seconds, any key skips, once per visit |

![A window](os/27_window.png)

<p class="cap">A window before its app is built</p>

![Start-up screen](os/28_startup.png)

<p class="cap">Start-up screen</p>

### Customize (BUILT)
Press **2026 OS**, or the **C** key on a keyboard. Right-click does nothing. Single keys open apps and work the windows; **?** lists them. Everything is saved only in the visitor's browser.

| Tab | Choices |
|---|---|
| Look | Dark or light; sky (live, morning, day, sunset, night); weather (clear, rain, snow, petals, fireflies); five room colours; five accent colours |
| Me | Jacket, hair, trousers, shoes, glasses, cap, beanie or headphones; a cat, dog, duck or no buddy. A live preview shows him |
| Desktop | Icon size, tiles or plain, names, 12 or 24 hour clock, lively or calm animation, start-up screen |

**Surprise me** mixes a new look, **Tidy icons** puts the icons back, **Reset all** starts again.

![Look](os/24_look.png)

<p class="cap">Look</p>

![Me, with a live preview](os/25_me.png)

<p class="cap">Me, with a live preview</p>

![Desktop](os/26_desktop_tab.png)

<p class="cap">Desktop</p>

![Click the time: pick a range and the desktop changes at once](os/17_timepicker.png)

<p class="cap">Click the time: pick a range and the desktop changes at once</p>


### 3.1 A day with me
![Night to breakfast](os/16_day.png)

<p class="cap">Night to breakfast, taken from the built desktop</p>

![Morning to night](os/16b_day.png)

<p class="cap">Morning to night</p>

| Time | Scene |
|---|---|
| 11 PM to 4:30 AM | Hard at work, city window, a glass of sweet lime, sleeping cat |
| 4:30 to 5 AM | Yawning to bed |
| 5 to 8:30 AM | Asleep under a puffy blanket as the sun rises |
| 8:30 to 8:40 AM | Brushing |
| 8:40 to 8:50 AM | Shower |
| 8:50 to 9 AM | Dosa, bread omelette and sweet lime |
| 9 to 9:30 AM | Walking to the office with the bag |
| 9:30 AM to 1 PM | At the office desk |
| 1 to 2 PM | Lunch, biryani |
| 2 to 6 PM | Back at the desk, warm afternoon light |
| 6 to 7 PM | Friends at the juice stall |
| 7 to 8 PM | Heading home with the bag |
| 8 to 9 PM | Dinner at home |
| 9 to 11 PM | Sofa, snacks and reels |

No chai or coffee anywhere: the drink is sweet lime juice.

Scene names, lines and times live in one table in the code, so they are easy to change.

### 3.2 On phones
![Icons in three columns, scene below, apps full screen](os/14_phone.png)

<p class="cap">Icons in three columns, scene below, apps full screen</p>

Touch targets at least 44 px, nothing that needs hover or dragging.

<div class="pb"></div>

## 4. My Year apps

### 4.1 Projects (TO BUILD)
![Each project: what it is, what broke, how you fixed it, real numbers, link](os/04_projects.png)

<p class="cap">Each project: what it is, what broke, how you fixed it, real numbers, link</p>

A list on the left, details on the right; on phones the list comes first and a Back button returns to it. Links open in a new tab with `rel="noopener noreferrer"`. A project with no story yet hides that block instead of showing a placeholder on the live site.

| Project | Stack | Numbers | Link |
|---|---|---|---|
| QueryVerdict | TypeScript, React, DuckDB-WASM, Python, Playwright | 11 debugging tasks, 969 unit tests, 1,068 browser runs | https://github.com/Yuvakunaal/queryverdict |
| Local AI Interviewer | Python, FastAPI, React, Ollama, Whisper | 780+ tests | https://github.com/Yuvakunaal/local-ai-interviewer |
| Query Forge AI | Python, FastAPI, MySQL, Ollama | 200 to 600 ms local roundtrips | https://github.com/Yuvakunaal/queryforgeai |
| Fulfillment Data Platform | Snowflake, Snowpipe, AWS S3, IDMC (team of 5) | none shown | https://drive.google.com/drive/folders/1aL2Fh-1C8T06_TcVIcIrVrys4ZAkOHjd |

### 4.2 Skill installer (TO BUILD)
![Skills install one by one; tap one for January me against now me](os/05_skills.png)

<p class="cap">Skills install one by one; tap one for January me against now me</p>

Bars fill one after another, about 250 ms each, with a soft tick. Under reduced motion they appear filled. Tapping a skill swaps the panel to two short lines, January and now.

Skill states come from the data file. Skills: Snowflake, advanced SQL, window functions, CTEs, DuckDB, MySQL, SQLite, ETL/ELT, medallion architecture, dimensional modeling, SCD Type 2, Streams and Tasks, IDMC, AWS S3, prompt engineering, RAG, agentic AI, Ollama, Python, TypeScript, JavaScript, FastAPI, React, REST APIs, Pytest, Playwright, GitHub Actions, Docker.

### 4.3 Inbox (TO BUILD)
![Your experience as mail; the newest is unread](os/06_experience.png)

<p class="cap">Your experience as mail; the newest is unread</p>

Rows are buttons. The newest mail is selected and marked unread until opened. The inbox icon keeps its red dot until then.

| When | Mail |
|---|---|
| May 2026 | Graduated, B.E. in AI and Data Science, CBIT, CGPA 9.16 |
| Summer 2026 | Best Use of Google AI, DEV Summer Bug Smash ([pull request](https://github.com/n8n-io/n8n/pull/34360), [winners](https://dev.to/devteam/congrats-to-the-summer-bug-smash-winners-50ei)) |
| Aug to Nov 2026 | Graduate Apprentice training at LTM (Snowflake, IDMC) |
| 2026 | SnowPro Core Certified |
| Dec 2026 | Data Engineer at LTM |

<div class="pb"></div>

## 5. It Looked Easy, the game

![The signature app, in its own window](os/07_game.png)

<p class="cap">The signature app, in its own window</p>

| Level | Goal | The trick | Status |
|---|---|---|---|
| 1 Finish the degree | Walk to the door | Pit, falling exam books, spikes, door hops away | BUILT |
| 2 Learn SQL | Cross the gap | The joining bridge builds the wrong way | TO BUILD |
| 3 Get the job | Reach the flag | The flag is fake and training begins | TO BUILD |

![Levels 2 and 3](os/13_levels.png)

<p class="cap">Levels 2 and 3</p>

Rules: about 30 seconds a level, instant retry, skip after 3 falls, one short true story after each. Original art, code and sounds, in the spirit of Level Devil, copying nothing.

**Inside the OS:** serve the game from `public/game.html` and load it in an iframe; closing the window unloads it. Full screen on phones. The completion card gets "Back to desktop" using `postMessage`, and the game's own Milestones panel is replaced by the OS apps.

#### The four surprises
![Props at large scale](img/props.png)

| Trigger (player's right edge) | What happens | Message pool |
|---|---|---|
| x > 108 | Floor opens from the middle into a 58 px pit in 0.12 s | you trusted the floor? / that was not in the notes. / ouch. |
| x > 208 | Three textbooks marked EXAM fall from above, then stay as a block to jump over | the syllabus lied. / one more exam. / it looked easy. |
| x > 306 | Three spikes rise in 0.14 s | ouch. / almost graduated. / it looked easy. |
| x > 376 | The door hops from x 390 to x 440 in 0.45 s | (no death) |

![Pit](screenshots/10_trap_pit_opens.png)
![Textbooks falling](screenshots/14_trap_books_falling.png)
![Spikes](screenshots/18_trap_spikes.png)
![Failure message](screenshots/12_pit_fail_message.png)

Failing: 0.8 s pause with the message, then respawn at x = 24 with every trap re-armed.

#### Entering the door
The door opens to warm light, input stops, the character walks to the centre, fades inside and the leaf closes over him. The card appears after 1.35 s. He is not drawn again until Replay.

![Going inside](screenshots/23_going_inside.png)

#### Graduation card
![Card on desktop, sideways phone and upright phone](img/completion.png)

- Cream `#fbf3e4` panel, 340 px wide, 22 px corner radius, one soft shadow.
- Top: the character in a navy cap with a teal tassel, hopping about every 1.6 s.
- **You graduated!** / *Well, that wasn't so easy.*
- B.E. in Artificial Intelligence and Data Science, May 2026.
- Two statistics: CGPA 9.16 and Falls.
- Replay (filled teal pill) and Milestones (outline pill).
- Rounded system font. **No** gold borders, medals, confetti or pixel headings on this card.
- On short screens the character moves beside the text so nothing scrolls.

<div class="pb"></div>

## 6. Play apps

### 6.1 Terminal (TO BUILD)
![Not only SQL: it explores and controls the whole OS](os/20_terminal.png)

<p class="cap">Not only SQL: it explores and controls the whole OS</p>

| Command | Result |
|---|---|
| `help`, `ls`, `cat about.txt` | Explore |
| `SELECT * FROM projects;` (also skills, milestones) | A table |
| `git log --2026` | The year as commits |
| `neofetch` | Mascot and system facts |
| `open projects`, `theme dark`, `time 23:00` | Controls the OS |
| `sudo hire kunaal` | A playful reply with your links |
| `matrix`, `juice` | Tiny animations |
| `rm -rf 2026` | Permission denied, try the Recycle Bin |

A small parser, not a real shell. Tab completes, arrows recall, chips for phones. Typed text is shown as text only.

### 6.2 Netscope browser (TO BUILD)
![news.2026: your year as a newspaper](os/21_browser.png)

<p class="cap">news.2026: your year as a newspaper</p>

![museum.bugs and tiny.joys](os/22_museum_joys.png)

<p class="cap">museum.bugs and tiny.joys</p>

| Address | Page |
|---|---|
| `news.2026` | Front page about your year, true facts only |
| `museum.bugs` | Real bugs in glass cases, first the n8n batch bug |
| `tiny.joys` | Bubble wrap, a pixel cat, rain. Nothing about you |
| `sky.tonight` | The sky at the visitor's hour; tap stars to draw |
| `wayback.this` | How this site changed, from floppy character to now |
| anything else | A small lost-page surprise |

Nothing loads from the real internet.

### 6.3 Task Manager (TO BUILD)
![What is running in your head; End task gets a funny reply](os/19_tasks.png)

<p class="cap">What is running in your head; End task gets a funny reply</p>

Some processes refuse to close. Process names come from the data file.

### 6.4 Recycle Bin (TO BUILD)
![Not coming with me to 2027](os/18_bin.png)

<p class="cap">Not coming with me to 2027</p>

Tap a file for one line, then Empty: they crunch and vanish. Visitors may add their own, which stays on their device.

### 6.5 Last Photo of 2026 (TO BUILD)
![Webcam to pixel art, with frame, filter and caption choices](os/23_photo.png)

<p class="cap">Webcam to pixel art, with frame, filter and caption choices</p>

Ask for the camera only on button press, stop it after the shot, upload nothing. Caption can be on or off. **Download PNG** saves it. If the camera is refused, the visitor poses the mascot instead.

## 7. Extra story apps (TO BUILD)

Open these from inside the Inbox, as attachments on two mails, so the desktop stays uncrowded.

### 7.1 Broken Files
![Put the pieces in order to read a hard moment](os/08_broken.png)

<p class="cap">Put the pieces in order to read a hard moment</p>

Tap two pieces to swap. Repair solves it for anyone stuck.

### 7.2 January-you
![Chat with yourself from the start of the year](os/09_messages.png)

<p class="cap">Chat with yourself from the start of the year</p>

Ready-made questions only; no AI runs on the site.

<div class="pb"></div>

## 8. The ending

### 8.1 Backup (TO BUILD)
![One memory, one floppy, four colours](os/10_backup.png)

<p class="cap">One memory, one floppy, four colours</p>

Up to 40 characters, label updates live, downloads as PNG. Shut down works even when empty.

### 8.2 Shutdown (TO BUILD)
![Windows close, sky fades, cursor blinks twice](os/11_shutdown.png)

<p class="cap">Windows close, sky fades, cursor blinks twice</p>


### 8.3 2027 OS (TO BUILD)
![Goals as apps not installed yet](os/12_2027.png)

<p class="cap">Goals as apps not installed yet</p>

The three goals come from the data file.

A **shutdown meter** fills as apps are opened; when full, Backup pulses. The taskbar clock always shows the time of day. Nobody is ever cut off.

<div class="pb"></div>

## 9. Art and sound

### Pixel art bible
- Desktop art is at least 384 × 240 (phone 200 × 330) and grows to fill the window. Scenes are drawn at 2×, icons at 1×. Keep it pixelated, never smoothed.
- Flat colour, finely dithered sky, stepped halos round the sun and moon, 1 px `#070a16` outlines. No smooth gradients or blur in the art.
- Windows: rounded, 3 px `#070a16` edge, striped title bar, coral close `#ef5d6c`, hard shadow. Dark body `#171c3a`, light body `#fff8ea`.
- Accents: teal `#24706a`, mint `#6fd6b5`, gold `#ffd166`, muted `#646b85`.
- Every word uses the built-in 5 × 7 pixel font. For long project stories, add a plain-text view.

### Sound
Reuse the game's soft set. Open: soft pop. Skill install: wooden tick. Repair: unlock. Disk saved: achieve. One remembered toggle for everything.

Soft, playful, handmade. Music-like feedback, never arcade noise.

| Moment | Sound |
|---|---|
| Jump | short marimba note bending up, with a little air |
| Landing | muted wooden tap |
| Pit fall | gentle descending slide whistle |
| After any failure | tiny "oh well" on marimba or kalimba (3 variations) |
| Traps | woodblock clicks, paper, soft knocks |
| Respawn | soft pop and kalimba note |
| Success | original marimba phrase with a light glockenspiel finish |

Engine: clips are embedded in `game.html` as MP3 data (copies in `audio/`), played with Web Audio, one voice per effect, no compressor, volume and mute saved. All sources are CC0; see `AUDIO_CREDITS.md`.

## 10. The game, exact details

### Feel
| Setting | Value |
|---|---|
| Physics step | fixed 120 Hz |
| Run speed | 130 px/s; acceleration 1000 ground, 750 air, 2100 turning |
| Stopping | 1400 ground, 500 air |
| Jump velocity | −340; releasing early caps it at −125 |
| Gravity | 900 rising, 1200 falling; maximum fall 430 |
| Forgiveness | 100 ms coyote time, 120 ms jump buffer |
| Keys | arrows or A/D, Space / Up / W to jump, P pause, R restart |

### Props and character
![Props](img/props.png)

A small student: big head, dark swoop hair, large eyes, teal jacket with yellow buttons, brown backpack, navy trousers, coral shoes. 16 × 24 sprite, hitbox 10 × 22. **Do not redesign him.**

![All poses](img/sheet.png)

Exact source (each letter is one pixel, `.` is empty):

```js
/* ---------- character: original sprite, built once per pose ---------- */
const COL={h:'#241a2e',H:'#4a3554',s:'#f0b48a',d:'#d38f6c',e:'#1b1426',w:'#ffffff',m:'#8a3f45',t:'#2bb3a3',T:'#1d857d',y:'#ffd166',p:'#39436b',k:'#f4f1ea',r:'#ff6b6b',b:'#b8703f',B:'#8c4f2c',u:'#ee9282'};
const HEAD=['....hhhhhh....','..hhhHHhhhhh..','.hhHHhhhhhhhh.','.hhhhhhhhhhhhh','hhhhhhhhhshsh.','hhhhhsssssssh.','hhhssssssssss.','hhdsswessswes.','.hdsseessseess','..dsussssssus.','..dssssmmsss..','...dsssssss...'];
const BODY={
  down:['...bbtttytt...','..BbbttttttT..','..BbbtTtttTTs.','..BbbsTtyttT..','..BBbTTTTTTT..'],
  swing:['...bbtttytt...','..Bbbttttttts.','..BbbTttttt...','..BbsTttyttT..','..BBbTTTTTTT..'],
  up:['.s.bbtttytt.s.','..tBbttttttt..','..BbbtTtttTT..','..BbbtTtyttT..','..BBbTTTTTTT..']};
const LEGS={
  stand:['....ppp.ppp...','....pp...pp...','....pp...pp...','....kk...kk...','....rrr..rrr..'],
  a:['....pppppp....','...pp....pp...','..pp......pp..','..kk......kk..','..rrr.....rrr.'],
  b:['....ppppp.....','.....pppp.....','.....ppkk.....','.....pprrr....','.....kk.......'],
  c:['....pppppp....','...ppp..pp....','...pp....pkk..','..kk.....rr...','..rrr.........'],
  tuck:['....pppppp....','...pp...ppp...','...kk.....pp..','...rrr....kk..','..........rrr.'],
  fall:['....ppp.ppp...','...pp....pp...','...pp.....pp..','..kk......kk..','..rr.......rr.']};
```

Animation frames: run cycles `swing/a`, `down/b`, `swing/c`, `down/b` every 9 px travelled; walking uses `c, b, stand, b` every 6 px; jump `up/tuck`, `swing/tuck`, `up/fall`; blink every 3.2 s.

<div class="pb"></div>

## 11. Tech stack and architecture

| Part | Choice |
|---|---|
| Build tool | Vite, `react-ts` template. Needs Node.js 20.19+ or 22.12+ |
| UI | React with TypeScript in strict mode: function components and hooks |
| Drawing | HTML Canvas, with all art drawn in code |
| Styling | Plain CSS files using variables, ported from the reference. No UI or CSS framework |
| State | React state and context. No state library, no router |
| Sound | Web Audio API |
| Saved data | `localStorage`, key `os2026` |
| Tests | `node tests/logic.js` for the game, plus Vitest for app logic |
| Hosting | GitHub Pages through GitHub Actions; set Vite `base` to `/<repo-name>/` |

No database, login, API keys, analytics, live AI or external requests.

### Folder structure
```
reference/            day.html and game.html, approved; never edit
public/game.html      copy of reference/game.html, loaded in an iframe
public/fonts/         os2026.woff, taken out of day.html
src/
  main.tsx  App.tsx   start-up order: boot, warning, desktop, ending
  engine/             canvas code, no React: font, icons, sprites,
                      furniture, sky, weather, pet, scenes/, loop
  os/                 Desktop, Taskbar, ThemeSwitch, TimeMenu,
                      Customize, Window, Boot, useConfig, useSound
  apps/               one folder per app; registry.ts lists them
  data/year.ts        every fact, story and link, typed
  styles/             tokens.css, desktop.css, windows.css
tests/  audio/  docs/
```

Vite scaffolding can empty a folder that already has files. Scaffold into a temporary folder, then move the new files in. Keep `reference/`, `docs/`, `tests/` and `audio/`.

### Porting the desktop
1. Move the drawing code into `src/engine` as it is, then add types. Do not change coordinates, colours or timings.
2. The engine exposes `createDesktop(canvas, config)` returning `setTime`, `setConfig`, `resize` and `destroy`.
3. React starts it in a `useEffect` and calls `destroy` in the cleanup, which cancels the animation frame and removes listeners. Strict Mode runs effects twice in development, so this must be exact.
4. The animation loop never sets React state on each frame. It reports only when the time slot or clock text changes.
5. Icons, panels and windows are React components with the same CSS, sizes and keyboard behaviour.
6. Compare with `reference/day.html` at 1512 x 860, 1366 x 650, 390 x 760 and 740 x 360 for several times of day.

### How the desktop works
| Topic | Rule |
|---|---|
| Art grid | Base 384 x 250; phone 196 x 330. Scale is a whole number of device pixels, and the art grows to fill the window |
| Scenes | 192 wide, drawn at 2x, floor at y = 88, centred at the bottom |
| Icons | Default places are computed; dragged places are saved as fractions of the screen |
| Layouts | Wide, phone (under 640 px wide) and short (under 440 px high) |
| Time | Live local time, or a picked slot that jumps to its middle |
| Settings | theme, sky, weather, room, size, labels, style, jacket, hair, pants, shoes, glasses, hat, pet, accent, clock, motion, boot, pos |

### Windows and apps
One `Window` component: title bar with app icon and close button, drag by the title bar, Escape closes, focus moves in and returns to the icon. One window at a time. Full screen on phones. Each app is loaded only when first opened. Adding an app means one folder and one line in `registry.ts`.

## 12. The data file
Everything personal sits in `src/data/year.ts`, so the story can change without touching the interface.

```ts
export interface Year {
  owner: { name: string; role: string; links: Link[] }
  projects: Project[]   // name, summary, stack, numbers, broke?, fixed?, links
  skills: Skill[]       // name, done, january?, now?
  mail: Mail[]          // from, subject, when, body, link?
  tasks: Task[]         // name, cpu, status, line
  bin: BinItem[]        // file name, line
  memories: Memory[]    // broken-file pieces and the text they reveal
  january: Chat[]       // question and answer
  goals: [string, string, string]
}
```

Start with the facts in this document. Any field without a real value stays empty and its block is hidden.

## 13. Build order
Each step ends working, checked in the browser and committed.

1. Scaffold, fonts, styles and the ported desktop. Compare with the reference.
2. Window component, app registry, data file, Projects.
3. Midnight warning, list view, Skills, Inbox, game window.
4. Backup, shutdown, 2027 OS and the shutdown meter.
5. Terminal, Task Manager, Recycle Bin.
6. Netscope, Last Photo, Broken Files, January-you.
7. Game levels 2 and 3, inside the game file, keeping level 1 unchanged.
8. Sound, reduced motion, keyboard and phone pass, then the GitHub Pages workflow.

## 14. Definition of done
- [ ] The React desktop looks and behaves like `reference/day.html`
- [ ] Every app opens by mouse, touch and keyboard
- [ ] `npm run build`, type check and tests pass
- [ ] Works on phone and desktop, muted and with reduced motion
- [ ] No placeholder text, console errors or external requests
- [ ] No phone number, personal email, photos, employer internals or keys
