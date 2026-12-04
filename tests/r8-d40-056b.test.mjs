// to-brain 056 B (round d40, builder B): the goodbye reply by kind of answer.
//   B1: the optional `wrap.ackLiked` and `wrap.ackHard`; in the wrap's second turn a reply read as liking takes an `ackLiked` form, one read
//       as hard an `ackHard` form, where the script has the field; any other reply, and a script without the field, as before.
//   B2: the wrap's first turn opens on a `wrap.ack` form only.
//   B3: no form twice in the wrap: where the only form left is the one turn one said, turn two opens on no reply form.
// Driven walks of the dry harness (evals/hybrid-side-by-side.mjs --drive, `seek: "wrap"`: the child answers what is live until the wrap's
// closing question is asked, then gives the reply) on c6-maths-ch06-t01 (with the two fields) and c5-maths-ch02-t01 (without them), for
// three seeds, through check-run's WHOLE list of gated predicates, as tests/r8-d38-055gate.test.mjs does; and the checker's new rules, each
// with a failing example.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lessonFlags, PENDING, PREDICATES } from "../evals/hybrid-side-by-side/dry-predicates.mjs";
import { ackFitting, wrapAckForms, wrapAckPool, wrapAckAfter, wrapReplyKind, sameAck } from "../server/director/state.js";
import { d24Errors, d31Errors, d32Errors, ackByKindErrors } from "../scripts/lesson-scripts/check.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const script = (t) => JSON.parse(readFileSync(join(ROOT, "data/lesson-scripts", `${t}.json`), "utf8"));
const WITH = "c6-maths-ch06-t01", WITHOUT = "c5-maths-ch02-t01";
const SCRIPTS = { [WITH]: script(WITH), [WITHOUT]: script(WITHOUT) };
const REPLIES = { maza: "maza aaya", sawaal: "sawaal achhe the", mushkil: "thoda mushkil tha", samajh: "samajh nahi aaya", theek: "theek tha", haan: "haan", bore: "bore ho gaya", silence: "" };
const SEEDS = [7, 3, 4];
// (at the closing question she answers wrong — the half perimeter, the fraction upside down — so the key is told with its check-in, she says "haan"
// to it, and the wrap's first turn opens on a `wrap.ack` form: the path where B3 can arise)
const CLOSING = { [WITH]: "36", [WITHOUT]: "7/9" };
const WALKS = [WITH, WITHOUT].flatMap((topicId) => SEEDS.flatMap((seed) => Object.entries(REPLIES).map(([k, said]) => ({ name: `${topicId}-${k}-${seed}`, topicId, seek: "wrap", seed, closing: CLOSING[topicId], then: [said] }))));

let RUN = null;
function run() {
  if (RUN) return RUN;
  const out = mkdtempSync(join(tmpdir(), "taxila-056b-"));
  try {
    const drive = join(out, "drive.json");
    writeFileSync(drive, JSON.stringify(WALKS));
    const env = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "" };
    delete env.NODE_TEST_CONTEXT;
    execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--director-only", "--dry", "--drive", drive, "--out", join(out, "o")],
      { cwd: ROOT, env, stdio: ["ignore", "ignore", "pipe"], timeout: 400_000, maxBuffer: 64 * 1024 * 1024 });
    RUN = Object.fromEntries(WALKS.map((w) => [w.name, JSON.parse(readFileSync(join(out, "o", `${w.name}.json`), "utf8")).director]));
    return RUN;
  } finally { rmSync(out, { recursive: true, force: true }); }
}

