const lib = require("./lib");
const { C, F, L, tb } = lib;
const e1 = require("./exam1.js");
const qs = e1.qs.concat(require("./exam2.js"));
const pres = lib.newPres("Week 14 Systems 4 SSI: Exam Mode Final Practice");
const short = (lec) => lec.split(":")[0];
const pill = (lec) => lec;
const keyName = (lec) => ({ "Ophthalmic Examination and Ocular Pharmacology": "Eye exam", "Diseases of the Eyelids": "Eyelids", "Conjunctiva and Lacrimal System": "Conjunctiva", "Disorders of the Lens": "Lens", "Corneal Injury and Disease": "Cornea", "Large Animal Eye Examination and Surgery": "LA eye", "Equine Dermatology": "Equine derm", "Farm Animal Dermatology": "Farm derm", "Wounds and Skin Conditions in Equines": "Equine wounds", "CBL: Small Animal and Cattle Eye Cases": "Eye CBL", "CBL: Woody the Alpaca": "Alpaca CBL" })[lec] || lec;

lib.titleSlide(pres, "Week 14 Systems 4 SSI", "Exam Mode: Final Practice (40 Questions)",
  "PREP Perform step, built from the Systems 4 SSI Week 14 lecture slides",
  ["4 sets of 10, no feedback until the end", "About 1 minute per question; set a timer", "Answer key, score by lecture, and full feedback follow"]);

// Instructions
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Before You Start");
  const steps = [
    ["Close your notes", "The point is to find out what you know right now."],
    ["Time yourself", "Allow about 10 minutes per set of 10 questions."],
    ["Record every answer", "Write the letter for each question on paper or the answer sheet on the next slide."],
    ["Mark changed answers", "Put a star next to any answer you change, so you can see later whether changing helped."],
    ["Do not peek", "Feedback starts after Question 40. Score yourself only when all 40 are done."],
  ];
  steps.forEach((st, i) => {
    const y = 1.35 + i * 1.07;
    lib.circle(pres, s, 0.7, y + 0.1, String(i + 1), C.BERRY, C.WHITE, 0.55, 20);
    s.addText(st[0], tb({ x: 1.5, y, w: 10.8, h: 0.42, fontSize: 22, bold: true, color: C.BERRY }));
    s.addText(st[1], tb({ x: 1.5, y: y + 0.42, w: 10.8, h: 0.45, fontSize: 18, color: C.INK }));
  });
}
// Answer sheet
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Answer Sheet");
  const rows = [];
  for (let r = 0; r < 10; r++) {
    const row = [];
    for (let c = 0; c < 4; c++) { const n = c * 10 + r + 1; row.push({ text: `${n}.`, options: { bold: true, color: C.BERRY } }, { text: "", options: {} }); }
    rows.push(row);
  }
  s.addTable(rows, { x: 0.6, y: 1.3, w: 12.1, colW: [0.8, 2.225, 0.8, 2.225, 0.8, 2.225, 0.8, 2.225], rowH: 0.5, fontFace: F, fontSize: 16, color: C.INK, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.03, 0.1, 0.03, 0.1] });
}

for (let b = 0; b < 4; b++) {
  lib.divider(pres, `Set ${b + 1} of 4: Questions ${b * 10 + 1}-${b * 10 + 10}`, b === 0
    ? "Start your timer. Answer from the stem first, then choose one letter. No feedback until all 40 are done."
    : "Keep going. Record your answers and mark any you change.");
  for (let i = b * 10; i < b * 10 + 10; i++) {
    const s = lib.questionSlide(pres, `Question ${i + 1}`, { ...qs[i] }, false);
  }
}

lib.divider(pres, "Stop: Answers Follow", "Finish all 40 before you advance. Next: the answer key, your score by lecture, and feedback on every question.");

