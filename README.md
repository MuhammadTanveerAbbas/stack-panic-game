<a id="top"></a>

<div align="center">

<img src="public/favicon.svg" alt="Stack Panic logo" width="80" height="80">

<h1>Stack Panic</h1>

<p><strong>Drag your team onto incoming SaaS tasks before they crash your startup.</strong></p>

<p>
  <img src="https://img.shields.io/badge/React-18.3.1-181717?style=flat-square&logo=react&logoColor=white" alt="React 18.3.1">
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-181717?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9.3">
  <img src="https://img.shields.io/badge/Vite-5.4.21-181717?style=flat-square&logo=vite&logoColor=white" alt="Vite 5.4.21">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.19-181717?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3.4.19">
  <img src="https://img.shields.io/badge/Vitest-3.2.7-181717?style=flat-square&logo=vitest&logoColor=white" alt="Vitest 3.2.7">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MuhammadTanveerAbbas/stack-panic-game?style=flat-square" alt="License"></a>
</p>

<p>
  <a href="https://stack-panic.vercel.app/"><img src="https://img.shields.io/badge/Live_app-2EB88A?style=for-the-badge&logo=vercel&logoColor=white" alt="Live app"></a>
</p>

<a href="https://stack-panic.vercel.app/"><img src="docs/images/og.png" alt="Stack Panic: Real-time SaaS ops game with startup chaos" width="100%"></a>

<p>
  <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="14" height="14" alt=""> Features</a> ·
  <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%236366F1" width="14" height="14" alt=""> Setup</a> ·
  <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%230EA5E9" width="14" height="14" alt=""> Structure</a> ·
  <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%23EC4899" width="14" height="14" alt=""> Case study</a> ·
  <a href="#learnings"><img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23EAB308" width="14" height="14" alt=""> Learnings</a>
</p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%233B82F6" width="22" height="22" alt=""> Overview

**Problem:** SaaS founders spend their days fire-fighting incidents, angry customers and investor pings, but most work-themed games are slow idle clickers.

**Solution:** Stack Panic takes incoming tasks, turns them into a live board of incidents, and lets you drag three team members onto them. It returns a score, streaks, match history and a top-10 leaderboard kept on your device.

> [!NOTE]
> Status: stable, version 1.0.0. Last verified on 2026-12-23.

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="22" height="22" alt=""> Features

| Feature | What you can do | What you get |
|---|---|---|
| <img src="https://api.iconify.design/lucide/timer.svg?color=%23EF4444" width="14" height="14" alt=""> **Real-time spawning** | Play on a live board while tasks keep arriving | Spawn rate and board cap grow with each tier |
| <img src="https://api.iconify.design/lucide/users.svg?color=%238B5CF6" width="14" height="14" alt=""> **Team specialists** | Match Dev, Designer or AI Agent to their task type | Double resolve speed and bonus points |
| <img src="https://api.iconify.design/lucide/trending-up.svg?color=%2310B981" width="14" height="14" alt=""> **5 escalating tiers** | Climb from a calm sprint to full meltdown | Difficulty ramps for 5 tiers, then overtime |
| <img src="https://api.iconify.design/lucide/flame.svg?color=%23F97316" width="14" height="14" alt=""> **Streak bonuses** | Chain 5 resolves without a crash | A 500-point streak bonus |
| <img src="https://api.iconify.design/lucide/save.svg?color=%230EA5E9" width="14" height="14" alt=""> **Auto-save and resume** | Close the tab and come back | The run resumes from localStorage |
| <img src="https://api.iconify.design/lucide/trophy.svg?color=%23EAB308" width="14" height="14" alt=""> **Local leaderboard** | Compete against your own best runs | A top-10 board stored on the device |
| <img src="https://api.iconify.design/lucide/history.svg?color=%236366F1" width="14" height="14" alt=""> **Match history** | Review your last games | The last 10 runs with score, level, resolved tasks and outcome |
| <img src="https://api.iconify.design/lucide/volume-x.svg?color=%23EC4899" width="14" height="14" alt=""> **Sound control** | Mute the Web Audio effects | The mute choice persists in a cookie |
| <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%2314B8A6" width="14" height="14" alt=""> **Three input styles** | Drag and drop, click a member then a task, or use keys 1, 2, 3 | The same assignment on mouse, touch and keyboard |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%236366F1" width="22" height="22" alt=""> Setup

**You need:** Node.js 18 or newer (tested on Node 26), pnpm (a pnpm lockfile is committed), and optionally a Groq API key.

