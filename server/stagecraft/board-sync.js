// Board sync (ship5 p4-content): the live whiteboard on her clock, and never an empty board slot.
//
// Measured before this file (production 7ce6033, w2f-studio-gate, 2026-10-05): the board reached the child p50 4.66 s /
// p90 5.70 s after her line was ready, against a 1.5 s bar, because the planner (taxila-gpt6-luna, p50 ~3 s / p90 ~5.9 s
// on the bench) only started once her guarded line existed. And when it failed with no template rung to fall back to, the
// slot failed while her line already said "screen par flow dekhiye" (owner-5, animation 2/2 on prod).
//
// The ladder (each rung re-gated by code against HER REAL LINE with the full whiteboard gate W0-W9: the same check the
// w2f acceptance test runs on every board the client receives):
//   1. speculative: the moment the kernel accepts the ask (before her reply is written) the planner starts on the move's
//      kit content, the text her line is written from. If it is in by the time her line is, it is re-timed to her line's
//      spoken length and re-gated; a pass is shown at once.
//   2. the line planner (today's path), raced against a sync deadline (BOARD_SYNC_MS, default 1900 ms after the ask: her
//      audio starts ~700 ms after the reply, so the lateness stays ≤ ~1.2 s).
//   3. at the deadline: a late speculative board that passes, else the CODE board — the explain rung's own template for
//      this kit (server/forge/explainer/lesson.js explainerFor: code pick, library, terms; open-item guarded), re-timed and
//      gated against her line. Instant, kit-true.
//   4. no code board passes: wait for the line planner up to its budget (the pre-ship5 behaviour), then a late speculative
//      board; then nothing (the caller's template-rung fallback, else voice).
// Kill switch TAXILA_BOARD_SYNC=0: plan() is exactly deps.planWhiteboard (the old path). Never throws.
import { answersRequest, samePage, shownBefore, freeAsked, subjectWords, numberLineBoard, clockBoard, askedNumbers, faceDrawing, selfAnswer } from "../studio/request.js";
import { gateWhiteboard, withheldValues, numbersIn, partitionCounts } from "../studio/qa/whiteboard.js";
import { isMotionOp } from "../../shared/whiteboard.js";
import { speechMsOf, redactLine, WB_BOARD, sectorsForCutCircles } from "../studio/plan.js";
import { explainerFor } from "../forge/explainer/lesson.js";
import { BOARD_WORDS, ownWordsOf } from "../forge/explainer/templates.js";
import { catalogueEntry } from "./catalogue.js";
import { fitLegible } from "./board-legible.js";
import { takePreselected } from "./board-first.js";
import { claimsBoard } from "./claims-board.js";

// 1900 ms after the ask: her audio starts ~700 ms after the reply (text lane prewarm), so even a code board shown at the
// deadline is ≤ ~1.2 s late (the bar is 1.5 s p90), while the speculative board (started ~1.5 s earlier, at the kernel)
// gets the longest lead it can have
export const BOARD_SYNC_MS = () => Math.max(300, Number(process.env.TAXILA_BOARD_SYNC_MS) || 1900);
/** The sync deadline for a board the child asked for, when a code board is already in hand (ms). */
export const REQUESTED_SYNC_MS = 600;
export const boardSyncOn = (env = process.env) => env.TAXILA_BOARD_SYNC !== "0";
const SPEC_TTL_MS = 60_000;
const specs = new Map();         // intentId → { at, promise, result, contentText }

/** The move's kit content as one line (what her reply is written from); facts rows and empties dropped. */
export function contentLineOf(ask) {
  return (ask?.kit?.content ?? []).map(String).filter((x) => x && !/^on screen now/i.test(x)).join(" ").replace(/\s+/g, " ").trim().slice(0, 600);
}
/**
 * The best prediction of her line, from the KIT only (her line does not exist yet): the move's content lines; else the item
 * she is on; else, on a worked-example beat, the kit's worked example; else the skill's expectations; else the values of
 * what is on screen. Never the child's words. (Measured 2026-10-06: on explain moves with the template rung mounted, the
 * move's content is only the rung's facts row, so content alone left the speculative board unstarted.)
 */
export function predictedLineOf(ask, kit) {
  const c = contentLineOf(ask);
  if (c.length >= 12) return c;
  const item = ask?.kit?.item;
  if (item?.prompt_en) return String(item.prompt_en).slice(0, 600);
  const we = kit?.workedExample;
  if (we && /worked|example/.test(String(ask?.intent?.beat ?? ""))) return [we.problem, ...(we.steps ?? []).slice(0, 3)].filter(Boolean).join(" ").slice(0, 600);
  const exp = (kit?.expectations ?? []).slice(0, 2).join(" ");
  if (exp.length >= 12) return exp.slice(0, 600);
  const facts = (ask?.kit?.content ?? []).map(String).find((x) => /^on screen now/i.test(x));
  return facts ? facts.replace(/^on screen now[^:]*:\s*/i, "").replace(/\s·\s/g, ", ").slice(0, 600) : "";
}

/**
 * Start the speculative board for an accepted ask, BEFORE her line exists (turn.js, right after the kernel). Idempotent per
 * intentId. `ask` is whiteboardIntentOf(...) with any line; the content line replaces it.
 */
export function prepare(ask, { kit, prev, redact = [], planWhiteboard, budgetMs = 7000, now = Date.now() } = {}) {
  try {
    if (!boardSyncOn() || !planWhiteboard) return false;
    const id = String(ask?.intent?.intentId ?? "");
    if (!id || specs.has(id)) return false;
    const text = predictedLineOf(ask, kit);
    if (text.length < 12) return false;
    for (const [k, v] of specs) if (now - v.at > SPEC_TTL_MS) specs.delete(k);
    const e = { at: now, result: null, contentText: text, promise: null };
    e.promise = Promise.resolve()
      .then(() => planWhiteboard({ ...ask, line: { ...(ask.line ?? {}), text } }, { kit, prev, redact, budgetMs }))
      .then((r) => { e.result = r ?? null; return e.result; }, () => { e.result = { ok: false }; return e.result; });
    specs.set(id, e);
    return true;
  } catch { return false; }
}
export const _specs = specs;

