// To-brain 058 (docs/patches/to-brain/058-the-grader-false-credits-and-right-answers-told-wrong.md): the grader credits wrong
// answers that carry their working, and tells right answers wrong. Pins of Parts A to E on the REAL lesson-script cards, written
// before any change: a pin red on the tree it was written on carries `todo` until the commit that turns it green.
// The rule of the order: a wrong answer credited is worse than a right answer asked again.
// A model-path pin replays what code does to a model's label (classify.js settleModelLabel) on a supposed "correct";
// how a real model labels is not known offline. Pure: no model, no network, no database.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../server/director/classify.js";
import { scriptAskItem, scriptCheckItem, scriptThenItem } from "../server/director/script.js";
import { fillFriendDeep } from "../server/director/friend.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { classifyFast } = C;

/** A keyed card of a live (or staged) script, as the walk builds it. `id` is "c3", "ask:e1", "ask:worked". */
function card(topic, skill, id, { staged = false } = {}) {
  const p = join(ROOT, staged ? "data/lesson-scripts-staged" : "data/lesson-scripts", `${topic}.json`);
  assert.ok(existsSync(p), p);
  const s = JSON.parse(readFileSync(p, "utf8"));
  const sk = s.skills.find((x) => (x.skillId ?? x.id).endsWith(`-${skill}`));
  assert.ok(sk, `${topic} ${skill}`);
  const sid = sk.skillId ?? sk.id;
  let item;
  if (id === "ask:worked") item = scriptAskItem(sid, "worked", sk.workedExample.yourStep);
  else if (id.startsWith("ask:")) item = scriptAskItem(sid, id.slice(4), sk.explain.find((e) => e.id === id.slice(4)).ask);
  else if (id.startsWith("then:")) item = scriptThenItem(sid, sk.remediation.find((r) => String(r.targets) === id.slice(5)));
  else item = scriptCheckItem(sid, sk.checks.find((c) => c.id === id));
  item = fillFriendDeep(item, "Riya");
  return { mode: "item", item, key: item.answer, also: item.acceptable || [], ideas: [], misconceptions: [], open: false };
}
const fast = (target, text) => classifyFast({ target, childText: text, typed: false, asrConfidence: 0.95, heard: target.item.prompt_hi, lang: "hinglish" });
/** What code makes of a model's label (classify.js settleModelLabel: the lines classifyModel applies after the model labels). */
const afterModel = (target, text, f, outcome) => C.settleModelLabel({ target, text, fast: f, label: { outcome, confidence: 0.9 } }).outcome;
/** The read a reply ends with when a model calls it `outcome`: code's own read where code decides. */
const read = (target, text, outcome = "correct") => { const f = fast(target, text); return f.result ? f.result.outcome : afterModel(target, text, f, outcome); };
/** Code's read alone ("model" where code hands the reply to a model). */
const code = (target, text) => fast(target, text).result?.outcome ?? "model";

const T = {
  c3_44: () => card("c6-maths-ch06-t01", "s2", "c3"),          // key 44 cm: "Ek square tile ki bhuja 11 cm hai. Tile ka parimap kitna hai?"
  c2_28: () => card("c6-maths-ch06-t01", "s1", "c2"),          // key 28 cm: "… card ka parimap 10 × 4 = 40 cm nikala. Sahi kitna hai?"
  e1_32: () => card("c6-maths-ch06-t01", "s2", "ask:e1"),      // key 32 m
  c2_6: () => card("c5-maths-ch02-t03", "s2", "c2"),           // key 6: "Ek fraction 3/4 ke barabar hai, aur uska neeche 8 hai."
  c1_4: () => card("c5-maths-ch02-t03", "s2", "c1"),           // key 4: "1/3 ke barabar … neeche wala number 12"
  w_9: () => card("c5-maths-ch02-t03", "s2", "ask:worked"),    // key 9: "… neeche wala number 15 hai. 3/5 ke barabar …"
  w_5: () => card("c4-maths-ch05-t01", "s2", "ask:worked"),    // key 5: "Tumhari baari: ek group mein kitni pencil aayengi?"
  e1_6: () => card("c4-maths-ch05-t01", "s2", "ask:e1"),       // key 6: "12 laddoo ka aadha kitne laddoo hai?"
  c2_11: () => card("c4-maths-ch05-t01", "s1", "c2"),          // key 11: "… 12 barabar tukde … 1/12 kha liya. Ab kitne tukde bache?"
  c3_38: () => card("c6-maths-ch07-t01", "s3", "c3"),          // key 3/8
  yes: () => card("c4-maths-ch03-t01", "s3", "c1", { staged: true }),   // key Yes, accept haan … "sahi hai"
  no: () => card("c4-maths-ch03-t01", "s2", "c1", { staged: true }),    // key No
};