```bash
git clone https://github.com/MuhammadTanveerAbbas/stack-panic-game.git
cd stack-panic-game
pnpm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Required | Where to get it | Browser safe |
|---|---|---|---|
| `GROQ_API_KEY` | No | https://console.groq.com/keys | No |

> [!WARNING]
> Never commit `.env.local` or expose a secret key to the browser. The game reads this key only in the Vite dev middleware and the Vercel function.

Start the app:

```bash
pnpm dev
```

Open http://localhost:8080. You should see the Stack Panic landing page with a Play Now button.

<details>
<summary><strong>All commands</strong></summary>

| Command | What it does |
|---|---|
| `pnpm dev` | Starts local development on port 8080 |
| `pnpm build` | Creates the production build in `dist/` |
| `pnpm build:dev` | Builds in development mode |
| `pnpm preview` | Serves the production build locally |
| `pnpm lint` | Runs ESLint over the repo |
| `pnpm typecheck` | Runs the TypeScript project build |
| `pnpm test` | Runs Vitest once |
| `pnpm test:watch` | Runs Vitest in watch mode |

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem | Cause | Fix |
|---|---|---|
| `AI task title unavailable` in the browser console | No `GROQ_API_KEY`, so `/api/generate-task` answers 503 | Add the key to `.env.local` and restart, or ignore it: the game uses curated titles |
| `Port 8080 is in use` | Another dev server is running | Stop it, or accept the port Vite offers |

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%2314B8A6" width="22" height="22" alt=""> Usage

1. Open the landing page and press START GAME.
2. Enter a name, or leave it blank for a random founder name.
3. Drag a team member onto a task card, or click a member and then the task. Keys 1, 2 and 3 select Dev, Designer and AI Agent.
4. Match specialists to their task type for double speed and bonus points, and keep tasks from expiring.
5. Reach Level 5 alive to survive the campaign, then keep going in overtime. Your score lands in the on-device leaderboard.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%238B5CF6" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["Player"] --> A["React SPA (Vite)"]
    A --> R["Game loop and reducer"]
    R --> L[("localStorage and cookies")]
    A --> F["api/generate-task"]
    F --> G["Groq API"]
```

| Area | Tool and version | Role |
|---|---|---|
| Framework | React 18.3.1 with Vite 5.4.21 | Client-rendered SPA served as static files |
| Language | TypeScript 5.9.3 | Types for game state, storage and UI |
| Styling | Tailwind CSS 3.4.19 | NeoBrutalism tokens, layout and utilities |
| Drag and drop | @dnd-kit/core 6.3.1 | Mouse, touch and keyboard sensors |
| Data | localStorage and cookies | Saves, history, leaderboard, name, mute and high score |
| AI | Groq API, model openai/gpt-oss-120b | Optional task titles through the server proxy. Without it the game uses curated titles |
| Hosting | Vercel | Static SPA, one AI function and a health function |

**Security:** There are no accounts and no database. Game data stays in the player's browser. The Groq key is read server-side in `api/generate-task.ts` and is never bundled into the client. The CSP and security headers are set in `vercel.json`.

<details>
<summary><strong>API reference</strong></summary>

`POST /api/generate-task`: returns one AI-generated task title.

```json
{ "type": "bug" }
```

```json
{ "title": "Production is down in the EU region" }
```

| Status | Meaning | Fix |
|---|---|---|
| 200 | Title returned | Nothing |
| 400 | Unknown task type or invalid JSON | Send `bug`, `feature`, `angry_customer` or `investor_ping` |
| 502 | Groq failed or returned nothing usable | Retry. The game falls back to curated titles automatically |
| 503 | No `GROQ_API_KEY` on the server | Set the environment variable |

`GET /api/health`: returns `{ "status": "ok" }` with a timestamp.

</details>

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%230EA5E9" width="22" height="22" alt=""> Structure

