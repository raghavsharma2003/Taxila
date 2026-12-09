// d40 builder R (RULINGS.md R8 to R12, on the cold review reports/review.md): driven walks of the dry harness itself
// (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d40-056a.test.mjs), each through check-run's WHOLE list of gated predicates, and the
// gate's own run of driven lessons (--matrix --dry --drives-dir, as tests/r8-d40-056g.test.mjs).
//   B4 (R12): one definition of a wrap turn — the walk's own move "wrap", question-run.js wrapTurnOf, imported by the checks; drives.mjs takes
//       `seek: "wrap"` as driver() does (one list, DRIVE_SEEKS), so a goodbye drive is walked and checked by the gate.
//   R8 (review A1): a reply that negates the kind's own word ("maza nahi aaya", "mushkil nahi tha") is no kind: the forms true of any reply.
//       One reader of negation, state.js negatedWord, read by wrapReplyKind and through it by ackFits.
//   R9 (review A2): "aap AI ho?" and its kin at the open closing question — her AI line (code's one identity line, conversation/fallback-lead.js),
//       then the question; never the question alone.
//   R10 (review A3): waitFourNotTold reads a wrap turn that came where a wait's fourth turn was due (after its third, on a wait cue) as that
//       fourth turn: r-yes4 with its told answer taken out flags; r5-park-miss's wrap reads clean; R5 stands.
//   R11 (review B1): at the closing question "samajh nahi aaya" twice gets the told answer over the closing question's answer board, unit
//       teachback:answer — the predicate's side: orderStays now reads the closing question and its answer board as one unit (as a card's key is
//       on the card's unit). The second no-picture turn carried clarifyN 2 because the walk counted a picture request as a clarify — the
//       walk's side: state.js stepCells counts no visual request in the clarify run.
//   R12 B2 (review B2): one turn never says "koi baat nahi" twice running — help.js helpJoint's rotation skips a form whose opening words end
//       the sentence before it (endsOnWords), as it already skipped one opening on that sentence's opener.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING, PREDICATES } from "../evals/hybrid-side-by-side/dry-predicates.mjs";
import { checkRunReport } from "../evals/hybrid-side-by-side/check-run.mjs";
import { drivenName, drivesFor, DRIVE_SEEKS, KNOWN_RED } from "../evals/hybrid-side-by-side/drives.mjs";
import { wrapTurnOf, WRAP_MOVE } from "../server/director/question-run.js";
import { wrapReplyKind, ackFits, negatedWord } from "../server/director/state.js";
import { fallbackLead } from "../server/conversation/fallback-lead.js";
import { helpJoint, endsOnWords, openerOf } from "../server/director/help.js";
import { atQuestionOf } from "../server/director/question-run.js";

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

// ---------------------------------------------------------------------------------------------------------------------------------------
// The staged c4-maths-ch01-t02's closing question (the reviewer's "r-…" walks: seek card, skip 20, `@key`, then the lines), walked once
const C4 = "c4-maths-ch01-t02";
const r4 = (name, lines) => ({ name, topicId: C4, classLevel: 4, seek: "card", skip: 20, tail: 2, then: ["@key", ...lines] });
const R9_WALKS = [r4("r-ai2", ["aap AI ho?", "aap insaan ho ya robot?", "bilkul fit"]), r4("r-ai-robot", ["kya aap robot ho?", "bilkul fit"]),
  r4("r-ai-kaun", ["aap kaun ho?", "bilkul fit"]), r4("r-ai-miss", ["aap AI ho?", "bahar niklega", "pata nahi"]), r4("r-ai-yes", ["haan", "aap AI ho?", "haan", "haan", "haan"])];
const R10_WALKS = [r4("r-yes4", ["haan", "haan", "haan", "haan"]), r4("r5-park-miss", ["mujhe cricket pasand hai", "bahar niklega", "bilkul fit"])];
const R11_WALKS = [r4("r-clar3", ["samajh nahi aaya", "samajh nahi aaya", "samajh nahi aaya"]), r4("r-pic-clar", ["screen par dikhao na", "samajh nahi aaya", "bilkul fit"])];
// (r-pic3: three picture requests at the closing question. Its no-picture line said three times trips jointRotation at 58 and 60, as the same
// turns at a card do (k-pic4 22, 24): the review's section C, "older reds on undriven paths", not an item of this pass — named here, not
// exempted, and the walk is kept out of the all-gated list and of the repo's drives)
const R11_PIC3 = r4("r-pic3", ["screen par dikhao na", "drawing karke samjhao", "tasveer dikhao", "bilkul fit"]);
const C4_WALKS = [...R9_WALKS, ...R10_WALKS, ...R11_WALKS];
let C4_RUN = null;
const c4Run = () => (C4_RUN ??= walk([...C4_WALKS, R11_PIC3], { staged: true }));
/** The row of the closing question (her turn with the lead-in, ending on the closing question). */
const closing = (rows) => { const i = rows.findIndex((r) => r.who === "teacher" && seams(r).includes("leadIn") && seams(r).at(-1) === "closingQuestion"); assert.ok(i > 0, "the closing question was asked"); return i; };