// Answer key (2 slides)
for (let p = 0; p < 2; p++) {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Answer Key (${p + 1} of 2)`);
  const head = ["Q", "Answer", "Lecture"].map((t) => ({ text: t, options: { bold: true, color: C.WHITE, fill: { color: C.BERRY } } }));
  const mk = (i) => [{ text: String(i + 1), options: { bold: true, color: C.BERRY } }, { text: `${L[qs[i].correct]}. ${qs[i].options[qs[i].correct]}`, options: { color: C.INK } }, { text: keyName(qs[i].lec), options: { color: C.MUTED } }];
  const left = [head], right = [head];
  for (let i = p * 20; i < p * 20 + 10; i++) left.push(mk(i));
  for (let i = p * 20 + 10; i < p * 20 + 20; i++) right.push(mk(i));
  const opt = (x) => ({ x, y: 1.25, w: 5.95, colW: [0.5, 4.05, 1.4], rowH: 0.47, fontFace: F, fontSize: 16, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.02, 0.08, 0.02, 0.08] });
  s.addTable(left, opt(0.6));
  s.addTable(right, opt(6.75));
}

// Score by lecture
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Your Score by Lecture");
  const lecs = [];
  qs.forEach((q, i) => { let e = lecs.find((x) => x.lec === q.lec); if (!e) { e = { lec: q.lec, nums: [] }; lecs.push(e); } e.nums.push(i + 1); });
  lecs.sort((a, b) => a.lec.localeCompare(b.lec));
  const rows = [["Lecture", "Questions", "Score"].map((t) => ({ text: t, options: { bold: true, color: C.WHITE, fill: { color: C.BERRY } } }))];
  lecs.forEach((e) => rows.push([{ text: e.lec, options: { color: C.INK } }, { text: e.nums.join(", "), options: { color: C.INK } }, { text: `____ / ${e.nums.length}`, options: { color: C.BERRY, bold: true } }]));
  rows.push([{ text: "Total", options: { bold: true, color: C.BERRY } }, { text: "", options: {} }, { text: "____ / 40", options: { bold: true, color: C.BERRY } }]);
  s.addTable(rows, { x: 0.6, y: 1.25, w: 12.1, colW: [6.2, 4.0, 1.9], rowH: 0.4, fontFace: F, fontSize: 16, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.02, 0.1, 0.02, 0.1] });
}

lib.divider(pres, "Feedback on Every Question", "For each miss, write a one-line reason before you read the explanation: didn't know it, misread it, or changed my answer.");

qs.forEach((d, i) => {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Question ${i + 1}: Answer ${L[d.correct]}`, { w: 7.0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.75, y: 0.47, w: 4.95, h: 0.5, rectRadius: 0.12, fill: { color: C.TINT }, line: { color: C.TINT } });
  s.addText(pill(d.lec), tb({ x: 7.85, y: 0.47, w: 4.75, h: 0.5, fontSize: 16, color: C.BERRY, align: "center", valign: "middle" }));
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.25, w: 12.1, h: 2.75, rectRadius: 0.1, fill: { color: C.TINT }, line: { color: C.BERRY, width: 2 } });
  lib.circle(pres, s, 0.85, 1.42, L[d.correct], C.BERRY, C.WHITE);
  s.addText(d.options[d.correct], tb({ x: 1.5, y: 1.38, w: 10.9, h: 0.52, fontSize: 20, bold: true, color: C.BERRY, valign: "middle" }));
  s.addText(d.why, tb({ x: 0.85, y: 2.0, w: 11.6, h: 1.92, fontSize: 17, color: C.INK, valign: "top" }));
  [0, 1, 2, 3, 4].filter((k) => k !== d.correct).forEach((idx, k) => {
    const col = k % 2, row = Math.floor(k / 2);
    const x = 0.6 + col * 6.15, y = 4.15 + row * 1.37;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 1.25, rectRadius: 0.08, fill: { color: C.WHITE }, line: { color: C.LINE, width: 1 } });
    s.addText([{ text: `${L[idx]}. ${d.options[idx]}: `, options: { bold: true, color: C.BERRY } }, { text: d.wrong[idx], options: { color: C.INK } }],
      tb({ x: x + 0.15, y: y + 0.08, w: 5.65, h: 1.09, fontSize: 16, valign: "top" }));
  });
  s.addNotes(`Source: ${d.lec}\nFaculty flags: ${d.flags}`);
});

// Miss analysis
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Group Your Misses, Then Fix Them");
  const cols = [
    ["Didn't know it", "Brain Dump the lecture where these misses cluster, then retest it with Run Socratic."],
    ["Misread it", "Read the last line (the lead-in) first, then read the case looking for the clues it asks about."],
    ["Changed my answer", "Keep your first answer unless something in the case proves it wrong."],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.4, w: 3.85, h: 3.6, rectRadius: 0.12, fill: { color: i === 0 ? C.TINT : C.WHITE }, line: { color: C.LINE, width: 1.25 } });
    lib.circle(pres, s, x + 0.25, 1.6, String(i + 1), C.BERRY, C.WHITE, 0.55, 20);
    s.addText(c[0], tb({ x: x + 0.95, y: 1.6, w: 2.75, h: 0.55, fontSize: 22, bold: true, color: C.BERRY, valign: "middle" }));
    s.addText(c[1], tb({ x: x + 0.25, y: 2.4, w: 3.4, h: 2.4, fontSize: 18, color: C.INK, valign: "top" }));
  });
  s.addText("Next step: Brain Dump the lecture with the most misses in the \"didn't know it\" group.", tb({ x: 0.6, y: 5.35, w: 12.1, h: 0.9, fontSize: 20, italic: true, color: C.BERRY, valign: "middle" }));
}

pres.writeFile({ fileName: "examraw.pptx" }).then(() => console.log("written"));
