const pptxgen = require("pptxgenjs");
const F = "Cambria";
const C = { BERRY: "1F3A5F", ROSE: "3C7A89", TINT: "EAF2F5", INK: "2B2B2B", MUTED: "5B6770", LINE: "C9D6DE", WHITE: "FFFFFF", SOFT: "DCE8EE" };
const FOOT = "Question design framework by Dr. R. Azziz, Board Review Strategist, SGU SVM";
const L = ["A", "B", "C", "D", "E"];

function newPres(title) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = "Dr. Renae Azziz";
  pres.company = "St. George's University School of Veterinary Medicine";
  pres.title = title;
  pres.subject = "Board-style practice questions";
  pres.theme = { headFontFace: F, bodyFontFace: F };
  const foot = (color) => [{ text: { text: FOOT, options: { x: 0.6, y: 6.95, w: 10.5, h: 0.4, fontFace: F, fontSize: 16, color, margin: 0 } } }];
  pres.defineSlideMaster({ title: "DARK", background: { color: C.BERRY }, objects: foot("D5E3EA"),
    slideNumber: { x: 12.0, y: 6.95, w: 0.8, h: 0.4, fontFace: F, fontSize: 16, color: "D5E3EA", align: "right" } });
  pres.defineSlideMaster({ title: "LIGHT", background: { color: C.WHITE }, objects: foot(C.MUTED),
    slideNumber: { x: 12.0, y: 6.95, w: 0.8, h: 0.4, fontFace: F, fontSize: 16, color: C.MUTED, align: "right" } });
  return pres;
}

const tb = (o) => ({ fontFace: F, margin: 0, isTextBox: true, ...o });

function title(pres, s, text, opts = {}) {
  s.addText(text, tb({ x: 0.6, y: 0.35, w: 12.1, h: 0.75, fontSize: 30, bold: true, color: C.BERRY, valign: "middle", ...opts }));
}
function circle(pres, s, x, y, letter, fill, color, d = 0.46, fs = 18) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill } });
  s.addText(letter, tb({ x, y, w: d, h: d, fontSize: fs, bold: true, color, align: "center", valign: "middle" }));
}
function divider(pres, heading, sub) {
  const s = pres.addSlide({ masterName: "DARK" });
  s.addText(heading, tb({ x: 0.8, y: 2.1, w: 11.7, h: 1.3, fontSize: 40, bold: true, color: C.WHITE }));
  s.addText(sub, tb({ x: 0.8, y: 3.5, w: 11.7, h: 2.6, fontSize: 22, color: "E6EEF2", valign: "top" }));
  return s;
}
function notesFor(d, extra = "") {
  const lines = [`Source: ${d.topic}`, `Correct answer: ${L[d.correct]}. ${d.options[d.correct]}`];
  if (d.patterns) { lines.push("Distractor patterns:"); Object.keys(d.patterns).forEach((k) => lines.push(`  ${L[k]}. ${d.options[k]}: ${d.patterns[k]}`)); }
  lines.push(`Faculty flags: ${d.flags}`);
  if (extra) lines.push(extra);
  return lines.join("\n");
}
function questionSlide(pres, label, d, notes = true) {
  const s = pres.addSlide({ masterName: "LIGHT" });
  title(pres, s, label);
  s.addText(d.stem, tb({ x: 0.6, y: 1.25, w: 12.1, h: 3.1, fontSize: 18, color: C.INK, valign: "top", lineSpacingMultiple: 1.05 }));
  const lines = Math.ceil(d.stem.length / 100);
  const top = Math.min(4.3, 1.25 + lines * 0.32 + 0.45);
  d.options.forEach((o, i) => {
    const y = top + i * 0.5;
    circle(pres, s, 0.7, y, L[i], C.TINT, C.BERRY);
    s.addText(o, tb({ x: 1.35, y, w: 11.2, h: 0.46, fontSize: 18, color: C.INK, valign: "middle" }));
  });
  if (notes) s.addNotes(notesFor(d));
  return s;
}
function correctSlide(pres, label, d) {
  const s = pres.addSlide({ masterName: "LIGHT" });
  title(pres, s, `${label}: Answer ${L[d.correct]}`, { w: 8.4 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.15, y: 0.47, w: 3.55, h: 0.5, rectRadius: 0.12, fill: { color: C.TINT }, line: { color: C.TINT } });
  s.addText("Correct answer", tb({ x: 9.15, y: 0.47, w: 3.55, h: 0.5, fontSize: 16, color: C.BERRY, align: "center", valign: "middle" }));
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.3, w: 12.1, h: 5.4, rectRadius: 0.12, fill: { color: C.TINT }, line: { color: C.BERRY, width: 2 } });
  circle(pres, s, 0.95, 1.6, L[d.correct], C.BERRY, C.WHITE);
  s.addText(d.options[d.correct], tb({ x: 1.6, y: 1.55, w: 10.8, h: 0.56, fontSize: 24, bold: true, color: C.BERRY, valign: "middle" }));
  s.addText(d.topic, tb({ x: 1.6, y: 2.12, w: 10.8, h: 0.4, fontSize: 16, italic: true, color: C.MUTED, valign: "middle" }));
  s.addText(d.correctFb, tb({ x: 0.95, y: 2.7, w: 11.4, h: 3.9, fontSize: 19, color: C.INK, valign: "top", lineSpacingMultiple: 1.05 }));
  s.addNotes(notesFor(d));
}
function wrongSlide(pres, label, d) {
  const w = pres.addSlide({ masterName: "LIGHT" });
  title(pres, w, `${label}: Why the Other Options Miss`);
  [0, 1, 2, 3, 4].filter((i) => i !== d.correct).forEach((idx, k) => {
    const col = k % 2, row = Math.floor(k / 2);
    const x = 0.6 + col * 6.15, y = 1.3 + row * 2.75;
    const longOpt = d.options[idx].length > 42;
    w.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 2.6, rectRadius: 0.1, fill: { color: C.WHITE }, line: { color: C.LINE, width: 1.25 } });
    circle(pres, w, x + 0.2, y + 0.18, L[idx], C.TINT, C.BERRY);
    w.addText(d.options[idx], tb({ x: x + 0.8, y: y + 0.12, w: 5.0, h: longOpt ? 0.72 : 0.5, fontSize: 18, bold: true, color: C.BERRY, valign: "middle" }));
    w.addText(d.wrongFb[idx], tb({ x: x + 0.25, y: y + (longOpt ? 0.92 : 0.75), w: 5.5, h: longOpt ? 1.6 : 1.78, fontSize: 16, color: C.INK, valign: "top" }));
  });
  w.addNotes(notesFor(d));
}
function keyTermSlides(pres, terms, perSlide = 8) {
  const n = Math.ceil(terms.length / perSlide);
  for (let p = 0; p < n; p++) {
    const s = pres.addSlide({ masterName: "LIGHT" });
    title(pres, s, `Quick Reference: Key Terms (${p + 1} of ${n})`);
    const rows = terms.slice(p * perSlide, (p + 1) * perSlide).map((r) => [
      { text: r[0], options: { bold: true, color: C.BERRY, fontFace: F, fontSize: 16 } },
      { text: r[1], options: { color: C.INK, fontFace: F, fontSize: 16 } },
    ]);
    s.addTable(rows, { x: 0.6, y: 1.3, w: 12.1, colW: [3.4, 8.7], rowH: 0.64, border: { type: "solid", pt: 1, color: C.LINE }, fill: { color: C.WHITE }, valign: "middle", margin: [0.05, 0.12, 0.05, 0.12] });
  }
}
function titleSlide(pres, main, sub, src, bullets) {
  const s = pres.addSlide({ masterName: "DARK" });
  s.addText(main, tb({ x: 0.8, y: 1.3, w: 11.7, h: 1.5, fontSize: 40, bold: true, color: C.WHITE }));
  s.addText(sub, tb({ x: 0.8, y: 2.85, w: 11.7, h: 0.7, fontSize: 26, color: "E6EEF2" }));
  s.addText(src, tb({ x: 0.8, y: 3.6, w: 11.7, h: 0.5, fontSize: 18, italic: true, color: "D5E3EA" }));
  bullets.forEach((p, i) => {
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: 4.45 + i * 0.55, w: 0.34, h: 0.34, fill: { color: "7FB3C4" }, line: { color: "7FB3C4" } });
    s.addText(p, tb({ x: 1.35, y: 4.39 + i * 0.55, w: 11, h: 0.46, fontSize: 20, color: C.WHITE, valign: "middle" }));
  });
  return s;
}

