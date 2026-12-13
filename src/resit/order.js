// Orders the two blocks and assigns correct-answer positions. Writes order.json.
const fs = require("fs");
const all = [];
for (const m of [1, 2, 3, 4]) for (const q of require(`${__dirname}/q${m}.js`)) all.push(q);
let seed = 20261210; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const out = { blocks: [], pos: {} };
for (const [bi, weeks] of [[0, [1, 7]], [1, [8, 15]]]) {
  const items = all.filter((q) => q.week >= weeks[0] && q.week <= weeks[1]);
  if (items.length !== 65) throw new Error(`block ${bi + 1} has ${items.length}`);
  const byL = { 1: [], 2: [], 3: [] }; items.forEach((q) => byL[q.level].push(q));
  let seq = null;
  for (let tries = 0; tries < 20000 && !seq; tries++) {
    // level slots: spread evenly by proportional placement with jitter
    const slots = [];
    const n = { 1: byL[1].length, 2: byL[2].length, 3: byL[3].length };
    const keys = [];
    for (const L of [1, 2, 3]) for (let k = 0; k < n[L]; k++) keys.push({ L, t: (k + 0.2 + 0.6 * rnd()) / n[L] });
    keys.sort((a, b) => a.t - b.t).forEach((x) => slots.push(x.L));
    const pools = { 1: shuffle(byL[1].slice()), 2: shuffle(byL[2].slice()), 3: shuffle(byL[3].slice()) };
    const s = []; let ok = true;
    for (const L of slots) {
      const pool = pools[L]; const prev = s[s.length - 1];
      let idx = pool.findIndex((q) => !prev || (q.lec !== prev.lec || q.week !== prev.week) && q.week !== prev.week);
      if (idx < 0) idx = pool.findIndex((q) => !prev || q.lec !== prev.lec || q.week !== prev.week);
      if (idx < 0) { ok = false; break; }
      s.push(pool.splice(idx, 1)[0]);
    }
    if (ok) seq = s;
  }
  if (!seq) throw new Error("could not order block " + (bi + 1));
  // positions: 13 per letter, never 3 identical in a row, balanced within level 3
  let pos = null;
  for (let tries = 0; tries < 200000 && !pos; tries++) {
    const p = shuffle([].concat(...[0, 1, 2, 3, 4].map((x) => Array(13).fill(x))));
    if (p.some((x, i) => i > 1 && x === p[i - 1] && x === p[i - 2])) continue;
    const c3 = [0, 0, 0, 0, 0]; seq.forEach((q, i) => { if (q.level === 3) c3[p[i]]++; });
    if (Math.max(...c3) - Math.min(...c3) > 1) continue;
    pos = p;
  }
  if (!pos) throw new Error("positions failed");
  seq.forEach((q, i) => (out.pos[q.id] = pos[i]));
  out.blocks.push(seq.map((q) => q.id));
  const win = []; for (let i = 0; i < 65; i += 10) { const c = { 1: 0, 2: 0, 3: 0 }; seq.slice(i, i + 10).forEach((q) => c[q.level]++); win.push(`${c[3]}/${c[2]}/${c[1]}`); }
  console.log(`Block ${bi + 1} level mix per 10 (L3/L2/L1):`, win.join(" "));
}
fs.writeFileSync(__dirname + "/order.json", JSON.stringify(out));
