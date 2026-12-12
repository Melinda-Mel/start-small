/**
 * 把 README 里写死、又能机械检查的行为锁成测试。
 * 不启动浏览器，不调用 DeepSeek。纯函数从 index.html 里抽出来执行；
 * 抽不出来的条款用源码断言。
 *
 * 运行：node tests/invariants.mjs
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

let failed = 0;
let passed = 0;

function ok(cond, message) {
  if (cond) {
    passed++;
    return;
  }
  failed++;
  console.error("FAIL " + message);
}

function eq(actual, expected, message) {
  const same = JSON.stringify(actual) === JSON.stringify(expected);
  ok(same, message + "\n  actual: " + JSON.stringify(actual) + "\n  expected: " + JSON.stringify(expected));
}

function extractScripts(source) {
  const out = [];
  const re = /<script>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(source))) out.push(m[1]);
  return out;
}

function regexLikely(src, slashIndex) {
  let i = slashIndex - 1;
  while (i >= 0 && /\s/.test(src[i])) i--;
  if (i < 0) return true;
  return "([{:;,=!?&|~^%+-<>*".includes(src[i]);
}

/** 从 open 字符起，跳过字符串、注释和正则，配平到对应的 close。 */
function extractBalanced(src, openIndex, openCh, closeCh) {
  let depth = 0;
  let i = openIndex;
  let mode = "code";
  while (i < src.length) {
    const c = src[i];
    const n = src[i + 1];
    if (mode === "line") {
      if (c === "\n") mode = "code";
      i++;
      continue;
    }
    if (mode === "block") {
      if (c === "*" && n === "/") {
        mode = "code";
        i += 2;
        continue;
      }
      i++;
      continue;
    }
    if (mode === "sq" || mode === "dq" || mode === "tpl") {
      if (c === "\\") {
        i += 2;
        continue;
      }
      const q = mode === "sq" ? "'" : mode === "dq" ? '"' : "`";
      if (c === q) {
        mode = "code";
        i++;
        continue;
      }
      i++;
      continue;
    }
    if (c === "/" && n === "/") {
      mode = "line";
      i += 2;
      continue;
    }
    if (c === "/" && n === "*") {
      mode = "block";
      i += 2;
      continue;
    }
    if (c === "'") {
      mode = "sq";
      i++;
      continue;
    }
    if (c === '"') {
      mode = "dq";
      i++;
      continue;
    }
    if (c === "`") {
      mode = "tpl";
      i++;
      continue;
    }
    if (c === "/" && regexLikely(src, i)) {
      i++;
      while (i < src.length) {
        if (src[i] === "\\") {
          i += 2;
          continue;
        }
        if (src[i] === "[") {
          i++;
          while (i < src.length && src[i] !== "]" && src[i] !== "\n") {
            if (src[i] === "\\") i += 2;
            else i++;
          }
          if (src[i] === "]") i++;
          continue;
        }
        if (src[i] === "/") {
          i++;
          break;
        }
        if (src[i] === "\n") break;
        i++;
      }
      while (i < src.length && /[a-z]/i.test(src[i])) i++;
      continue;
    }
    if (c === openCh) depth++;
    if (c === closeCh) {
      depth--;
      if (depth === 0) return src.slice(openIndex, i + 1);
    }
    i++;
  }
  throw new Error("配平失败，起点 " + openIndex + " 字符 " + openCh);
}

function extractFunction(src, name) {
  const token = "function " + name;
  const at = src.indexOf(token);
  if (at < 0) throw new Error("找不到函数 " + name);
  const brace = src.indexOf("{", at);
  return src.slice(at, brace) + extractBalanced(src, brace, "{", "}");
}

function extractConst(src, name) {
  const token = "const " + name + " =";
  const at = src.indexOf(token);
  if (at < 0) throw new Error("找不到常量 " + name);
  let j = src.indexOf("=", at) + 1;
  while (/\s/.test(src[j])) j++;
  const open = src[j];
  const close = open === "{" ? "}" : open === "[" ? "]" : null;
  if (!close) throw new Error(name + " 不是对象或数组");
  const body = extractBalanced(src, j, open, close);
  return "var " + name + " = " + body + ";";
}

const scripts = extractScripts(html);
ok(scripts.length === 2, "index.html 应有两段内联 script，实际 " + scripts.length);
const app = scripts[0];
const stub = scripts[1];
for (const [i, source] of scripts.entries()) {
  try {
    new vm.Script(source, { filename: "index.html script " + (i + 1) });
    ok(true, "script " + (i + 1) + " 语法通过");
  } catch (err) {
    ok(false, "script " + (i + 1) + " 语法错误：" + err.message);
  }
}

