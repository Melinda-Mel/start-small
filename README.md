# 日拱一卒 | Start Small

🚀 **在线试用 | Try it online**：https://melinda-mel.github.io/start-small/ ——打开就能用，不用下载。Open it and start using it right away, no download needed.

把拖延症任务拆成能立刻上手的小步骤，一步步做完；也帮你从一堆事里排出「今天先做哪件」，不用卡在选哪个上；每天固定要做的事，还有一条「日课」链带着你走完。单文件网页应用，数据只存在你自己的浏览器里。

Turn a daunting task into tiny first steps you can start right away — and tell you which one to do first, so you never get stuck deciding; a daily chain walks you through the things you do every day. A single-file web app; your data stays in your own browser.

## 长什么样 | Screenshots

**首页：想到什么就说什么，一键拆解 | Home: say what's on your mind, get a plan**
![首页](screenshots/01-home.png)

**计划详情：拆成微步骤，一次只做一步 | Plan: broken into micro-steps, one at a time**
![计划详情](screenshots/02-plan.png)

**执行页：点「接着走」进入，只显示当前一步 + 计时 | Focus mode: tap "接着走" for one step at a time, with a timer**
![执行页](screenshots/03-nav.png)

**今天先做：按截止日期排好，告诉你先动哪件 | Today's pick: sorted by deadline, tells you what to start**
![今天先做](screenshots/04-today.png)

**日课：固定流程一条链，计时器带你走完 | Daily chain: a fixed routine walked through with a timer**
![日课](screenshots/05-flow.png)

## 三个 Tab | Three tabs

底部有三个 Tab，对应几种卡住的时刻：

There are three tabs at the bottom, for the different moments when you get stuck:

**💡 给我方案（左边）** —— 用来拆解。
把一件让你发怵的大事随手写进去，点「给我方案」，它会自动拆成几个能立刻上手的小步骤。适合"我知道要做，但不知道从哪下手"的时候。
**💡 Give me a plan (left)** — for breaking things down.
Type a big, intimidating task, hit "给我方案" (Give me a plan), and it splits it into small steps you can start right away. Use this when you know what to do but don't know where to begin.

**🎯 今天先做（中间）** —— 用来选先做哪件。
它把你手上所有没做完的计划按截止日期排好，直接告诉你"今天就从这个开始"，点一下就跳进去接着做。适合"一堆事堆着，反而卡在先做哪个"的时候——对拖延症和 ADHD 来说，分不清优先级往往才是真正卡住的地方，这个 Tab 就是帮你把这步决定省掉。
**🎯 Today's pick (middle)** — for choosing what to do first.
It takes all your unfinished plans, sorts them by deadline, and flat-out tells you "start with this one today." Tap it and you're straight into the task. Use this when too many things pile up and you freeze over which to do first — for people with procrastination or ADHD, not knowing the priority is often the real blocker. This tab removes that decision for you.

**⛓️ 日课（右边）** —— 用来过每天固定要做的事。
把固定流程（晨间启动、睡前复盘这类）排成一条链，点开始，计时器一步步带你走完，今天不需要做任何决定。走完自动记一天，断签不清零，只记好日子。
**⛓️ Daily chain (right)** — for the things you do every day.
Line up a fixed routine (morning kick-off, evening review), hit start, and a timer walks you through step by step — no decisions needed today. Finishing logs the day; streaks never reset, only the good days count.

## 怎么用 | How to use

1. 下载 `index.html`：点进这个文件，在右上角点「Raw / 下载」另存到本地，然后双击用浏览器打开即可。
   Download `index.html`: open the file, click "Raw / Download" at the top right, save it locally, then double-click to open it in a browser.
