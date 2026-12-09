// d40 builder R (RULINGS.md R8 to R12, on the cold review reports/review.md): driven walks of the dry harness itself
// (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d40-056a.test.mjs), each through check-run's WHOLE list of gated predicates, and the
// gate's own run of driven lessons (--matrix --dry --drives-dir, as tests/r8-d40-056g.test.mjs).
//   B4 (R12): one definition of a wrap turn — the walk's own move "wrap", question-run.js wrapTurnOf, imported by the checks; drives.mjs takes
//       `seek: "wrap"` as driver() does (one list, DRIVE_SEEKS), so a goodbye drive is walked and checked by the gate.
//   R8 (review A1): a reply that negates the kind's own word ("maza nahi aaya", "mushkil nahi tha") is no kind: the forms true of any reply.
//       One reader of negation, state.js negatedWord, read by wrapReplyKind and through it by ackFits.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING } from "../evals/hybrid-side-by-side/dry-predicates.mjs";
import { checkRunReport } from "../evals/hybrid-side-by-side/check-run.mjs";
import { drivenName, drivesFor, DRIVE_SEEKS, KNOWN_RED } from "../evals/hybrid-side-by-side/drives.mjs";
import { wrapTurnOf, WRAP_MOVE } from "../server/director/question-run.js";
import { wrapReplyKind, ackFits, negatedWord } from "../server/director/state.js";

const ROOT = new URL("..", import.meta.url).pathname;
const C6 = "c6-maths-ch06-t01";
const tmp = mkdtempSync(join(tmpdir(), "taxila-d40r-"));
test.after(() => rmSync(tmp, { recursive: true, force: true }));
const env = () => { const e = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" }; delete e.NODE_TEST_CONTEXT; return e; };
const restore = () => { try { execFileSync("git", ["checkout", "--", "server/safety/known-words.js", "docs/design/round7/brain/COMPILE-HOLES.md"], { cwd: ROOT, stdio: "ignore" }); } catch { /* not a checkout */ } };
const gated = (rows, script) => lessonFlags({ rows, script }).filter((y) => !PENDING.has(y.predicate));

/** Driven lessons walked by the dry harness (--drive) → { name: rows }. `staged`: a topic with no pilot script walks its staged script. */
function walk(walks, { staged = false } = {}) {
  const out = mkdtempSync(join(tmp, "w-"));
  const drive = join(out, "drive.json");
  writeFileSync(drive, JSON.stringify(walks));
  try {
    execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--director-only", "--dry", ...(staged ? ["--staged"] : []), "--drive", drive, "--out", join(out, "o")],
      { cwd: ROOT, env: env(), stdio: ["ignore", "ignore", "pipe"], timeout: 400_000, maxBuffer: 64 * 1024 * 1024 });
  } finally { restore(); }
  return Object.fromEntries(walks.map((w) => [w.name, JSON.parse(readFileSync(join(out, "o", `${w.name}.json`), "utf8")).director]));
}
const scriptOf = (topicId) => JSON.parse(readFileSync(join(ROOT, existsSync(join(ROOT, "data/lesson-scripts", `${topicId}.json`)) ? "data/lesson-scripts" : "data/lesson-scripts-staged", `${topicId}.json`), "utf8"));
const norm = (t) => String(t ?? "").replace(/\s+/g, " ").trim();
const seams = (r) => (r?.seams ?? []).map((x) => x.right);
/** Every gated flag of every walk, as "<name> <row> <predicate>". */
const allGated = (R, walks) => walks.flatMap((w) => gated(R[w.name], scriptOf(w.topicId)).map((x) => `${w.name} ${x.row} ${x.predicate}`));

// ---------------------------------------------------------------------------------------------------------------------------------------
// B4: a goodbye drive in the gate
const WRAP_DRIVE = { name: "w-liked", topicId: C6, classLevel: 6, seek: "wrap", seed: 7, closing: "36", then: ["maza aaya"] };
let GATE = null;
function gateRun() {
  if (GATE) return GATE;
  const DD = join(tmp, "drives"), out = join(tmp, "gate");
  mkdirSync(join(DD, C6), { recursive: true });
  writeFileSync(join(DD, C6, "r-test.json"), JSON.stringify([WRAP_DRIVE]));
  try {
    execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--matrix", "--director-only", "--reactive", "--topics", C6, "--dry", "--drives-dir", DD, "--out", out],
      { cwd: ROOT, env: env(), stdio: ["ignore", "ignore", "pipe"], timeout: 280_000, maxBuffer: 64 * 1024 * 1024 });
  } finally { restore(); }
  GATE = out;
  return GATE;
}

test("B4: drives.mjs takes the seeks driver() takes — a `seek: \"wrap\"` drive file is read, an unknown seek refused", () => {
  assert.deepEqual([...DRIVE_SEEKS], ["card", "step", "wrap"]);
  const d = join(tmp, "seeks");
  mkdirSync(join(d, C6), { recursive: true });
  writeFileSync(join(d, C6, "ok.json"), JSON.stringify([WRAP_DRIVE]));
  assert.equal(drivesFor([C6], d).length, 1);
  writeFileSync(join(d, C6, "bad.json"), JSON.stringify([{ ...WRAP_DRIVE, name: "bad", seek: "goodbye" }]));
  assert.throws(() => drivesFor([C6], d), /seek "card"\|"step"\|"wrap"/);
});

