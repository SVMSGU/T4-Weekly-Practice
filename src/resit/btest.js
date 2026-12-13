const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const BASE = "file:///home/claude/t4weekly/";
let bad = 0; const fail = (m) => { bad++; console.log("FAIL", m); };
(async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  for (const [b, scheme] of [[1, "light"], [2, "dark"]]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme });
    await ctx.route(/^https?:|^\/\//, (r) => r.abort());
    await ctx.addInitScript(() => { window.__ev = []; window.goatcounter = { count: (o) => window.__ev.push(o.path) }; });
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(BASE + `resit-mock-block-${b}.html`);
    await page.check("#agree"); await page.click("#cont");
    const startTxt = await page.textContent("#app");
    if (!/78 minutes/.test(startTxt)) fail("no 78 minutes");
    await page.screenshot({ path: `/tmp/rshots/start-${b}.png`, fullPage: true });
    await page.click("#begin");
    if ((await page.textContent("#timer")) !== "78:00") fail("timer " + (await page.textContent("#timer")));
    const C = await page.evaluate(() => QS.map((q) => q.correct));
    for (let i = 0; i < 65; i++) {
      if (i % 7 !== 3) await page.click(`[data-opt="${i % 5 === 0 ? (C[i] + 1) % 5 : C[i]}"]`);
      if (i === 0) await page.screenshot({ path: `/tmp/rshots/q-${b}.png`, fullPage: true });
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fail("overflow q" + i);
      if (i < 64) await page.click("#next");
    }
    await page.click("#sub2"); await page.click("#confirmSubmit");
    const res = await page.textContent("#app");
    if (/level\s*[123]/i.test(res)) fail("level label visible");
    console.log(b, res.match(/\d+ \/ 65 \(\d+%\)/)[0]);
    await page.screenshot({ path: `/tmp/rshots/res-${b}.png`, fullPage: true });
    await page.click("#revMiss");
    await page.screenshot({ path: `/tmp/rshots/rev-${b}.png`, fullPage: true });
    console.log(b, JSON.stringify(await page.evaluate(() => window.__ev)));
    if (errs.length) fail(errs.join());
    await ctx.close();
  }
  await browser.close(); console.log(bad ? bad + " failures" : "ALL PASS");
})();
