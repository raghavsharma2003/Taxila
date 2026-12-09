// d40 builder R2 (RULINGS.md R13 to R18, on the second cold review reports/review-2.md): driven walks of the dry harness itself
// (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d40-review.test.mjs), each through check-run's WHOLE list of gated predicates, and
// made rows for the side of a gated check that must still fire.
//   R14 (review-2 A2): a turn is never excused because a record is missing — where the child row carries the grader's read (a grade record:
//       its misconceptionId), that read decides; a missing wrongNamed beside it counts as 0 (the card's own mix-up). The child's words are
//       read only for a row with no grade record at all (a run recorded before order 057). help-predicates.mjs namedOfRow.
//   R15 (review-2 A3): the closing question's answer board is the closing question's own unit only on the turn that tells its answer (the
//       key's seam), as a card's key sits on its card: orderStays's unitOf folds teachback:answer into teachback only there.
//   R16 (review-2 A4): a wait that ends untold is flagged wherever the wrap cuts it — after its first, second or third turn, or after a
//       try-first that follows — unless the key was said in the wait or the wrap, the child answered it right, or the wrap is the walk's
//       stopping wrap (the child's stop or goodbye: column "stop", the walk's own record). d37b-predicates.mjs wrapCutsWait, read by
//       waitFourNotTold.
//   R13 (review-2 A1): the goodbye reads a denial by clause — a kind's word is read only in a clause with no negator anywhere in it (before or
//       after the word, at any distance); clauses split at a comma (and a sentence's end), "par", "lekin", "aur", "magar", never at a question
//       mark; a bare "nahi" clause straight after the word's clause denies it. The one reader, state.js negatedWord, read by wrapReplyKind and
//       through it by ackFits (R8's path, corrected).
//   R18 B2 (review-2 B2): when helpJoint must leave the rotation (the only forms left open on the closing words of the sentence before), it
//       takes the form said LEAST recently that does not, never the one said at the last telling (help.js helpJoint, rotationByAge).
//   R18 B3 (review-2 B3): in state.js stepCells a picture request is passed over in the clarify run, it does not end it: clarify, picture,
//       clarify counts the second "samajh nahi aaya" as a second (clarifyN 2).
//   R18 C (review-2 C): keyToldAsWhy reads the key's value WITH its unit ("24 square cm" is not "24 cm") and takes the key line in the
//       lesson's own language (lessonFlags' `lang`, the predicates' ctx.lang; Hinglish where none is given, as every check reads today).
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING } from "../evals/hybrid-side-by-side/dry-predicates.mjs";
import { namedOfRow } from "../evals/hybrid-side-by-side/help-predicates.mjs";
import { helpJoint, rotationDone, openerOf, endsOnWords } from "../server/director/help.js";
import { wrapTurnOf } from "../server/director/question-run.js";
import { wrapReplyKind, ackFits, negatedWord } from "../server/director/state.js";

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

// ---------------------------------------------------------------------------------------------------------------------------------------
// R16 (review-2 A4): the reviewer's cuts of r-yes4 (r10.mjs): the wrap after the wait's first turn (E), after its second (B), on a try-first
// after its third (C) — and R10's own cut after the third (A) — each with the answer never told: flagged. r5-park-miss (a park, a miss, then
// the right answer and the wrap) and a tired bye at an open wait (the walk's stopping wrap) read clean.
const R16_WALKS = [{ ...C4B, name: "r-yes4", then: ["@key", "haan", "haan", "haan", "haan"] },
  { ...C4B, name: "r5-park-miss", then: ["@key", "mujhe cricket pasand hai", "bahar niklega", "bilkul fit"] },
  { ...C4B, name: "r-tired-bye", then: ["@key", "haan", "haan", "main thak gaya, bye"] },
  { ...C4B, name: "r-bye1", then: ["@key", "haan", "bye"] }];
let R16_RUN = null;
const r16Run = () => (R16_RUN ??= walk(R16_WALKS));
/** The reviewer's cuts of r-yes4 from its closing question at row i: rows i+1 to i+8 are four "haan" and her four wait turns. */
function yes4Cuts(Y) {
  const i = closingAt(Y);
  const A = [...Y.slice(0, i + 7), ...Y.slice(i + 9)];
  const B = [...Y.slice(0, i + 5), ...Y.slice(i + 9)];
  const E = [...Y.slice(0, i + 3), ...Y.slice(i + 9)];
  const C = A.map((r, k) => (k === i + 7 ? { ...r, text: "main try karta hoon", read: "no_evidence · try" } : k === i + 8 ? { ...r, cell: { ...r.cell, column: "try_first" } } : r));
  return { i, A, B, C, E };
}