// ───────────── Part A: no wrong answer is credited ─────────────
// verify-grader.md section 3: the sixteen false credits, each at its card (code credits them today at `number_working`)
const FALSE16 = [
  ["c2_6", "6 ko 2 se guna karke 12"], ["c2_11", "11 mein se 1 ghatao toh 10"], ["c1_4", "4 ko 3 se guna karke 12"], ["w_5", "5 ko 3 se guna karke 15"],
  ["w_9", "9 ko 3 se guna karke 27"], ["c2_28", "28 ko 2 se guna karke 56"], ["e1_32", "32 ko 2 se guna karke 64"], ["c3_44", "44 ko 4 se guna karke 176"],
  ["c2_28", "28 mein se 12 ghatao toh 16"], ["e1_32", "32 mein 2 jodo toh 34"], ["w_5", "5 mein 3 jodo toh 8"], ["c1_4", "4 aur 3 jod ke 7"],
  ["c1_4", "4 ko 4 se guna karke 16"], ["c2_6", "6 ko 2 se guna karo"], ["c1_4", "4 ko 3 se guna karo"], ["c3_44", "44 cm ko 4 se guna kiya"],
];
// the same shape, found by the verifier's hunt beside the sixteen (false.mjs)
const FALSE_MORE = [["c2_6", "6 aur 2 ko guna karo"], ["w_9", "9 ko 5 se guna karo"], ["w_5", "5 ko 3 se guna karo toh 15 aata hai"]];

test("058 A pins: the sixteen false credits of verify-grader section 3 are never correct, in code or after a model's `correct`", () => {
  const bad = [...FALSE16, ...FALSE_MORE].map(([c, s]) => [c, s, read(T[c](), s)]).filter(([, , g]) => g === "correct");
  assert.deepEqual(bad, []);
});

test("058 A1: an operand is not a stated result; the forms pinned by r5-spoken-numbers stay", async () => {
  const { statedResults } = await import("../server/grading/spoken-number.js");
  // "A ko B se guna karke C": A and B are operands, C (after "karke") is the stated result
  assert.deepEqual(statedResults("6 ko 2 se guna karke 12").results, [12]);
  assert.deepEqual(statedResults("11 mein se 1 ghatao toh 10").results, [10]);
  assert.deepEqual(statedResults("4 aur 3 jod ke 7").results, [7]);
  assert.deepEqual(statedResults("32 mein 2 jodo toh 34").results, [34]);
  assert.deepEqual(statedResults("4 se guna karke 44").results, [44]);
  // (the pinned forms: answer first, answer last)
  assert.deepEqual(statedResults("24 cm hoga... rhombus ki saari sides equal hoti hain, 6 times 4").results, [24]);
  assert.ok(statedResults("तीस टाइम्स चालीस है, तीन टाइम्स चार बारह, दो जीरो बारह सौ").results.includes(1200));
});