const weekTerms = [
  ["ASA status", "Physical status I-V (+E); controlled disease = II, uncontrolled = III, constant threat to life = IV"],
  ["Anesthetic triad", "Narcosis, analgesia, muscle relaxation, plus autonomic protection"],
  ["Alpha-2 biphasic effect", "Phase I: vasoconstriction, hypertension, reflex bradycardia (~20 min); Phase II: bradycardia persists"],
  ["Atipamezole vs vatinoxan", "Atipamezole reverses sedation and CV effects; vatinoxan reverses CV effects only"],
  ["MAC", "Alveolar concentration at which 50% of patients do not move to a noxious stimulus"],
  ["Blood:gas solubility", "Lower value = faster induction and recovery (sevoflurane 0.68 vs isoflurane 1.4)"],
  ["Diffusion hypoxia", "N2O re-enters alveoli when stopped; give 100% oxygen"],
  ["PIVA / TIVA", "Injectables plus inhalant to spare inhalant / injectables only (airway and field procedures)"],
  ["FGF, non-rebreathing", "Minute volume x circuit factor; for patients under about 7-10 kg"],
  ["FGF, rebreathing", "High flow 40-100 mL/kg/min (start, end); low flow 20-40 mL/kg/min"],
  ["APL valve", "Always open during spontaneous ventilation; closed = barotrauma"],
  ["Reservoir bag size", "4-6 x tidal volume (tidal volume 10-15 mL/kg)"],
  ["Cuff pressure", "20-30 cmH2O; over = tracheal injury, under = leak and aspiration"],
  ["Cuff width (NIBP)", "About 40% of limb circumference; too wide = low, too narrow = high"],
  ["ETCO2", "35-45 mmHg; 5-10 mmHg below PaCO2 in healthy dogs and cats; CPR target above 18 mmHg"],
  ["Hypotension", "MAP < 60 mmHg: reduce depth, bolus, anticholinergic if bradycardic, vasopressor"],
  ["PEEP", "Keeps alveoli open (0-4 cmH2O small animals); high PEEP lowers preload"],
  ["CPR basics", "100-120 compressions/min, 2-min cycles, 10 breaths/min intubated, 30:2 non-intubated"],
  ["Shockable rhythms", "VF and pulseless VT; asystole and PEA are not shockable"],
  ["Life stages", "Pediatric: avoid alpha-2s and acepromazine; geriatric: MAC reduced; pregnancy: MAP-dependent uterine flow"],
];

module.exports = { newPres, title, circle, divider, questionSlide, correctSlide, wrongSlide, keyTermSlides, titleSlide, notesFor, weekTerms, tb, C, F, L };
