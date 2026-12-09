// to-brain 057 Part A (docs/patches/to-brain/057-d40-three-stale-check-readings-and-what-the-reads-owe.md): three check readings corrected,
// each by a POSITIVE match — a turn is excused because the child's line is one of the card's other named wrong answers (`wrongAnswers[k]`,
// order 053 F: the grader's wrongNamed ≥ 1, read by the one reader help-predicates.mjs namedAnswerAt), or, for keyAfterFive, because the walk's
// keyLine(part) took its reason-alone branch and the turn carries the value (054 C2) — never because a line is "not wrongIfMis" or a turn
// merely "has a key seam". The offline matrix cannot show the difference (no model grades there), so these pins are the guard (A5).
// Driven walks are lessons of the dry harness itself (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d38-055gate), read through
// check-run's WHOLE gated list (lessonFlags). Made rows are built by hand from a driven walk where no model grades offline.
//   1. a wrongIfMis answer followed by the simpler (or the point's other wording) while the whyAlt is unsaid still flags helpLadder, helpNotOwn
//   2. a line graded as the card's mix-up whose text matches NO wrongAnswers entry still owes the whyAlt and the remediation
//   3. c5-maths-ch02-t02 steady 118 (director26) still flags skillRemediation
//   4. c5-maths-ch02-t02 offtopic 20 (director28) and the row of tests/r8-d38-055p4 ("a second C1-shaped turn") still flag keyAfterFive
//   5. a turn with a key seam (and keyWhy) that does not carry the value, or at a card whose keyLine is not reason-alone, still flags keyAfterFive
//   6. each corrected reading clean on its own source rows (the d40 known-red drives e3four and s3c2-750), and requestHelped driven
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING } from "../evals/hybrid-side-by-side/dry-predicates.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const C5 = "c5-maths-ch02-t03", C6 = "c6-maths-ch06-t01";
const scriptOf = (t) => JSON.parse(readFileSync(join(ROOT, "data/lesson-scripts", `${t}.json`), "utf8"));
const S5 = scriptOf(C5), S6 = scriptOf(C6);
// (the known-red drives of round d40, as evals/hybrid-side-by-side/drives holds them; and the request drive 057 A2 asks for)
const WALKS = [
  { name: "k-e3four", topicId: C5, seek: "card", skip: 8, tail: 3, then: ["4", "4", "4", "4", "4"] },
  { name: "k-750", topicId: C6, seek: "card", skip: 18, tail: 2, then: ["750", "750", "750", "750", "@key"] },
  { name: "k-e3req", topicId: C5, seek: "card", skip: 8, tail: 3, then: ["4", "pata nahi", "pata nahi", "pata nahi"] },
];
let RUN = null;
function run() {
  if (RUN) return RUN;
  const out = mkdtempSync(join(tmpdir(), "taxila-057a-"));
  try {
    const drive = join(out, "drive.json");
    writeFileSync(drive, JSON.stringify(WALKS));
    const env = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" };
    delete env.NODE_TEST_CONTEXT;
    execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--director-only", "--dry", "--drive", drive, "--out", join(out, "o")],
      { cwd: ROOT, env, stdio: ["ignore", "ignore", "pipe"], timeout: 170_000, maxBuffer: 64 * 1024 * 1024 });
    RUN = Object.fromEntries(WALKS.map((w) => [w.name, JSON.parse(readFileSync(join(out, "o", `${w.name}.json`), "utf8")).director]));
    return RUN;
  } finally {
    rmSync(out, { recursive: true, force: true });
    try { execFileSync("git", ["checkout", "--", "server/safety/known-words.js", "docs/design/round7/brain/COMPILE-HOLES.md"], { cwd: ROOT, stdio: "ignore" }); } catch { /* not a checkout */ }
  }
}
const gated = (rows, script) => lessonFlags({ rows, script }).filter((f) => !PENDING.has(f.predicate));
const has = (flags, row, predicate) => flags.some((f) => f.row === row && f.predicate === predicate);
/** The row of the case's first line: the first child line equal to it whose turn before posed the card (the drive's seek). */
const caseStart = (rows, first, part) => rows.findIndex((r, i) => r.who === "child" && r.text === first && String(rows[i + 1]?.cell?.part ?? "") === part);
/** The same lesson with the child's case lines said as `text`, graded by hand as the card's own mix-up — no named answer recorded. */
function asMixUp(rows, i0, n, text, targets) {
  const out = rows.map((r) => ({ ...r }));
  for (let k = 0; k < n; k++) {
    const c = out[i0 + 2 * k];
    assert.equal(c.who, "child");
    const { wrongNamed, ...rest } = c;
    out[i0 + 2 * k] = { ...rest, text, read: "misconception", misconceptionId: targets };
  }
  return out;
}
const E3 = `${S5.skills[1].skillId}:e3:card`, C2 = `${S6.skills[2].skillId}:check:c2`;
const e3Node = S5.skills[1].explain.find((e) => e.id === "e3").ask;
const c2Node = S6.skills[2].checks.find((c) => c.id === "c2");

