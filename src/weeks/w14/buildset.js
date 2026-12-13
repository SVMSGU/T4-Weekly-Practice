const lib = require("./lib");
const [, , dataFile, num, out, week, termsFile] = process.argv;
const qs = require(dataFile);
const pres = lib.newPres(`Week ${week}: Hard Practice Set ${num}`);
lib.titleSlide(pres, `Week ${week} Systems 4 SSI`, `Hard Practice Set ${num}: ${qs.length} Board-Style Questions`,
  `Built from the Systems 4 SSI Week ${week} lecture slides`,
  ["Answer from the stem first, then commit to one letter", "Every wrong option is a near neighbor that differs on one key point", "Read all five explanations, even when you get it right"]);
qs.forEach((d, i) => {
  const label = `Question ${i + 1}`;
  lib.questionSlide(pres, label, d);
  lib.correctSlide(pres, label, d);
  lib.wrongSlide(pres, label, d);
});
lib.keyTermSlides(pres, require(termsFile), 8);
pres.writeFile({ fileName: out }).then(() => console.log("written", out));
