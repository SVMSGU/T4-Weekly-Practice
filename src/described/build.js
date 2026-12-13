// Builds described-findings.html and resit.html into /home/claude/t4weekly (hidden: not linked from index.html)
const fs = require("fs");
const OUT = "/home/claude/t4weekly";
const B = "/home/claude/t4weeklybuild/";
const items = require("./items.js");
const DASH = /[\u2010-\u2015\u2212\u2192]/;
const safeJson = (v) => JSON.stringify(v).replace(/</g, "\\u003c").split("\u2028").join("\\u2028").split("\u2029").join("\\u2029");

// balanced correct positions (6 each), no position 3 times in a row, deterministic
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let pos;
for (;;) {
  pos = [].concat(...[0, 1, 2, 3, 4].map((p) => Array(6).fill(p)));
  for (let i = pos.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pos[i], pos[j]] = [pos[j], pos[i]]; }
  if (!pos.some((p, i) => i > 1 && p === pos[i - 1] && p === pos[i - 2])) break;
}
const data = items.map((q, i) => {
  const others = [1, 2, 3, 4];
  // fixed distractor order with the correct option inserted at pos[i]
  const order = others.slice(); order.splice(pos[i], 0, 0);
  const wrong = {};
  order.forEach((src, j) => { if (src !== 0) wrong[j] = q.w[src - 1]; });
  const d = { lec: q.t, stem: q.stem, options: order.map((s) => q.o[s]), correct: pos[i], why: q.why + " Slide source: " + q.src + ".", wrong };
  if (DASH.test(JSON.stringify(d)) || /claude|anthropic/i.test(JSON.stringify(d))) throw new Error("bad chars q" + (i + 1));
  return d;
});

let tpl = fs.readFileSync(B + "set-template.html", "utf8");
const swaps = [
  ['<title>__TITLE__ | T4 Weekly Practice</title>', '<title>__TITLE__ | T4 Resit Practice</title>'],
  ['<a class="kicker" href="index.html">T4 Weekly Practice</a>', '<a class="kicker" href="resit.html">T4 Resit Practice</a>'],
  ["<p>This practice set is a resource to help you pinpoint where to spend more time fixing knowledge gaps.</p>",
   "<p>This practice set is a resource to help you pinpoint where to spend more time fixing knowledge gaps.</p><p><b>About this set:</b> on the exam, capnograms, ECG strips and radiographs may be described in words with no picture. Sketch each finding before you read the options.</p>"],
  ['<span class="meta">Lecture:</span>', '<span class="meta">Topic:</span>'],
  ["<b>Review these lectures</b>", "<b>Review these topics</b>"],
  ["Try the other set for this week to keep testing yourself.", "Go back to Resit Practice for your next step."],
  ['<h3>Score by lecture</h3><table id="bylec"><tr><th class="c1">Lecture</th>', '<h3>Score by topic</h3><table id="bylec"><tr><th class="c1">Topic</th>'],
  ["<b>Go back to the lectures listed above.</b> Check those topics against your class notes and bring questions to faculty.",
   "<b>Go back to the slides named in the feedback.</b> Check those topics against your class notes and bring questions to faculty."],
  ["<li><b>Try the other set.</b> It covers the same week with new questions.</li>",
   "<li><b>Sketch it.</b> When a question describes a capnogram, ECG or radiograph, draw it before you look at the options.</li>"],
  ['<a href="index.html">All weekly sets</a>', '<a href="index.html">All weekly sets</a>'],
];
for (const [a, b] of swaps) { if (!tpl.includes(a)) throw new Error("missing: " + a.slice(0, 60)); tpl = tpl.split(a).join(b); }
const title = "Described, Not Shown";
const cfg = { id: "resit-dns", title, other: "resit.html", otherLabel: "Back to Resit Practice" };
const html = tpl.split("__TITLE__").join(title).replace("__CONFIG__", () => safeJson(cfg)).replace("__DATA__", () => safeJson(data));
fs.writeFileSync(OUT + "/described-findings.html", html);

