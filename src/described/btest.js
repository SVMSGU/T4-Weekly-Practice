const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const fs=require("fs");
const BASE = "file:///home/claude/t4weekly/";
let bad = 0; const fail = (m) => { bad++; console.log("FAIL", m); };
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
(async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  for (const scheme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme });
    await ctx.route(/^https?:|^\/\//, (r) => r.abort());
    await ctx.addInitScript(() => { window.__ev = []; window.goatcounter = { count: (o) => window.__ev.push(o.path) }; });
    const page = await ctx.newPage(); const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    // hub
    await page.goto(BASE + "resit.html");
    const hrefs = await page.$$eval("main a[href]", (a) => a.map((x) => x.getAttribute("href")));
    for (const h of hrefs) { if (/^(https|mailto|#)/.test(h)) continue; if (!fs.existsSync("/home/claude/t4weekly/" + decodeURIComponent(h))) fail("missing link " + h); }
    if ((await page.$$("a.set")).length !== 30) fail("hub set count");
    if (await overflow(page)) fail("hub overflow " + scheme);
    await page.screenshot({ path: `/tmp/dshots/hub-${scheme}.png`, fullPage: true });
    // described
    await page.goto(BASE + "described-findings.html");
    await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} }); await page.reload();
    await page.check("#agree"); await page.click("#cont");
    const QS = await page.evaluate(() => QS.map((q) => ({ c: q.correct, lec: q.lec })));
    const miss = [0, 3, 16];
    for (let i = 0; i < 30; i++) {
      if ((await page.textContent(".qnum")) !== `Question ${i + 1} of 30`) fail("order " + i);
      const pick = miss.includes(i) ? (QS[i].c + 1) % 5 : QS[i].c;
      await page.click(`[data-opt="${pick}"]`); await page.click("#check");
      if ((await page.textContent("#lec")) !== QS[i].lec) fail("topic q" + (i + 1));
      if (i === 16) { await page.click("#others summary"); await page.screenshot({ path: `/tmp/dshots/fb-${scheme}.png`, fullPage: true }); }
      if (await overflow(page)) fail("overflow q" + (i + 1));
      if (i < 29) await page.click("#next"); else await page.click("#finish");
    }
    const score = await page.textContent("#score"); if (!score.startsWith("27 of 30")) fail("score " + score);
    const rows = await page.$$eval("#bylec tr", (t) => t.slice(1).map((r) => r.cells[0].textContent + " " + r.cells[1].textContent));
    console.log(scheme, rows.join(" | "));
    const links = await page.$$eval(".links a", (a) => a.map((x) => x.getAttribute("href")));
    if (links[0] !== "resit.html") fail("links " + links);
    await page.screenshot({ path: `/tmp/dshots/res-${scheme}.png`, fullPage: true });
    const ev = await page.evaluate(() => window.__ev);
    if (JSON.stringify(ev) !== JSON.stringify(["resit-dns-disclaimer-ok", "resit-dns-start", "resit-dns-complete", "resit-dns-score-85-100"])) fail("events " + JSON.stringify(ev));
    if (errs.length) fail("errors " + errs);
    await ctx.close();
  }
  await browser.close(); console.log(bad ? bad + " failures" : "ALL PASS");
})();
