// d40 (to-brain 056 A1 to A3): the closing question (the teach-back) is a question like any other. Driven walks of the dry harness itself
// (evals/hybrid-side-by-side.mjs --drive, as tests/r8-d38-055gate.test.mjs), each through check-run's WHOLE list of gated predicates:
//   - the driven lessons of round d39 (evals/hybrid-side-by-side/drives/<topic>/ (moved by builder G from docs/design/round7/rounds/d39/drives/) c4-ch01-t02-third-2.json: tbBahar, tbKhaali, tbPic, tbFit) on the
//     staged c4-maths-ch01-t02, and A1's requests there — a picture, Hindi (once and twice), "phir se bolo" then a picture, "pata nahi" twice,
//     her AI question and its reply, a side-topic, "samajh nahi aaya"; a picture at c4-maths-ch05-t01's closing question, whose board has a
//     second view (the view drawn with its viewCaption, then the question), then a second picture (nothing new: the no-picture line);
//   - A3: the fixer's third pass on c4-ch01-t02 (docs/design/round7/rounds/d39/reports/fixer-c4-ch01-t02.md): with a long closing question
//     the second miss's help turn came out empty ("Abhi yeh sahi nahi hai. Yahan tak theek hai?") and a give-up after it threw T5. Reproduced
//     here with the script's own closing question and a longer `simpler` (a copy of the staged script in a temporary folder,
//     TAXILA_R7_SCRIPT_DIR), never by changing a script.
// Every gated predicate reads 0 on every row, save the one stop named below for main's ruling.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING, PREDICATES } from "../evals/hybrid-side-by-side/dry-predicates.mjs";
import { closingTurnOf } from "../server/director/question-run.js";

const ROOT = new URL("..", import.meta.url).pathname;
const T1 = "c4-maths-ch01-t02", T5 = "c4-maths-ch05-t01";
const STAGED = JSON.parse(readFileSync(join(ROOT, "data/lesson-scripts-staged", `${T1}.json`), "utf8"));
const PILOT5 = JSON.parse(readFileSync(join(ROOT, "data/lesson-scripts", `${T5}.json`), "utf8"));
// (A3's case: the staged script with the closing question's `simpler` the fixer cut — longer, so the help and the question do not fit together)
const LONG = structuredClone(STAGED);
LONG.teachback.simpler = { hi: "Do baatein ek-ek karke dhyaan se socho: pehli, kya tirchi bichhne se chaadar ka kona sach mein badla, ya bas chaadar ghoom gayi; aur doosri, kya badi chaadar ka kona chhote rumaal ke kone se zyada khula hai, ya dono kone ek jitne khule hain.",
  en: "Think about two things one at a time." };
const D39 = JSON.parse(readFileSync(join(ROOT, "evals/hybrid-side-by-side/drives/c4-maths-ch01-t02/c4-ch01-t02-third-2.json"), "utf8"));
const at = (name, lines, topicId = T1) => ({ name, topicId, classLevel: 4, seek: "card", skip: 20, tail: 2, then: ["@key", ...lines] });
const WALKS = [...D39,
  at("a1-again-pic", ["phir se bolo", "screen par dikhao na", "bilkul fit"]),
  at("a1-hindi", ["hindi mein bolo", "bilkul fit"]),
  at("a1-hindi2", ["hindi mein bolo", "hindi mein bolo", "bilkul fit"]),
  at("a1-give", ["pata nahi", "pata nahi"]),
  at("a1-ai", ["aapko virat pasand hai?", "chauka", "bilkul fit"]),
  at("a1-park", ["mujhe cricket pasand hai", "bilkul fit"]),
  at("a1-clar", ["samajh nahi aaya", "bilkul fit"]),
  at("a1-c5-view", ["screen par dikhao na", "drawing karke samjhao", "4/9"], T5),
  // (d40 RULING R6, A4: a bare yes four times, and a try-first then a bare yes four times, at the closing question — 054 B's wait as at a card)
  at("a4-yes4", ["haan", "haan", "haan", "haan"]),
  at("a4-try", ["mujhe khud try karne do", "haan", "haan", "haan", "haan"]),
  // (d40 RULING R5: a park and a named miss at the closing question, then the right answer and the wrap — the wrap's turns are at no question)
  at("r5-park-miss", ["mujhe cricket pasand hai", "bahar niklega", "bilkul fit"])];
const LONG_WALKS = [at("a3-long-khaali", ["kona khaali bachega", "khaali bachega", "pata nahi"]), at("a3-long-7", ["7", "7", "pata nahi"])];
const scriptOf = (w, long = false) => (w.topicId === T5 ? PILOT5 : long ? LONG : STAGED);