test("058 A2: workingTrue reads the Hinglish word orders; false working is never correct, whatever a model says", () => {
  const { workingTrue } = C;
  for (const [s, v] of [["11 ko 4 se guna karke 44", true], ["11 ko 3 se guna karke 44", false], ["12 mein 6 jodo toh 18", true], ["12 mein 6 jodo toh 6", false],
    ["12 mein se 1 ghatao toh 11", true], ["11 mein se 1 ghatao toh 11", false], ["4 aur 3 jod ke 7", true], ["4 aur 3 jod ke 8", false],
    ["12 ko 3 se bhaag karke 4", true], ["12 ko 4 se bhaag karke 4", false], ["11 ko 4 se guna kiya toh 44 cm", true]]) assert.equal(workingTrue(s), v, s);
  // (today's forms keep their reads)
  for (const [s, v] of [["35 - 31 = 4", true], ["35 minus 31 barabar 4", true], ["35 minus 31, 4", true], ["35 - 18 = 4", false]]) assert.equal(workingTrue(s), v, s);
  for (const [c, s] of [["c3_44", "11 ko 3 se guna karke 44"], ["e1_6", "12 mein 6 jodo toh 6"], ["c2_6", "4 ka dugna 6"], ["e1_6", "12 ka dugna 6"]]) assert.notEqual(read(T[c](), s), "correct", s);
});

test("058 A3: working with no stated result is no evidence at a number key", () => {
  for (const [c, s] of [["c2_6", "6 ko 2 se guna karo"], ["c3_44", "44 cm ko 4 se guna kiya"], ["c1_4", "4 ko 3 se guna karo"], ["c3_44", "11 ko 4 se guna karo"]]) assert.equal(code(T[c](), s), "no_evidence", s);
});

test("058 A4: a question read back at a yes / no card is no evidence, never correct", () => {
  for (const s of ["kya yeh sahi hai", "sahi hai kya", "sahi hai kya?", "kya woh sahi hai?"]) { assert.equal(code(T.yes(), s), "no_evidence", s); assert.equal(code(T.no(), s), "no_evidence", s); }
});

// ───────────── Part B: a right answer with its working is not told wrong ─────────────
test("058 B pins: method replies that end on the key are not incorrect, in code or after a model's `correct`", () => {
  for (const [c, s] of [["c3_44", "chaar guna 44"], ["c3_44", "4 se guna karke 44"], ["c2_28", "dugna karke 28"], ["e1_6", "aadha karke 6"], ["c2_11", "1 ghatake 11"],
    ["c3_44", "11 ko 4 se guna kiya toh 44 cm"], ["c3_44", "11 ka chaar guna 44"], ["c1_4", "1 ko 4 se guna karke 4"], ["w_9", "3 se guna karke 9"]]) {
    assert.notEqual(code(T[c](), s), "incorrect", s);
    assert.notEqual(read(T[c](), s), "incorrect", `${s} (after a model's correct)`);
  }
});

test("058 B2 / B3: checked working, or a method applied to a number of the card's prompt, is correct in code; anything else is asked again", () => {
  // B2: the working is checked true and its result is the key
  for (const [c, s] of [["c3_44", "11 ko 4 se guna karke 44"], ["c3_44", "11 ko 4 se guna kiya toh 44 cm"], ["c1_4", "1 ko 4 se guna karke 4"]]) assert.equal(code(T[c](), s), "correct", s);
  // B3: no operand named; the operation on a number the prompt states gives the key
  for (const [c, s] of [["c3_44", "chaar guna 44"], ["c3_44", "4 se guna karke 44"], ["e1_6", "aadha karke 6"], ["c2_11", "1 ghatake 11"], ["c2_6", "dugna karke 6"]]) assert.equal(code(T[c](), s), "correct", s);
  // B3: no number of the prompt gives the key that way: no evidence, and code decides (no model)
  for (const [c, s] of [["c2_28", "dugna karke 28"], ["c3_44", "dugna karke 44"], ["e1_6", "dugna karke 6"], ["c2_6", "4 jodke 6"], ["e1_6", "2 ghatake 6"]]) assert.equal(code(T[c](), s), "no_evidence", s);
});

test("058 B: false working that ends on the key is never correct (both sides held)", () => {
  for (const [c, s] of [["e1_6", "12 ka dugna 6"], ["c2_6", "4 ka dugna 6"], ["c2_6", "4 jodke 6"], ["e1_6", "12 mein 6 jodo toh 6"], ["c3_44", "dugna karke 44"],
    ["c3_44", "11 ko 3 se guna karke 44"], ["c3_44", "11 ka dugna 44"], ["e1_6", "dugna karke 6"]]) assert.notEqual(read(T[c](), s), "correct", s);
});