/** The whiteboard gate context for her real line (mirrors plan.js planWhiteboard's own gate call). */
export function gateCtxFor(ask, { kit, redact = [], prior = [] } = {}) {
  const spoken = String(ask?.line?.text ?? "");
  const text = redactLine(spoken, redact);
  const content = (ask?.kit?.content ?? []).map(String).slice(0, 8);
  const itemText = ask?.kit?.item ? [ask.kit.item.prompt_en, ask.kit.item.prompt_hi].filter(Boolean) : [];
  const kitForGate = { ...(kit ?? {}), expectations: [...(kit?.expectations ?? []), ...content, ...itemText] };
  const withhold0 = withheldValues({ workedExample: kit?.workedExample, items: [...(kit?.items ?? []), ...(ask?.kit?.item && !(kit?.items ?? []).some((i) => i.id === ask.kit.item.id) ? [ask.kit.item] : [])] },
    { itemId: ask?.kit?.item?.id, line: text });
  // round 5 (stream 2): the numbers the child asked to see are not withheld (the open question's own key still is)
  const request = ask?.intent?.request ?? null;
  const withhold1 = freeAsked(withhold0, request, ask?.kit?.item?.id ? (kit?.items ?? []).find((i) => i.id === ask.kit.item.id) ?? ask.kit.item : null);
  // round 7 (main, director4 S2: "boards must show the authored rows and numbers"): a SCRIPTED beat's board (intent.boardRef)
  // shows what Learning authored and certified. On an explain or worked beat no card is open, so nothing is withheld (the
  // kit's other items' keys masked "6 cm | ? cm" on c6); a remediation withholds only its own item's key; a check beat
  // keeps the full set (its card is live)
  const sk = ask?.intent?.boardRef ? ask?.intent?.scriptBeat?.kind ?? null : null;
  // (a scripted CARD's board writes its authored labels on purpose — "2/4" on the 1/4-hops card, whose key is "before 2/4" —
  // and Learning's check.mjs certifies each card's board against that card's own answers: those labels are not withheld,
  // every other kit key still is; director5 then-cards)
  // (director6: a then-card's board, or a check card's OWN board — Brain's scriptBeat.ownBoard — draws every number it
  // authors; a check that BORROWS its explain beat's board, which may teach the answer — c4 s3 c1, "1 hissa = 1/2" under
  // "the bigger piece's fraction?" — frees only its mark labels)
  const ownCard = String(ask?.intent?.scriptBeat?.beatId ?? "").startsWith("then:") || ask?.intent?.scriptBeat?.ownBoard === true;
  // round 7 (main, director7 S1: "? equal parts", "7 + ? + ? + ?" on 36 check boards): a scripted card whose answers Brain
  // sends (scriptBeat.answers: its key and accept forms) withholds THOSE only — the asked value is the one "?"; every other
  // number its board writes is drawn, whatever her line happens to say this turn (the card's numbers are on the card, not
  // always in line.text)
  // (director8, c5-t02: ~40 "?" over stated numbers — every number in the ACCEPT forms was withheld: "5 wali roti ka
  // tukda", "her brother, 4/6" hid the card's own givens. Only the KEY's values are withheld, and never one her line —
  // which carries the spoken card — states: "1/12, 1/6, 1/3" is an order of numbers the card gives)
  // (director10 G3: a correct verdict's reveal frees the key as if her line said it)
  const revealed = revealOf(ask?.intent?.scriptBeat);
  const revealText = revealed.join(" ");
  const cardAnswers = sk === "check" && Array.isArray(ask?.intent?.scriptBeat?.answers) ? answerValues(ask.intent.scriptBeat.answers, `${text} ${revealText}`) : null;
  // (and a card's OWN board writes the labels Learning authored and certified against its answers: "before 2/4" names the
  // 2/4 its board labels — that label is the card's given, never the "?")
  const withhold0b = !sk ? withhold1 : cardAnswers ? withoutLabels({ values: cardAnswers, words: [], phrases: [] }, ask.intent.boardRef, { authored: ownCard }) : sk === "check" ? withoutLabels(withhold1, ask.intent.boardRef, { authored: ownCard })
    : sk === "remediation" && ask?.kit?.item?.id ? withheldValues({ items: [ask.kit.item] }, { itemId: ask.kit.item.id, line: text }) : { values: [], words: [] };
  const rv = (n) => { const m = /^(\d+(?:\.\d+)?)(?:\/(\d+))?$/.exec(String(n).replace(/\s+/g, "")); return m ? Number(m[1]) / (m[2] ? Number(m[2]) : 1) : null; };
  const withhold = revealed.length && Array.isArray(withhold0b?.values)
    ? { ...withhold0b, values: withhold0b.values.filter((v) => { const x = rv(v); return x == null ? !revealed.includes(String(v)) : !revealed.some((r) => rv(r) != null && Math.abs(rv(r) - x) < 1e-9); }) } : withhold0b;
  // (a card's OWN board writes the numbers Learning authored — "70°" given beside the asked "?" — as an explain board does:
  // they are not invented (W4); the values it withholds stay out)
  const refNums = sk && sk !== "check" ? refNumbers(ask.intent.boardRef)
    : sk === "check" && ownCard ? refNumbers(ask.intent.boardRef).filter((v) => !(withhold?.values ?? []).map(String).includes(v)) : [];
  if (request?.subject) kitForGate.expectations.push(request.subject, ...subjectWords(request.subject));
  if (request?.said?.length) kitForGate.expectations.push(...request.said);
  // main 14.4: the answer her own question asks for, when her line already states it (selfAnswer): never drawn (W18)
  const sa = selfAnswer(spoken, { worked: String(kit?.workedExample?.problem ?? "") });
  // (director10 G2: a close said in the closed card's authored why — "cake ke 4 tukde barabar nahi hain" — over that card's
  // OWN board: the board's words are the ones Learning authored on the card (W5), its separate wholes are wholes, not her
  // parts (W8), and its numbers are the card's (W17). W9 — nothing withheld drawn — and her counts against its parts stay)
  const authoredRef = !!sk && (sk !== "check" || ownCard);
  const wholesN = authoredRef ? refWholes(ask.intent.boardRef) : null;
  return { reply: text, kit: kitForGate, band: ask?.intent?.style?.band ?? "B3", speechMs: speechMsOf(spoken), banned: redact, prior, withhold, ...(sa ? { answers: [sa.answer] } : {}),
    ...(revealText ? { revealText } : {}),
    ...(authoredRef ? { authoredRef: true, extraWords: [...TEMPLATE_WORDS, ...ownWordsOf(ask.intent.boardRef), ...refWords(ask.intent.boardRef)].filter((w) => !(withhold?.words ?? []).map((x) => String(x).toLowerCase()).includes(w)), authoredNumbers: refNums } : {}),
    ...(wholesN ? { wholes: wholesN } : {}),
    ...(request ? { face: faceDrawing(request), asked: request.kind !== "number_line" && !faceDrawing(request) } : {}),
    ...(request || refNums.length ? { extraNumbers: [...(request ? askedNumbers(request) : []), ...refNums] } : {}) };
}
/** A card's answers as withheld values: the numbers in its KEY (answers[0]; "between 0 and 1/3" → "0", "1/3") that her line
 *  does not state (as itself or an equal fraction: "2/4" states 1/2). Accept forms withhold nothing: they quote the card's
 *  givens ("5 wali roti ka tukda", "her brother, 4/6"). */