```text
stack-panic-game/
    api/
        _lib/
            groq.ts                 shared Groq model, prompt and title sanitizer
        generate-task.ts            serverless proxy that keeps the Groq key private
        health.ts                   JSON health check endpoint
    docs/
        images/
            og.png                  social card, also the README hero
    public/
        icons/                      logo, X icon and PWA icons
        images/                     social card and Apple touch icon
        favicon.ico                 browser tab icon
        favicon.svg                 browser tab icon, source SVG
        llms.txt                    short summary for AI tools
        manifest.json               web app manifest
        robots.txt                  crawler rules
        sitemap.xml                 one canonical URL
    src/
        components/
            game/                   board, header, footer, modals, landing, task cards
            ui/                     four kept primitives: toast, toaster, sonner, tooltip
            ErrorBoundary.tsx       catches render errors and offers a reboot
        game/
            constants.ts            level config, titles, scores, survival rule
            reducer.ts              all game state transitions
            reducer.test.ts         reducer tests
            sounds.ts               Web Audio tones
            storage.ts              localStorage and cookie persistence
            types.ts                game types
            ui-constants.ts         task labels and score verdict lines
            useGameLoop.ts          tick loop, spawning, autosave
        hooks/
            use-toast.ts            toast state hook
            useEscapeClose.ts       closes modals on Escape
        lib/
            cookies.ts              cookie helpers
            groq.ts                 client call to the AI proxy
            utils.ts                cn() class helper
        pages/
            Index.tsx               the game route
            NotFound.tsx            404 page
        test/
            setup.ts                jsdom test setup
        App.tsx                     providers and routes
        index.css                   Tailwind entry, theme tokens, animations
        main.tsx                    mount point
        vite-env.d.ts               Vite type declarations
    .env.example                    required variable names
    components.json                 shadcn/ui config
    eslint.config.js                lint rules
    index.html                      metadata, structured data, static fallback
    package.json                    scripts and dependencies
    pnpm-lock.yaml                  dependency lockfile
    pnpm-workspace.yaml             pnpm build approvals
    postcss.config.js               PostCSS plugins
    tailwind.config.ts              theme tokens and content paths
    tsconfig.json                   TypeScript project references
    tsconfig.app.json               app TypeScript config
    tsconfig.node.json              tooling TypeScript config
    vercel.json                     headers, redirects and 404 routing
    vite.config.ts                  dev server, AI dev middleware, aliases
    vitest.config.ts                test runner config
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%233B82F6" width="18" height="18" alt=""> Key files

| File | What it does | Why it exists | How it connects |
|---|---|---|---|
| `src/main.tsx` | Mounts React on `#root` | Single entry point | Loads `App.tsx` and `index.css` |
| `src/App.tsx` | Wraps the app in the error boundary, query client, tooltip provider and router | One place for providers | Routes `/` to `Index.tsx` and everything else to `NotFound.tsx` |
| `src/components/game/GameBoard.tsx` | Orchestrates a run: board, team sidebar, modals, keyboard shortcuts, leaderboard writes | Keeps screens and game loop connected | Reads `useGameLoop`, renders `TaskCard`, `TeamMemberToken`, `GameHeader`, `GameFooter` |
| `src/game/useGameLoop.ts` | Runs the 100 ms tick, spawns tasks, levels up, autosaves | The clock of the whole game | Dispatches to `reducer.ts`, calls `lib/groq.ts`, writes with `storage.ts` |
| `src/game/reducer.ts` | Pure state machine: spawn, assign, tick, resolve, crash, pause, level up | One testable place for every rule | Consumed by `useGameLoop`, covered by `reducer.test.ts` |
| `src/game/storage.ts` | Saves state, history, leaderboard, name, mute and high score | Persistence without a backend | Uses localStorage and `lib/cookies.ts` |
| `src/lib/groq.ts` | Posts a task type to `/api/generate-task` | Keeps the AI key out of the browser | Mirrors `api/generate-task.ts` |
| `api/generate-task.ts` | Vercel function that calls Groq | Server-side key handling | Imports `api/_lib/groq.ts` |
| `index.html` | Metadata, JSON-LD, fonts, static fallback content | SEO, AEO and AI crawler readiness | Vite injects the app script here |
| `vercel.json` | CSP, security headers, redirects, 404 routes | Deployment-level behavior | Applies to the static SPA and the functions |
| `vite.config.ts` | Dev server on 8080, AI dev middleware, `@` alias | Local dev parity with production | Imports `api/_lib/groq.ts` |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%23EC4899" width="22" height="22" alt=""> Tech stack

| Tool | Role |
|---|---|
| <img src="https://api.iconify.design/logos/react.svg" width="18" height="18" alt=""> **React** | UI and state rendering |
| <img src="https://api.iconify.design/logos/typescript-icon.svg" width="18" height="18" alt=""> **TypeScript** | Types across game logic and components |
| <img src="https://api.iconify.design/logos/vitejs.svg" width="18" height="18" alt=""> **Vite** | Dev server and production build |
| <img src="https://api.iconify.design/logos/tailwindcss-icon.svg" width="18" height="18" alt=""> **Tailwind CSS** | NeoBrutalism styling and tokens |
| <img src="https://api.iconify.design/logos/vitest.svg" width="18" height="18" alt=""> **Vitest** | Unit tests for the reducer |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%23F97316" width="22" height="22" alt=""> How it works