test("058 B4: K2's line keeps its reads where the last number differs from the key, and on one bare number", () => {
  for (const [c, s] of [["c3_44", "48"], ["c3_44", "chaar guna 48"], ["c3_44", "4 guna karke 48"], ["c2_6", "dugna karke 8"], ["c2_11", "1 ghatake 10"]]) assert.notEqual(read(T[c](), s), "correct", s);
  assert.equal(code(T.c3_44(), "48"), "incorrect");
  assert.equal(code(T.c2_11(), "1 ghatake 10"), "incorrect");
  assert.equal(code(T.c2_6(), "dugna karke 8"), "incorrect");
});

// ───────────── Part C: a correction can be credited, under four conditions ─────────────
test("058 C: \"X nahi, Y\" stands as an answer of Y when Y is in the key's form, last, in the key's unit and sign", () => {
  for (const [c, s] of [["c2_28", "40 nahi, 28"], ["c3_38", "8/3 nahi, 3/8"], ["w_9", "5 nahi, 9"], ["c1_4", "3 nahi, 4"], ["c2_28", "40 nahi balki 28"]]) assert.equal(read(T[c](), s), "correct", s);
  // Y graded as a bare Y would be: a number that is not the key is incorrect
  for (const [c, s] of [["c2_28", "40 nahi, 14"], ["c2_28", "40 nahi, 48"], ["c1_4", "4 nahi, 3"]]) assert.notEqual(read(T[c](), s), "correct", s);
});

test("058 C: a correction that fails any condition keeps today's read, never correct", () => {
  for (const [c, s] of [["c3_38", "8/3 nahi, 3"], ["c2_28", "40 nahi, 28 nahi"], ["c2_28", "40 nahi, 28 ya 40"], ["c2_28", "40 nahi, 28 m"], ["c2_28", "40 nahi, minus 28"],
    ["c2_28", "28 nahi, 40"], ["c3_38", "3/8 nahi, 8/3"], ["c2_28", "40 nahi, 28 nahi, 40"], ["c3_38", "3/8 nahi"]]) assert.notEqual(read(T[c](), s), "correct", s);
});

// ───────────── Part D: two yes / no reads ─────────────
test("058 D1: accept forms of ONE side said together are that side", () => {
  assert.equal(code(T.yes(), "haan sahi hai"), "correct");
  assert.equal(code(T.yes(), "haan, sahi hai"), "correct");
});

test("058 D2: no other reading of sahi / galat in code (the misconception, an okay, a non-answer are never a yes)", () => {
  for (const s of ["yeh sahi hai", "usne sahi kaha", "haan sahi", "sahi hai", "haan"]) assert.notEqual(read(T.no(), s), "correct", s);
  for (const s of ["haan sahi hai, 14 odd hai", "sahi nahi hai", "theek hai", "ok", "mera jawab sahi hai"]) assert.notEqual(code(T.yes(), s), "correct", s);
});

// ───────────── Part E: walls that had no test ─────────────
test("058 E: the October battery's \"-180\" at key 180 and \"15 ya 150\" at key 15 are never correct", () => {
  const item = (key) => ({ mode: "item", key, also: [], item: { id: "gt", prompt_en: "How many degrees?", prompt_hi: "Kitne degree?" } });
  for (const [k, s] of [["180", "-180"], ["180", "minus 180"], ["180", "- 180"], ["15", "15 ya 150"], ["15", "15 or 150"]]) assert.notEqual(read(item(k), s), "correct", `${s} at ${k}`);
  for (const [k, s] of [["180", "-180"], ["15", "15 ya 150"]]) {
    const scard = card("c5-maths-ch02-t03", "s2", "c2");
    const t = { ...scard, key: k, also: [], item: { ...scard.item, answer: k, acceptable: [] } };
    assert.notEqual(read(t, s), "correct", `${s} at a script card keyed ${k}`);
  }
});

test("058 E: \"theek hai\" and \"ok\" at a yes card are never a yes", () => {
  for (const s of ["theek hai", "ok", "okay", "theek"]) assert.notEqual(read(T.yes(), s), "correct", s);
});

