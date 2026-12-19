<div align="center">

# Start Small · 日拱一卒

**Turn the overwhelming thing you keep putting off into one small step you can take today.**
*把一件让你发怵的大事，拆成今天就能动手的第一步。*

🌐 [简体中文](./README.md) · **English**

[![Try online](https://img.shields.io/badge/🚀_Try_online-in_your_browser-d97757?style=flat-square)](https://melinda-mel.github.io/start-small/)
[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square)](./LICENSE)
[![Single file](https://img.shields.io/badge/single_file-index.html-1c1b18?style=flat-square)](./index.html)
[![Zero build](https://img.shields.io/badge/build-none-788c5d?style=flat-square)](#architecture)
[![Local-first](https://img.shields.io/badge/data-local--first-d97757?style=flat-square)](#privacy--zero-credentials)
[![Telemetry](https://img.shields.io/badge/telemetry-0-6a9bcc?style=flat-square)](#privacy--zero-credentials)
[![Stars](https://img.shields.io/github/stars/Melinda-Mel/start-small?style=flat-square&color=d97757)](https://github.com/Melinda-Mel/start-small/stargazers)

**Pure front-end · One HTML file · No install · Your data stays in your own browser**

</div>

<div align="center">
<table>
<tr>
<td align="center"><img src="docs/screenshots/home.png" width="290" alt="Home: say what's on your mind, get a plan"></td>
<td align="center"><img src="docs/screenshots/plan.png" width="290" alt="Plan: broken into micro-steps, one at a time"></td>
</tr>
<tr>
<td align="center"><sub>Home · say what's on your mind</sub></td>
<td align="center"><sub>Plan · micro-steps, one at a time</sub></td>
</tr>
</table>
</div>

---

## Contents

- [Why this exists](#why-this-exists)
- [30-second quickstart](#30-second-quickstart)
- [Four tabs for four kinds of stuck](#four-tabs-for-four-kinds-of-stuck)
- [How it breaks things down](#how-it-breaks-things-down)
- [More inside](#more-inside)
- [Privacy & zero credentials](#privacy--zero-credentials)
- [FAQ](#faq)
- [Architecture](#architecture)
- [Inspired by](#inspired-by)
- [Contributing](#contributing)
- [License](#license)

## Why this exists

The hardest moment with procrastination and ADHD usually isn't "I don't know how to do it" — it's one of these:

- **The task is too big.** Your head says "I should start posting on Xiaohongshu", but your hands have no idea what to touch first.
- **There are too many choices.** A pile of unfinished things, and just deciding *which one to start* drains all the energy.
- **The daily stuff never sticks.** You know what to do, but alone you can't walk through it in order — miss one day and the whole thing collapses.

There is no shortage of to-do lists. What's missing is a tool that makes **starting itself** easy: one sentence in, a handful of steps so small you don't need courage out; the app decides what to do first; routines become a guided chain.

**Start Small** is built for those three moments. It doesn't nag, grade you, or add new anxiety — it just puts the next step in front of you.

## 30-second quickstart

**Fastest path — open the online version. No download, no sign-up.**

> 🚀 <https://melinda-mel.github.io/start-small/>

To run it locally (fully offline data):

1. Download [`index.html`](./index.html) (click **Raw / Download** at the top right) and double-click it to open in a browser.
2. On first launch you'll be asked for a **DeepSeek API key**: sign up at [platform.deepseek.com](https://platform.deepseek.com), add a little credit, create a key, and paste it in. The key stays in your browser on your device.
3. On the home screen, type the thing you've been avoiding, hit **"给我方案 💡" (Give me a plan)**, and it splits into steps you can start right away.
4. Tap **"接着走" (Keep going)** to focus on one step at a time with a timer — finish one, then the next.

On mobile: open the online version in your phone browser, or save `index.html` to your phone and open it there; "Add to Home Screen" makes it feel like an app.

## Four tabs for four kinds of stuck

Four tabs at the bottom, each aimed at a specific blocker instead of piling on features.

### 💡 Give me a plan — "I don't know where to start"

Type the big, intimidating task in plain words (no formatting needed) and hit the button. It breaks it into 5–16 steps you can start immediately, each with an estimated duration.

For: *"I know I have to do it, but I don't know where to begin."*

### 🔲 Four quadrants — "I don't know what to do first"

Your in-progress tasks are laid out in a 2×2 matrix by important / urgent: do important-and-urgent now, schedule important-not-urgent, delegate urgent-not-important, and drop the rest. Tap the arrow on a card to move it between quadrants, or use "AI sort" to classify everything at once.

For: *"Too many things piled up, and I freeze over which one to start."* For people with procrastination or ADHD, not knowing the priority is often the real blocker — this tab removes that decision for you.

### ⛓️ Daily chain — "The daily routine never gets finished"

Line up a fixed routine (morning kick-off, evening review, video learning) as a chain. Hit start and a timer walks you through step by step — no decisions needed today. Finishing logs the day; **missing a day never resets your streak — only the good days count.**

For: *"I want to get up early / read / exercise every day, but I can't keep it up alone."*

### 🧭 Where I'm stuck — "It's not laziness, I'm blocked"

Not sure whether it's perfectionism, an empty battery, or plain resistance? A few quick questions produce a tailored breakdown and a concrete next step.

For: *"I want to do it, but the moment I start I freeze."*

## How it breaks things down

The breakdown follows a fixed strategy, inspired by Goblin Tools' Magic ToDo and redesigned around where people with ADHD actually get stuck:

- **Catch everything.** Everything in your rant — people, platforms, tools, numbers, deadlines, wishes — gets inventoried, and each item lands somewhere: a step, merged into a step, or the plan title. Nothing is dropped.
- **Decide, build, then do.** Undecided choices get a step first (try them, pick one), then setup (build the sheet, wire the tools), then the daily work.
- **Wishes become steps.** "I hope to hit 100k followers in a year" becomes an actionable step like "draft the growth roadmap" — never a slogan, never dropped.
- **Don't stop at launch.** Stopping at "publish the first post" is only half a plan — reviewing data, iterating, growth strategy, and business ideas each get their own steps.
- **Longer rants, more steps.** Rants over ~120 characters automatically get a bigger step budget, so big projects don't get squeezed into 8 steps. Prefer fewer? Set it to "coarse" in Settings.

## More inside

| Feature | What it does |
| --- | --- |
| 🎭 **Six coaches** | The focus page comes with a coach who walks you through each step and talks you through it: Action Officer, Cheerleader, Companion, Doer, Critic, Results Officer. Swap them anytime — coaches cheer and push; they don't plan. |
| 🧠 **Learns your taste** | Manual tweaks and conditions you add when re-breaking a plan are remembered as preferences (on your device only) and applied automatically next time. |
| ✂️ **Steps are editable** | Any step can be split further or rewritten by the coach; the whole plan can be re-broken from your edited original words. |
| 🗺️ **Route library** | Save a plan that worked as a route and re-run it with one tap — no re-planning. |
| 📓 **Catch stray thoughts** | The "记一下" button in the corner saves a stray thought in one line without interrupting what you're doing; the home screen lists them all. |
| 🔥 **Activity heatmap** | A GitHub-style six-month heatmap, so your streak is visible at a glance — and no shaming when it breaks. |
| ⚙️ **Settings** | Personal profile (applied to every breakdown), step granularity (coarse / mid / fine), planning model (Flash cheap / Pro stronger), export / import backup. |

## Privacy & zero credentials

- **No bundled key.** There is no API key in the code and no one's usage is billed to a shared account; you bring your own key, stored only in your browser.
- **Data stays on your device** (`localStorage`): no uploads, no accounts, no cloud sync, no analytics.
- **The only outbound request** is to `api.deepseek.com` for planning and ranking (with your own key); everything else works fully offline.
- **Exported backups exclude the key** on purpose, so a backup can be shared without leaking credentials.
- **Fully readable source**, unminified — audit it in one file.

> ⚠️ Data follows the URL: opening the app at a different address shows a different store. Export a backup before switching how you open it.

## FAQ

<details>
<summary><b>Why isn't a key built in — why do I need my own?</b></summary>

A built-in key would mean paying for everyone's API calls and piling their usage onto one account. No key is bundled here; yours stays in your own browser and is never uploaded or backed up.
</details>

<details>
<summary><b>Does it work offline?</b></summary>

Breaking a task down, the "Four quadrants" sorting, and the "Where I'm stuck" analysis need the internet for DeepSeek. Once a plan exists, the focus page with its timer, the whole Daily chain feature, and all your local data work offline.
</details>

<details>
<summary><b>Can I lose my data?</b></summary>

Data lives only in the browser — clearing browser data or switching browsers erases it. There's an export/import backup in Settings; export a copy now and then. No cloud sync is intentional.
</details>

<details>
<summary><b>Can I use it on my phone?</b></summary>

Yes. Open the online version in a mobile browser, or save `index.html` to your phone and open it there; "Add to Home Screen" makes it act like an app.
</details>

<details>
<summary><b>Can I change the code?</b></summary>

Yes — MIT licensed. Fork it, change it, share it.
</details>

## Architecture

```
┌──────────────────────┐      your words      ┌─────────────────────────┐
│      index.html      │ ───────────────────▶ │  api.deepseek.com       │
│  pure front-end      │ ◀─────────────────── │  /chat/completions      │
│  HTML / CSS / JS     │   micro-steps + rank │  (your own key)         │
└──────────┬───────────┘                      └─────────────────────────┘
           │
           ▼
   localStorage (your browser only)
```

- **One HTML file**, double-click to run — no install, no build, no third-party dependencies.
- **Plain HTML / CSS / JavaScript**, no framework, no bundler, no minification.
- **Data in browser `localStorage`**, no backend, no database.
- **DeepSeek is called only for planning and ranking** (default `deepseek-flash`, cheap; switchable to `deepseek-v4-pro`).
- Every view and state lives in the same file — easy to audit and fork.

## Inspired by

The idea behind this tool traces back through a chain, starting in psychology research:

- **[Goblin Tools](https://goblin.tools)** — a free web toolkit written and maintained by a single Belgian engineer, Bram De Buyser. Its Magic ToDo breaks big tasks into small steps, designed for ADHD and neurodivergent people, drawing on "task externalization" from cognitive behavioral therapy: the smaller the first step, the easier it is to start.
- **PlanCoach** — an iOS app that turned this breakdown approach into a product with AI coach characters, focused on extremely concrete steps. First prize in the Efficiency track at the 2025 Xiaohongshu × Google Cloud hackathon.

**Start Small** builds on their work: the same idea, as an open-source, single-file version where your data stays with you. All code is written from scratch; no source code from any of the above is used.

## Contributing

Issues and pull requests are welcome. The principles are simple:

- Features must reduce the friction of starting, not add new to-dos or settings.
- No accounts, no cloud sync, no analytics.
- Keep it single-file, zero-build and auditable.

Before submitting, make sure `index.html` still opens by double-click and introduces no external dependencies or keys.

## License

[MIT](./LICENSE) © 2026 Melinda — use it, change it, share it; just keep the copyright notice.