2. 第一次打开会让你填 **DeepSeek API Key**。去 [platform.deepseek.com](https://platform.deepseek.com) 注册、充值几元、创建一个 Key，复制粘贴进来。
   On first open you'll be asked for a **DeepSeek API Key**. Sign up at [platform.deepseek.com](https://platform.deepseek.com), add a little credit, create a key, and paste it in.
3. 不知道怎么拆 → 用左边的「给我方案」；不知道先做哪个 → 用中间的「今天先做」；每天固定要做的事 → 用右边的「日课」，点开始跟着计时走。
   Don't know how to break it down → "给我方案" (left). Don't know what to do first → "今天先做" (middle). Fixed daily routine → "日课" (right), hit start and follow the timer.
4. 拆好之后点「接着走」，一次只显示一步，还会帮你计时。做完一步再走下一步。
   After planning, tap "接着走" (Keep going) to focus on one step at a time, with a timer. Finish one step before moving to the next.

## 最近更新 | Recent changes

- **首页双小 Tab | Home subtabs**: 首页「最近 / 灵感」分成两个小标签，切换查看，任务和灵感全部铺开不再只显示 6 条。
  The home screen splits into "Recent / Ideas" subtabs; switch between them and see every entry — no more six-item cutoff.
- **灵感本按新到旧排 | Ideas sorted newest-first**: 新记的念头排最上面，同一天的按记的先后；老数据也能正确排序。
  Newly saved ideas appear at the top; ideas from the same day keep their original order. Older entries sort correctly too.
- **灵感不再被吞 | No more lost ideas**: 老数据补齐独立编号，同一天记两条一样的内容也会各自保留。
  Legacy entries get stable IDs, so two identical thoughts on the same day are both kept.
- **步骤排序更稳 | More reliable ranking**: 「今天先做」优先看截止日期，没日期的交给 AI 排；点第一名直接接着做。
  "Do today" ranks by deadline first, then AI for the rest; tapping the top item opens it right away.
- **日课 Tab | Daily chain tab**: 固定流程排成链，计时器带你一步步走，断签不清零。
  Fixed routines as chains with a step-by-step timer; missing a day never resets your streak.

## 拆解策略 | How it breaks things down

拆解不是随便切段，背后有一套固定策略。灵感来自 Goblin Tools 的 Magic ToDo，结合 ADHD 用户「动不了」的实际卡点重新设计：
The breakdown follows a fixed strategy, inspired by Goblin Tools' Magic ToDo and redesigned around where people with ADHD actually get stuck:

- **全量承接 | Catch everything**：你口喷的一大段话，里面的博主、平台、工具、数量、期限、愿望逐条清点，每条都要有去处——成一步、并进步、或进标题，不许丢。
  Everything in your rant gets inventoried — people, platforms, tools, numbers, deadlines, wishes — and each one lands somewhere: a step, merged into a step, or the plan title.
- **先定事、再搭台、后开工 | Decide, build, then do**：没拍板的选择先给一步去试，搭工具建表格跟上，然后才是日常干活。
  Undecided choices get a step first (try them, pick one), then setup (build the sheet, wire the tools), then the daily work.
- **愿望翻译成动作 | Wishes become steps**：「希望一年做到 10 万粉」会被拆成「写下涨粉路线」这种能动手的一步，不是口号，也不许丢。
  "I hope to hit 100k followers in a year" becomes an actionable step like "draft the growth roadmap" — never a slogan, never dropped.
- **后半段不砍 | Don't stop at launch**：拆到「发出第一条」不算完——看数据、复盘优化、涨粉策略、找业务机会这些运营增长块必须各占一步，不然只算拆了一半。
  Stopping at "publish the first post" is only half a plan — reviewing data, iterating, growth strategy, and business ideas each get their own steps.
- **长口喷自动加步 | Longer rants, more steps**：原话超过约 120 字，步数预算自动升一档，避免大项目被挤成 8 步；嫌多可以在设置里调「粗」。
  Rants over ~120 characters automatically get a bigger step budget, so big projects don't get squeezed into 8 steps. Prefer fewer? Set it to "粗" (coarse) in Settings.

## 还有这些 | More inside

- **教练盯着你 | A coach on your back**：执行页有一位教练陪你一步步走、说话打气。六位人选：行动官、鼓掌官、同行者、实干家、挑剔官、结果官，点头像就能换。教练只负责盯人和说话，不参与拆解逻辑。
  The focus page comes with a coach who walks you through each step and talks you through it — six to choose from, swap them anytime. Coaches cheer; they don't plan.
- **越用越懂你 | Learns your taste**：你手动改过的步骤、整份重拆时补充的条件，都会被记成拆解偏好（只存你本机），下次拆解自动带上。
  Manual tweaks and conditions you add when re-breaking a plan are remembered as preferences (on your device only) and applied automatically next time.
- **步骤能再加工 | Steps are editable**：哪一步还是太大 →「再拆细」；不顺眼 →「让教练改这步」；整份计划能「改原话」看回你当时的原话，改完可「整份重拆」。
  Any step can be split further or rewritten by the coach; the whole plan can be re-broken from your edited original words.
- **日课能攒 | Routines are buildable**：新建日课从模板一键起步，名称、图标、步骤、每步时长、顺序都能改；跑课时可暂停、可跳过。
  Build routines from ready-made templates; edit names, icons, steps, durations and order; pause or skip mid-run.
- **念头随手记 | Catch stray thoughts**：右下角「记一下」，冒出来的念头一句话存下，不打断手上的事。首页有路线库（拆过的计划都在）和活跃热力图，坚持了多少天一眼看得见。
  The "记一下" button in the corner saves a stray thought in one line without interrupting what you're doing. The home page keeps a library of past plans and an activity heatmap, so your streak is visible at a glance.
- **设置 | Settings**：个人画像（每次拆解都带上）、拆多细（粗 / 中 / 细）、拆解模型（Flash 便宜 / Pro 更强）、导出备份 / 导入备份。
  Settings: personal profile, step granularity (coarse / mid / fine), planning model (Flash cheap / Pro stronger), export / import backup.

## 常见问题 | FAQ

**为什么不内置一个 Key，要我自己填？**
内置就等于替所有人付 API 费用，也把别人的用量堆到同一个账号上。这里不内置任何密钥，Key 只存在你自己的浏览器里，不上传、不进备份。
**Why isn't a key built in — why do I need my own?**
A built-in key would mean paying for everyone's API calls and piling their usage onto one account. No key is bundled here; yours stays in your own browser and is never uploaded or backed up.

**断网还能用吗？**
拆解任务和「今天先做」排序要联网调 DeepSeek；已经拆好的计划、执行页的倒计时、日课（整条链和计时器）、本机数据都不需要网。
**Does it work offline?**
Breaking a task down and the "Today's pick" ranking need the internet for DeepSeek. Once a plan exists, the focus page with its timer, the whole Daily chain feature, and all your local data work offline.

**数据会丢吗？**
数据只存在浏览器里，清浏览器数据或换浏览器就没了。设置里有「导出备份 / 导入备份」，建议偶尔导出一份存着。没有云同步，这是刻意的。
**Can I lose my data?**
Data lives only in the browser — clearing browser data or switching browsers erases it. There's an export/import backup in Settings; export a copy now and then. No cloud sync is intentional.

**手机上能用吗？**
能。用手机浏览器打开 `index.html` 就行，加到主屏幕后跟 App 一样。上面的截图就是手机界面。
**Can I use it on my phone?**
Yes. Open `index.html` in a mobile browser; add it to the home screen and it acts like an app. The screenshots above are the mobile view.

**代码能改吗？**
能，MIT 许可，随便改、随便分发。
**Can I change the code?**
Yes — MIT licensed. Fork it, change it, share it.

## 隐私 | Privacy

- 数据只存本机浏览器（localStorage），不联网、不上传。
  All data stays in your local browser (localStorage). Nothing is uploaded.
- 代码里不含任何 API Key，密钥只你自己填、只存在你设备上。
  No API Key is bundled in the code. You supply your own, stored only on your device.
- 没有云同步、没有账号、没有统计。
  No cloud sync, no accounts, no analytics.

## 说明 | Notes

- 需要联网调用 DeepSeek 才能拆解任务（会消耗你自己的 Key 额度，费用极低）。
  An internet connection is required to call DeepSeek for planning (uses your own key's quota, very low cost).
- 建议用 Chrome / Edge / Safari 最新版。
  Recommended: latest Chrome / Edge / Safari.

## 灵感来源 | Inspired by

这个工具的思路，是一条从心理学研究一路传下来的链子：
The idea behind this tool traces back through a chain, starting in psychology research:

- **Goblin Tools**（[goblin.tools](https://goblin.tools)）——比利时工程师 Bram De Buyser 一个人写和维护的免费网页工具。它的 Magic ToDo 把大任务拆成小步骤，是给 ADHD 和神经多样性人群设计的，靠的是认知行为疗法里的「任务外化」：第一步越小，越容易开始。
  **Goblin Tools** ([goblin.tools](https://goblin.tools)) — a free web toolkit written and maintained by a single Belgian engineer, Bram De Buyser. Its Magic ToDo breaks big tasks into small steps, designed for ADHD and neurodivergent people, drawing on "task externalization" from cognitive behavioral therapy: the smaller the first step, the easier it is to start.

- **PlanCoach**——iOS App，把这套拆解思路做成了带 AI 教练角色的产品，主打「极致具体」的步骤。2025 年小红书 × Google Cloud 黑客松效率赛道一等奖。
  **PlanCoach** — an iOS app that turned this breakdown approach into a product with AI coach characters, focused on extremely concrete steps. First prize in the Efficiency track at the 2025 Xiaohongshu × Google Cloud hackathon.

**日拱一卒 | Start Small** 站在这些前人的基础上，把同一套想法做成开源、单文件、数据只在你自己手里的版本。
**Start Small** builds on their work: the same idea, as an open-source, single-file version where your data stays with you.

代码完全独立编写，未使用任何一方的源码。
All code is written from scratch; no source code from any of the above is used.

## 技术 | Tech

- 单个 HTML 文件，双击就能用——不用安装、不用构建、没有第三方依赖。
  One HTML file, double-click to run — no install, no build, no third-party dependencies.
- 原生 HTML / CSS / JavaScript，数据存浏览器 localStorage。
  Plain HTML / CSS / JavaScript; data lives in localStorage.
- 只在拆解和排序时调 DeepSeek（Flash 模型，便宜）。
  DeepSeek (the cheap Flash model) is called only for planning and ranking.
- 完整可读、不混淆、无云同步——想审查代码一眼看得清。
  Fully readable, unminified, no cloud sync — easy to audit.

## 许可证 | License

MIT——随便用、随便改，保留版权声明即可。详见 [LICENSE](LICENSE)。
MIT — use it, change it, share it; just keep the copyright notice. See [LICENSE](LICENSE).