// (d40 RULING R3 took off tbPic 56 pictureCaption, stopped in the first pass: the closing question open is a live question for that check, read
// by question-run.js closingTurnOf, the walk's own reading — pinned both ways below)
const STOPPED = [];

let RUN = null;
function walk(walks, { long = false } = {}) {
  const out = mkdtempSync(join(tmpdir(), "taxila-056a-"));
  try {
    const drive = join(out, "drive.json");
    writeFileSync(drive, JSON.stringify(walks));
    const env = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" };
    delete env.NODE_TEST_CONTEXT;
    const args = [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--director-only", "--dry", "--drive", drive, "--out", join(out, "o")];
    if (long) { mkdirSync(join(out, "scripts")); writeFileSync(join(out, "scripts", `${T1}.json`), JSON.stringify(LONG)); env.TAXILA_R7_SCRIPT_DIR = join(out, "scripts"); }
    else args.push("--staged");
    execFileSync(process.execPath, args, { cwd: ROOT, env, stdio: ["ignore", "ignore", "pipe"], timeout: 280_000, maxBuffer: 64 * 1024 * 1024 });
    return Object.fromEntries(walks.map((w) => [w.name, JSON.parse(readFileSync(join(out, "o", `${w.name}.json`), "utf8")).director]));
  } finally {
    rmSync(out, { recursive: true, force: true });
    try { execFileSync("git", ["checkout", "--", "server/safety/known-words.js", "docs/design/round7/brain/COMPILE-HOLES.md"], { cwd: ROOT, stdio: "ignore" }); } catch { /* not a checkout */ }
  }
}
function run() {
  if (RUN) return RUN;
  RUN = { ...walk(WALKS), ...walk(LONG_WALKS, { long: true }) };
  return RUN;
}
const norm = (t) => String(t ?? "").replace(/\s+/g, " ").trim();
const seams = (r) => (r?.seams ?? []).map((x) => x.right);
/** The row of the closing question (her turn with the closingQuestion seam right after the lead-in), and the case's first line after it. */
function closing(rows) {
  const i = rows.findIndex((r) => r.who === "teacher" && seams(r).includes("leadIn") && seams(r).at(-1) === "closingQuestion");
  assert.ok(i > 0, "the closing question was asked");
  return i;
}
const VERDICT = /^(?:Yeh jawab sahi nahi hai|Abhi yeh sahi nahi hai|Nahi\b|\S+ sahi nahi hai)/;

test("056 A: every gated predicate reads 0 on every row of every driven walk at the closing question", { timeout: 600_000 }, () => {
  const R = run();
  const flags = [];
  for (const w of [...WALKS, ...LONG_WALKS]) {
    const script = scriptOf(w, LONG_WALKS.includes(w));
    for (const x of lessonFlags({ rows: R[w.name], script }).filter((y) => !PENDING.has(y.predicate))) flags.push(`${w.name} ${x.row} ${x.predicate}`);
  }
  assert.deepEqual(flags.filter((f) => !STOPPED.includes(f)), [], "flags outside the stopped list");
  assert.deepEqual(STOPPED.filter((f) => !flags.includes(f)), [], "stopped cases that now pass: take them off the list");
});

test("056 A1: a request at the closing question is answered as at a card — never a verdict; a line is graded only where the reader reads an answer", { timeout: 600_000 }, () => {
  const R = run();
  const after = (name, k = 1) => { const rows = R[name], i = closing(rows); return rows[i + 2 * k]; };
  // (a picture with nothing new to draw: the no-picture line, the unsaid help, the question — tbPic 56)
  { const t = after("tbPic"); assert.deepEqual(seams(t), ["noPicture", "help", "closingQuestion"], norm(t.text)); assert.doesNotMatch(t.text, VERDICT); }
  // (a picture where the closing question's board has a second view: the view, its viewCaption, the question; asked again: the no-picture line)
  { const t = after("a1-c5-view"); assert.deepEqual(seams(t), ["caption", "closingQuestion"], norm(t.text)); assert.equal(t.held?.picture?.view != null, true, "the view drawn");
    const t2 = after("a1-c5-view", 2); assert.equal(seams(t2)[0], "noPicture", norm(t2.text)); }
  // ("phir se bolo": the question again in its other wording, nothing else; then a picture: the no-picture line and help)
  { const t = after("a1-again-pic"); assert.deepEqual(seams(t), ["closingQuestion"], norm(t.text)); assert.doesNotMatch(t.text, VERDICT);
    assert.notEqual(norm(t.text), norm(R["a1-again-pic"][closing(R["a1-again-pic"])].text.split(/(?<=\.)\s+/).slice(-3).join(" ")), "its other wording");
    assert.equal(seams(after("a1-again-pic", 2))[0], "noPicture"); }
  // (Hindi at a question with no Hindi form: the easier-words line, the help, the question; asked again with the help spent: the "nothing
  // easier" line — never a key)
  { const t = after("a1-hindi"); assert.deepEqual(seams(t), ["easierWords", "help", "closingQuestion"], norm(t.text));
    const t2 = after("a1-hindi2", 2); assert.equal(seams(t2)[0], "helpSpent", norm(t2.text)); assert.ok(!seams(t2).includes("key"), norm(t2.text)); }
  // ("pata nahi": the help and the question, no verdict; again: the told answer with its reason, no verdict)
  { const t = after("a1-give"); assert.deepEqual(seams(t), ["help", "closingQuestion"], norm(t.text));
    const t2 = after("a1-give", 2); assert.ok(seams(t2).includes("key"), norm(t2.text)); assert.doesNotMatch(t2.text, VERDICT); }
  // (her AI question: her AI line, then the question — no question of her own beside it; the reply after it is no answer: no verdict)
  { const t = after("a1-ai"); assert.deepEqual(seams(t), ["aiLine", "closingQuestion"], norm(t.text)); assert.match(t.text, /AI/);
    const t2 = after("a1-ai", 2); assert.doesNotMatch(t2.text, VERDICT); }
  // (a side-topic: the park, then the question; "samajh nahi aaya": help and the question)
  assert.deepEqual(seams(after("a1-park")), ["park", "closingQuestion"]);
  assert.deepEqual(seams(after("a1-clar")), ["help", "closingQuestion"]);
});

test("056 A2: a named wrong answer at the closing question hears its own reason first, as at a card; the cap tells after the easier wording", { timeout: 600_000 }, () => {
  const R = run();
  const rows = R.tbBahar, i = closing(rows);
  assert.equal(rows[i + 1].text, "bahar niklega");
  assert.equal(rows[i + 1].read, "misconception", "read as the named wrong answer it is");
  const why = STAGED.teachback.wrongAnswers[0].why.hi;
  assert.ok(norm(rows[i + 2].text).includes(norm(why)), `its own reason: ${norm(rows[i + 2].text)}`);
  // (the second miss: the easier wording — the own reason is said once)
  assert.ok(norm(rows[i + 4].text).includes(norm(STAGED.teachback.simpler.hi)), norm(rows[i + 4].text));
  assert.ok(!norm(rows[i + 4].text).includes(norm(why)), "never the own reason twice");
  // ("kona khaali bachega", the wrongIfMis answer: its marked whyAlt, as before)
  const K = R.tbKhaali, k = closing(K);
  assert.ok(norm(K[k + 2].text).toLowerCase().includes(norm(STAGED.teachback.whyAlt.hi).toLowerCase()), norm(K[k + 2].text));
});

test("056 A3: a miss turn at the closing question is never empty — over the budget the help is said and the turn ends on the invitation", { timeout: 600_000 }, () => {
  const R = run();
  for (const name of ["a3-long-khaali", "a3-long-7"]) {
    const rows = R[name], i = closing(rows);
    for (const k of [2, 4]) {
      const t = rows[i + k];
      assert.ok(seams(t).includes("help") || seams(t).includes("key"), `${name} ${i + k}: help or the told answer: ${norm(t.text)}`);
      assert.ok(!(seams(t).at(-1) === "checkin" && !seams(t).includes("key")), `${name} ${i + k}: never the bare miss form and a check-in: ${norm(t.text)}`);
    }
    const t2 = rows[i + 4];
    if (seams(t2).includes("help")) assert.equal(seams(t2).at(-1), "yourTurn", `${name}: the invitation in the question's place: ${norm(t2.text)}`);
  }
  const t = R["a3-long-khaali"][closing(R["a3-long-khaali"]) + 4];
  assert.ok(norm(t.text).includes(norm(LONG.teachback.simpler.hi)), norm(t.text));
});

test("056 R3: pictureCaption reads the open closing question as live — tbPic 56 clean; a picture asked after its told answer still flagged", { timeout: 600_000 }, () => {
  const R = run();
  const rows = R.tbPic, i = closing(rows);
  assert.ok(closingTurnOf(rows[i].move, seams(rows[i])), "the closing question's row is a closing turn");
  const at = (L, k) => lessonFlags({ rows: L, script: STAGED }).filter((x) => x.row === k && x.predicate === "pictureCaption");
  assert.deepEqual(at(rows, i + 2), [], norm(rows[i + 2].text));
  // (the other side: the same picture turn after the closing question was answered and told — her told answer and its check-in before it)
  const G = R["a1-give"], g = closing(G) + 4;
  assert.ok(seams(G[g]).includes("key"), norm(G[g].text));
  assert.ok(!closingTurnOf(G[g].move, seams(G[g])), "a told answer's turn is no closing turn");
  // (said in the walk's other told form, state.js closingKey's "Iska jawab hai …, kyunki …", which the check reads as a key)
  const told = { ...G[g], text: `Iska jawab hai ${STAGED.teachback.key}, kyunki ${STAGED.teachback.why.hi}. Yahan tak theek hai?` };
  const L2 = [...G.slice(0, g), told, { ...rows[i + 1] }, { ...rows[i + 2] }];
  assert.equal(at(L2, g + 2).length, 1, "a picture after the told answer, captioned in code's words, still flagged");
});

test("056 A4 (RULING R6): a bare yes or a try-first at the closing question gets 054 B's wait — the short ask, its reask, help ending on the question, the told answer", { timeout: 600_000 }, () => {
  const R = run();
  const reask = norm(STAGED.teachback.reask.hi);
  for (const [name, off] of [["a4-yes4", 0], ["a4-try", 2]]) {
    const rows = R[name], i = closing(rows) + off;
    if (off) assert.deepEqual(seams(rows[i]), ["tryFirst"], `${name}: the go-ahead alone: ${norm(rows[i].text)}`);
    assert.deepEqual(seams(rows[i + 2]), ["reaskShort"], `${name}: wait one, the short ask: ${norm(rows[i + 2].text)}`);
    assert.equal(norm(rows[i + 4].text), reask, `${name}: wait two, the question's own reask`);
    assert.ok(seams(rows[i + 6]).includes("help") && seams(rows[i + 6]).at(-1) === "closingQuestion", `${name}: wait three, help ending on the question: ${norm(rows[i + 6].text)}`);
    assert.ok(seams(rows[i + 8]).includes("key"), `${name}: wait four, the told answer: ${norm(rows[i + 8].text)}`);
    for (const k of [2, 4, 6, 8]) assert.doesNotMatch(rows[i + k].text, VERDICT, `${name}: never a verdict to a bare yes`);
  }
  // (the other side: the wait's second turn saying the question whole as first written, not its reask — still flagged)
  const rows = R["a4-yes4"], i = closing(rows) + 4;
  const L2 = rows.map((r, k) => (k === i ? { ...r, text: norm(STAGED.teachback.prompt.hi) } : r));
  assert.match(String(PREDICATES.waitSecondNotReask({ rows: L2 }, L2[i], i, { script: STAGED })), /reask/);
  // (goOnNoTeach reads the closing question said as a question said, as a card is; three turns of hers with none still flag)
  const T = R["a4-try"], t = closing(T) + 6;
  const L3 = T.map((r, k) => (k === t ? { ...r, seams: [{ left: "start", right: "aside" }] } : r));
  assert.ok(lessonFlags({ rows: L3, script: STAGED }).some((x) => x.row === t && x.predicate === "goOnNoTeach"), "three turns with no teaching part, one not the question, still flagged");
});

test("056 R5: the wrap's turns are at no question — a park, a miss, the answer, then the wrap reads clean; a real wait at the closing question is still read", { timeout: 600_000 }, () => {
  const R = run();
  const rows = R["r5-park-miss"];
  const w = rows.map((r, k) => (r.who === "teacher" && seams(r).some((x) => ["wrapAsk", "goodbye"].includes(x)) ? k : -1)).filter((k) => k > 0);
  assert.ok(w.length >= 2, "the wrap's two turns");
  for (const k of w) assert.equal(PREDICATES.waitSecondNotReask({ rows }, rows[k], k, { script: STAGED }), null, `${k}: ${norm(rows[k].text)}`);
  // (the wait at the closing question itself is still a wait: a4-yes4's second turn reads as one — its reask passes, the prompt flags: A4's test)
  const Y = R["a4-yes4"], y = closing(Y) + 4;
  assert.equal(PREDICATES.waitSecondNotReask({ rows: Y }, Y[y], y, { script: STAGED }), null);
});
