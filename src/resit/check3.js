const Q = require('/home/claude/resit/q3.js');
const L = require('/home/claude/resit/ledger.json');
const errs = [];
const quota = { 8: 8, 9: 8, 10: 8, 11: 8 };
const lv = { 3: 19, 2: 10, 1: 3 };
const wc = s => s.trim().split(/\s+/).length;
const range = { 3: [48, 80], 2: [32, 55], 1: [18, 38] };
const cnt = (k) => Q.reduce((m, q) => (m[q[k]] = (m[q[k]] || 0) + 1, m), {});
if (Q.length !== 32) errs.push('count ' + Q.length);
const byW = cnt('week'), byL = cnt('level');
for (const w in quota) if (byW[w] !== quota[w]) errs.push(`week ${w}: ${byW[w]}`);
for (const l in lv) if (byL[l] !== lv[l]) errs.push(`level ${l}: ${byL[l]}`);
const ids = Q.map(q => q.id);
ids.forEach((id, i) => { const want = 'R3-' + String(i + 1).padStart(2, '0'); if (id !== want) errs.push(`id ${id} != ${want}`); });
const enums = {
  construct: ['Diagnosis', 'Interpretation', 'Mechanism', 'Next step', 'Management', 'Prevention', 'Recall'],
  species: ['Dog', 'Cat', 'Horse', 'Cattle', 'Small ruminant', 'Pig', 'Camelid', 'Multiple'],
  disc: ['Anesthesia', 'Surgery', 'Imaging', 'Clinical pathology', 'Infectious disease', 'Oncology', 'Cardiorespiratory', 'Dermatology', 'Ophthalmology', 'Public health and pharmacology'],
  icva: ['DGI', 'HMPM'] };
const seenAns = new Set();
for (const q of Q) {
  const t = q.id;
  for (const k in enums) if (!enums[k].includes(q[k])) errs.push(`${t} bad ${k}: ${q[k]}`);
  if (q.options.length !== 5 || new Set(q.options.map(o => o.toLowerCase())).size !== 5) errs.push(`${t} options not 5 unique`);
  if (q.wrong.length !== 4) errs.push(`${t} wrong != 4`);
  const c = q.options[0].length, mx = Math.max(...q.options.slice(1).map(o => o.length));
  if (c > mx) errs.push(`${t} correct is longest (${c} > ${mx})`);
  const need = q.level === 3 ? q.steps.length >= 2 : q.level === 2 ? q.steps.length === 1 : q.steps.length === 0;
  if (!need) errs.push(`${t} steps ${q.steps.length} vs level ${q.level}`);
  const n = wc(q.stem), [lo, hi] = range[q.level];
  if (n < lo || n > hi) errs.push(`${t} stem ${n} words (L${q.level} ${lo}-${hi})`);
  const all = JSON.stringify(q);
  if (/[–—]/.test(all)) errs.push(`${t} has en/em dash`);
  if (/symptom/i.test(q.stem + q.why + q.wrong.join(' ') + q.options.join(' '))) errs.push(`${t} uses symptom`);
  if (/\b(all|none) of the above\b/i.test(all)) errs.push(`${t} all/none of the above`);
  if (/\bNOT\b/.test(q.stem)) errs.push(`${t} NOT stem`);
  const a = q.options[0].toLowerCase();
  if (seenAns.has(a)) errs.push(`${t} duplicate correct answer in file`);
  seenAns.add(a);
  const hit = L.filter(x => (x.w === q.week || x.w === 'M3') && String(x.ans).toLowerCase() === a);
  if (hit.length) errs.push(`${t} answer in ledger: ${hit.map(h => h.w + '/' + h.src).join(',')}`);
  for (const s of q.why.split(/(?<=\.)\s+/).length > 4 ? ['x'] : []) errs.push(`${t} why >4 sentences`);
}
// same lecture back to back
for (let i = 1; i < Q.length; i++) if (Q[i].lec === Q[i - 1].lec) errs.push(`${Q[i].id} same lecture as previous`);
console.log('weeks', byW, 'levels', byL);
console.log('construct', cnt('construct')); console.log('species', cnt('species')); console.log('disc', cnt('disc')); console.log('icva', cnt('icva'));
const lw = {}; for (const q of Q) { lw[q.week] = lw[q.week] || {}; lw[q.week][q.level] = (lw[q.week][q.level] || 0) + 1; } console.log('week x level', JSON.stringify(lw));
console.log('lectures', [...new Set(Q.map(q => q.week + ':' + q.lec))].length);
console.log(errs.length ? errs.join('\n') : 'CLEAN');
