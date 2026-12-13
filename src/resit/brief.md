# Resit Mock Exam: drafting brief (read fully)

You are drafting questions for Dr. Renae Azziz's "Resit Mock Exam" for SGU Term 4 (VM540, Systems 4) veterinary students preparing to resit the final. 130 questions in two timed blocks of 65: Block 1 = Weeks 1-7 (Modules 1 FCM and 2 IIO), Block 2 = Weeks 8-15 (Modules 3 CVR and 4 SSI). Four drafters work in parallel, one per module. Slide accuracy matters most. Do not ask questions; decide reasonably and report.

Command hygiene: no one can answer permission prompts. Use only plain commands inside /home/claude, /mnt/user-data, /tmp and the skill directory (ls, cat, cp, mkdir, node, python3, grep, sed, pdftotext, pdftoppm). No find across /, no process killing, no sudo, curl or network. Prefer the Read tool for viewing files.

## Why this exam is different: the difficulty mix
Students said earlier practice exams were very difficult. This exam uses a fixed mix of three levels. Levels are internal only; students never see them.

| Level | Share | Reasoning steps | Stem | Distractors |
|---|---|---|---|---|
| 3 Applied reasoning | 60% | 2 or more | Withholds the diagnosis; student sorts findings, uses exclusion clues to rule out near neighbors, then decides. About 50-75 words. Evolving cases (change over time or response to treatment) belong here. | All four are near neighbors that fail on one stem detail |
| 2 Application | 30% | exactly 1 | Names the diagnosis or makes the key finding obvious; student applies it (test, treatment, mechanism, next step). About 35-50 words. | Two near neighbors; two fail on a clear stem fact |
| 1 Knowledge | 10% | 0 | Short clinical frame around one fact stated on the slides. About 20-35 words. | Same category and plausible; answer needs only the fact |

A reasoning step = one unstated conclusion the student must reach before the answer is clear (for example: "this capnogram shows hypoventilation", "milky fluid means chyle", "traction means a vagal reflex"). For every item, write out its steps in the `steps` array. Level 3 must list 2+, Level 2 exactly 1, Level 1 an empty array. Do not inflate or deflate: a reviewer will rate each item blind.

Your quota is given in your task message (count per week and per level). Spread levels across weeks; do not put all Level 1 items in one lecture.

## Rules
1. Read the question-writing rules in /root/.claude/skills/synced/37fbfba3-4cf7-4050-b730-28ac780c89c8_8dc8d613-02ec-4dd4-8e7e-54617ef4448a/weekly-study-set/SKILL.md ("Question-writing rules" including "Match the faculty benchmark"). The benchmark's stem length applies to Level 3; Levels 2 and 1 use the shorter lengths above.
2. STAY ON THE SLIDES. Every correct answer, every reasoning step and every reason a distractor fails must be stated on the slides. Do not test unclear slides (garbled tables, numbers without context, unanswered polls, word clouds, blank activities, unlabeled images or ECG strips, in-class slides whose answer is hidden) or known slide conflicts (see /home/claude/flags.md and speaker-note flags in /home/claude/wN/*.js). Distractors come from other slide content. Write new cases; do not copy slide cases or polls.
3. NO DOSE RECALL. Students reported questions that required doses they were not told to know. If a decision needs a dose or volume, give it in the stem. Do not ask students to recall a dose number.
4. SSI scope (Module 4 drafter only): the Week 12 folder includes "equine.txt" (Equine Medical Respiratory Conditions) and "toxins.txt" (Cardiovascular and Respiratory Toxins). Dr. Azziz confirmed both ARE assessed in SSI; include them in Week 12.
5. NO REPEATS. /home/claude/resit/ledger.json holds all 1,500 earlier questions (weekly sets, module exams, final mock, case practice, Described Not Shown) with week, lecture, correct answer (ans) and stem snippet. Never reuse a correct answer for the same lecture, a case, or the same concept tested with the same construct. A concept may return only with a different construct and a new case. Skim the relevant weeks' set1.js, set2.js, exam1.js and /home/claude/mN/bank.js to see what was tested.
6. Options: five short noun phrases from one domain; correct option never the longest; no "all/none of the above", no "NOT" stems; no clang, no convergence; shared terms in all or none.
7. Species mix across your file: include horse, cattle, small ruminant, pig and camelid cases wherever your slides support them.
8. Style: NO em dashes or en dashes anywhere (use commas, periods, semicolons, parentheses, colons). Use "clinical signs", not "symptoms". Lab values with reference intervals, only when the decision depends on them.
9. Feedback: `why` is 2-3 sentences tying stem clues to the answer and citing the slide fact (name the week and lecture). Each of the 4 `wrong` entries is one or two sentences: why it is tempting and why it fails for this case.

## Sources
Slide text: /home/claude/wN/txt for N = 1..15 (read the lectures you test in full). Ignore files starting with "c_" (duplicates). Render image-only tables with pdftoppm from "/mnt/user-data/uploads/WEEK N/" or "/mnt/user-data/uploads/T4/..." if needed.

## Output format
Write /home/claude/resit/qM.js (M = your module number):
module.exports = [
  { id: "R3-01", week: 8, lec: "Arrhythmias Part 1", level: 3,
    steps: ["Irregularly irregular rhythm without P waves means atrial fibrillation", "Goal is rate control, so slow AV conduction"],
    stem: "...", options: ["correct", "d1", "d2", "d3", "d4"],  // correct FIRST
    why: "...", wrong: ["why d1 fails", "why d2 fails", "why d3 fails", "why d4 fails"],
    construct: "Management", species: "Dog", disc: "Cardiorespiratory",
    icva: "HMPM", flags: "None" },
  ...
];
construct one of: Diagnosis, Interpretation, Mechanism, Next step, Management, Prevention, Recall.
species one of: Dog, Cat, Horse, Cattle, Small ruminant, Pig, Camelid, Multiple.
disc one of: Anesthesia, Surgery, Imaging, Clinical pathology, Infectious disease, Oncology, Cardiorespiratory, Dermatology, Ophthalmology, Public health and pharmacology.
icva: "DGI" (Data Gathering and Interpretation: what is going on) or "HMPM" (Health Maintenance and Problem Management: what to do).
flags: "None", or anything a faculty member should confirm (supplied values, etc.).
lec: the lecture title, short (for example "L7 Anesthesia Monitoring").

Self-check before finishing: write a small node script that loads your file and confirms: count and per-week and per-level quotas met; 5 unique options; 4 wrong entries; correct option not the longest; steps length matches level (L3 >= 2, L2 = 1, L1 = 0); stem word counts roughly match the level; no em or en dashes; no correct answer that appears in ledger.json for the same week (case-insensitive); no duplicate correct answers within your file. Fix until clean.

## Report
Concise: file path, counts by week, level, construct, species, disc, icva; any flags; any lecture you skipped because its slides were unclear.