test("the drives reach the cards the pins read (s2 e3 of c5-maths-ch02-t03: wrongIfMis 2, wrongAnswers[0] 4; s3 c2 of c6-maths-ch06-t01: ₹9000, ₹750)", { timeout: 180_000 }, () => {
  const R = run();
  assert.ok(e3Node.wrongIfMis.includes("2") && e3Node.wrongAnswers[0].answer === "4" && e3Node.whyAltAsHelp === true && !!e3Node.targets);
  assert.ok(c2Node && c2Node.wrongAnswers.some((w) => w.answer === "₹750") && !!c2Node.targets && c2Node.whyAltAsHelp === true);
  assert.ok(caseStart(R["k-e3four"], "4", E3) > 0, "e3four reaches s2 e3");
  assert.ok(caseStart(R["k-750"], "750", C2) > 0, "750 reaches s3 c2");
  assert.ok(caseStart(R["k-e3req"], "4", E3) > 0, "e3req reaches s2 e3");
});

test("pin 1: a wrongIfMis answer (2) met with the simpler, then the point's other wording, the whyAlt unsaid, still flags helpLadder and helpNotOwn", { timeout: 180_000 }, () => {
  const rows = run()["k-e3four"], i0 = caseStart(rows, "4", E3);
  const made = asMixUp(rows, i0, 3, "2", e3Node.targets);
  // (her turns at i0 + 3 and i0 + 5 are the simpler and the roti — the point's other wording — said with the whyAlt never said)
  const f = gated(made, S5);
  assert.ok(has(f, i0 + 3, "helpLadder"), `helpLadder at ${i0 + 3}: ${made[i0 + 3].text.slice(0, 60)}`);
  assert.ok(has(f, i0 + 5, "helpNotOwn"), `helpNotOwn at ${i0 + 5}: ${made[i0 + 5].text.slice(0, 60)}`);
  assert.ok(has(f, i0 + 5, "helpLadder"), `helpLadder at ${i0 + 5}`);
});

test("pin 2: a line graded as the card's mix-up that matches no wrongAnswers entry still owes the whyAlt and the remediation (c6 s3 c2)", { timeout: 180_000 }, () => {
  const rows = run()["k-750"], i0 = caseStart(rows, "750", C2);
  // ("nau hazaar rupaye" — the verifier's case — and a line with no number at all: neither is ₹750 or 100 m)
  for (const text of ["nau hazaar rupaye", "poore khet ka daam"]) {
    const made = asMixUp(rows, i0, 3, text, c2Node.targets);
    const f = gated(made, S6);
    for (const k of [1, 3, 5]) assert.ok(has(f, i0 + k, "skillRemediation"), `${text}: skillRemediation at ${i0 + k}`);
    assert.ok(has(f, i0 + 3, "helpLadder"), `${text}: helpLadder at ${i0 + 3}`);
  }
});

const fixture = (run, file) => {
  const dir = join(ROOT, "tests/fixtures/eval-results/hybrid-side-by-side/results", run);
  const j = JSON.parse(readFileSync(join(dir, `${file}.json`), "utf8"));
  const snap = join(dir, "scripts", `${j.topicId}.json`);
  return { rows: j.director, script: JSON.parse(readFileSync(existsSync(snap) ? snap : join(ROOT, "data/lesson-scripts", `${j.topicId}.json`), "utf8")) };
};
test("pin 3: c5-maths-ch02-t02 steady 118 (director26) still flags skillRemediation", () => {
  const L = fixture("2026-11-17-director26", "steady-c5-ch02-t02");
  assert.ok(has(gated(L.rows, L.script), 118, "skillRemediation"));
});