1. **Boot:** `main.tsx` mounts `App.tsx`, which routes `/` to the game and every other path to the 404 page. `index.html` already contains readable fallback content for crawlers that do not run JavaScript.
2. **Start:** the landing page collects a name, then `START_GAME` resets the run. `useGameLoop.ts` starts a 100 ms interval that dispatches `TICK` and spawns tasks on the level schedule, asking `/api/generate-task` for a title when AI is configured.
3. **Play:** assigning a member to a task starts resolve progress in `reducer.ts`. Specialists resolve at double speed, the AI agent at 1.5x with a 30% hallucination chance, and each resolved task scores by difficulty plus streak bonuses.
4. **Persist and end:** `storage.ts` debounces saves to localStorage while cookies keep the name, mute and high score. Expired tasks and board overflow cost HP, zero HP ends the run, and the result is written to history and the top-10 leaderboard.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%23EC4899" width="22" height="22" alt=""> Case study

**Context:** a solo browser game by Muhammad Tanveer Abbas, aimed at founders and developers who enjoy jokes about startup chaos.

**Problem:** make SaaS operations fun in short sessions, with fast feedback and no sign-up friction.

**Constraints:** browser only, no backend for core play, no accounts, and the whole game must run on a phone-sized screen.

**Approach:** a React single page app with a pure reducer for all game rules, dnd-kit for assignment, local persistence for saves and scores, and an optional AI title generator behind a serverless function.

| Decision | Chosen | Alternative | Reason | Cost of this choice |
|---|---|---|---|---|
| Persistence | localStorage and cookies | Accounts plus a database | Zero infrastructure and instant play | Scores stay on one device |
| Game state | One pure reducer | Local state spread across components | Rules are testable in isolation | More action boilerplate |
| AI titles | Optional, via a server proxy | Direct browser call with a public key | The key never reaches the client | Needs a serverless function and an env var |
| Delivery | Vite SPA | SSR framework | Simple static hosting | Crawlers rely on static fallback content in `index.html` |

**Outcome:** the game ships with 5 escalating tiers, overtime, local leaderboard and history. The reducer suite covers start, spawn, overflow, assignment, resolve, crash, pause clock and game over. No player metrics are claimed.

<a id="learnings"></a>

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23EAB308" width="22" height="22" alt=""> Learnings

| Challenge | What I learned | What I would change |
|---|---|---|
| The Groq model id used at launch was retired for free and developer tiers in August 2026, so AI titles silently fell back | Third-party model ids are a moving target. Keep them in one shared module and make the fallback visible | Show a small "curated titles" note when AI is unavailable |
| A browser-exposed API key is readable by anyone | Provider keys belong on the server, even for a small game | Nothing, it now goes through `api/generate-task.ts` |
| Touch drags fired by accident | Drag activation needs a small delay and tolerance on touch | Nothing, the sensors already use constraints |

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%230EA5E9" width="22" height="22" alt=""> Deployment

Deploy to Vercel with the variables from Setup:

```bash
vercel --prod
```

Then check:

1. [ ] The landing page loads and a run can be started and finished.
2. [ ] `/api/health` responds and `/api/generate-task` returns a title when `GROQ_API_KEY` is set.
3. [ ] An unknown URL renders the 404 page with status 404, and the security headers appear in the response.

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23F59E0B" width="22" height="22" alt=""> Limitations

1. Scores, saves and preferences live on one device. There are no accounts and no cloud leaderboard.
2. AI task titles need a server key. Without it the game plays the same with curated titles.
3. Difficulty caps at tier 5, so levels after 5 play like tier 5 with a higher number.
4. The interface is English only.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%2310B981" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `pnpm lint`, `pnpm typecheck` and `pnpm test` first. Report security issues privately through the repository's Security tab on GitHub.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%236366F1" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%238B5CF6" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/stack-panic-game"><img src="https://api.iconify.design/lucide/star.svg?color=%23EAB308" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/stack-panic-game/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%233B82F6" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/stack-panic-game/releases"><img src="https://api.iconify.design/lucide/rocket.svg?color=%236366F1" width="14" height="14" alt=""> Releases</a> ·
<a href="https://muhammadtanveerabbas.vercel.app"><img src="https://api.iconify.design/lucide/globe.svg?color=%230EA5E9" width="14" height="14" alt=""> Website</a> ·
<a href="https://tanveer-resume.netlify.app"><img src="https://api.iconify.design/lucide/file-text.svg?color=%23F97316" width="14" height="14" alt=""> Resume</a> ·
<a href="https://github.com/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/github.svg?color=%23181717" width="14" height="14" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg?color=%23000000" width="14" height="14" alt=""> X</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/linkedin.svg?color=%230A66C2" width="14" height="14" alt=""> LinkedIn</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/stack-panic-game/pulls"><img src="https://api.iconify.design/lucide/code.svg?color=%2310B981" width="14" height="14" alt=""> Contribute</a>