/**
 * director10 G3: the values a CORRECT verdict reveals on the answered card's board, from Brain's verdict segment
 * (scriptBeat.reveal): `true` → the card's key (answers[0]); an array → those values. Her page need not say the digits:
 * "Haan, sahi hai" over the card's "?" writes the key. → string[] (empty when no reveal).
 */
export function revealOf(beat) {
  try {
    const nums = (t) => (String(t ?? "").match(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g) ?? []).map((m) => m.replace(/\s+/g, ""));
    const r = beat?.reveal;
    if (r === true) return Array.isArray(beat?.answers) && beat.answers.length ? [...new Set(nums(beat.answers[0]))] : [];
    if (Array.isArray(r)) return [...new Set(r.flatMap((v) => nums(v)))].slice(0, 8);
    if (typeof r === "string" || typeof r === "number") return nums(r);
    return [];
  } catch { return []; }
}
export function answerValues(answers, line = "") {
  const nums = (t) => (String(t ?? "").match(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g) ?? []).map((m) => m.replace(/\s+/g, ""));
  const val = (n) => { const m = /^(\d+)\/(\d+)$/.exec(n); return m ? (Number(m[2]) ? Number(m[1]) / Number(m[2]) : NaN) : Number(n); };
  const said = nums(line).map((n) => ({ n, v: val(n) }));
  const stated = (n) => said.some((s) => s.n === n || (n.includes("/") && s.n.includes("/") && Math.abs(s.v - val(n)) < 1e-9));
  return [...new Set(nums(answers[0]).filter((n) => !stated(n)))];
}
/**
 * A withheld set without the values a board ref AUTHORS to show (rational equality: "2/4" frees "1/2"): mark labels, side
 * lengths and dims, the words of list items ("2 tukde") — those only for a card's OWN board (`authored`). round 7
 * (director6 #1): only an asked mark (no label) is "?"; a number the card states is drawn. Structural params (den, num,
 * parts, groups) are not values shown and free nothing.
 */
