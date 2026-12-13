# Resit Mock Exam: independent review brief (read fully)

You did not write these questions. Your job is to make sure every item is accurate to the slides and sits at its intended difficulty level. Do not ask questions; decide and report. Command hygiene: plain commands only inside /home/claude, /mnt/user-data, /tmp and the skill directory; no network, no find across /, no sudo. Prefer the Read tool.

Read /home/claude/resit/brief.md first (rules, level rubric, output format). You are reviewing the files named in your task message.

## Phase 1: blind level rating (do this BEFORE opening the q files)
Open /home/claude/resit/blind-M.json for each of your modules (items with id, stem and options only; no level or steps). For each item, rate its level (1, 2 or 3) using the rubric in brief.md by counting the unstated conclusions a student must reach. Write /home/claude/resit/ratings-M.json as { "R1-01": 3, ... }. Do not change ratings after you see the tags.

## Phase 2: reconcile and fact-check (now open /home/claude/resit/qM.js)
1. Level: where your blind rating differs from the item's level, rewrite the item so it truly fits its tagged level (adjust what the stem gives away, the exclusion clues, or the distractors). Keep each file's level quotas exactly as they are. Update `steps` to match.
2. Accuracy: for EVERY item, open the cited lecture in /home/claude/wN/txt and confirm the correct answer, each reasoning step, and each reason a distractor fails are stated on the slides. If an item depends on something not on the slides, an unclear slide, or a slide conflict, rewrite it or replace it with a new item on the same week and level.
3. Dose recall: no item may require recalling a dose; supplied doses are fine.
4. Module 4 only: Week 12 equine.txt and toxins.txt are in scope for SSI.
5. Format: five unique short noun-phrase options, correct first, correct not the longest, one domain, no clang or convergence, 4 wrong entries, no em or en dashes, "clinical signs" not "symptoms".
6. Repeats: no correct answer that appears in /home/claude/resit/ledger.json for the same week; no duplicate correct answers across q1.js to q4.js within your block; no case copied from slides or earlier sets.
7. Edit the q file in place. Keep ids. Run a node check (counts per week and level unchanged, formats above) until clean.

## Report
Concise: for each module, how many blind ratings disagreed and what you changed; items rewritten or replaced for accuracy (id and reason); remaining faculty flags.