// (the reference: the lesson's rotations as the walk computes them — the drive's lesson key and seed — and TODAY's choice of turn two's form
// before this order, copied from server/director/state.js at 20f35272d, toWrap's `second` branch, so a script without the fields is held to it)
const fnv = (str) => [...str].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const keyOf = (topicId) => `${topicId}:lines:`;
const firstPick = (seed, key, list) => (list.length ? list[(Math.imul((seed >>> 0) ^ fnv(key), 2654435761) >>> 0) % list.length] : null);
const lessonPick = (seed, key, list, salt) => (list.length ? list[(Math.imul((seed >>> 0) ^ fnv(`${key}|${salt}`), 2654435761) >>> 0) % list.length] : null);
function todays(acks, said, ackSaid, seed, key) {
  const fitting = ackFitting(acks, said);
  const pick2 = String(said).trim() ? lessonPick(seed, key, fitting.length ? fitting : acks, "wrapAck") : null;
  return pick2 && ackSaid && pick2 === ackSaid ? (fitting.length ? fitting : acks).find((x) => x !== ackSaid) ?? (fitting.length ? pick2 : acks.find((x) => x !== ackSaid)) ?? null : pick2;
}
const hi = (fs) => (fs ?? []).map((f) => f.hi);
const k = (t) => String(t ?? "").toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
const opensOn = (text, form) => !!form && k(text).startsWith(k(form));
/** The wrap's two turns of a walk: turn one (before her reply), her reply, turn two. */
function wrapOf(rows, w) {
  const i = rows.findLastIndex((r, j) => r.who === "child" && r.text === w.then[0] && rows[j - 1]?.who === "teacher" && rows[j - 1]?.move === "wrap");
  return { i, one: rows[i - 1], two: rows[i + 1] };
}

test("056 B: every driven walk reaches the wrap's closing question, and her reply gets the wrap's second turn", { timeout: 420_000 }, () => {
  const R = run();
  for (const w of WALKS) {
    const rows = R[w.name], { i, one, two } = wrapOf(rows, w);
    assert.ok(i > 0, `${w.name}: the wrap's closing question was asked and answered`);
    assert.equal(two?.move, "wrap", `${w.name}: turn two`);
    assert.equal(i + 2, rows.length, `${w.name}: the lesson ends on turn two`);
    assert.match(one.text, /\?\s*$/, `${w.name}: turn one ends on the closing question`);
  }
});

test("056 B2: the wrap's first turn opens on the wrap.ack form the lesson's seed picks — never an ackLiked or ackHard form", { timeout: 420_000 }, () => {
  const R = run();
  for (const w of WALKS) {
    const sc = SCRIPTS[w.topicId], { one } = wrapOf(R[w.name], w);
    const want = firstPick(w.seed, keyOf(w.topicId), hi(sc.wrap.ack));
    assert.ok(opensOn(one.text, want), `${w.name}: turn one "${one.text.slice(0, 60)}" opens on "${want}"`);
    for (const f of [...hi(sc.wrap.ackLiked), ...hi(sc.wrap.ackHard)]) assert.ok(!k(one.text).includes(k(f)), `${w.name}: turn one says "${f}"`);
  }
});

test("056 B1, B3: turn two opens on a form of her reply's kind, never the form turn one said; a script without the fields as today but B3", { timeout: 420_000 }, () => {
  const R = run();
  const heard = {};
  for (const w of WALKS) {
    const sc = SCRIPTS[w.topicId], { one, two } = wrapOf(R[w.name], w), said = w.then[0], key = keyOf(w.topicId);
    const ackSaid = firstPick(w.seed, key, hi(sc.wrap.ack));
    const kind = wrapReplyKind(said);
    const own = kind === "liked" ? sc.wrap.ackLiked : kind === "hard" ? sc.wrap.ackHard : null;
    const forms = hi(own?.length ? own : sc.wrap.ack);
    // (B1: the walk's own function gives the forms of her kind)
    assert.deepEqual(hi(wrapAckForms(sc.wrap, { said })), forms, w.name);
    const pool = wrapAckPool(forms, said);
    const want = said.trim() ? wrapAckAfter(pool, lessonPick(w.seed, key, pool, "wrapAck"), ackSaid) : null;
    const every = [...hi(sc.wrap.ack), ...hi(sc.wrap.ackLiked), ...hi(sc.wrap.ackHard)].flatMap((x) => [x, x.replace(/^hmm+[\s,.]*/i, "")]);
    if (want) assert.ok(opensOn(two.text, want), `${w.name}: turn two "${two.text.slice(0, 60)}" opens on "${want}"`);
    else assert.ok(!every.some((f) => opensOn(two.text, f)), `${w.name}: turn two opens on no reply form: "${two.text.slice(0, 60)}"`);
    // (B3: never the form turn one said)
    assert.ok(!sameAck(want, ackSaid), `${w.name}: "${want}" said twice`);
    if (w.topicId === WITH) {
      if (kind === "liked") assert.ok(hi(sc.wrap.ackLiked).includes(want), `${w.name}: an ackLiked form`);
      else if (kind === "hard") assert.ok(hi(sc.wrap.ackHard).includes(want), `${w.name}: an ackHard form`);
      else if (said.trim()) assert.ok(hi(sc.wrap.ack).includes(want), `${w.name}: a wrap.ack form`);
      heard[w.name] = [one.text, said, two.text];
    } else {
      // (without the fields: today's form, except where today said turn one's form again — B3, no form)
      const t = todays(hi(sc.wrap.ack), said, ackSaid, w.seed, key);
      assert.equal(want, t === ackSaid ? null : t, `${w.name}: today's choice`);
    }
  }
  if (process.env.D40B_SHOW) console.log(JSON.stringify(heard, null, 1));
});