function withoutLabels(w, ref, { authored = false } = {}) {
  try {
    const params = { ...(ref ?? {}), ...(ref?.params ?? {}) };
    const val = (t) => { const m = String(t).trim().match(/^(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?$/); return m ? Number(m[1]) / (m[2] ? Number(m[2]) : 1) : null; };
    const nums = (t) => (String(t ?? "").match(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g) ?? []);
    const shown = [];
    for (const m of Array.isArray(params.marks) ? params.marks : []) if (m && typeof m === "object" && !Array.isArray(m)) shown.push(...nums(m.label));
    // (round d41: a scale's span label — authored, or by default its count of spaces — is drawn as a mark's label is)
    if (Number(params.step) > 0) for (const sp of Array.isArray(params.spans) ? params.spans : []) if (sp && typeof sp === "object") shown.push(...(sp.label !== undefined ? nums(sp.label) : [String((Number(sp.to) - Number(sp.from)) / Number(params.step))]));
    if (authored) for (const k of ["sides", "w", "h", "r", "value"]) for (const v of [params[k]].flat()) if (v != null) shown.push(...nums(v));
    // (lines@1: an angle the card's board writes as a value — the asked one is authored "?", never a value)
    if (authored && Array.isArray(params.angles) && params.angles.some((a) => a && "at" in a)) for (const a of Array.isArray(params.angles) ? params.angles : []) if (typeof a?.value === "number") shown.push(String(a.value));
    if (authored) for (const k of ["items", "steps", "stages", "parts", "names"]) for (const v of [params[k], params.left?.[k], params.right?.[k]].flat()) if (typeof v === "string") shown.push(...nums(v));
    if (authored) for (const t of [params.left?.title, params.right?.title, params.whole, params.centre]) if (typeof t === "string") shown.push(...nums(t));
    const vals = shown.map(val).filter((v) => v != null);
    if (!vals.length || !w?.values?.length) return w;
    return { ...w, values: w.values.filter((v) => { const x = val(v); return x == null || !vals.some((l) => Math.abs(l - x) < 1e-9); }) };
  } catch { return w; }
}
/** director11 S3: the words a template itself writes in Hindi mode ("2 barabar hisse", "parimap") — the board's own. */
// (round 8: + the words a template writes of its own: legend rows — templates.js BOARD_WORDS)
const TEMPLATE_WORDS = ["barabar", "hisse", "parimap", ...BOARD_WORDS];
/** The words a script board ref authors (every string in its params: titles, items, labels …), lower case. */
function refWords(ref) {
  const out = new Set();
  const walk = (v) => {
    if (typeof v === "string") for (const w of v.toLowerCase().match(/\p{L}+/gu) ?? []) out.add(w);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  try { walk(ref?.params); } catch { /* a ref is data */ }
  return [...out];
}
/** How many separate wholes a script board ref draws side by side (bars, wholes): a count of WHOLES, never a partition. */
export function refWholes(ref) {
  const p = ref?.params ?? {};
  const n = Array.isArray(p.bars) ? p.bars.length : Array.isArray(p.wholes) ? p.wholes.length : 0;
  return n >= 2 ? n : null;
}
/** The numbers a script board ref authors (its params, nested or flat: sides, w, h, marks, labels …), as strings. */
function refNumbers(ref) {
  const out = new Set();
  const walk = (v) => {
    if (typeof v === "number" && Number.isFinite(v)) out.add(String(v));
    else if (typeof v === "string") for (const m of v.match(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g) ?? []) out.add(m.replace(/\s+/g, ""));
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  try { walk(ref); } catch { /* a ref is data */ }
  return [...out];
}

/** Scale a script's op times to a new spoken length (k clamped 0.5-2), first op no later than 800 ms. Shape only. */
export function retime(script, fromMs, toMs, maxK = 2) {
  if (!script?.ops?.length || !(fromMs > 0) || !(toMs > 0)) return script;
  const k = Math.max(0.5, Math.min(maxK, toMs / fromMs));
  // (past 2x — a script board under its long authored line — the starts spread over her line but each stroke is drawn at
  // most 2x slower: a 6x stroke crawls, and W6 refuses one over 6 s)
  const kd = Math.min(k, 2);
  const ops = script.ops.map((o) => ({ ...o, startMs: Math.round(o.startMs * k), endMs: Math.max(Math.round(o.startMs * k) + 120, Math.round(o.startMs * k + (o.endMs - o.startMs) * kd)) }));
  const first = Math.min(...ops.map((o) => o.startMs));
  const shift = first > 800 ? first - 800 : 0;
  const shifted = shift ? ops.map((o) => ({ ...o, startMs: o.startMs - shift, endMs: o.endMs - shift })) : ops;
  return { ...script, ops: shifted, durationMs: Math.max(...shifted.map((o) => o.endMs)) + 200 };
}

/**
 * A code-drawn round whole cut by diameters becomes N exact sectors when N is a count HER line gives (plan.js
 * sectorsForCutCircles, the W2-F fixer's own shape repair: W8 refuses a circle cut by lines because its parts cannot be
 * checked equal). Shape only, never truth: N must be her number. The template rungs draw a roti this way.
 */
export function withSectors(script, lineText) {
  if (!script?.ops?.length) return script;
  const counts = partitionCounts(String(lineText ?? ""));
  if (!counts.size) return script;
  const ops = sectorsForCutCircles(script.ops, counts, []);
  return ops === script.ops ? script : { ...script, ops };
}
/**
 * round 7 (C1 studio-whiteboard-motion-ops, the day-4 "board that moves"): a whole cut into equal sectors SPLITS — each
 * part slides a little outward along its middle, after the parts are drawn — so "equal parts" is seen happening. Only
 * when the script has no word inside the whole (a label would be left behind), and only through the full gate (the
 * caller gates the split first and keeps the still board when the split is refused: motion never costs a board).
 * reducedMotion players land the parts at once. PURE.
 */
export function withSplit(script) {
  const ops = script?.ops ?? [];
  if (ops.some(isMotionOp)) return script;
  const groups = new Map();
  for (const o of ops) if (o.op === "sector" && Array.isArray(o.c)) { const k = `${o.c[0]},${o.c[1]},${o.r}`; (groups.get(k) ?? groups.set(k, []).get(k)).push(o); }
  const moves = [];
  for (const parts of groups.values()) {
    if (parts.length < 2 || parts.length > 12) continue;
    const { c, r } = parts[0];
    // a word drawn inside the whole would be left where it was: no split for that whole
    if (ops.some((o) => (o.op === "text" || o.op === "label") && Array.isArray(o.at) && Math.hypot(o.at[0] - c[0], o.at[1] - c[1]) < r)) continue;
    const at = Math.max(...parts.map((o) => o.endMs)) + 250;
    const d = Math.max(6, Math.min(16, r * 0.14));
    for (const o of parts) {
      const mid = ((o.fromDeg + o.toDeg) / 2) * Math.PI / 180;   // degrees clockwise from 12 o'clock
      moves.push({ id: `split-${o.id}`.slice(0, 32), op: "move", target: o.id, by: [Math.round(Math.sin(mid) * d * 10) / 10, Math.round(-Math.cos(mid) * d * 10) / 10], startMs: at, endMs: at + 700 });
    }
    // the whole's own outline would be left behind as a ring the parts slide across (seen in the round-7 recording):
    // it fades out as they split, unless a later op points at it
    for (const w of ops) {
      if (w.op !== "circle" || !Array.isArray(w.c) || Math.hypot(w.c[0] - c[0], w.c[1] - c[1]) > 1 || Math.abs((w.r ?? 0) - r) > 1) continue;
      if (ops.some((o) => o.target === w.id)) continue;
      moves.push({ id: `split-out-${w.id}`.slice(0, 32), op: "erase", target: w.id, startMs: at, endMs: at + 700 });
    }
  }
  if (!moves.length) return script;
  const end = Math.max(...moves.map((m) => m.endMs));
  return { ...script, ops: [...ops, ...moves], durationMs: Math.max(Number(script.durationMs) || 0, end + 200) };
}
/** The split board when it passes the gate against her line, else the still one (motion never costs a board). */
function splitOrStill(s, ask, ctx) {
  const sp = withSplit(s);
  if (sp !== s) { const r = regate(sp, ask, ctx); if (r.ok) return r; }
  return regate(s, ask, ctx);
}
/**
 * r12 RCA failure 7 (owner lesson a95d2ff1, board pages 3-5: "those examples were drawn above the previous content"). The
 * client draws EVERY op since the last fresh page under a "continue" script (src/modules/whiteboard/StudioWhiteboard.tsx
 * priorFor/remember). A continue script whose new ops land on those earlier ops (a "?" written over a "4", a staircase
 * across a table) is drawn fresh instead; one that builds beside them, targets them or erases first stays "continue".
 * Boxes are coarse (text by its length and size). PURE.
 */
const TEXT_H = { s: 14, m: 20, l: 28, xl: 36 };
export function opBox(o) {
  const pts = [];
  if (o?.op === "text" && Array.isArray(o.at)) { const h = TEXT_H[o.size] ?? 20, w = String(o.text ?? "").length * h * 0.55; pts.push([o.at[0] - w / 2, o.at[1] - h], [o.at[0] + w / 2, o.at[1] + h * 0.3]); }
  else {
    for (const k of ["from", "to", "at", "c"]) if (Array.isArray(o?.[k])) pts.push(o[k]);
    if (Array.isArray(o?.points)) pts.push(...o.points);
    if (o?.op === "rect" && Array.isArray(o.at)) pts.push([o.at[0] + (Number(o.w) || 0), o.at[1] + (Number(o.h) || 0)]);
    if (o?.op === "circle" && Array.isArray(o.c)) pts.push([o.c[0] - (o.r ?? 0), o.c[1] - (o.r ?? 0)], [o.c[0] + (o.r ?? 0), o.c[1] + (o.r ?? 0)]);
  }
  if (!pts.length) return null;
  const xs = pts.map((p) => Number(p[0])), ys = pts.map((p) => Number(p[1]));
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
const boxesMeet = (a, b) => !!a && !!b && a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
/** "continue" or "fresh" for a script meant to continue the board whose ops (since the last fresh page) are `under`. */
export function boardModeFor(script, under = []) {
  if (script?.mode !== "continue") return "fresh";
  const ops = script.ops ?? [];
  if (!under.length || ops.some((o) => o.op === "erase")) return "continue";
  const earlier = under.filter((o) => o.op !== "erase" && o.op !== "highlight").map(opBox).filter(Boolean);
  const lands = ops.some((o) => o.op !== "highlight" && !o.target && earlier.some((b) => boxesMeet(opBox(o), b)));
  return lands ? "fresh" : "continue";
}

/** Re-gate a candidate script against her real line (and its stage). → { ok, script, gate } */
export function regate(script, ask, ctx) {
  if (!script?.ops?.length) return { ok: false, script: null, gate: null };
  const raw = { ...script, scriptId: ask?.intent?.intentId ?? script.scriptId, line: { lessonId: ask?.line?.lessonId ?? "", ...(ask?.line?.teacherReplySeq != null ? { teacherReplySeq: ask.line.teacherReplySeq } : {}) },
    anchor: "line_audio_start", mode: ask?.mode === "continue" && !ask?.intent?.boardRef ? "continue" : "fresh" };   // (a scripted page is new: director4 S1)
  delete raw.facts;
  let g = gateWhiteboard(raw, ctx);
  // round 4 content: a board refused ONLY because it writes the answer to her question (W9) keeps its picture with that
  // answer written as "?" (the question stays open), re-gated in full. Measured: 4 of 6 boards refused on a local
  // production round3-forge run were W9-only refusals, each leaving the slot empty (2026-10-10).
  for (let k = 0; k < 3 && !g.pass; k++) {
    const failing = g.checks.filter((c) => !c.pass);
    // (W18, her own question's answer, is masked the same way: its detail is the number, written as a reveal of every op)
    // (round 7: a moving board's W19.settled that only repeats those two is masked with them)
    const MASKABLE = (id) => id === "W9.no_reveal" || id === "W18.her_answer_unsaid";
    // (round 7 M2: masking also runs beside a timing miss: W6 is judged against her REAL line later, and a picture asked
    // for before her line exists — Brain's S4 c6 perimeter request — was dropped for a reveal it could have masked)
    const OTHER_OK = (id) => MASKABLE(id) || id === "W6.timing";
    if (!failing.length || !failing.some((c) => MASKABLE(c.id))
      || failing.some((c) => !OTHER_OK(c.id) && !(c.id === "W19.settled" && (c.detail ?? []).every(OTHER_OK)))) break;
    const reveals = failing.filter((c) => MASKABLE(c.id)).flatMap((c) => (c.id === "W9.no_reveal" ? c.detail ?? [] : (c.detail ?? []).flatMap((n) => (g.script ?? raw).ops.map((o) => `${o.id}: ${n} = answer ${n}`))));
    const hits = [];
    const masked = maskReveals(g.script ?? raw, reveals, hits);
    if (!masked) break;
    noteMasked(ask?.intent?.intentId, hits);
    g = gateWhiteboard({ ...masked, facts: undefined }, ctx);
  }
  return g.pass ? { ok: true, script: { ...g.script, facts: g.facts }, gate: g } : { ok: false, script: null, gate: g };
}

/**
 * round 7 (main, director7 S1, the live guard): which value each "?" this lesson's gate wrote stands for, per intent (a
 * paged board's pages are `${intentId}:p${i}`), keyed by the op's text AS MASKED ("? m", a numwork's rows): the drawn board
 * is matched by that text, so a candidate board the gate masked but the stage never drew flags nothing. Bounded.
 */
const maskLog = new Map();
function noteMasked(intentId, hits) {
  if (!hits.length || intentId == null) return;
  const id = String(intentId);
  maskLog.set(id, [...(maskLog.get(id) ?? []), ...hits].slice(-40));
  while (maskLog.size > 300) maskLog.delete(maskLog.keys().next().value);
}
/** The numbers her line STATES that the drawn board writes as "?" (a check's own answer she has not said is not one). */
export function statedAsUnknown(script, lineText, intentId) {
  const id = String(intentId ?? "");
  const log = [...maskLog].filter(([k]) => k === id || k.startsWith(`${id}:`)).flatMap(([, v]) => v);
  if (!log.length || !Array.isArray(script?.ops)) return [];
  const shown = new Set(script.ops.flatMap((o) => (o.op === "text" || o.op === "label") && /\?/.test(String(o.text ?? "")) ? [String(o.text)]
    : o.op === "numwork" && Array.isArray(o.rows) && o.rows.flat().some((c) => String(c) === "?") ? [JSON.stringify(o.rows)] : []));
  const stated = new Set(String(lineText ?? "").match(/\d+(?:\.\d+)?(?:\/\d+)?/g) ?? []);
  return [...new Set(log.filter((h) => shown.has(h.text) && stated.has(String(h.value))).map((h) => String(h.value)))];
}

/**
 * The script with every W9 reveal written as "?": "o7: 12 = answer 12" → that op's token; "o3: marks 3/4 on o2" → the
 * marker dropped; "word: scale" → the word replaced. null when nothing could be masked.
 */
export function maskReveals(script, reveals, log = null) {
  if (!script?.ops?.length || !Array.isArray(reveals) || !reveals.length) return null;
  const esc = (w) => String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let ops = script.ops.map((o) => ({ ...o }));
  let changed = false;
  for (const r of reveals.map(String)) {
    const word = r.match(/^word: (.+)$/);
    if (word) {
      const src = `(^|[^\\p{L}\\p{M}])${esc(word[1])}($|[^\\p{L}\\p{M}])`;
      for (const o of ops) if ((o.op === "text" || o.op === "label") && new RegExp(src, "iu").test(String(o.text))) { o.text = String(o.text).replace(new RegExp(src, "giu"), "$1?$2"); changed = true; }
      continue;
    }
    const mark = r.match(/^([^:]+): marks /);
    if (mark) { const before = ops.length; ops = ops.filter((o) => o.id !== mark[1]); changed ||= ops.length < before; continue; }
    const tok = r.match(/^([^:]+): (\S+) = answer /);
    if (!tok) continue;
    const o = ops.find((x) => x.id === tok[1]);
    if (!o) continue;
    const src = `(^|[^\\d/.])${esc(tok[2])}($|[^\\d/.])`;
    if ((o.op === "text" || o.op === "label") && new RegExp(src).test(String(o.text))) { o.text = String(o.text).replace(new RegExp(src, "g"), "$1?$2"); changed = true; log?.push({ text: o.text, value: tok[2] }); }
    else if (o.op === "numwork" && o.layout === "fraction" && /^\d+\/\d+$/.test(tok[2]) && Array.isArray(o.rows) && String(o.rows?.[0]?.[0]) === tok[2].split("/")[0] && String(o.rows?.[1]?.[0]) === tok[2].split("/")[1]) {
      // a stacked fraction a over b: its top written "?" (the whole stays, so the question is still what she asked)
      o.rows = [["?"], ...o.rows.slice(1)];
      changed = true;
      log?.push({ text: JSON.stringify(o.rows), value: tok[2] });
    }
    else if (o.op === "numwork" && Array.isArray(o.rows)) {
      const before = JSON.stringify(o.rows);
      o.rows = o.rows.map((row) => row.map((c) => (String(c) === tok[2] || new RegExp(src).test(String(c)) ? "?" : c)));
      if (JSON.stringify(o.rows) !== before) { changed = true; log?.push({ text: JSON.stringify(o.rows), value: tok[2] }); }
    }
  }
  return changed ? { ...script, ops } : null;
}

/** The speculative board for this ask, if it landed and passes against her real line. */
/** Why no speculative board was used (telemetry codes only): none | pending | failed | rejected. */
export function specState(ask) {
  const e = specs.get(String(ask?.intent?.intentId ?? ""));
  if (!e) return "none";
  if (!e.result) return "pending";
  if (!e.result.ok || !e.result.script) return "failed";
  return "rejected";
}
export function takeSpec(ask, ctx) {
  const id = String(ask?.intent?.intentId ?? "");
  const own = specs.get(id);
  // this turn's own speculative board first; then (a fresh board only) another board this lesson planned from the same kit
  // text that landed unused in the last minute (measured 2026-10-06: luna lands a speculative board in 3.9-5.7 s, so it is
  // often in for the NEXT explanation line rather than its own)
  const lesson = id.split(":wb:")[0];
  const others = ask?.mode === "continue" ? [] : [...specs.entries()].filter(([k, v]) => k !== id && k.startsWith(`${lesson}:wb:`) && !v.used && v.result?.ok && Date.now() - v.at < SPEC_TTL_MS).map(([, v]) => v).reverse();
  for (const e of [own, ...others]) {
    if (!e?.result?.ok || !e.result.script || e.used) continue;
    const s = retime(e.result.script, speechMsOf(e.contentText), ctx.speechMs);
    const r = regate(s, ask, ctx);
    if (r.ok) { e.used = true; return { ...r, usd: Number(e.result.usd) || 0, reused: e !== own }; }
  }
  return null;
}

/** The code board (the kit's own explain rung), re-timed to her line and gated against it, or null. */
export function codeBoard(ask0, { kit, lessonId, band = "B3" } = {}, ctx0) {
  // round 4 content: every code rung is a whole picture: drawn FRESH (it replaces the board), never laid over the previous
  // board's ops. Measured (owner-5, local production build, 2026-10-10): a flow claims board her "continue" line needed was
  // refused for overlapping the old board's words, and the slot failed while she pointed at the screen.
  const ask = ask0?.mode === "continue" ? { ...ask0, mode: "fresh" } : ask0;
  const ctx = ctx0?.prior?.length ? { ...ctx0, prior: [] } : ctx0;
  try {
    // 0. round 4 content: her line states what is on the screen ("5 barabar parts; 3 shaded", "3 groups, 5 in each"): the
    //    board that draws exactly those claims (claims-board.js), gated against her line like every other board
    const claims = claimsBoard(ask, ctx, { band, lessonId, retime, regate, withSectors, board: WB_BOARD });
    if (claims) return claims;
    if (!kit) return null;
    // 1. the kit's explain rung (code pick from her line's own values, else the item / worked example; library; terms)
    const item = ask?.kit?.item?.id ? (kit.items ?? []).find((i) => i.id === ask.kit.item.id) ?? null : null;
    for (const t of [{ text: ask?.line?.text }, {}]) {
      const x = explainerFor({ lessonId, kit, item, openItem: item, band, ...t });
      if (!x?.params?.script) continue;
      const s = withSectors(retime(x.params.script, Math.max(800, Number(x.params.script.durationMs) || 0), ctx.speechMs), ctx.reply);
      const r = splitOrStill({ ...s, board: { ...WB_BOARD, ...(s.board ?? {}) } }, ask, ctx);
      if (r.ok) return { ...r, template: x.template, by: x.by };
    }
    // 2. the topic's authored catalogue boards (data/studio-catalogue: one per line of its checked explainer, kit-grounded,
    //    strict-shape and lint clean): the first that, re-timed, passes the gate against HER line
    const cat = catalogueEntry(kit.topicId ?? ask?.kit?.topicId);
    // round 2 content: the authored boards are 800 x 500 and 95.8% fail W1 at the phone tray as drawn: made legible first
    for (const b0 of cat?.boards ?? []) {
      const b = { ...b0, script: fitLegible(b0.script) };
      const s = withSectors(retime(b.script, Math.max(800, Number(b.script.durationMs) || 0), ctx.speechMs), ctx.reply);
      const r = splitOrStill(s, ask, ctx);
      if (r.ok) return { ...r, template: `catalogue:${b.line}`, by: "catalogue" };
    }
  } catch { /* the code board is a floor, never a failure */ }
  return null;
}

/** The caller's template rung (the explain rung's script the live board replaces), re-timed and gated, or null. */
export function templateBoard(ask, script, ctx) {
  if (!script?.ops?.length) return null;
  const s = withSectors(retime(script, Math.max(800, Number(script.durationMs) || 0), ctx.speechMs), ctx.reply);
  const r = regate({ ...s, board: { ...WB_BOARD, ...(s.board ?? {}) } }, ask, ctx);
  return r.ok ? r : null;
}
/**
 * round 7 (C1 M3b, step markers bound to her words): a board's labelled steps land on the words that name them. For each
 * text / label op her line names (one of its words of 4+ letters, in order through her line), the estimated onset of that
 * word (its place in the line × the line's length in ms) is when the step should appear; the step's group — the ops drawn
 * since the previous named step (its box, its arrow, then its word) — is DELAYED so its word lands ~250 ms before she says
 * it. Steps are only ever delayed (the board still starts on time: W6), never reordered, and the whole is capped so it
 * ends with her line. → { script, anchored: n } (n = steps placed on her words; 0 → the script unchanged). PURE.
 */
export function anchorSteps(script, lineText, speechMs) {
  const ops = script?.ops ?? [];
  const line = String(lineText ?? "").toLowerCase();
  if (!ops.length || !line || !(speechMs > 0)) return { script, anchored: 0 };
  const order = ops.map((o, i) => [o, i]).sort((a, b) => a[0].startMs - b[0].startMs || a[1] - b[1]).map(([, i]) => i);
  const words = (t) => (String(t).toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) ?? []);
  let from = 0;
  const marks = [];   // [position in `order`, onset ms]
  order.forEach((i, k) => {
    const o = ops[i];
    if (o.op !== "text" && o.op !== "label") return;
    const ws = words(o.text);
    if (!ws.length) return;
    let at = -1;
    for (const w of ws) { const j = line.indexOf(w, from); if (j >= 0 && (at < 0 || j < at)) at = j; }
    if (at < 0) return;
    from = at + 1;
    marks.push([k, Math.round((at / line.length) * speechMs)]);
  });
  if (marks.length < 2) return { script, anchored: 0 };
  const shift = new Array(order.length).fill(0);
  let d = 0, prev = -1;
  for (const [k, onset] of marks) {
    const want = onset - 250 - ops[order[k]].startMs;
    if (want > d) d = want;
    for (let q = prev + 1; q <= k; q++) shift[q] = d;
    prev = k;
  }
  for (let q = prev + 1; q < order.length; q++) shift[q] = d;
  // (the board still starts at once: in the first step's group only its word waits for her; what is drawn before it — the
  // first box — keeps a start by 1.2 s, W6)
  const firstStart = ops[order[0]].startMs;
  for (let q = 0; q < marks[0][0]; q++) shift[q] = Math.min(shift[q], Math.max(0, 1200 - firstStart));
  // never past her line: the delays are scaled down until the board ends within it (+1.5 s)
  const lastEnd = (f) => Math.max(...order.map((i, k) => ops[i].endMs + shift[k] * f));
  let f = 1;
  while (f > 0 && lastEnd(f) > speechMs + 1500) f = Math.round((f - 0.1) * 10) / 10;
  // (already in step — every named step drawn no earlier than her word — the board is unchanged, its steps still counted)
  if (!d) return { script, anchored: marks.length, moved: 0 };
  if (f <= 0) return { script, anchored: 0 };
  const out = ops.map((o) => ({ ...o }));
  order.forEach((i, k) => { const dd = Math.round(shift[k] * f); out[i].startMs += dd; out[i].endMs += dd; });
  return { script: { ...script, ops: out, durationMs: Math.max(script.durationMs ?? 0, ...out.map((o) => o.endMs)) + 200 }, anchored: marks.length, moved: marks.length };
}

/** A template shown as the LAST rung (the line plan failed): re-timed to her line so it draws while she speaks (W6). */
export function retimeToLine(script, lineText) {
  if (!script?.ops?.length) return script;
  return withSectors(retime(script, Math.max(800, Number(script.durationMs) || 0), speechMsOf(String(lineText ?? ""))), redactLine(String(lineText ?? "")));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const settle = (p) => p.then((v) => ({ done: true, v }), () => ({ done: true, v: null }));

/**
 * The board for an ask, by the ladder above. Same result shape as plan.js planWhiteboard, plus `source` ("spec" | "line" |
 * "code") and `syncMs` (ask → board). Never throws.
 * @param {any} ask @param {{ kit?: any, prev?: any, redact?: string[], budgetMs?: number, planWhiteboard: Function, lessonId?: string }} o
 */
export async function plan(ask, o) {
  const t0 = Date.now();
  const startLine = () => settle(Promise.resolve().then(() => o.planWhiteboard(ask, { kit: o.kit, prev: o.prev, redact: o.redact, budgetMs: o.budgetMs, avoid: o.avoid, seen: o.seen })));
  if (!boardSyncOn()) return (await startLine()).v ?? { ok: false, script: null, usd: 0, why: "planner_error" };
  const prior = ask?.mode === "continue" && !ask?.intent?.boardRef ? (o.prev?.ops ?? []).filter((x) => x.op !== "erase") : [];
  const ctx = gateCtxFor(ask, { kit: o.kit, redact: o.redact, prior });
  const tag = (r, source, extra = {}) => ({ ok: true, script: r.script, gate: r.gate, usd: extra.usd ?? 0, ms: Date.now() - t0, source, syncMs: Date.now() - t0, ...extra });
  // round 5 (stream 2, RCA-1): a ready-made board (speculative, code, template) is drawn only when it shows what the child
  // asked for and is not the page already on the board; the line plan is told the request (plan.js) and is held to the same
  // "never the same page again"
  const request = ask?.intent?.request ?? null;
  const fits = (r) => !!r?.script && answersRequest(r.script, request) && !shownBefore(r.script, { avoid: o.avoid, seen: o.seen });
  const takeSpecFit = (a, c) => { const r = takeSpec(a, c); return r && fits(r) ? r : null; };
  // 0. round 2 content, board-first: the board chosen at kernel time (its facts were in her line's content), re-gated on her
  // real line with the full gate (the seam takes it synchronously first; this is the same rung for any other caller)
  const first = takePreselected(ask, ctx, t0);
  if (first) return first;
  // 1. the speculative board, already in: no line plan is paid for
  const early = takeSpecFit(ask, ctx);
  if (early) return tag(early, "spec", { usd: early.usd });
  const lineP = startLine();
  // the code board is computed now (pure, ~ms) so the deadline never waits on it
  // round 5: a number line the child asked for, with their numbers, is drawn by code (request.js numberLineBoard), gated
  // like any board; it is the code rung for that ask (the kit's own board never answers "number line pe 1/4 dikhao")
  // ... and a clock asked for ("ghadi draw karo") is drawn by code too (request.js clockBoard)
  // QA pass 12 D35 (prod b8fb4ee2, TEST f10fcd57: "number line pe dikhao" named no numbers, so no code line; the line plan
  // failed ~1 in 2 and the slot went "failed" under her "… dikhaiye"): with none asked, the numbers HER line says are drawn
  // (never the answer her own question asks for, when her line states it: TEST 1695e941 drew 0 … 160, 160 the answer)
  const lineNumbers = (String(ask?.line?.text ?? "").match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g) ?? []).filter((x, i, a) => a.indexOf(x) === i && !(ctx.answers ?? []).includes(x)).slice(0, 4);
  const nlRequest = request?.kind === "number_line" && !request.said?.length && lineNumbers.length ? { ...request, said: lineNumbers } : request;
  const nl0 = request?.kind === "number_line" ? numberLineBoard(nlRequest, { scriptId: String(ask?.intent?.intentId ?? "nl"), lessonId: ask?.line?.lessonId ?? "", spanMs: ctx.speechMs })
    : request?.subject ? clockBoard(request, { scriptId: String(ask?.intent?.intentId ?? "clock"), lessonId: ask?.line?.lessonId ?? "", spanMs: ctx.speechMs }) : null;
  const nl = nl0 ? regate(retime(nl0, nl0.durationMs, ctx.speechMs), ask, ctx) : null;
  const code0 = nl?.ok ? { ...nl, template: request.kind === "number_line" ? "number_line" : "clock", by: "request" } : codeBoard(ask, { kit: o.kit, lessonId: ask?.line?.lessonId, band: ctx.band }, ctx);
  if (nl0 && !nl?.ok) console.info(`[studio] ${request?.kind === "number_line" ? "number line" : "clock"} refused ${(nl?.gate?.checks ?? []).filter((c) => !c.pass).map((c) => c.id).join(",")}`);
  const code = fits(code0) ? code0 : null;
  // 2. until the sync deadline: the first of the line plan (if it passes) or the speculative board (if it lands and passes)
  // ship5 fixer (experience B1, V3.3 "a child's request is answered on stage within 3 s p90"): when the CHILD asked for
  // the board and a code board already passes against her line, the line plan gets a short head start only
  const deadlineAt = t0 + (ask?.requested && code ? Math.min(BOARD_SYNC_MS(), REQUESTED_SYNC_MS) : BOARD_SYNC_MS());
  // round 7 (C1 studio-board-timing): with a code board that already passes, the board is on the stage by the deadline at
  // the latest (the ladder takes the first of line / spec / code); the seam tells the client so her first clause can wait
  // for a board milliseconds away. Without one, no promise (null).
  try { o?.onDeadline?.(code ? deadlineAt : null, code); } catch { /* telemetry never breaks the ladder */ }
  const specE = specs.get(String(ask?.intent?.intentId ?? ""));
  let line = null;
  for (;;) {
    const left = deadlineAt - Date.now();
    if (left <= 0) break;
    const waits = [lineP.then((x) => ({ line: x })), sleep(left).then(() => ({ timeout: true }))];
    if (specE && !specE.result) waits.push(specE.promise.then(() => ({ spec: true })));
    const r = await Promise.race(waits);
    if (r.line) { line = r.line.v; if (line?.ok && line.script && !shownBefore(line.script, { avoid: o.avoid, seen: o.seen })) return { ...line, source: "line", syncMs: Date.now() - t0, specState: specState(ask) }; }
    if (r.spec || r.line) { const sp = takeSpecFit(ask, ctx); if (sp) { lineSpend(lineP, o); return tag(sp, "spec", { usd: sp.usd + (Number(line?.usd) || 0) }); } }
    if (r.timeout) break;
    if (r.line && (!specE || specE.result)) break;      // the line failed and nothing else is coming before the deadline
  }
  // 3. at the deadline (or once nothing better can come): a speculative board that passes, else the code board
  const spec3 = takeSpecFit(ask, ctx);
  if (spec3) { lineSpend(lineP, o); return tag(spec3, "spec", { usd: spec3.usd }); }
  if (code) { if (!line) lineSpend(lineP, o); return tag(code, "code", { template: code.template, by: code.by, usd: Number(line?.usd) || 0, specState: specState(ask) }); }
  // the Director's own template rung this board replaces (the caller's fallback), re-timed to her line, when it passes
  const tpl0 = templateBoard(ask, o.fallbackScript, ctx);
  const tpl = fits(tpl0) ? tpl0 : null;
  if (tpl) { if (!line) lineSpend(lineP, o); return tag(tpl, "template", { usd: Number(line?.usd) || 0, specState: specState(ask) }); }
  // 4. nothing on time: the line planner's own result whenever it lands (pre-ship5 behaviour), then a late spec board
  const fin = line ?? (await lineP).v;
  if (fin?.ok && fin.script && !shownBefore(fin.script, { avoid: o.avoid, seen: o.seen })) return { ...fin, source: "line", syncMs: Date.now() - t0, specState: specState(ask) };
  if (specE && !specE.result) await Promise.race([specE.promise, sleep(Math.max(0, (o.budgetMs ?? 7000) - (Date.now() - t0)))]);
  const spec4 = takeSpecFit(ask, ctx);
  if (spec4) return tag(spec4, "spec", { usd: spec4.usd + (Number(fin?.usd) || 0) });
  // an EXAMPLE asked and no worked page came (the line plan failed or ran out of time): the lesson's own ready-made page,
  // when it is not a page already shown, beats an empty board (round 5 battery iter9: c1 / c6 "ek example do" got none)
  if (request?.kind === "example") {
    const loose = [code0, tpl0].find((r) => r?.script && r.ok !== false && !shownBefore(r.script, { avoid: o.avoid, seen: o.seen }));
    if (loose) return tag(loose, loose === code0 ? "code" : "template", { usd: Number(fin?.usd) || 0, specState: specState(ask), loose: true });
  }
  return { ...(fin ?? { ok: false, script: null, usd: 0, why: "planner_error" }), source: "none", syncMs: Date.now() - t0 };
}
/** A line plan that lost the race still costs: its spend is reported when it lands (the breaker and the caps count it). */
function lineSpend(lineP, o) { lineP.then(({ v }) => { const usd = Number(v?.usd) || 0; if (usd > 0) try { o.onLateSpend?.(usd); } catch { /* accounting never breaks a lesson */ } }); }
export { numbersIn };