test("B4: a goodbye drive is walked by the gate's matrix and checked with every gated predicate, against the repo's KNOWN-RED", { timeout: 360_000 }, () => {
  const out = gateRun();
  const name = drivenName(C6, "r-test", "w-liked");
  const j = JSON.parse(readFileSync(join(out, `${name}.json`), "utf8"));
  assert.equal(j.driven.said, 1);
  assert.equal(j.director[j.driven.reachedRow].text, "maza aaya", "her reply said at the wrap's closing question");
  const before = j.director[j.driven.reachedRow - 1], after = j.director[j.driven.reachedRow + 1];
  // (the wrap's two turns are the walk's move "wrap": the one definition the checks read)
  assert.ok(wrapTurnOf(before.move) && wrapTurnOf(after.move), `${before.move} / ${after.move}`);
  assert.equal(WRAP_MOVE, "wrap");
  const R = checkRunReport(out, { knownRed: KNOWN_RED });
  assert.equal(R.drivenLessons, 1);
  assert.deepEqual(R.driven.filter((x) => !x.pending && !x.knownRed).map((x) => `${x.row} ${x.predicate}`), []);
  assert.equal(R.fails, false);
});

test("B4: wrapTurnOf reads a move as the walk plans it and as a record writes it", () => {
  assert.ok(wrapTurnOf("wrap") && wrapTurnOf({ kind: "wrap" }));
  for (const m of ["teachback", "repair", "break", "safeguard", null, undefined, { kind: "teachback" }]) assert.equal(wrapTurnOf(m), false, String(m?.kind ?? m));
});


// ---------------------------------------------------------------------------------------------------------------------------------------
// R8 (review A1): a negated reply at the goodbye never gets a form of the kind it denies — read as no kind, the forms true of any reply
// (round d39 R1). One reader of negation (state.js negatedWord), read by wrapReplyKind and through it by ackFits.
const W6 = (name, said, seed = 7) => ({ name, topicId: C6, classLevel: 6, seek: "wrap", seed, closing: "36", then: [said] });
const R8_WALKS = [W6("w-neg-maza-7", "maza nahi aaya"), W6("w-neg-maza-4", "maza nahi aaya", 4), W6("w-neg-mushkil-7", "mushkil nahi tha"),
  W6("w-neg-mushkil-4", "mushkil nahi tha", 4), W6("w-neg-pasand-7", "pasand nahi aaya"), W6("w-neg-achhe-7", "sawaal achhe nahi the"),
  W6("w-liked-7", "maza aaya"), W6("w-liked-4", "maza aaya", 4), W6("w-hard-7", "mushkil tha"), W6("w-hard-4", "mushkil tha", 4)];
let R8_RUN = null;
const r8Run = () => (R8_RUN ??= walk(R8_WALKS));
/** The wrap's second turn: her reply to the wrap's closing question, and the turn after it. */
const goodbye = (rows) => { const i = rows.findLastIndex((r) => r.who !== "teacher"); return { said: rows[i].text, t: rows[i + 1] }; };

test("R8: every gated predicate reads 0 on every row of the goodbye drives", { timeout: 600_000 }, () => {
  assert.deepEqual(allGated(r8Run(), R8_WALKS), []);
});

test("R8: a negated liking or difficulty never hears a form of the kind it denies; a plain one still does", { timeout: 600_000 }, () => {
  const R = r8Run(), w = scriptOf(C6).wrap;
  const opens = (t, forms) => forms.some((f) => norm(t.text).startsWith(norm(f.hi)));
  for (const x of R8_WALKS) {
    const { said, t } = goodbye(R[x.name]);
    assert.equal(said, x.then[0]);
    assert.ok(wrapTurnOf(t.move), `${x.name}: the goodbye turn`);
    if (x.name.startsWith("w-neg-")) {
      assert.ok(!opens(t, w.ackLiked) && !opens(t, w.ackHard), `${x.name}: ${norm(t.text)}`);
      assert.ok(opens(t, w.ack), `${x.name}: a wrap.ack form, true of any reply: ${norm(t.text)}`);
    } else assert.ok(opens(t, x.name.startsWith("w-liked") ? w.ackLiked : w.ackHard), `${x.name}: its kind's form: ${norm(t.text)}`);
  }
});

test("R8: the one reader — wrapReplyKind and ackFits read negation through negatedWord", () => {
  for (const [said, kind] of [["maza nahi aaya", null], ["pasand nahi aaya", null], ["sawaal achhe nahi the", null], ["mushkil nahi tha", null],
    ["mushkil bilkul nahi tha", null], ["not fun", null], ["I did not like it", null], ["koi maza nahi", null], ["aasaan nahi tha", null],
    ["maza aaya", "liked"], ["maza aaya na?", "liked"], ["sawaal achhe the", "liked"], ["mushkil tha", "hard"], ["thoda mushkil tha", "hard"],
    // ("samajh nahi aaya" holds its own "nahi": it is the hard kind's word, not its negation; a clause of its own is not negated by another)
    ["samajh nahi aaya", "hard"], ["mushkil tha par maza aaya", "hard"], ["mushkil nahi tha par maza aaya", "liked"], ["nahi, maza aaya", "liked"]]) {
    assert.equal(wrapReplyKind(said), kind, said);
  }
  const t = "maza nahi aaya", m = t.indexOf("maza");
  assert.equal(negatedWord(t, m, m + 4), true);
  // (ackFits through the same reader: a form that only notes a reply is not refused to a denied liking, a thank-you not refused to a denied
  // difficulty — any form fits a reply of no kind — while the plain kinds keep their rules, tests/r8-d34-052e)
  assert.equal(ackFits("Hmm, theek hai, samajh gayi.", "maza nahi aaya"), true);
  assert.equal(ackFits("Achha, batane ke liye shukriya.", "mushkil nahi tha"), true);
  assert.equal(ackFits("Hmm, theek hai, samajh gayi.", "maza aaya"), false);
  assert.equal(ackFits("Achha, batane ke liye shukriya.", "thoda mushkil tha"), false);
});
