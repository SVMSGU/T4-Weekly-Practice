const DASH = /[‐-―−]/;
let issues = 0; const lecs = {};
for (let w = 1; w <= 15; w++) for (const s of [1, 2]) {
  const f = `/home/claude/w${w}/set${s}.js`;
  let a; try { a = require(f); } catch (e) { console.log("LOAD FAIL", f, e.message); issues++; continue; }
  if (!Array.isArray(a)) { a = a.qs || a.items || a; }
  if (!Array.isArray(a) || a.length !== 15) { console.log("COUNT", f, a && a.length); issues++; continue; }
  const ls = new Set();
  a.forEach((q, i) => {
    const where = `w${w}s${s} q${i + 1}`;
    if (!Array.isArray(q.options) || q.options.length !== 5) { console.log("OPTS", where); issues++; }
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 4) { console.log("CORRECT", where); issues++; }
    const keys = Object.keys(q.wrongFb || {}).map(Number).sort();
    const exp = [0,1,2,3,4].filter(j => j !== q.correct);
    if (JSON.stringify(keys) !== JSON.stringify(exp)) { console.log("WRONGFB", where, keys, q.correct); issues++; }
    if (typeof q.topic !== "string" || q.topic.indexOf(": ") < 0) { console.log("TOPIC", where, q.topic); issues++; }
    ls.add((q.topic || "").split(": ")[0]);
    const texts = [q.topic, q.stem, q.correctFb, ...q.options, ...Object.values(q.wrongFb || {})];
    texts.forEach(t => { if (typeof t !== "string" || !t.trim()) { console.log("EMPTY", where); issues++; } else if (DASH.test(t)) { console.log("DASH", where, JSON.stringify(t.match(/.{0,30}[‐-―−].{0,30}/)[0])); issues++; } if (/claude|anthropic/i.test(t||"")) { console.log("FORBID", where); issues++; } });
    if (new Set(q.options).size !== 5) { console.log("DUP OPT", where); issues++; }
  });
  lecs[`w${w}s${s}`] = [...ls];
}
for (const k in lecs) console.log(k, lecs[k].join(" | "));
console.log("issues", issues);
