// d40 builder R (RULINGS.md R8 to R12, on the cold review reports/review.md): driven walks of the dry harness itself
// (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d40-056a.test.mjs), each through check-run's WHOLE list of gated predicates, and the
// gate's own run of driven lessons (--matrix --dry --drives-dir, as tests/r8-d40-056g.test.mjs).
//   B4 (R12): one definition of a wrap turn — the walk's own move "wrap", question-run.js wrapTurnOf, imported by the checks; drives.mjs takes
//       `seek: "wrap"` as driver() does (one list, DRIVE_SEEKS), so a goodbye drive is walked and checked by the gate.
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