test("R16: the drives read 0 through the whole gated list; r-yes4's fourth wait turn tells the answer, and a bye at an open wait is the walk's stopping wrap", { timeout: 600_000 }, () => {
  const R = r16Run();
  assert.deepEqual(allGated(R, R16_WALKS), []);
  const Y = R["r-yes4"], i = closingAt(Y);
  assert.deepEqual([2, 4, 6, 8].map((k) => Y[i + k].cell?.column), ["yes", "yes", "yes", "yes"]);
  assert.ok(seams(Y[i + 8]).includes("key"), seams(Y[i + 8]).join(","));
  for (const n of ["r-tired-bye", "r-bye1"]) {
    const L = R[n], w = L.findIndex((r) => r.who === "teacher" && r.move === "wrap");
    assert.ok(w > closingAt(L) && L[w].cell?.column === "stop" && !seams(L[w]).includes("key"), `${n} ${w}: ${L[w]?.cell?.column} ${seams(L[w])}`);
  }
});

test("R16 pin (must FLAG): the wrap after the wait's first, second or third turn, or on a try-first after it, with the answer never told", { timeout: 600_000 }, () => {
  const { i, A, B, C, E } = yes4Cuts(r16Run()["r-yes4"]);
  for (const [name, rows] of Object.entries({ A, B, C, E })) {
    const w = rows.findIndex((r, k) => k > i && r.move === "wrap");
    assert.ok(w > i && !seams(rows[w]).includes("key"), `${name}: the wrap at ${w}`);
    assert.ok(has(gated(rows, S4), w, "waitFourNotTold"), `${name}: ${JSON.stringify(gated(rows, S4))}`);
  }
});

