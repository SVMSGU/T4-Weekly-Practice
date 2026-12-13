const fs = require("fs"), vm = require("vm");
const DIR = "/home/claude/t4weekly/";
let bad = 0, pages = 0, items = 0;
const fail = (m) => { bad++; console.log("FAIL", m); };
const files = fs.readdirSync(DIR);
if (files.length !== 31) fail("file count " + files.length);
files.forEach((f) => { if (f !== f.toLowerCase()) fail("uppercase name " + f); });
for (let w = 1; w <= 15; w++) for (const s of [1, 2]) {
  const file = `week-${w}-set-${s}.html`;
  if (!fs.existsSync(DIR + file)) { fail("missing " + file); continue; }
  const html = fs.readFileSync(DIR + file, "utf8");
  const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(js.slice(0, js.indexOf("var app =")).replace("var S = freshAttempt();", "var S = freshAttempt(); this.QS=QS; this.CFG=CFG; this.band=band;"), ctx);
  const QS = ctx.QS, src = require(`/home/claude/w${w}/set${s}.js`);
  pages++;
  if (QS.length !== 15) fail(file + " count " + QS.length);
  if (ctx.CFG.id !== `w${w}s${s}`) fail(file + " id");
  if (ctx.CFG.other !== `week-${w}-set-${s === 1 ? 2 : 1}.html`) fail(file + " other link");
  QS.forEach((q, i) => {
    items++;
    const o = src[i];
    if (q.options.length !== 5) fail(file + " opts " + i);
    if (q.correct !== o.correct || q.options[q.correct] !== o.options[o.correct] || q.stem !== o.stem) fail(file + " mismatch " + (i + 1));
    if (q.why !== o.correctFb) fail(file + " why " + (i + 1));
    if (q.lec !== o.topic.split(": ")[0]) fail(file + " lec " + (i + 1));
    if (Object.keys(q.wrong).length !== 4 || q.wrong[q.correct] !== undefined) fail(file + " wrong map " + (i + 1));
    q.options.forEach((x, j) => { if (j !== q.correct && q.wrong[j] !== o.wrongFb[j]) fail(file + " wrong text " + (i + 1) + "/" + j); });
    if ("flags" in q || "patterns" in q || "topic" in q) fail(file + " leaks fields");
  });
  if (ctx.band(49) !== "under-50" || ctx.band(50) !== "50-69" || ctx.band(70) !== "70-84" || ctx.band(85) !== "85-up") fail("band");
  // whole script with a stub DOM and blocked localStorage must not throw
  const el = () => ({ classList: { toggle() {}, add() {}, remove() {} }, set textContent(v) {}, set innerHTML(v) {}, onclick: null });
  const ctx2 = { document: { getElementById: el, querySelectorAll: () => [] }, window: { localStorage: { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } }, scrollTo() {} } };
  vm.createContext(ctx2);
  try { vm.runInContext(js, ctx2); } catch (e) { fail(file + " script throws " + e.message); }
}
// static checks on every page
const ALLOWED = /^https:\/\/fonts\.(googleapis|gstatic)\.com|^https:\/\/learningwithdra\.goatcounter\.com\/count$|^\/\/gc\.zgo\.at\/count\.js$/;
for (const f of files) {
  const html = fs.readFileSync(DIR + f, "utf8");
  if (/[‐-―−]/.test(html)) fail(f + " has a dash character");
  if (/&[mn]dash;|&#821[12];|&#x201[34];/i.test(html)) fail(f + " has a dash entity");
  if (/claude|anthropic|generator/i.test(html)) fail(f + " forbidden string");
  if (!html.includes('<meta name="robots" content="noindex, nofollow">') || !html.includes('<meta name="author" content="Dr. Renae Azziz">')) fail(f + " meta");
  if (!html.includes('<script data-goatcounter="https://learningwithdra.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>\n</body>')) fail(f + " goatcounter");
  if (!html.includes("I understand") && f !== "index.html") fail(f + " no checkbox");
  const urls = (html.match(/(?:https?:)?\/\/[^\s"'<>)]+/g) || []);
  urls.forEach((u) => { if (!ALLOWED.test(u)) fail(f + " external url " + u); });
}
const idx = fs.readFileSync(DIR + "index.html", "utf8");
const evs = (idx.match(/data-ev="open-w\d+s[12]"/g) || []).length;
if (evs !== 30) fail("index set buttons " + evs);
console.log("pages", pages, "items", items);
console.log(bad ? "FAILURES " + bad : "ALL NODE CHECKS PASS");