test("056 B3: the case — c5-maths-ch02-t01, seed 4: turn one said the one form that fits a liking; turn two says no reply form (053 C3 said it again)", { timeout: 420_000 }, () => {
  const R = run(), sc = SCRIPTS[WITHOUT];
  for (const r of ["maza", "sawaal"]) {
    const w = WALKS.find((x) => x.name === `${WITHOUT}-${r}-4`), { one, two } = wrapOf(R[w.name], w);
    assert.ok(opensOn(one.text, "Achha, batane ke liye shukriya."), one.text);
    assert.deepEqual(wrapAckPool(hi(sc.wrap.ack), w.then[0]), ["Achha, batane ke liye shukriya."]);
    assert.equal(todays(hi(sc.wrap.ack), w.then[0], "Achha, batane ke liye shukriya.", 4, keyOf(WITHOUT)), "Achha, batane ke liye shukriya.", "today: said again");
    assert.ok(!/batane ke liye shukriya/i.test(two.text), `${w.name}: ${two.text}`);
  }
  // (the function: the next form left, else none; a form said without its "Hmm" is the same form)
  assert.equal(wrapAckAfter(["A.", "B."], "A.", "A."), "B.");
  assert.equal(wrapAckAfter(["A."], "A.", "A."), null);
  assert.equal(wrapAckAfter(["Batane ke liye shukriya."], "Batane ke liye shukriya.", "Hmm, batane ke liye shukriya."), null);
  assert.equal(wrapAckAfter(["A.", "B."], "B.", "A."), "B.");
  // (and wrapAckTwice reads it: both turns on one form, the second without its "Hmm", is flagged)
  const script = { wrap: { ack: [{ hi: "Hmm, batane ke liye shukriya.", en: "x" }, { hi: "Achha, sun liya.", en: "y" }, { hi: "Theek hai, samajh gayi.", en: "z" }] } };
  const ctx = { script };
  assert.equal(PREDICATES.wrapAckTwice({}, { who: "teacher", move: "wrap", text: "Hmm, batane ke liye shukriya. Aaj humne…" }, 0, ctx), null);
  assert.ok(PREDICATES.wrapAckTwice({}, { who: "teacher", move: "wrap", text: "Batane ke liye shukriya. Phir milte hain." }, 1, { ...ctx, prevChild: "maza aaya" }));
});

test("056 B: every gated predicate reads 0 on every row of every driven walk", { timeout: 420_000 }, () => {
  const R = run();
  const flags = [];
  for (const w of WALKS) for (const x of lessonFlags({ rows: R[w.name], script: SCRIPTS[w.topicId] }).filter((y) => !PENDING.has(y.predicate))) flags.push(`${w.name} ${x.row} ${x.predicate}: ${x.why ?? ""}`);
  assert.deepEqual(flags, []);
});

test("056 B: the gated wrap predicates read the new fields — a turn two on a form not of her kind is flagged", () => {
  const sc = SCRIPTS[WITH];
  const one = { who: "teacher", move: "wrap", text: `Achha, sun liya; ab paath samette hain. ${sc.wrap.covered.hi} Aaj ka paath kaisa laga?` };
  const read = (said, text) => {
    const rows = [{ who: "child", text: "haan" }, one, { who: "child", text: said }, { who: "teacher", move: "wrap", text: `${text} ${sc.wrap.goodbye.hi}` }];
    return lessonFlags({ rows, script: sc }).filter((f) => f.row === 3 && ["wrapTwoTurns", "wrapAckTwice"].includes(f.predicate)).map((f) => f.predicate);
  };
  assert.deepEqual(read("maza aaya", "Yeh sunkar mujhe sach mein khushi hui."), []);
  assert.deepEqual(read("thoda mushkil tha", "Achha, toh aaj kuch sawaal mushkil lage."), []);
  assert.deepEqual(read("theek tha", "Theek hai, samajh gayi, batane ka shukriya."), []);
  assert.deepEqual(read("maza aaya", "Tumhare saath yeh paath poora hua, shukriya."), ["wrapTwoTurns"], "a liking met with a wrap.ack form where ackLiked is written");
  assert.deepEqual(read("thoda mushkil tha", "Yeh sunkar mujhe sach mein khushi hui."), ["wrapTwoTurns"], "a hard lesson met with an ackLiked form");
  assert.deepEqual(read("theek tha", "Achha, sun liya; ab paath samette hain.").sort(), ["wrapAckTwice", "wrapTwoTurns"], "turn one's form said again");
});

