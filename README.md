# 日拱一卒 | Start Small

把拖延症任务拆成能立刻上手的小步骤，一步步做完；也帮你从一堆事里排出「今天先做哪件」，不用卡在选哪个上。单文件网页应用，数据只存在你自己的浏览器里。

Turn a daunting task into tiny first steps you can start right away — and tell you which one to do first, so you never get stuck deciding. A single-file web app; your data stays in your own browser.

## 长什么样 | Screenshots

**首页：想到什么就说什么，一键拆解 | Home: say what's on your mind, get a plan**
![首页](screenshots/01-home.png)

**计划详情：拆成微步骤，一次只做一步 | Plan: broken into micro-steps, one at a time**
![计划详情](screenshots/02-plan.png)

**执行页：点「接着走」进入，只显示当前一步 + 计时 | Focus mode: tap "接着走" for one step at a time, with a timer**
![执行页](screenshots/03-nav.png)

**今天先做：按截止日期排好，告诉你先动哪件 | Today's pick: sorted by deadline, tells you what to start**
![今天先做](screenshots/04-today.png)

## 两个 Tab | Two tabs

底部有两个 Tab，对应两种卡住的时刻：

There are two tabs at the bottom, for the two moments when you get stuck:

**💡 给我方案（左边）** —— 用来拆解。
把一件让你发怵的大事随手写进去，点「给我方案」，它会自动拆成几个能立刻上手的小步骤。适合"我知道要做，但不知道从哪下手"的时候。
**💡 Give me a plan (left)** — for breaking things down.
Type a big, intimidating task, hit "给我方案" (Give me a plan), and it splits it into small steps you can start right away. Use this when you know what to do but don't know where to begin.

**🎯 今天先做（右边）** —— 用来选先做哪件。
它把你手上所有没做完的计划按截止日期排好，直接告诉你"今天就从这个开始"，点一下就跳进去接着做。适合"一堆事堆着，反而卡在先做哪个"的时候——对拖延症和 ADHD 来说，分不清优先级往往才是真正卡住的地方，这个 Tab 就是帮你把这步决定省掉。
**🎯 Today's pick (right)** — for choosing what to do first.
It takes all your unfinished plans, sorts them by deadline, and flat-out tells you "start with this one today." Tap it and you're straight into the task. Use this when too many things pile up and you freeze over which to do first — for people with procrastination or ADHD, not knowing the priority is often the real blocker. This tab removes that decision for you.

## 怎么用 | How to use

1. 下载 `index.html`，用浏览器打开（双击即可）。
   Download `index.html` and open it in a browser (double-click works).
2. 第一次打开会让你填 **DeepSeek API Key**。去 [platform.deepseek.com](https://platform.deepseek.com) 注册、充值几元、创建一个 Key，复制粘贴进来。
   On first open you'll be asked for a **DeepSeek API Key**. Sign up at [platform.deepseek.com](https://platform.deepseek.com), add a little credit, create a key, and paste it in.
3. 不知道怎么拆 → 用左边的「给我方案」；不知道先做哪个 → 用右边的「今天先做」。
   Don't know how to break it down → use the left tab "给我方案". Don't know what to do first → use the right tab "今天先做".
4. 拆好之后点「接着走」，一次只显示一步，还会帮你计时。做完一步再走下一步。
   After planning, tap "接着走" (Keep going) to focus on one step at a time, with a timer. Finish one step before moving to the next.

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
