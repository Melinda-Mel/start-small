# 日拱一卒 | Start Small

把拖延症任务拆成能立刻上手的小步骤，一步步做完。单文件网页应用，数据只存在你自己的浏览器里。

Turn a daunting task into tiny first steps you can start right away. A single-file web app; your data stays in your own browser.

## 长什么样 | Screenshots

**首页：想到什么就说什么，一键拆解 | Home: say what's on your mind, get a plan**
![首页](screenshots/01-home.png)

**计划详情：拆成微步骤，一次只做一步 | Plan: broken into micro-steps, one at a time**
![计划详情](screenshots/02-plan.png)

**执行页：点「接着走」进入，只显示当前一步 + 计时 | Focus mode: tap "接着走" for one step at a time, with a timer**
![执行页](screenshots/03-nav.png)

**今天先做：按截止日期排好，告诉你先动哪件 | Today's pick: sorted by deadline, tells you what to start**
![今天先做](screenshots/04-today.png)

## 怎么用 | How to use

1. 下载 `index.html`，用浏览器打开（双击即可）。
   Download `index.html` and open it in a browser (double-click works).
2. 第一次打开会让你填 **DeepSeek API Key**。去 [platform.deepseek.com](https://platform.deepseek.com) 注册、充值几元、创建一个 Key，复制粘贴进来。
   On first open you'll be asked for a **DeepSeek API Key**. Sign up at [platform.deepseek.com](https://platform.deepseek.com), add a little credit, create a key, and paste it in.
3. 输入你想做的事，点「给我方案」，它会拆成微步骤。
   Type what you need to do, hit "给我方案" (Give me a plan), and it breaks the task into micro-steps.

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