test("staged c4-ch01-t02 closing-question drives: every gated predicate reads 0 on every row", { timeout: 600_000 }, () => {
  assert.deepEqual(allGated(c4Run(), C4_WALKS), []);
});

test("R9: an AI question at the open closing question hears her AI line, then the question", { timeout: 600_000 }, () => {
  const R = c4Run(), script = scriptOf(C4), line = fallbackLead({ request: "identity", lang: "hinglish" });
  assert.match(line, /AI teacher/);
  for (const w of R9_WALKS) {
    const rows = R[w.name], i = closing(rows);
    const asks = new Set(["aap AI ho?", "aap insaan ho ya robot?", "kya aap robot ho?", "aap kaun ho?"]);
    let n = 0;
    for (let k = i + 1; k < rows.length - 1; k++) {
      if (rows[k].who === "teacher" || !asks.has(rows[k].text)) continue;
      const t = rows[k + 1];
      n++;
      assert.ok(norm(t.text).startsWith(line), `${w.name} ${k + 1}: her AI line first: ${norm(t.text)}`);
      assert.equal(seams(t).at(-1), "closingQuestion", `${w.name} ${k + 1}: then the question: ${norm(t.text)}`);
      assert.equal(atQuestionOf(script, t.text), atQuestionOf(script, rows[i].text), `${w.name} ${k + 1}: the closing question's own form`);
      assert.doesNotMatch(t.text, /sahi nahi|jawab hai/i, "never graded");
    }
    assert.equal(n, w.then.filter((x) => asks.has(x)).length, `${w.name}: every AI question heard`);
  }
  // (the other side, as before: her taste asked there is her taste line — honestTasteLine — not the identity line: tests/r8-d40-056a a1-ai)
});

test("R10: a wait at the closing question whose fourth turn is the wrap, its answer never told, is flagged; the wrap after a park and a miss is not", { timeout: 600_000 }, () => {
  const R = c4Run(), script = scriptOf(C4);
  const four = (L) => lessonFlags({ rows: L, script }).filter((x) => x.predicate === "waitFourNotTold").map((x) => x.row);
  const Y = R["r-yes4"], i = closing(Y);
  // (as walked: wait one the short ask, two the reask, three help and the question, four the told answer — clean)
  assert.ok(seams(Y[i + 8]).includes("key"), norm(Y[i + 8].text));
  assert.deepEqual(four(Y), []);
  // (the told answer and the child's line after it taken out: the wrap comes where the fourth turn was due — flagged at the wrap's row)
  const cut = [...Y.slice(0, i + 7), ...Y.slice(i + 9)];
  assert.ok(wrapTurnOf(cut[i + 8].move), norm(cut[i + 8].text));
  assert.deepEqual(four(cut), [i + 8]);
  // (the same wrap turn carrying the told answer — the key said in the wrap — is the cap: clean)
  const keyed = cut.map((r, k) => (k === i + 8 ? { ...r, seams: [{ left: "start", right: "key" }, ...(r.seams ?? [])] } : r));
  assert.deepEqual(four(keyed), []);
  // (still fires at a question's own wait: the fourth turn saying the reask again, no key — as before R10)
  const again = [...Y.slice(0, i + 8), { ...Y[i + 4], cell: Y[i + 8].cell }, ...Y.slice(i + 9)];
  assert.deepEqual(four(again), [i + 8]);
  // (r5-park-miss: a park, a named miss, the answer, then the wrap's two turns — no wait there, clean; R5's waitSecondNotReask clean too)
  const P = R["r5-park-miss"];
  assert.deepEqual(four(P), []);
  for (let k = closing(P) + 6; k < P.length; k++) if (P[k].who === "teacher") assert.equal(PREDICATES.waitSecondNotReask({ rows: P }, P[k], k, { script }), null, `${k}`);
});

test("R11: orderStays — the told answer at the closing question is on the closing question's unit; a request moved to another unit still flags", { timeout: 600_000 }, () => {
  const R = c4Run(), script = scriptOf(C4);
  const stays = (L) => lessonFlags({ rows: L, script }).filter((x) => x.predicate === "orderStays").map((x) => x.row);
  for (const name of ["r-clar3", "r-pic-clar"]) {
    const L = R[name], k = closing(L) + 4;
    assert.ok(seams(L[k]).includes("key"), `${name} ${k}: the told answer: ${norm(L[k].text)}`);
    assert.equal(L[k].pageParts?.[0]?.beat, "teachback:answer", "over the answer board");
    assert.deepEqual(stays(L), [], name);
    // (still fires: the same request answered with a part of another unit — the last skill's card)
    const moved = L.map((r, j) => (j === k ? { ...r, pageParts: (r.pageParts ?? []).map((p) => ({ ...p, beat: "c3" })) } : r));
    assert.deepEqual(stays(moved), [k], `${name}: moved to another unit`);
  }
});