test("056 B1: the checker learns wrap.ackLiked and wrap.ackHard — the script passes, and each rule has a failing example", () => {
  const base = SCRIPTS[WITH];
  assert.deepEqual(ackByKindErrors(base), []);
  assert.deepEqual(d24Errors(base), []);
  assert.deepEqual(ackByKindErrors(script(WITHOUT)), [], "a script without the fields");
  const withF = (field, f) => ({ ...base, wrap: { ...base.wrap, [field]: [f, ...base.wrap[field].slice(1)] } });
  const E = (field, f) => [...d24Errors(withF(field, f)), ...d31Errors(withF(field, f)), ...d32Errors(withF(field, f), { force: true })].filter((x) => x.startsWith(`wrap.${field}`)).join("\n");
  const F = (hi, en = "Okay.") => ({ hi, en });
  // (wrap.ack's rules)
  assert.match(E("ackLiked", F("Yeh sunkar mujhe sach mein bahut zyada khushi hui hai.")), /at most 8 words/);
  assert.match(E("ackLiked", F("Shukriya. Mujhe khushi hui.")), /one sentence/);
  assert.match(E("ackLiked", F("Maza aaya na, shukriya?")), /asks nothing/);
  assert.match(E("ackHard", F("Theek hai, tumne sahi kaha.")), /grades and praises nothing/);
  assert.match(E("ackLiked", F("Shabaash, mujhe khushi hui.")), /grades and praises nothing/);
  assert.match(E("ackLiked", F("Mujhe bhi achha laga, shukriya.")), /achha laga/);
  assert.match(E("ackHard", F("Yaad rakhna, kuch sawaal mushkil the.")), /yaad rakh/);
  assert.match(E("ackLiked", F("")), /empty/);
  assert.match(E("ackLiked", F(base.wrap.ackLiked[1].hi)), /the same as another form/);
  // (no form twice in the wrap)
  assert.match(E("ackLiked", F(base.wrap.ack[2].hi)), /the same as a wrap\.ack form/);
  // (of its kind by the walk's rule: a liking is not met with a noting form or a "Hmm"; a hard lesson is not thanked)
  assert.match(E("ackLiked", F("Achha, sun liya, khushi hui.")), /only notes it/);
  assert.match(E("ackLiked", F("Hmm, mujhe khushi hui.")), /only notes it or opens on "Hmm"/);
  assert.match(E("ackHard", F("Mushkil tha, batane ka shukriya.")), /thanks; a hard lesson is heard/);
  // (ackLiked: glad or thanks)
  assert.match(E("ackLiked", F("Achha, aaj ka paath poora hua.")), /is glad or thanks/);
  // (ackHard: heard, not denied or brushed off; promises nothing)
  assert.match(E("ackHard", F("Arre, yeh toh aasaan tha.")), /never that it should not have been/);
  assert.match(E("ackHard", F("Mushkil laga, koi baat nahi.")), /never brushed off/);
  assert.match(E("ackHard", F("Agli baar yeh aasaani se hoga.")), /promises nothing/);
  assert.match(E("ackHard", F("Mushkil tha, dheere dheere ho jayega.")), /promises nothing/);
  assert.match(E("ackHard", F("Kuch sawaal bhaari the, zaroor.")), /promises nothing/);
  // (the list: one to three forms)
  assert.match(ackByKindErrors({ ...base, wrap: { ...base.wrap, ackHard: [] } }).join("\n"), /one to three forms/);
  assert.match(ackByKindErrors({ ...base, wrap: { ...base.wrap, ackLiked: { hi: "x", en: "y" } } }).join("\n"), /one to three forms/);
});
