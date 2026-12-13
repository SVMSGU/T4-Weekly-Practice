// Builds resit-mock-block-1.html and resit-mock-block-2.html into /home/claude/t4weekly
const fs = require("fs");
const OUT = "/home/claude/t4weekly";
const tpl0 = fs.readFileSync("/home/claude/t4build/exam-template.html", "utf8");
const order = JSON.parse(fs.readFileSync(__dirname + "/order.json", "utf8"));
const modOfWeek = (w) => (w <= 3 ? 1 : w <= 7 ? 2 : w <= 11 ? 3 : 4);
const DASH = /[\u2010-\u2015\u2212\u2192]/;
const lecName = (l) => l.replace(/^W\d+:\s*/, "").replace(/^L\d*[A-Z]?\s+/, "")
  .replace(/^Equine Viruses \(EVA\)$/, "Vector-Borne Diseases in Horses").replace(/ \(Large Animal\)$/, "")
  .replace(/^Public Health 3: .*/, "Public Health 3").replace(/^Oncology NAVLE Review.*/, "Oncology NAVLE Review");
const all = {};
for (const m of [1, 2, 3, 4]) for (const q of require(`${__dirname}/q${m}.js`)) all[q.id] = q;
const safeJson = (v) => JSON.stringify(v).replace(/</g, "\\u003c").split("\u2028").join("\\u2028").split("\u2029").join("\\u2029");
const clean = (s, w) => { if (typeof s !== "string" || DASH.test(s) || /claude|anthropic/i.test(s)) throw new Error("bad text " + w); return s; };

let tpl = tpl0;
const swaps = [
  ["<title>__TITLE__ | T4 Practice Exams</title>", "<title>__TITLE__ | T4 Resit Practice</title>"],
  ['<a class="kicker" href="index.html">T4 Practice Exams</a>', '<a class="kicker" href="resit.html">T4 Resit Practice</a>'],
  ["'<li><b>Watch the clock.</b> The timer runs for ' + CFG.minutes + ' minutes (about 30 minutes per block of ' + CFG.block + '). You can pause it if you are interrupted.</li>'",
   "'<li><b>Watch the clock.</b> The timer runs for ' + CFG.minutes + ' minutes, about 72 seconds per question, the same pace as the real exam. You can pause it if you are interrupted.</li>'"],
  ["'<li><b>Expect integration questions.</b> ' + esc(CFG.xnote) + '</li>' +", "'<li><b>Some questions are quicker than others.</b> ' + esc(CFG.xnote) + '</li>' +"],
  ["'<p>Integration questions count toward every week they draw on, so week rows add up to more than ' + R.n + '.</p>' +", "'' +"],
];
for (const [a, b] of swaps) { if (!tpl.includes(a)) throw new Error("missing swap: " + a.slice(0, 70)); tpl = tpl.split(a).join(b); }

const BLOCKS = [
  { id: "resit-b1", file: "resit-mock-block-1.html", title: "Resit Mock Exam, Block 1",
    intro: "65 new questions from Weeks 1-7 (Systems 4 FCM and IIO), built from the lecture slides. 78 minutes, the same length and pace as Block 1 of the final." },
  { id: "resit-b2", file: "resit-mock-block-2.html", title: "Resit Mock Exam, Block 2",
    intro: "65 new questions from Weeks 8-15 (Systems 4 CVR and SSI), built from the lecture slides. 78 minutes, the same length and pace as Block 2 of the final." },
];
BLOCKS.forEach((B, bi) => {
  const ids = order.blocks[bi];
  if (ids.length !== 65) throw new Error("block size " + ids.length);
  const data = ids.map((id, i) => {
    const q = all[id]; if (!q) throw new Error("missing " + id);
    const pos = order.pos[id], w = `${id}`;
    const others = [0, 1, 2, 3].map((k) => ({ o: q.options[k + 1], r: q.wrong[k] }));
    const opts = others.map((x) => x.o); opts.splice(pos, 0, q.options[0]);
    const wrong = {}; let k = 0;
    for (let j = 0; j < 5; j++) if (j !== pos) wrong[j] = clean(others[k++].r, w + " wrong");
    return { stem: clean(q.stem, w), options: opts.map((o) => clean(o, w)), correct: pos, why: clean(q.why, w), wrong,
      lec: lecName(clean(q.lec, w)), weeks: [q.week], mods: [modOfWeek(q.week)] };
  });
  const cfg = { id: B.id, title: B.title, intro: B.intro, minutes: 78, block: 65, final: false,
    xnote: "Some questions take a few steps of reasoning and some take one. Do not rush the quick ones or stall on the long ones; keep an even pace.",
    submitNote: "You will see your score by week and by lecture, then review every question with explanations." };
  const html = tpl.split("__TITLE__").join(B.title).replace("__CONFIG__", () => safeJson(cfg)).replace("__DATA__", () => safeJson(data));
  if (/level\s*[123]/i.test(html.replace(/<script>[\s\S]*?var QS/, ""))) console.log("WARNING level text in " + B.file);
  fs.writeFileSync(`${OUT}/${B.file}`, html);
  console.log(B.file, html.length);
});