const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  Date,
  Math,
  JSON,
  Object,
  String,
  Number,
  Array,
  Set,
  Map,
};
vm.createContext(sandbox);
vm.runInContext(extractConst(app, "TIME_RULES"), sandbox);
vm.runInContext(extractConst(app, "GRAIN"), sandbox);
vm.runInContext("var LOAD_OK = true; var S = {grain:'coarse', plans:[], routes:[], ideas:[], scrubV:2}; var __saves = 0; function save(){ __saves++; } var __u = 0; function uid(){ return 'id' + (++__u); }", sandbox);
for (const name of ["detime", "normStep", "grainNow", "grainFor", "dayKey", "flowStreak", "sortedIdeas", "parseDeadline", "dedupePlans"]) {
  vm.runInContext(extractFunction(app, name), sandbox);
}

// --- 单文件、无第三方、无统计、网络只打 DeepSeek ---
ok(!/<script\s+src=/i.test(html), "不能有外部 script src");
ok(!/<link[^>]+stylesheet[^>]+href=/i.test(html), "不能有外部样式表");
ok(!/indexedDB|sessionStorage|document\.cookie|googletagmanager|gtag\(|plausible|umami/i.test(html), "不能出现统计或第二种存储");
const fetches = [...html.matchAll(/fetch\(\s*["']([^"']+)["']/g)].map((m) => m[1]);
eq(fetches, ["https://api.deepseek.com/chat/completions"], "全文件只允许这一处 fetch");
ok(!/https?:\/\/(?!api\.deepseek\.com)/.test(html.replace(/xmlns='http:\/\/www\.w3\.org/g, "")), "除 SVG 命名空间外不应出现别的 http(s) 地址");
ok(!fs.existsSync(path.join(root, "package.json")), "运行时不加 package.json，保持无构建");

// --- 密钥：不内置、不进备份、导入不覆盖本机 Key、文案不许再说「内置密钥」 ---
ok(/apiKey:\s*""/.test(app), "DEFAULT.apiKey 必须是空字符串");
ok(!/sk-(?!x{8,}\b)[A-Za-z0-9]{16,}/.test(html), "源码里不能有真 API Key（占位符 sk-xxxx 除外）");
ok(app.includes("delete out.apiKey"), "导出备份必须删掉 apiKey");
const importAt = app.indexOf("function importData");
const importFn = app.slice(importAt, app.indexOf("function show(", importAt));
ok(importFn.indexOf("const myKey = S.apiKey") < importFn.indexOf("S.apiKey = myKey"), "导入必须先记住本机 Key，再写回去");
{
  const re = /内置密钥/g;
  let m;
  while ((m = re.exec(html))) {
    const prev = html[m.index - 1];
    ok(prev === "不", "「内置密钥」只能出现在「不内置密钥」这种否定句里，位置 " + m.index);
  }
}
ok(!html.includes("等我一会"), "额度不足不能说成作者代付");
ok(html.includes("还没填 Key。打开设置，贴上你自己的 DeepSeek Key"), "没 Key 时提示用户自己填");
ok(html.includes("这个 Key 被拒绝了。到设置里换成你自己的 Key"), "401 时提示这是用户自己的 Key");
ok(html.includes("这个 Key 的额度不够了，去 DeepSeek 充值后再试"), "402 时提示用户自己的额度");
vm.runInContext("var __toasts = []; function toast(msg){ __toasts.push(msg); }", sandbox);
vm.runInContext(extractFunction(app, "handleErr"), sandbox);
sandbox.handleErr(new Error("NO_KEY"));
sandbox.handleErr(new Error("HTTP 401"));
sandbox.handleErr(new Error("HTTP 402"));
eq(sandbox.__toasts, [
  "还没填 Key。打开设置，贴上你自己的 DeepSeek Key",
  "这个 Key 被拒绝了。到设置里换成你自己的 Key",
  "这个 Key 的额度不够了，去 DeepSeek 充值后再试",
], "三种 Key 错误都提示用户自己的 Key，而不是内置密钥");

// --- 没有云同步：空实现，且第二个 script 不再发请求 ---
ok(stub.includes("window.cloudPushSchedule = function(){};"), "cloudPushSchedule 必须是空函数");
ok(!/fetch\s*\(/.test(stub), "云同步 stub 里不能有 fetch");
ok(stub.includes("不做任何云同步"), "stub 要写明不做云同步");
ok(!/异步推到云端/.test(html), "不能再留下「会推到云端」的说明");

// --- 三个 Tab ---
for (const id of ["tab-home", "tab-pick", "tab-flow"]) {
  ok(html.includes('id="' + id + '"'), "缺少 Tab " + id);
}
ok(html.includes("给我方案") && html.includes("今天先做") && html.includes("日课"), "三个 Tab 的名字还在");

// --- 拆解策略：锁在提示词里，而不是只写在 README ---
const sysStart = app.indexOf("const SYS_W = `");
const sysEnd = app.indexOf("`;", sysStart);
const sysW = app.slice(sysStart, sysEnd);
for (const phrase of ["逐条清点", "先定事、再搭台、后开工", "愿望必须翻译成动作", "整块砍掉", "只算拆了一半", "不许超过 120"]) {
  ok(sysW.includes(phrase), "SYS_W 缺少拆解条款：「" + phrase + "」");
}
ok(!sysW.includes("行动官"), "拆解提示词不引用界面教练人设");
const startSrc = extractFunction(app, "startPlan");
ok(startSrc.includes("const sys = SYS_W"), "拆解必须走 SYS_W");
ok(!startSrc.includes("SYS_S") && !startSrc.includes("COACHES") && !startSrc.includes("coachNow"), "拆解函数不读教练台词，也不走已停用的 SYS_S");

// --- 长口喷超过 120 字，步数预算升一档；选了「细」不动 ---
sandbox.S.grain = "coarse";
eq(sandbox.grainFor("字".repeat(120)).n2, 8, "刚好 120 字保持粗");
eq(sandbox.grainFor("字".repeat(121)).n2, 11, "超过 120 字从粗升到中");
sandbox.S.grain = "fine";
eq(sandbox.grainFor("字".repeat(400)).n2, 16, "细档不再往上加");
sandbox.S.grain = "mid";
eq(sandbox.grainFor("字".repeat(400)).n2, 11, "中档维持中");

// --- 步骤里的时间词会被清掉（总标题不走这条） ---
ok(!sandbox.detime("今晚写周报").includes("今晚"), "detime 去掉「今晚」");
ok(sandbox.detime("今晚写周报").includes("写周报"), "detime 留下要做的事");
const step = sandbox.normStep({ title: "明天早上打开文档", sub: "睡前再看一眼", min: 25 });
ok(!step.title.includes("明天") && !step.title.includes("早上"), "步骤标题去掉日期和钟点");
ok(!step.sub.includes("睡前"), "步骤副标题去掉「睡前」");

// --- 灵感：新的在前，同一天保持原顺序，两条一样的话都留着，老数据补独立 id ---
{
  const now = Date.now();
  const items = [
    { id: "early", text: "一样", when: "12月3日" },
    { id: "late", text: "一样", when: "12月3日" },
    { id: "old", text: "更早", when: "12月1日", ts: now - 86400000 },
    { id: "new", text: "最新", when: "12月5日", ts: now },
  ];
  const sorted = sandbox.sortedIdeas(items);
  eq(sorted.map((x) => x.id), ["new", "old", "early", "late"], "灵感按新到旧，同一天保持原来的先后");
  eq(sandbox.sortedIdeas(items.slice(0, 2)).map((x) => x.text), ["一样", "一样"], "内容相同的两条都保留");
}
sandbox.S.ideas = [
  { text: "一样", when: "12月1日" },
  { text: "一样", when: "12月1日" },
];
sandbox.S.plans = [];
sandbox.S.routes = [];
sandbox.dedupePlans();
ok(sandbox.S.ideas.length === 2, "补 id 时不能把内容相同的老灵感合成一条");
ok(sandbox.S.ideas[0].id && sandbox.S.ideas[1].id && sandbox.S.ideas[0].id !== sandbox.S.ideas[1].id, "老灵感各自有独立 id");

// --- 日课：断签只影响连续天数，不改已记下的日子 ---
function shift(n) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return sandbox.dayKey(d);
}
{
  const dates = [shift(-5), shift(-4)];
  const routine = { dates };
  eq(sandbox.flowStreak(routine), 0, "中间断开后，连续天数从今天/昨天接不上就是 0");
  eq(routine.dates, dates, "断签不清空已经记下的日子");
  eq(sandbox.flowStreak({ dates: [shift(-2), shift(-1)] }), 2, "今天还没走，从昨天往前数");
  eq(sandbox.flowStreak({ dates: [shift(0), shift(-1)] }), 2, "今天走完，连续天数含今天");
}

// --- 今天先做：有截止日期的按近到远，排在没有日期的前面 ---
{
  const near = sandbox.parseDeadline({ title: "12月6号交作业", raw: "", line: "" });
  const far = sandbox.parseDeadline({ title: "12月20日交作业", raw: "", line: "" });
  const today = sandbox.parseDeadline({ title: "今天交", raw: "", line: "" });
  const tomorrow = sandbox.parseDeadline({ title: "明天交", raw: "", line: "" });
  const none = sandbox.parseDeadline({ title: "写一份周报", raw: "", line: "" });
  ok(near != null && far != null && near < far, "12月6号早于12月20日");
  ok(today != null && tomorrow != null && today < tomorrow, "今天早于明天");
  ok(none === null, "没有日期的计划返回 null，交给后面的排序");
  const pick = app.slice(app.indexOf("async function runPick"));
  const hard = pick.indexOf("a._dl - b._dl") >= 0 ? pick.indexOf("a._dl - b._dl") : pick.indexOf("a._dl-b._dl");
  const joined = pick.indexOf("[...hasDate, ...noDateSorted]");
  ok(hard > 0 && joined > hard, "有日期的先按截止时间排，再接上没日期的");
}

if (failed) {
  console.error("\n" + failed + " failed, " + passed + " passed");
  process.exit(1);
}
console.log(passed + " passed");
