// d40 builder R2 (RULINGS.md R13 to R18, on the second cold review reports/review-2.md): driven walks of the dry harness itself
// (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d40-review.test.mjs), each through check-run's WHOLE list of gated predicates, and
// made rows for the side of a gated check that must still fire.
//   R14 (review-2 A2): a turn is never excused because a record is missing — where the child row carries the grader's read (a grade record:
//       its misconceptionId), that read decides; a missing wrongNamed beside it counts as 0 (the card's own mix-up). The child's words are
//       read only for a row with no grade record at all (a run recorded before order 057). help-predicates.mjs namedOfRow.
//   R15 (review-2 A3): the closing question's answer board is the closing question's own unit only on the turn that tells its answer (the
//       key's seam), as a card's key sits on its card: orderStays's unitOf folds teachback:answer into teachback only there.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING } from "../evals/hybrid-side-by-side/dry-predicates.mjs";
import { namedOfRow } from "../evals/hybrid-side-by-side/help-predicates.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const C4 = "c4-maths-ch01-t02", C6 = "c6-maths-ch06-t01";
const tmp = mkdtempSync(join(tmpdir(), "taxila-d40r2-"));
test.after(() => rmSync(tmp, { recursive: true, force: true }));
const env = () => { const e = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" }; delete e.NODE_TEST_CONTEXT; return e; };
const restore = () => { try { execFileSync("git", ["checkout", "--", "server/safety/known-words.js", "docs/design/round7/brain/COMPILE-HOLES.md"], { cwd: ROOT, stdio: "ignore" }); } catch { /* not a checkout */ } };
const gated = (rows, script) => lessonFlags({ rows, script }).filter((y) => !PENDING.has(y.predicate));
const has = (flags, row, predicate) => flags.some((f) => f.row === row && f.predicate === predicate);
const scriptOf = (topicId) => JSON.parse(readFileSync(join(ROOT, existsSync(join(ROOT, "data/lesson-scripts", `${topicId}.json`)) ? "data/lesson-scripts" : "data/lesson-scripts-staged", `${topicId}.json`), "utf8"));
const norm = (t) => String(t ?? "").replace(/\s+/g, " ").trim();
const seams = (r) => (r?.seams ?? []).map((x) => x.right);
/** Every gated flag of every walk, as "<name> <row> <predicate>". */
const allGated = (R, walks) => walks.flatMap((w) => gated(R[w.name], scriptOf(w.topicId)).map((x) => `${w.name} ${x.row} ${x.predicate}`));

/** Driven lessons walked by the dry harness (--drive) → { name: rows }; one walk per staged-ness. */
function walk(walks) {
  const out = {};
  for (const staged of [false, true]) {
    const ws = walks.filter((w) => !existsSync(join(ROOT, "data/lesson-scripts", `${w.topicId}.json`)) === staged);
    if (!ws.length) continue;
    const dir = mkdtempSync(join(tmp, "w-")), drive = join(dir, "drive.json");
    writeFileSync(drive, JSON.stringify(ws));
    try {
      execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--director-only", "--dry", ...(staged ? ["--staged"] : []), "--drive", drive, "--out", join(dir, "o")],
        { cwd: ROOT, env: env(), stdio: ["ignore", "ignore", "pipe"], timeout: 500_000, maxBuffer: 64 * 1024 * 1024 });
    } finally { restore(); }
    for (const w of ws) out[w.name] = JSON.parse(readFileSync(join(dir, "o", `${w.name}.json`), "utf8")).director;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------------------------------
// R14 (review-2 A2): exempt only on a positive match, never on an absence. The reviewer's p750 rows: s3c2-750 at c6-maths-ch06-t01 s3 c2,
// "750" four times (its wrongAnswers ₹750), each row graded by hand as the card's own mix-up (misconceptionId = the card's targets) with no
// wrongNamed: the grader's read decides, so skillRemediation flags 50, 52, 54 and helpLadder 52. The same rows with NO grade record at all
// (a run recorded before 057) are read by the child's words: "750" is the card's wrongAnswers[0], clean.
const S6 = scriptOf(C6);
const c2Node = S6.skills[2].checks.find((c) => c.id === "c2");
const C2 = `${S6.skills[2].skillId}:check:c2`;
const R14_WALKS = [{ name: "k-750", topicId: C6, classLevel: 6, seek: "card", skip: 18, tail: 2, then: ["750", "750", "750", "750", "@key"] }];
let R14_RUN = null;
const r14Run = () => (R14_RUN ??= walk(R14_WALKS));
const caseStart = (rows, first, part) => rows.findIndex((r, i) => r.who === "child" && r.text === first && String(rows[i + 1]?.cell?.part ?? "") === part);
/** The lesson with the case's first `n` child lines rewritten by `f`. */
const remade = (rows, i0, n, f) => rows.map((r, j) => (j >= i0 && j < i0 + 2 * n && (j - i0) % 2 === 0 ? (assert.equal(r.who, "child"), f({ ...r })) : r));

test("R14: the drive reaches s3 c2 and the walk records the grader's named answer there (wrongNamed 1, ₹750)", { timeout: 600_000 }, () => {
  const rows = r14Run()["k-750"], i0 = caseStart(rows, "750", C2);
  assert.ok(i0 > 0 && c2Node.wrongAnswers.some((w) => w.answer === "₹750") && !!c2Node.targets);
  assert.equal(rows[i0].wrongNamed, 1);
  assert.deepEqual(allGated(r14Run(), R14_WALKS), []);
});

test("R14 pin (must FLAG): graded as the card's mix-up with no wrongNamed, the child's words excuse nothing — skillRemediation 1, 3, 5 and helpLadder 3 after the case's start", { timeout: 600_000 }, () => {
  const rows = r14Run()["k-750"], i0 = caseStart(rows, "750", C2);
  const made = remade(rows, i0, 3, (c) => { delete c.wrongNamed; return { ...c, read: "misconception", misconceptionId: c2Node.targets }; });
  const f = gated(made, S6);
  for (const k of [1, 3, 5]) assert.ok(has(f, i0 + k, "skillRemediation"), `skillRemediation at ${i0 + k}: ${JSON.stringify(f)}`);
  assert.ok(has(f, i0 + 3, "helpLadder"), `helpLadder at ${i0 + 3}`);
  // (a grade record with no mix-up and no wrongNamed — a model's plain "incorrect" — is not the card's mix-up read, and is no named answer
  // either: the words do not make it one)
  assert.equal(namedOfRow({ text: "750", read: "incorrect", misconceptionId: null }, c2Node), 0);
});

test("R14 pin (must stay CLEAN): the same rows with no grade record at all are read by the child's words — \"750\" is wrongAnswers[0]", { timeout: 600_000 }, () => {
  const rows = r14Run()["k-750"], i0 = caseStart(rows, "750", C2);
  const made = remade(rows, i0, 3, (c) => { delete c.wrongNamed; delete c.misconceptionId; return { ...c, read: "misconception" }; });
  assert.deepEqual(gated(made, S6).map((x) => `${x.row} ${x.predicate}`), []);
  assert.equal(namedOfRow({ text: "750", read: "misconception" }, c2Node), 1);
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// R15 (review-2 A3): r-clar3 58, "samajh nahi aaya" twice at the closing question, gets the told answer over its answer board — clean; the
// reviewer's r-hin-clar 58 ("phir se bolo" after "hindi mein bolo"), the closing question said again, with the answer board put up under it
// and no key said, is a repeat request moved off its part — flagged (os.mjs).
const S4 = scriptOf(C4);
const C4B = { topicId: C4, classLevel: 4, seek: "card", skip: 20, tail: 2 };
const R15_WALKS = [{ ...C4B, name: "r-clar3", then: ["@key", "samajh nahi aaya", "samajh nahi aaya", "samajh nahi aaya"] },
  { ...C4B, name: "r-hin-clar", then: ["@key", "hindi mein bolo", "phir se bolo", "bilkul fit", "haan"] }];
let R15_RUN = null;
const r15Run = () => (R15_RUN ??= walk(R15_WALKS));
/** Her turn after the child's line `said` (the first such line after the closing question). */
const turnAfter = (rows, said, from = 0) => { const j = rows.findIndex((r, k) => k >= from && r.who === "child" && r.text === said); return j < 0 ? -1 : j + 1; };
const closingAt = (rows) => rows.findIndex((r) => r.who === "teacher" && seams(r).includes("leadIn") && seams(r).at(-1) === "closingQuestion");

test("R15: the drives read 0 through the whole gated list, and r-clar3's second clarify is the told answer on the answer board", { timeout: 600_000 }, () => {
  const R = r15Run();
  assert.deepEqual(allGated(R, R15_WALKS), []);
  const L = R["r-clar3"], i = closingAt(L), k = turnAfter(L, "samajh nahi aaya", turnAfter(L, "samajh nahi aaya", i) + 1);
  assert.ok(seams(L[k]).includes("key") && /teachback:answer$/.test(String(L[k].held?.unit ?? "")), `${k}: ${seams(L[k])} ${L[k].held?.unit}`);
});

test("R15 pin (must FLAG): a repeat request at the closing question answered over its answer board with no key said moves off its part (orderStays)", { timeout: 600_000 }, () => {
  const L = r15Run()["r-hin-clar"], i = closingAt(L), k = turnAfter(L, "phir se bolo", i);
  assert.ok(k > i && !seams(L[k]).includes("key"), `${k}: ${seams(L[k])}`);
  const made = L.map((r, j) => (j === k ? { ...r, pageParts: (r.pageParts ?? []).map((p) => ({ ...p, beat: "teachback:answer" })), held: { ...(r.held ?? {}), unit: "end:teachback:answer" } } : r));
  assert.ok((made[k].pageParts ?? []).length > 0);
  assert.ok(has(gated(made, S4), k, "orderStays"), JSON.stringify(gated(made, S4)));
});

test("R15 pin (must stay CLEAN): the told answer at the closing question on its answer board after the second clarify (r-clar3)", { timeout: 600_000 }, () => {
  const L = r15Run()["r-clar3"], i = closingAt(L), k = turnAfter(L, "samajh nahi aaya", turnAfter(L, "samajh nahi aaya", i) + 1);
  assert.ok((L[k].pageParts ?? []).some((p) => /teachback:answer/.test(String(p.beat ?? ""))), JSON.stringify(L[k].pageParts));
  assert.ok(!has(gated(L, S4), k, "orderStays"));
});