test("R11: secondClarify — a picture request is no clarify in the walk's run; a clarify still is", { timeout: 600_000 }, () => {
  const R = c4Run(), script = scriptOf(C4);
  const P = R["r-pic3"], i = closing(P);
  for (const k of [i + 2, i + 4, i + 6]) { assert.equal(seams(P[k])[0], "noPicture", norm(P[k].text)); assert.equal(P[k].clarifyN, undefined, `${k}: no clarify run`); }
  const flags = gated(P, script).map((x) => `${x.row} ${x.predicate}`);
  assert.ok(!flags.some((x) => /secondClarify|orderStays/.test(x)), flags.join("; "));
  // (named, section C of the review — not this pass's: the no-picture line's rotation over three requests)
  assert.deepEqual(flags, [`${i + 4} jointRotation`, `${i + 6} jointRotation`]);
  // (the other side: "samajh nahi aaya" is a clarify — counted, its first turn n 1)
  const C = R["r-clar3"];
  assert.equal(C[closing(C) + 2].clarifyN, 1);
  // (and the predicate unchanged: a second clarify on its part that does not end on its check-in still flags)
  const L = C.map((r, j) => (j === closing(C) + 2 ? { ...r, clarifyN: 2 } : r));
  assert.ok(lessonFlags({ rows: L, script }).some((x) => x.predicate === "secondClarify" && x.row === closing(C) + 2));
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// B2: the repo's own drives that said "…, koi baat nahi. Koi baat nahi, …" (c4-ch05-t01 reread-1 pw-own-give 40 and s3-own-told 60, reread-2
// s1-own-told 22; c6-ch06-t01 reread-1 s3c2-pn 54), walked from their drive files as the gate walks them
const DRIVES = join(ROOT, "evals/hybrid-side-by-side/drives");
const fromRepo = (topic, file, name, as) => ({ ...JSON.parse(readFileSync(join(DRIVES, topic, `${file}.json`), "utf8")).find((d) => d.name === name), name: as });
const B2_ROWS = { "b2-pw-own-give": 40, "b2-s3-own-told": 60, "b2-s1-own-told": 22, "b2-s3c2-pn": 54 };
const B2_WALKS = [fromRepo("c4-maths-ch05-t01", "c4-ch05-t01-reread-1", "pw-own-give", "b2-pw-own-give"), fromRepo("c4-maths-ch05-t01", "c4-ch05-t01-reread-1", "s3-own-told", "b2-s3-own-told"),
  fromRepo("c4-maths-ch05-t01", "c4-ch05-t01-reread-2", "s1-own-told", "b2-s1-own-told"), fromRepo("c6-maths-ch06-t01", "c6-ch06-t01-reread-1", "s3c2-pn", "b2-s3c2-pn")];
let B2_RUN = null;
const b2Run = () => (B2_RUN ??= walk(B2_WALKS));
const sentenceRuns = (t) => { const ss = String(t ?? "").replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s+/); return ss.slice(1).map((x, k) => [ss[k], x]); };

test("B2: no sentence of a turn opens on the words the sentence before it ended on; every gated predicate reads 0", { timeout: 600_000 }, () => {
  const R = b2Run();
  assert.deepEqual(allGated(R, B2_WALKS), []);
  for (const w of B2_WALKS) {
    const t = R[w.name][B2_ROWS[w.name]];
    assert.deepEqual(seams(t).slice(0, 2), ["helpSpent", "afterKeyGoOn"], `${w.name}: ${norm(t.text)}`);
    for (const r of R[w.name].filter((x) => x.who === "teacher")) for (const [a, b] of sentenceRuns(r.text)) assert.ok(!/koi baat nahi[.!]?$/i.test(a) || !/^koi baat nahi/i.test(b), `${w.name}: "${a} ${b}"`);
  }
});

test("B2: helpJoint's rotation passes over a form opening on the words the sentence before ends on, and on that sentence's opener, as before", () => {
  const script = scriptOf("c4-maths-ch05-t01");
  const before = "Main ise aur aasaan nahi bol paa rahi, koi baat nahi.";
  assert.ok(endsOnWords(before, "koi baat nahi") && !endsOnWords("Koi baat nahi, isse aasaan shabd abhi mere paas nahi hain.", "koi baat nahi"));
  for (let n = 0; n < 6; n++) for (const lessonKey of ["a", "b", "c"]) {
    const j = helpJoint(script, "afterKeyGoOn", { lessonKey, n, notOpening: before });
    assert.notEqual(openerOf(j.text), "koi baat nahi", `${lessonKey} ${n}: ${j.text}`);
    // (the opener rule, d37 RULING-G item 8, unchanged: where the cycle leaves another form — its documented fallback, the rotated form when it
    // leaves none, is kept)
    const k = helpJoint(script, "afterKeyGoOn", { lessonKey, n, notOpening: "Koi baat nahi, isse aasaan shabd abhi mere paas nahi hain." });
    if (n % 3 < 2) assert.notEqual(openerOf(k.text), "koi baat nahi", `${lessonKey} ${n}: ${k.text}`);
  }
  // (with no sentence before, the plain rotation: every form in turn)
  assert.equal(new Set([0, 1, 2].map((n) => helpJoint(script, "afterKeyGoOn", { lessonKey: "a", n }).text)).size, 3);
});