test("R16 pin (must stay CLEAN): r5-park-miss's wrap after the right answer, and a tired bye or a bye at an open wait", { timeout: 600_000 }, () => {
  const R = r16Run();
  for (const n of ["r5-park-miss", "r-tired-bye", "r-bye1"]) assert.ok(!gated(R[n], S4).some((f) => f.predicate === "waitFourNotTold"), n);
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// R13 (review-2 A1): the reviewer's twelve goodbye replies (g0 to g11), each at seeds 7 and 4 of c6-maths-ch06-t01: g7 "maza toh bilkul bhi
// nahi aaya", g8 "mushkil toh bilkul bhi nahi tha" and g9 "mushkil laga? nahi yaar" heard a form of the kind they deny; now no kind, the
// forms true of any reply. The other nine (ten with g9 counted wrong) read as before: g2, g3 liked, g4 hard, the rest no kind.
const GB = [["g0", "bilkul maza nahi aaya", null], ["g1", "zyada mushkil nahi tha", null], ["g2", "nahi, maza aaya", "liked"],
  ["g3", "maza aaya, mushkil nahi tha", "liked"], ["g4", "pasand aaya par thoda mushkil tha", "hard"], ["g5", "accha nahi laga", null],
  ["g6", "theek hi tha", null], ["g7", "maza toh bilkul bhi nahi aaya", null], ["g8", "mushkil toh bilkul bhi nahi tha", null],
  ["g9", "mushkil laga? nahi yaar", null], ["g10", "itna bhi aasaan nahi tha", null], ["g11", "na maza aaya na mushkil laga", null]];
const R13_WALKS = GB.flatMap(([g, said]) => [7, 4].map((seed) => ({ name: `${g}-${seed}`, topicId: C6, classLevel: 6, seek: "wrap", seed, closing: "36", then: [said] })));
let R13_RUN = null;
const r13Run = () => (R13_RUN ??= walk(R13_WALKS));

test("R13: the one reader — a kind's word is read only in a clause with no negator in it; a bare nahi clause after it denies it", () => {
  for (const [g, said, kind] of GB) assert.equal(wrapReplyKind(said), kind, `${g}: ${said}`);
  for (const [said, kind] of [["maza toh bilkul bhi nahi aaya yaar", null], ["mushkil, nahi yaar", null], ["mushkil laga? bilkul nahi", null],
    ["mujhe maza toh aaya hi nahi", null], ["maza aaya na?", "liked"], ["bahut maza aaya", "liked"], ["mushkil tha lekin maza aaya", "hard"],
    ["mushkil nahi tha magar maza aaya", "liked"], ["maza nahi aaya aur mushkil bhi tha", "hard"], ["samajh nahi aaya", "hard"],
    ["haan, mushkil laga", "hard"], ["na-pasand tha", null]]) assert.equal(wrapReplyKind(said), kind, said);
  const t = "maza toh bilkul bhi nahi aaya", m = t.indexOf("maza");
  assert.equal(negatedWord(t, m, m + 4), true);
  assert.equal(ackFits("Yeh sunkar mujhe sach mein khushi hui.", t), true);
  assert.equal(ackFits("Achha, batane ke liye shukriya.", "mushkil laga? nahi yaar"), true);
});

test("R13: driven, every gated predicate reads 0, and each goodbye opens on a form of the kind read — no kind for a denial", { timeout: 600_000 }, () => {
  const R = r13Run(), w = scriptOf(C6).wrap;
  assert.deepEqual(allGated(R, R13_WALKS), []);
  const opens = (t, forms) => (forms ?? []).some((f) => norm(t.text).startsWith(norm(f.hi)));
  for (const x of R13_WALKS) {
    const L = R[x.name], i = L.findLastIndex((r) => r.who !== "teacher"), t = L[i + 1];
    assert.equal(L[i].text, x.then[0]);
    assert.ok(wrapTurnOf(t.move), `${x.name}: the goodbye turn`);
    const kind = GB.find((g) => g[1] === x.then[0])[2];
    const want = kind === "liked" ? w.ackLiked : kind === "hard" ? w.ackHard : w.ack;
    assert.ok(opens(t, want), `${x.name} (${kind ?? "no kind"}): ${norm(t.text)}`);
    if (!kind) assert.ok(!opens(t, w.ackLiked) && !opens(t, w.ackHard), `${x.name}: ${norm(t.text)}`);
  }
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// R18 B2 (review-2 B2): the reviewer's rot case — c4-maths-ch05-t01, afterKeyGoOn said three (and four) times, a helpSpent ending on "koi baat
// nahi" before some of them: before, forms 2, 3, 3 (lessonKey "a") — the form said last said again.
test("R18 B2: helpJoint out of turn takes the least recently said form that fits, never the last one said (the reviewer's rot.mjs cases)", () => {
  const S = scriptOf("c4-maths-ch05-t01");
  const bad = "Main ise aur aasaan nahi bol paa rahi, koi baat nahi.";
  let cases = 0;
  for (const lessonKey of ["a", "b", "c", "d", "e", "f", "pw", "steady-c4"]) {
    for (const pat of [[0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 1, 1], [0, 0, 0, 1], [1, 1, 1, 1], [0, 1, 1, 1, 1, 1]]) {
      let done = null, last = null;
      pat.forEach((b, n) => {
        const j = helpJoint(S, "afterKeyGoOn", { lessonKey, n, notOpening: b ? bad : null, done });
        assert.notEqual(j.ix, last, `${lessonKey} ${JSON.stringify(pat)} at ${n}: form ${j.ix} said twice running`);
        if (b) assert.ok(!endsOnWords(bad, openerOf(j.text)), `${lessonKey} ${n}: "${j.text}" opens on the words the sentence before ends on`);
        last = j.ix; done = rotationDone(j.len, n, done, j.ix); cases++;
      });
    }
  }
  assert.ok(cases > 50);
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// R18 B3 (review-2 B3): c4b r-clar-pic-clar — clarify (56), picture (58), clarify (60) at the closing question: the second clarify is a second.
const B3_WALKS = [{ ...C4B, name: "r-clar-pic-clar", then: ["@key", "samajh nahi aaya", "tasveer dikhao", "samajh nahi aaya", "haan"] },
  { ...C4B, name: "r-clar-clar", then: ["@key", "samajh nahi aaya", "samajh nahi aaya", "haan"] },
  { ...C4B, name: "r-pic-clar2", then: ["@key", "tasveer dikhao", "samajh nahi aaya", "haan"] }];
let B3_RUN = null;
const b3Run = () => (B3_RUN ??= walk(B3_WALKS));

// (the run's count itself is the walk's state: at the closing question the second clarify gets the told answer, which moves to the answer part,
// so no row records its n (C1's rule, stepCells "moved"); instrumented in scratch it reads 2 at r-clar-pic-clar 60, 1 before. What the rows
// show: the second clarify after a picture is answered as the second clarify of clarify, clarify is — the told answer and its check-in)
test("R18 B3: clarify, picture, clarify — the second clarify is answered as clarify, clarify's second is; a picture is no clarify; gated 0", { timeout: 600_000 }, () => {
  const R = b3Run();
  assert.deepEqual(allGated(R, B3_WALKS), []);
  const L = R["r-clar-pic-clar"], i = closingAt(L);
  const c1 = turnAfter(L, "samajh nahi aaya", i), p = turnAfter(L, "tasveer dikhao", i), c2 = turnAfter(L, "samajh nahi aaya", p);
  assert.ok(i < c1 && c1 < p && p < c2, `${i} ${c1} ${p} ${c2}`);
  assert.equal(L[c1].clarifyN, 1);
  assert.equal(L[p].clarifyN, undefined);
  const K = R["r-clar-clar"], j = closingAt(K), k2 = turnAfter(K, "samajh nahi aaya", turnAfter(K, "samajh nahi aaya", j));
  const strip = (t) => norm(t.text).replace(/(?:Yahan tak (?:theek|saaf) hai|Ab tak samajh aaya|Yeh hissa saaf hua)\?$/, "");
  assert.deepEqual([seams(L[c2]), L[c2].held?.unit, L[c2].clarifyN, strip(L[c2])], [seams(K[k2]), K[k2].held?.unit, K[k2].clarifyN, strip(K[k2])]);
  assert.ok(seams(L[c2]).includes("key"));
  // (R11 stands: a picture then a clarify — the clarify is never a second)
  const P = R["r-pic-clar2"], q = closingAt(P);
  assert.notEqual(P[turnAfter(P, "samajh nahi aaya", q)].clarifyN, 2);
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// R18 C (review-2 C): made rows on tests/r8-d40-057a's small script — five misses, then her turn with the key seam and keyWhy.
const T5 = (text, extra = {}) => ({ who: "teacher", text, seams: [], ...extra, cell: { part: "t-s1:e1:card", ...(extra.cell ?? {}) } });
const W5 = (x) => ({ who: "child", text: x, read: "incorrect" });
const smallC = (key, why) => ({ joints: { yourTurn: [{ hi: "Chalo, ab tumhari baari." }] }, skills: [{ skillId: "t-s1",
  explain: [{ id: "e1", point: "Point one.", pointAlt: { hi: "Point ki doosri baat." }, simpler: { hi: "Point ki aasaan baat." },
    ask: { prompt: { hi: "Rumaal ka kinaara kitna hai?" }, reask: { hi: "Toh kinaara kitna hua?" }, simpler: { hi: "Chaaron bhujaayein jodo." }, key, why } }],
  remediation: [] }] });
const Q5 = "Rumaal ka kinaara kitna hai?", R5 = "Toh kinaara kitna hua?";
const KEYWHY = { seams: [{ right: "missVerdict" }, { right: "key" }, { right: "checkin" }], keyWhy: true };
const INV = { seams: [{ right: "missVerdict" }, { right: "help" }, { right: "yourTurn" }] };
const five = [T5(Q5), W5("20"), T5("Nahi. Chaaron bhujaayein jodo. Chalo, ab tumhari baari.", INV), W5("21"), T5(`Nahi. ${Q5}`), W5("22"), T5(`Nahi. ${R5}`), W5("23"), T5(`Nahi. ${Q5}`), W5("25")];
const kafC = (rows, script, lang) => lessonFlags({ rows, script, ...(lang ? { lang } : {}) }).filter((f) => f.predicate === "keyAfterFive").map((f) => f.row);
const WHY24 = { hi: "chaaron bhujaayein 6 cm ki hain, toh kinaara 24 cm", en: "all four sides are 6 cm each, so the edge is 24 cm" };

test("R18 C pin (must FLAG): the key's number said with another unit — \"24 square cm\" for a key of \"24 cm\" — is no told key at the fifth miss", () => {
  const rows = [...five, T5("Nahi. Chaaron bhujaayein 6 cm ki hain, toh yeh 24 square cm hua. Yahan tak theek hai?", KEYWHY)];
  assert.deepEqual(kafC(rows, smallC("24 cm", WHY24)), [rows.length - 1]);
});

test("R18 C pin (must FLAG): the key line in the lesson's own language — an English lesson whose key line is \"The answer is …\" has no why-alone key", () => {
  // (the Hinglish why names 24 cm — reason-alone; the English why does not — "The answer is 24 cm, because …")
  const why = { hi: "chaaron bhujaayein 6 cm ki hain, toh kinaara 24 cm", en: "all four sides are equal and are added together" };
  const rows = [...five, T5("No. All four sides are 6 cm each, so the edge is 24 cm. Is that clear so far?", KEYWHY)];
  assert.deepEqual(kafC(rows, smallC("24 cm", why), "english"), [rows.length - 1]);
});

test("R18 C pin (must stay CLEAN): the key's value with its own unit, in the lesson's language, said as its why alone, meets the fifth miss", () => {
  const rows = [...five, T5("Nahi. Chaaron bhujaayein 6 cm ki hain, toh kinaara 24 cm. Yahan tak theek hai?", KEYWHY)];
  assert.deepEqual(kafC(rows, smallC("24 cm", WHY24)), []);
  const why = { hi: "chaaron bhujaayein 6 cm ki hain, toh kinaara 24 cm", en: "all four sides are equal and are added together" };
  assert.deepEqual(kafC(rows, smallC("24 cm", why)), [], "the same card in a Hinglish lesson: its Hinglish key line is reason-alone");
  const en = [...five, T5("No. All four sides are 6 cm each, so the edge is 24 cm. Is that clear so far?", KEYWHY)];
  assert.deepEqual(kafC(en, smallC("24 cm", WHY24), "english"), [], "an English lesson whose English key line is reason-alone");
});