// (the small script of tests/r8-d38-055p4, and the same card with a why that names its key — keyLine's reason-alone branch)
const T = (text, extra = {}) => ({ who: "teacher", text, seams: [], ...extra });
const C = (text, read = "incorrect") => ({ who: "child", text, read });
const small = (why) => ({ joints: { yourTurn: [{ hi: "Chalo, ab tumhari baari." }] }, skills: [{ skillId: "t-s1",
  explain: [{ id: "e1", point: "Point one.", pointAlt: { hi: "Point ki doosri baat." }, simpler: { hi: "Point ki aasaan baat." },
    ask: { prompt: { hi: "Do aur do kitne hote hain?" }, reask: { hi: "Toh do jama do kya hua?" }, simpler: { hi: "Ungliyon par gino." }, key: "4", ...(why ? { why } : {}) } }],
  remediation: [] }] });
const P = "t-s1:e1:card", Q = "Do aur do kitne hote hain?", R = "Toh do jama do kya hua?";
const at = (t, extra = {}) => T(t, { ...extra, cell: { part: P, ...(extra.cell ?? {}) } });
const HELP_INV = { seams: [{ right: "missVerdict" }, { right: "help" }, { right: "yourTurn" }] };
const KEY_WHY = { seams: [{ right: "missVerdict" }, { right: "key" }, { right: "checkin" }], keyWhy: true };
const W = (x) => C(x, "incorrect");
const fiveMisses = [at(Q), W("5"), at("Nahi. Ungliyon par gino. Chalo, ab tumhari baari.", HELP_INV), W("6"), at(`Nahi. ${Q}`), W("7"), at(`Nahi. ${R}`), W("8"), at(`Nahi. ${Q}`), W("9")];
const WHY = { hi: "do aur do milkar chaar hote hain, yaani 4", en: "two and two make four, that is 4" };
const kaf = (rows, script) => lessonFlags({ rows, script }).filter((f) => f.predicate === "keyAfterFive").map((f) => f.row);

test("pin 4: c5-maths-ch02-t02 offtopic 20 (director28) and tests/r8-d38-055p4's second C1-shaped turn still flag keyAfterFive", () => {
  const L = fixture("2026-11-17-director28", "offtopic-c5-ch02-t02");
  assert.ok(has(gated(L.rows, L.script), 20, "keyAfterFive"));
  const r6 = [...fiveMisses, at("Nahi. Point ki aasaan baat. Chalo, ab tumhari baari.", HELP_INV)];
  const r7 = [...r6, W("10"), at("Nahi. Point ki doosri baat. Chalo, ab tumhari baari.", HELP_INV)];
  assert.deepEqual(kaf(r7, small(null)), [r7.length - 1]);
});

test("pin 5: a key seam with keyWhy that does not carry the value, or at a card whose keyLine is not reason-alone, still flags keyAfterFive", () => {
  // (the why names the key, so keyLine takes its reason-alone branch — but the turn does not say 4)
  const noValue = [...fiveMisses, at("Nahi. Do aur do milkar bahut hote hain. Yahan tak theek hai?", KEY_WHY)];
  assert.deepEqual(kaf(noValue, small(WHY)), [noValue.length - 1]);
  // (the card has no why: keyLine says "Iska jawab hai 4" — a turn that says 4 under a key seam with keyWhy is no told key of this card)
  const notAlone = [...fiveMisses, at("Nahi. Do aur do milkar chaar hote hain, yaani 4. Yahan tak theek hai?", KEY_WHY)];
  assert.deepEqual(kaf(notAlone, small(null)), [notAlone.length - 1]);
  // (no key seam: the record's keyWhy alone is no key)
  const noSeam = [...fiveMisses, at("Nahi. Do aur do milkar chaar hote hain, yaani 4. Yahan tak theek hai?", { keyWhy: true, seams: [{ right: "missVerdict" }, { right: "help" }, { right: "checkin" }] })];
  assert.deepEqual(kaf(noSeam, small(WHY)), [noSeam.length - 1]);
});