// resit hub
const COURSE = { 1: "FCM", 2: "IIO", 3: "CVR", 4: "SSI" }, MODS = { 1: [1, 3], 2: [4, 7], 3: [8, 11], 4: [12, 15] };
const modOf = (w) => (w <= 3 ? 1 : w <= 7 ? 2 : w <= 11 ? 3 : 4);
let weeks = "";
for (const m of [1, 2, 3, 4]) {
  const [a, b] = MODS[m];
  weeks += `  <section class="mod" aria-labelledby="mod${m}">\n    <h2 id="mod${m}">Module ${m} ${COURSE[m]}: Weeks ${a}-${b}</h2>\n`;
  for (let w = a; w <= b; w++) {
    const nm = `Week ${w} Systems 4 ${COURSE[modOf(w)]}`;
    weeks += `    <div class="week"><b>${nm}</b><span class="sets">` +
      [1, 2].map((s) => `<a class="set" href="week-${w}-set-${s}.html" data-ev="resit-open-w${w}s${s}" aria-label="${nm}, Set ${s}">Set ${s}</a>`).join("") + `<a class="set" href="socratic-week-${w}.pdf" data-ev="resit-open-soc-w${w}" aria-label="${nm}, Socratic questions (PDF)">Socratic</a></span></div>\n`;
  }
  weeks += `    <p class="note">When every week in Module ${m} is done, take the <a href="https://svmsgu.github.io/T4-Practice-Exams/module-${m}.html" data-ev="resit-open-module-${m}">Module ${m} ${COURSE[m]} Practice Exam</a>.</p>\n  </section>\n`;
}
let idx = fs.readFileSync(B + "index-template.html", "utf8");
const iswaps = [
  ["<title>T4 Weekly Practice</title>", "<title>T4 Resit Practice</title>"],
  ['<h1>T4 Weekly Practice</h1>', '<h1>T4 Resit Practice</h1>'],
  ['<p class="purpose">Two untimed practice sets for each week, with an explanation after every question, so you can check what you know while the lectures are fresh.</p>',
   '<p class="purpose">Everything you need for resit week in one place. Start with the plan, test yourself one week at a time, and reread only what you miss.</p><img src="you-can-do-it.jpg" width="720" height="720" alt="Encouragement poster: Even on your hardest days, remember you can do it! A dog and cat sleep beside a laptop and veterinary textbooks." style="display:block;width:100%;max-width:420px;height:auto;margin:16px auto 8px;border-radius:12px">'],
  ["__MODULES__",
   `  <section class="sheet" aria-labelledby="start">
    <h2 id="start">Start here</h2>
    <ul>
      <li><a href="Resit%20Week%20Plan.pdf" data-ev="resit-open-plan">Resit Week Plan</a>: your daily routine and how to work through these sets.</li>
      <li><a href="described-findings.html" data-ev="resit-open-dns">Described, Not Shown</a>: 30 questions on capnograms, ECG rhythms and radiographs written in words, the way the exam may present them.</li>
      <li><a href="resit-mock-block-1.html" data-ev="resit-open-mock-b1">Resit Mock Exam, Block 1</a> (Weeks 1-7) and <a href="resit-mock-block-2.html" data-ev="resit-open-mock-b2">Block 2</a> (Weeks 8-15): 65 new questions each, timed at 78 minutes like the real exam. Take them in your last few days.</li>
      <li>More mixed practice: the <a href="https://svmsgu.github.io/T4-Practice-Exams/" data-ev="resit-open-exams">Weekend Case Practice sets and Final Mock Exam</a>.</li>
    </ul>
  </section>
  <h2 style="margin-top:26px">Weekly practice sets</h2>
  <p class="note">Take a week's set before you reread that week. Your score by lecture shows what to reread. After you reread, talk through that week's Socratic questions (PDF) out loud, without your notes.</p>
${weeks.replace(/\n$/, "")}`],
];
for (const [a, b] of iswaps) { if (!idx.includes(a)) throw new Error("missing idx: " + a.slice(0, 60)); idx = idx.split(a).join(b); }
idx = idx.replace(/\s*<section class="mod" aria-labelledby="mock">[\s\S]*?<\/section>/, "");
fs.writeFileSync(OUT + "/resit.html", idx);
for (const f of ["described-findings.html", "resit.html"]) {
  const t = fs.readFileSync(OUT + "/" + f, "utf8");
  if (DASH.test(t.replace(/<style>[\s\S]*?<\/style>/, ""))) console.log("dash in", f);
}
console.log("positions", [0, 1, 2, 3, 4].map((p) => pos.filter((x) => x === p).length).join(","), "| built", html.length, idx.length);