test("058 E: the sixteen false credits, the wall (code alone)", () => {
  const bad = FALSE16.map(([c, s]) => [c, s, code(T[c](), s)]).filter(([, , g]) => g === "correct");
  assert.deepEqual(bad, []);
});

// ───────────── Part F: Roman spellings of number words the reader's table lacked ─────────────
// each added spelling, its number, and the nearest spelling (by edit distance) of a DIFFERENT number in the table
const F_ADDED = [
  ["gyara", 11, "char", 4],
  ["gyarha", 11, "char", 4],
  ["chodah", 14, "chhah", 6],
  ["chaudha", 14, "chah", 6],
  ["pandra", 15, "panch", 5],
  ["pandara", 15, "panch", 5],
  ["sola", 16, "one", 1],
  ["satra", 17, "sat", 7],
  ["athara", 18, "athasi", 88],
  ["athrah", 18, "terah", 13],
  ["atharha", 18, "athattar", 78],
  ["beesh", 20, "bais", 22],
  ["ekkis", 21, "iktis", 31],
  ["bayees", 22, "bis", 20],
  ["chobees", 24, "chabbis", 26],
  ["pacchis", 25, "pachas", 50],
  ["chhabis", 26, "chaubis", 24],
  ["satais", 27, "battis", 32],
  ["athaees", 28, "sattais", 27],
  ["chattis", 36, "chaubis", 24],
  ["artees", 38, "untis", 29],
  ["beyalis", 42, "bais", 22],
  ["byaalis", 42, "bais", 22],
  ["chauwalis", 44, "chaubis", 24],
  ["chavvalis", 44, "chalis", 40],
  ["chiyalis", 46, "chalis", 40],
  ["chhyalis", 46, "chalis", 40],
  ["artalees", 48, "untalis", 39],
  ["ekyavan", 51, "bavan", 52],
  ["ikkyavan", 51, "bavan", 52],
  ["chovan", 54, "char", 4],
  ["chappan", 56, "chauvan", 54],
  ["satavan", 57, "satrah", 17],
  ["athavan", 58, "atharah", 18],
  ["chosath", 64, "chhah", 6],
  ["pensath", 65, "unsath", 59],
  ["chhiyasat", 66, "chhiyasi", 86],
  ["chiyasath", 66, "chausath", 64],
  ["chiyasat", 66, "chhiyasi", 86],
  ["arsath", 68, "unsath", 59],
  ["pachattar", 75, "bahattar", 72],
  ["chihattar", 76, "tihattar", 73],
  ["chorasi", 84, "tirasi", 83],
  ["chiyasi", 86, "chhiyalis", 46],
  ["chiyanve", 96, "ikyanve", 91],
  ["ninnyanve", 99, "ikyanve", 91]];
test("058 F: each added Roman spelling reads as its number, and its nearest different number's spelling still reads as that number", async () => {
  const { spokenNumber } = await import("../server/grading/spoken-number.js");
  for (const [w, v, near, nv] of F_ADDED) { assert.equal(spokenNumber(w), v, w); assert.equal(spokenNumber(near), nv, `${near} (beside ${w})`); }
  // S5's nine: read, except "tetis", one edit from "teis" (23), which is left out as heard both ways
  for (const [w, v] of [["athara", 18], ["athrah", 18], ["chobis", 24], ["chobees", 24], ["chattis", 36], ["beyalis", 42], ["byaalis", 42], ["artalees", 48], ["chhiyasat", 66],
    ["chiyasath", 66], ["beesh", 20], ["pandra", 15]]) assert.equal(spokenNumber(w), v, w);
  for (const w of ["tetis", "chautis", "ikis", "batis", "tentis", "pentis", "sentis", "pentalis", "sentalis", "bara", "tera", "chauda"]) assert.equal(spokenNumber(w), null, `${w} left out`);
  for (const [w, v] of [["teis", 23], ["chaubis", 24], ["iktis", 31], ["bais", 22], ["taintis", 33], ["paintis", 35], ["saintis", 37], ["saat", 7], ["saath", 60]]) assert.equal(spokenNumber(w), v, w);
  // and at a real card: a right answer in such a spelling is graded right
  assert.equal(code(T.c2_28(), "athaees"), "correct");
});