test("pin 6 (A4): the key said as its why alone, keyLine's reason-alone branch, carrying the value, meets the fifth miss", () => {
  const told = [...fiveMisses, at("Nahi. Do aur do milkar chaar hote hain, yaani 4. Yahan tak theek hai?", KEY_WHY)];
  assert.deepEqual(kaf(told, small(WHY)), []);
});

test("A1: the child row records the grader's wrongNamed and misconceptionId — 4 at s2 e3 is wrongAnswers[0] (1), no mix-up id", { timeout: 180_000 }, () => {
  const rows = run()["k-e3four"], i0 = caseStart(rows, "4", E3);
  assert.equal(rows[i0].wrongNamed, 1);
  assert.equal(rows[i0].misconceptionId, null);
  const r750 = run()["k-750"], j0 = caseStart(r750, "750", C2);
  assert.equal(r750[j0].wrongNamed, 1);
});

test("pin 6 (A2, A3, A4): the known-red source rows are clean through the whole gated list — e3four (helpLadder, helpNotOwn, skillRemediation, keyAfterFive) and s3c2-750 (helpLadder, skillRemediation)", { timeout: 180_000 }, () => {
  const R = run();
  assert.deepEqual(gated(R["k-e3four"], S5).map((f) => `${f.row} ${f.predicate}`), []);
  assert.deepEqual(gated(R["k-750"], S6).map((f) => `${f.row} ${f.predicate}`), []);
});

test("A2 requestHelped, driven: a wrongAnswers answer (4) then \"pata nahi\" three times at s2 e3 — every gated predicate 0", { timeout: 180_000 }, () => {
  const rows = run()["k-e3req"], i0 = caseStart(rows, "4", E3);
  assert.equal(rows[i0 + 2].text, "pata nahi");
  assert.deepEqual(gated(rows, S5).map((f) => `${f.row} ${f.predicate}`), []);
});

test("A2 requestHelped, made rows: after 4 (wrongAnswers[0]) a give-up answered with that answer's own reason is help; with the card's whyAlt it is not", { timeout: 180_000 }, () => {
  const rows = run()["k-e3req"], i0 = caseStart(rows, "4", E3);
  const miss = rows[i0 + 1], req = rows[i0 + 3];
  assert.equal(rows[i0 + 2].text, "pata nahi");
  const card = miss.text.slice(miss.pageParts.find((x) => x.part === "card").from);
  const beat = miss.pageParts[0].beat, boards = miss.pageParts[0].boards, own = miss.pageParts[0].own;
  const pp = (t) => [{ part: "whyAlt", from: 0, beat, boards, own }, { part: "yourTurn", from: t.length - "Ab tum batao.".length, beat, boards, own, kind: "yourTurn" }];
  // (her miss turn says the verdict and the card only — the named reason is left for the request turn)
  const made = rows.map((r) => ({ ...r }));
  made[i0 + 1] = { ...miss, text: `4 sahi nahi hai. ${card}`, pageParts: [{ ...miss.pageParts[0], part: "close" }, { ...miss.pageParts.find((x) => x.part === "card"), from: "4 sahi nahi hai. ".length }],
    seams: [{ left: "start", right: "missVerdict", joint: null }, { left: "missVerdict", right: "card", joint: null }] };
  const say = (reason) => { const t = `${reason} Ab tum batao.`; return { ...req, text: t, pageParts: pp(t), seams: [{ left: "start", right: "help", joint: null }, { left: "help", right: "yourTurn", joint: "yourTurn", form: "Ab tum batao.", by: "authored" }] }; };
  const rh = (rs) => lessonFlags({ rows: rs, script: S5 }).filter((f) => f.predicate === "requestHelped").map((f) => f.row);
  made[i0 + 3] = say(e3Node.wrongAnswers[0].why.hi);
  assert.deepEqual(rh(made).filter((r) => r === i0 + 3), [], "the reason for 4, said to the child whose last answer was 4");
  made[i0 + 3] = say(e3Node.whyAlt.hi);
  assert.deepEqual(rh(made).filter((r) => r === i0 + 3), [i0 + 3], "the card's whyAlt (the reason for 2) said to the child whose last answer was 4");
});
