// Round d41 ST: screenshots of the four new boards (and the second views that exist), light (Kaksha "dawn", the Young
// family's theme) and dark (Kaksha "night", the Older family's), at
// phone width, drawn by the client's own renderer (the real child lesson route, Studio stage, as
// tests/w2b-whiteboard-browser.test.mjs drives it, the API mocked). For each board it also reads the drawn SVG back: every
// word the server's script writes is drawn, and every drawn element lies inside the Studio box.
//   npx vite build && node docs/design/round7/rounds/d41/ST/shots.mjs
import { mkdirSync, writeFileSync } from "fs";
const ROOT = new URL("../../../../../../", import.meta.url).pathname;
const OUT = new URL("./shots/", import.meta.url).pathname;
const { expand } = await import(`${ROOT}server/forge/explainer/templates.js`);
const { altCall } = await import(`${ROOT}server/stagecraft/board-first.js`);
const { appServer } = await import(`${ROOT}tests/support/app-server.mjs`);
const { chromium } = await import("playwright");

const KID = { id: "kid-st", first_name: "Kabir", class_level: 4, language_pref: "hinglish", teacher_id: "arjun" };
const BOARDS = [
  ["1-heap", { template: "equal-groups@1", heap: 15, title: "15 pencil" }],
  ["2-shadeat-strip", { template: "wholes@1", as: "bar", wholes: [{ parts: 3, shadeAt: [1], title: "15 cm" }] }],
  ["3-oval", { template: "shape@1", shape: "oval", centre: "centre", name: "anda" }],
  ["4-span", { template: "number-line-scale@1", from: 0, to: 10, step: 1, marks: [{ value: 3, label: "3" }, { value: 9, label: "9" }], spans: [{ from: 3, to: 9 }] }],
  ["4-span-asked", { template: "number-line-scale@1", from: 0, to: 10, step: 1, marks: [{ value: 3, label: "shuru" }, { value: 9, label: "ant" }], spans: [{ from: 3, to: 9, label: "?" }] }],
  ["5-straight", { template: "lines@1", kind: "cross", deg: 50, angles: [{ at: 1, value: 50 }, { at: 2, value: 130 }], straight: true }],
];
// the second views (altCall) of the boards that have one
for (const [name, call] of [...BOARDS]) { const alt = altCall({ template: call.template, params: call }, {}); if (alt) BOARDS.push([`${name}-view-${alt.view}`, alt]); }

const app = await appServer();
console.log(`app from ${app.kind}`);
const browser = await chromium.launch();
mkdirSync(OUT, { recursive: true });
const report = [];
try {
  for (const theme of ["paper", "night"]) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce", colorScheme: theme === "paper" ? "light" : "dark" });
    for (const [name, call] of BOARDS) {
      const x = expand(call, { lessonId: "L-st", scriptId: `st-${name}`, lang: "hi" });
      if (!x.ok) { report.push(`${name}: does not draw (${x.errors.join()})`); continue; }
      const ui = { status: "speaking", phase: "teach", handover: "answer", answerForm: "words", tray: "studio",
        studioSlot: { slotId: "slot1", intentId: "i1", state: "revealed", artifact: { kind: "whiteboard", script: x.script } } };
      const page = await ctx.newPage();
      await page.addInitScript((t) => { document.documentElement.setAttribute("data-board-theme", t); }, theme);
      await page.route("**/api/**", async (route) => {
        const p = new URL(route.request().url()).pathname;
        const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
        if (p === "/api/me") return json(200, { guardian: { id: "g1", email: "g@test.invalid", name: "Grown-up" }, children: [KID] });
        if (p === "/api/lesson/start") return json(200, { lessonId: "L-st", topic: { id: "c4-maths-ch05-t01", title: "Fractions", chapter: "Fractions" },
          teacher: { id: "arjun", name: "Arjun", voice: "v", addressedAs: "", role: "AI teacher" }, moduleCommands: [], ui, teacherOpening: "Dekho.", teacherOpeningSeq: 1 });
        if (p === "/api/lesson/turn") return json(200, { move: { kind: "explain", shape: "x" }, moduleCommands: [], ui, teacherReply: "Hmm.", teacherReplySeq: 2 });
        if (p.startsWith("/api/tts") || p.startsWith("/api/voice")) return route.fulfill({ status: 503, body: "" });
        return json(200, {});
      });
      try {
        await page.goto(`${app.url}/c/${KID.id}/lesson/new?mode=text`, { waitUntil: "domcontentloaded" });
        await page.waitForSelector('[data-testid="studio-box"] svg', { timeout: 30_000 });
        await page.waitForFunction((end) => Number(document.querySelector('[data-testid="studio-box"] svg')?.getAttribute("data-wb-t")) >= end, x.script.durationMs, { timeout: x.script.durationMs + 10_000 });
        // the lesson's skin theme (the board's palette follows it: src/modules/whiteboard/palette.ts observes data-ktheme)
        await page.evaluate((t) => { for (const e of document.querySelectorAll("[data-ktheme]")) e.setAttribute("data-ktheme", t); }, theme === "paper" ? "dawn" : "night");
        await page.waitForTimeout(400);
        const m = await page.evaluate(() => {
          const box = document.querySelector('[data-testid="studio-box"]').getBoundingClientRect();
          const els = [...document.querySelectorAll('[data-testid="studio-box"] svg path, [data-testid="studio-box"] svg text, [data-testid="studio-box"] svg circle, [data-testid="studio-box"] svg ellipse, [data-testid="studio-box"] svg rect')]
            .map((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, t: e.tagName === "text" ? e.textContent : "" }; });
          return { box: { x: box.x, y: box.y, w: box.width, h: box.height }, els };
        });
        const want = x.script.ops.filter((o) => o.op === "text" || o.op === "label").map((o) => String(o.text));
        const drawn = m.els.filter((e) => e.t).map((e) => e.t);
        const missing = want.filter((t) => !drawn.some((d) => d.replace(/\s+/g, " ").includes(t) || t.includes(d)));
        // (the board's ground — a rect the size of the whole board — is clipped by the stage when the stage fits the drawing: not a drawn element)
        const outside = m.els.filter((e) => (e.w || e.h) && !(e.w >= m.box.w && e.h >= m.box.h) && (e.x < m.box.x - 1 || e.y < m.box.y - 1 || e.x + e.w > m.box.x + m.box.w + 1 || e.y + e.h > m.box.y + m.box.h + 1));
        const file = `${name}-${theme === "paper" ? "light" : "dark"}-360.png`;
        await page.locator('[data-testid="studio-box"]').screenshot({ path: `${OUT}${file}` });
        report.push(`${file}: ${x.script.ops.length} ops, words ${JSON.stringify(want)}; missing ${JSON.stringify(missing)}; outside the box ${outside.length}${outside.length ? ` ${JSON.stringify(outside.map((e) => ({ ...e, box: m.box })))}` : ""}`);
      } catch (e) { report.push(`${name} ${theme}: ${String(e?.message ?? e).slice(0, 200)}`); }
      finally { await page.close(); }
    }
    await ctx.close();
  }
} finally { await browser.close(); await app.close(); }
writeFileSync(`${OUT}README.txt`, `${report.join("\n")}\n`);
console.log(report.join("\n"));
