# Start here

1. Unzip so the folder is `/Applications/projects/dev-new-year` (use `~/projects/dev-new-year` if macOS asks for admin rights).
2. Check Node.js with `node -v`. You need 20.19+ or 22.12+.
3. Open the Claude desktop app, Code tab, choose this folder, start a local session.
4. Paste the prompt below.

## The prompt

```
Read CLAUDE.md and docs/WEBSITE_SPEC.md completely, look at every image in docs/os, and open reference/day.html.

Build the whole website with Vite, React and TypeScript, following the build order in section 13 of the spec.

After step 1 (the ported desktop), stop and show me side-by-side screenshots with reference/day.html at desktop and phone sizes. Wait for my approval.

After I approve, continue through the remaining steps without stopping. Check each step in the browser and commit it. Put my facts in src/data/year.ts; leave unknown fields empty and list them for me at the end.

Ask before pushing or deploying.
```

## While it works
- Something looks different: "Compare with reference/day.html and match it exactly."
- At the end: "Show every app at desktop and phone sizes, run the tests and build, and list what you did not test."
- Then: "Add the GitHub Pages workflow and help me publish. Ask before pushing."
