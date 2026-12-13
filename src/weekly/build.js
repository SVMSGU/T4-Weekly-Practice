// Builds the T4 Weekly Practice site into /home/claude/t4weekly
const fs = require("fs"), path = require("path");
const OUT = "/home/claude/t4weekly";
const tpl = fs.readFileSync(path.join(__dirname, "set-template.html"), "utf8");
const itpl = fs.readFileSync(path.join(__dirname, "index-template.html"), "utf8");

const modOfWeek = (w) => (w <= 3 ? 1 : w <= 7 ? 2 : w <= 11 ? 3 : 4);
const COURSE = { 1: "FCM", 2: "IIO", 3: "CVR", 4: "SSI" };
const MODS = { 1: [1, 3], 2: [4, 7], 3: [8, 11], 4: [12, 15] };
const weekName = (w) => `Week ${w} Systems 4 ${COURSE[modOfWeek(w)]}`;
const fileOf = (w, s) => `week-${w}-set-${s}.html`;

const DASH = /[\u2010-\u2015\u2212]/;
function clean(s, where) {
  if (typeof s !== "string" || !s.trim()) throw new Error("not a string: " + where);
  if (DASH.test(s)) throw new Error("dash in " + where);
  if (/claude|anthropic/i.test(s)) throw new Error("forbidden string in " + where);
  return s;
}
function normalize(q, where) {
  if (!Array.isArray(q.options) || q.options.length !== 5) throw new Error("options " + where);
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 4) throw new Error("correct " + where);
  const cut = q.topic.indexOf(": ");
  if (cut < 1) throw new Error("topic " + where);
  const wrong = {};
  q.options.forEach((o, j) => {
    if (j === q.correct) return;
    const r = q.wrongFb[j] !== undefined ? q.wrongFb[j] : q.wrongFb[String(j)];
    wrong[j] = clean(r, where + " wrongFb " + j);
  });
  if (Object.keys(q.wrongFb).length !== 4) throw new Error("wrongFb count " + where);
  // patterns and flags are intentionally dropped
  return { lec: clean(q.topic.slice(0, cut), where + " topic"), stem: clean(q.stem, where + " stem"),
    options: q.options.map((o, j) => clean(o, where + " opt " + j)), correct: q.correct, why: clean(q.correctFb, where + " correctFb"), wrong };
}
const safeJson = (v) => JSON.stringify(v).replace(/</g, "\\u003c").split("\u2028").join("\\u2028").split("\u2029").join("\\u2029");

const built = [];
for (let w = 1; w <= 15; w++) for (const s of [1, 2]) {
  const src = `/home/claude/w${w}/set${s}.js`;
  delete require.cache[src];
  const items = require(src);
  if (!Array.isArray(items) || items.length !== 15) throw new Error(src + " has " + (items && items.length) + " items");
  const data = items.map((q, i) => normalize(q, `w${w}s${s} q${i + 1}`));
  const o = s === 1 ? 2 : 1;
  const title = `${weekName(w)}: Set ${s}`;
  const cfg = { id: `w${w}s${s}`, title, other: fileOf(w, o), otherLabel: `Try Set ${o} for Week ${w}` };
  const html = tpl.split("__TITLE__").join(title).replace("__CONFIG__", () => safeJson(cfg)).replace("__DATA__", () => safeJson(data));
  fs.writeFileSync(path.join(OUT, fileOf(w, s)), html);
  built.push([fileOf(w, s), html.length]);
}

let mods = "";
for (const m of [1, 2, 3, 4]) {
  const [a, b] = MODS[m];
  mods += `  <section class="mod" aria-labelledby="mod${m}">\n    <h2 id="mod${m}">Module ${m} ${COURSE[m]}: Weeks ${a}-${b}</h2>\n`;
  for (let w = a; w <= b; w++) {
    mods += `    <div class="week"><b>${weekName(w)}</b><span class="sets">` +
      [1, 2].map((s) => `<a class="set" href="${fileOf(w, s)}" data-ev="open-w${w}s${s}" aria-label="${weekName(w)}, Set ${s}">Set ${s}</a>`).join("") +
      `</span></div>\n`;
  }
  mods += `  </section>\n`;
}
const index = itpl.replace("__MODULES__", () => mods.replace(/\n$/, ""));
fs.writeFileSync(path.join(OUT, "index.html"), index);
built.push(["index.html", index.length]);
console.log(built.length + " files, " + built.reduce((t, b) => t + b[1], 0) + " bytes");
