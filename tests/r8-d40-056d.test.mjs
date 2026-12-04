// d40 (to-brain 056 D1, and the gated predicates that fire on round d39's driven lessons of c4-maths-ch05-t01): the driven lessons
// docs/design/round7/rounds/d39/drives/c4-ch05-t01-reread-1.json and c4-ch05-t01-reread-3.json walked by the dry harness itself (--drive, as
// tests/r8-d38-055gate.test.mjs), through check-run's WHOLE gated list.
//   - D1 (s2-rem-sayalt 44): a follow-up card's help in its remediation's wording, over the remediation's board, then the card — Studio could not
//     draw the card's own board after it in one turn, so the card was said over the remediation's five bags (boardChange). Now the help ends on
//     its check-in where the two boards do not fit one turn, and the card comes next over its own board from its first word.
//   - shortAskKind (pw-own-3 38): the short ask after her invitation turn, the question unsaid there — the card's own question instead.
//   - jointRotation (pw-own-give 40, pw-step-wrong 44, s3-own-told 60, s3-step-told 58): a right answer's plain go-on line was counted with no
//     record of the form it said; one rotation for every go-on line now (help.js goOnPlain on helpJoint's rotationPick).
// Every gated predicate reads 0 on every row, save the rows named below for main.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING } from "../evals/hybrid-side-by-side/dry-predicates.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const SCRIPT = JSON.parse(readFileSync(join(ROOT, "data/lesson-scripts", "c4-maths-ch05-t01.json"), "utf8"));
const DRIVES = ["c4-ch05-t01-reread-1", "c4-ch05-t01-reread-3"];
const WALKS = DRIVES.flatMap((d) => JSON.parse(readFileSync(join(ROOT, "docs/design/round7/rounds/d39/drives", `${d}.json`), "utf8")));

// NAMED (to main, not fixed — builder A's report): pw-own-give 40 spentBeforeWorkedWhy. The own step's `why` ("… 5-5 pencil rakhne se poori 15
// ho jaati hain, 3 × 5 = 15") and the worked example's `why` ("… 5-5 pencil rakho toh poori 15 ho jaati hain, 3 × 5 = 15") differ by two
// words: help reads the second as said (near-same) and says "nothing easier"; spentBeforeWorkedWhy reads it unsaid (word for word). Said as
// help, the gated helpRepeats flags it as a sentence said at row 38. The two gated readings cannot both hold on this row: the script's.
// (C1, the close after a told own step, is stopped for main: ownKeyNoReason. Its rows are as before this round.)
const NAMED = ["pw-own-give 40 spentBeforeWorkedWhy"];

let RUN = null;
function run() {
  if (RUN) return RUN;
  const out = mkdtempSync(join(tmpdir(), "taxila-056d-"));
  try {
    const drive = join(out, "drive.json");
    writeFileSync(drive, JSON.stringify(WALKS));
    const env = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" };
    delete env.NODE_TEST_CONTEXT;
    execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--director-only", "--dry", "--drive", drive, "--out", join(out, "o")],
      { cwd: ROOT, env, stdio: ["ignore", "ignore", "pipe"], timeout: 280_000, maxBuffer: 64 * 1024 * 1024 });
    RUN = Object.fromEntries(WALKS.map((w) => [w.name, JSON.parse(readFileSync(join(out, "o", `${w.name}.json`), "utf8")).director]));
    return RUN;
  } finally {
    rmSync(out, { recursive: true, force: true });
    try { execFileSync("git", ["checkout", "--", "server/safety/known-words.js", "docs/design/round7/brain/COMPILE-HOLES.md"], { cwd: ROOT, stdio: "ignore" }); } catch { /* not a checkout */ }
  }
}
const norm = (t) => String(t ?? "").replace(/\s+/g, " ").trim();
const seams = (r) => (r?.seams ?? []).map((x) => x.right);

test("056 D: every gated predicate reads 0 on every row of round d39's driven lessons of c4-maths-ch05-t01", { timeout: 300_000 }, () => {
  const R = run();
  const flags = [];
  for (const w of WALKS) for (const x of lessonFlags({ rows: R[w.name], script: SCRIPT }).filter((y) => !PENDING.has(y.predicate))) flags.push(`${w.name} ${x.row} ${x.predicate}`);
  assert.deepEqual(flags.filter((f) => !NAMED.includes(f)), [], "flags outside the named list");
  assert.deepEqual(NAMED.filter((f) => !flags.includes(f)), [], "named cases that now pass: take them off the list");
});

test("056 D1: a follow-up card is said over its own board — where the help's board and the card's do not fit one turn, the card comes next, its board from its first word", { timeout: 300_000 }, () => {
  const rows = run()["s2-rem-sayalt"];
  const card = norm(SCRIPT.skills[1].remediation.find((r) => r.then)?.then?.prompt?.hi ?? "");
  const ix = rows.map((r, i) => (r.who === "teacher" && card && norm(r.text).endsWith(card) ? i : -1)).filter((i) => i > 0);
  assert.ok(ix.length >= 2, "the follow-up card asked and asked again");
  for (const i of ix) {
    const r = rows[i];
    const cardPage = (r.pageParts ?? []).find((p) => p.part === "card");
    const own = cardPage?.own ?? null;
    const pages = r.held?.pages ?? [];
    // (the page the card's first word is on draws the card's own board: one page, or a page change at the card)
    const at = cardPage?.from ?? 0;
    const up = [...pages].reverse().find((p) => (p.from ?? 0) <= at);
    assert.ok(own && up && up.template === own.template, `${i}: the card over its own board: ${norm(r.text).slice(0, 80)}`);
    if (r.held?.intent?.switchTo) assert.ok(pages.length >= 2, `${i}: the planned board change drawn`);
  }
  // (the help turn that did not fit with the card: help ending on its check-in, then the card)
  const h = rows.findIndex((r, i) => i > 40 && r.who === "teacher" && seams(r).includes("help") && seams(r).at(-1) === "checkin");
  assert.ok(h > 0, "the help said apart");
  assert.ok(seams(rows[h + 2]).some((k) => ["card", "returnCard"].includes(k)), norm(rows[h + 2].text));
});

test("056 D: the short ask only after her turn ended on the card's question (pw-own-3 38)", { timeout: 300_000 }, () => {
  const rows = run()["pw-own-3"];
  for (let i = 1; i < rows.length; i++) if (rows[i].who === "teacher" && seams(rows[i]).includes("reaskShort")) assert.ok(!seams(rows[i - 2] ?? {}).includes("yourTurn"), `${i}: ${norm(rows[i].text)}`);
});
