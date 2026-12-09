// explainer@1 / diagram templates (W2-B #2, #3): rungs 4-5 of the Studio fallback ladder (LIVE-STUDIO §3.12). A
// template call is DATA (which template, a few numbers, a few short labels); this file turns it into a timed
// WhiteboardScript (shared/studio.ts) drawn by our renderer (src/modules/whiteboard/**). Every number, position, part
// count, carry and label box is computed HERE, never by a model (explainer-dsl's rule: "geometry/arithmetic computed in
// code, never by the LLM"), and labels are drawn by code on top (never baked into a picture).
//
//   maths:    fraction-parts@1, fraction-of@1 (round 4 content: "half ka half", a/b of c/d as an area model), combine-count@1, number-line-hop@1, column-op@1, place-value@1, equal-groups@1
//   diagrams: flow@1, cycle@1, compare@1, parts@1, label@1 (a vetted sketch: plant, flower, leaf, insect)
//   geometry and data (W2-B fixer): angle@1, shape@1 (polygons, circle; two congruent copies), symmetry@1, area-grid@1
//     (unit squares / a scaled rectangle, area or perimeter), bar-chart@1
//
// expand(call, { band, lessonId, scriptId }) → { ok, script, facts, errors }: the script is normalised STRICTLY and
// linted (shared/whiteboard.js lintScript: inside the board, no overlapping text), so a template that cannot lay out
// its data fails here, before a child sees it, and the ladder steps down.
import { normalizeScript, lintScript, textBox, textProblem, settledScript, opGeometry, braceLabelAt, ROLE, MEANING_ROLES, seeded } from "../../../shared/whiteboard.js";
import { placeNamed } from "./places.js";
import { statesKeyAnyLang } from "./states-key.js";

const round1 = (v) => Math.round(v * 10) / 10;

export const BOARD = { w: 400, h: 300 };
export const TEMPLATES = ["fraction-parts@1", "fraction-line@1", "fraction-of@1", "combine-count@1", "number-line-hop@1", "column-op@1", "place-value@1", "equal-groups@1",
  "flow@1", "cycle@1", "compare@1", "parts@1", "label@1", "angle@1", "shape@1", "symmetry@1", "area-grid@1", "bar-chart@1", "timeline@1", "table@1", "measured@1"];
/** The StudioFacts kind each template is (what the Brain reads as "what is on screen"). */
export const KIND_OF = { "flow@1": "diagram", "cycle@1": "diagram", "compare@1": "diagram", "parts@1": "diagram", "label@1": "diagram",
  "angle@1": "diagram", "shape@1": "diagram", "symmetry@1": "diagram", "bar-chart@1": "diagram", "lines@1": "diagram", "fraction-bars@1": "diagram", "wholes@1": "diagram", "unrolled@1": "diagram", "timeline@1": "diagram", "table@1": "diagram", "measured@1": "diagram", "places@1": "diagram", "number-line-zoom@1": "diagram", "number-line-scale@1": "diagram", "fraction-line@1": "diagram" };
export const SKETCHES = ["plant", "flower", "leaf", "insect", "circuit", "cellPlant", "cellAnimal", "atom"];

/** Pace by band: a younger child gets slower strokes and longer gaps (B1/B2 ≈ 1.35x). */
const PACE = { B1: 1.4, B2: 1.3, B3: 1.0, B4: 0.9 };

const isInt = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
/** A template label: ≤ 32 chars (it may be written as two lines of ≤ 24: writeFit), and no markup / sentence shape. */
export const LABEL_MAX = 32;
const fitsLabel = (t) => typeof t === "string" && [...t.trim()].length <= LABEL_MAX
  && (!textProblem(t) || (textProblem(t) === "too_long" && t.trim().split(/\s+/).length >= 2 && !textProblem(t.slice(0, 24).trim())));

/** A timeline builder: ops appended in order, each starting after the previous (or `with` it). */
function timeline(pace) {
  const ops = [];
  let t = 0, last = 0, n = 0;
  return {
    ops,
    /** draw for `ms` (scaled by the band's pace); `gap` ms after the previous op ends; `with` starts with the previous one. */
    add(op, ms, { gap = 180, with: together = false } = {}) {
      const dur = Math.round(ms * pace);
      const start = together ? last : t + Math.round(gap * pace);
      const id = op.id ?? `o${++n}`;
      ops.push({ ...op, id, startMs: start, endMs: start + dur });
      last = start;
      t = Math.max(t, start + dur);
      return id;
    },
    pause(ms) { t += Math.round(ms * pace); },
    get t() { return t; },
  };
}

function script(call, ops, durationMs, facts, { lessonId = "", scriptId, ground = "chalk" } = {}) {
  return { v: 1, scriptId: scriptId ?? `x-${call.template}`, line: { lessonId }, anchor: "line_audio_start",
    board: { ...BOARD, ground }, mode: "fresh", durationMs: durationMs + 400, ops, facts };
}

/** A label that fits a slot `maxW` wide: size m, else s, else null (the template fails rather than overflow). */
function sizeFor(text, maxW) {
  if (textBox(text, "m").w <= maxW) return "m";
  if (textBox(text, "s").w <= maxW) return "s";
  return null;
}

/**
 * Write a label centred at (x, y) within `maxW`: one line at m or s, else split at the space nearest the middle into two
 * lines at s. Returns the op ids, or null when it cannot fit (the template then fails rather than overflow).
 */
/** How writeFit lays `text` out: [{ text, dy, size }] (one line, or two at ±dy), or null. */
function fitPlan(text, maxW, size) {
  // `size: "s"` keeps a group of labels at one size (a column of a table never mixes sizes)
  const one = [...text].length > 24 ? null : size === "s" ? (textBox(text, "s").w <= maxW ? "s" : null) : sizeFor(text, maxW);
  if (one) return [{ text, dy: 0, size: one }];
  const words = text.split(/\s+/);
  if (words.length < 2) return null;
  let best = null;
  for (let k = 1; k < words.length; k++) {
    const a = words.slice(0, k).join(" "), b = words.slice(k).join(" ");
    const w = Math.max(textBox(a, "s").w, textBox(b, "s").w);
    if (w <= maxW && (!best || w < best.w)) best = { a, b, w };
  }
  if (!best) return null;
  // (a line with a stacked fraction is taller: the two lines move apart to hold it)
  const half = Math.max(12, ...[best.a, best.b].map((t) => textBox(t, "s").h / 2 + 1));
  return [{ text: best.a, dy: -half, size: "s" }, { text: best.b, dy: half, size: "s" }];
}
/** The vertical extent of a fitPlan written at y: { top, bottom } (board units). */
function fitExtent(plan, y) {
  const bs = plan.map((l) => textBox(l.text, l.size, [0, y + l.dy]));
  return { top: Math.min(...bs.map((b) => b.y)), bottom: Math.max(...bs.map((b) => b.y + b.h)) };
}
function writeFit(tl, text, x, y, maxW, opts = {}, { id, ms = 500, gap = 40, ink, size, role } = {}) {
  const plan = fitPlan(text, maxW, size);
  if (!plan) return null;
  if (plan.length === 1) return [tl.add({ ...(id ? { id } : {}), op: "text", at: [x, y], text, size: plan[0].size, ...(ink ? { ink } : {}), ...(role ? { role } : {}) }, ms, { gap, ...opts })];
  return [
    tl.add({ ...(id ? { id } : {}), op: "text", at: [x, y + plan[0].dy], text: plan[0].text, size: "s", ...(ink ? { ink } : {}), ...(role ? { role } : {}) }, ms * 0.6, { gap, ...opts }),
    tl.add({ op: "text", at: [x, y + plan[1].dy], text: plan[1].text, size: "s", ...(ink ? { ink } : {}), ...(role ? { role } : {}) }, ms * 0.6, { gap: 0 }),
  ];
}

// ───────────────────────────── round 8: the board grammar (roles, brace, mix-up, relation, legend) ─────────────────────────────

/** The lowest point drawn so far (board units) — and, given a span [xa, xb], only of what lies over it. */
function bottomOf(ops, xa = -Infinity, xb = Infinity) {
  const byId = new Map(ops.map((o) => [o.id, o]));
  let y = 0;
  for (const o of ops) {
    if (o.op === "erase" || o.op === "highlight" || ["move", "rotate", "scale", "follow", "sweep", "morph"].includes(o.op)) continue;
    let b; try { b = opGeometry(o, byId).box; } catch { continue; }
    if (o.op === "brace" && o.label) { const lb = textBox(o.label, o.size ?? "m", braceLabelAt(o, o.label, o.size ?? "m")); b = { x: Math.min(b.x, lb.x), y: Math.min(b.y, lb.y), w: Math.max(b.x + b.w, lb.x + lb.w) - Math.min(b.x, lb.x), h: Math.max(b.y + b.h, lb.y + lb.h) - Math.min(b.y, lb.y) }; }
    if (b.x > xb || b.x + b.w < xa) continue;
    y = Math.max(y, b.y + b.h);
  }
  return y;
}
const RAT = (t) => { const m = /^\s*(\d+)\s*(?:\/\s*(\d+))?\s*$/.exec(String(t ?? "")); return m && (m[2] == null || Number(m[2]) > 0) ? Number(m[1]) / Number(m[2] ?? 1) : null; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** A value as the key a gate compares (a whole number, or a fraction in lowest terms). */
const keyOf = (num, den = 1) => { const g = gcd(num, den) || 1; return den / g === 1 ? String(num / g) : `${num / g}/${den / g}`; };

/** The words a template writes of its own (legend rows): the live gate's W5 takes them as template words. */
const LEGEND = {
  en: { focus: "this part", slot: "your answer", answer: "the answer", mixup: "easy to mix up" },
  hi: { focus: "yeh hissa", slot: "tumhara jawab", answer: "jawab", mixup: "yahan galti hoti hai" },
};
/** A template's own focus row (a shaded part). */
const FOCUS_ROW = { en: "shaded part", hi: "rangin hissa" };
export const BOARD_WORDS = Object.freeze([...new Set([...Object.values(LEGEND).flatMap((l) => Object.values(l)), ...Object.values(FOCUS_ROW)].flatMap((t) => t.split(/\s+/)))]);
/** round d41: number-line-scale@1's span label by default — its count of spaces, "6 khaane" / "6 spaces" (one, many). */
const SPAN_WORD = { hi: ["khaana", "khaane"], en: ["space", "spaces"] };
/**
 * round d41: the words that COUNT a span's spaces — the one list the span label's reader (spanLabelTrue) and the template's own
 * words (ownWordsOf) both use. A number before one of them is the count of spaces; any other number is the length. After the
 * stop, S4 Q5 (main M13): c4-ch04-t02 counts the same spaces as jumps, "6 chhalaang".
 */
export const SPAN_COUNT_WORDS = Object.freeze([...SPAN_WORD.hi, "khaanon", "chhalaang", "chhalaangein", "chhalaangon", ...SPAN_WORD.en, "gap", "gaps", "jump", "jumps"]);
/**
 * round d41 (ST review B2): the words a template writes of its own for THIS call only — a scale with a span writes, or is
 * labelled with, its count of spaces — so a gate takes them as the template's words on that board, never on every board as
 * BOARD_WORDS. A ref ({ template, params }) or a call. → [] for anything else.
 */
export function ownWordsOf(ref) {
  const p = { ...(ref ?? {}), ...(ref?.params && typeof ref.params === "object" ? ref.params : {}) };
  if (ref?.template === "number-line-scale@1" && Array.isArray(p.spans) && p.spans.some((sp) => sp && typeof sp === "object")) return [...SPAN_COUNT_WORDS];
  return [];
}
/** The board's language: "hi" and "hinglish" write Hinglish (as every template's own words do), anything else English. */
const langOf = (c) => (c.lang === "hi" || c.lang === "hinglish" ? "hi" : "en");

/**
 * round 8 (board grammar item 5): a `mixup` marker — the beat's easy-to-mix-up, in ≤ 32 characters — as a dashed bracket
 * under the span [xa, xb] at y, its words under it, both in the mixup role. Its words never state the open card's key
 * (statesKeyAnyLang over the template's own asked values and the caller's keys). → { bottom } or { error }.
 */
function mixupMarker(tl, c, xa, xb, y, keys) {
  const t = String(c.mixup ?? "").trim();
  if (!t || [...t].length > 32 || !fitsLabel(t) || (textProblem(t) && textProblem(t) !== "too_long") || /\?/.test(t)) return { error: "mixup" };
  if (statesKeyAnyLang(t, [...keys, ...(Array.isArray(c._keys) ? c._keys : [])])) return { error: "mixup_states_key" };
  tl.add({ id: "mix", op: "stroke", points: [[round1(xa), round1(y)], [round1(xa), round1(y + 9)], [round1(xb), round1(y + 9)], [round1(xb), round1(y)]], role: ROLE.mixup, weight: 2 }, 400, { gap: 300 });
  const ids = writeFit(tl, t, round1(Math.min(400 - 60, Math.max(60, (xa + xb) / 2))), round1(y + 34), 380, {}, { id: "mixw", role: ROLE.mixup, size: "s", gap: 60 });
  if (!ids) return { error: "mixup_too_wide" };
  return { bottom: bottomOf(tl.ops) };
}

/**
 * round 8 (board grammar item 6): a `relation` { lhs, op, rhs } between the board's OWN fractions, written under the
 * figure with the asked term as a slot: op "×" | "+" writes "lhs = ? op rhs" (how many rhs make lhs: the "?" is that
 * count / that part); op "=" | "<" | ">" writes "lhs op rhs" with lhs or rhs "?" (the slot). Every number must be one the
 * board shows (`shown`, as values), and the relation must be TRUE. `focus`: the value the board names, written in focus.
 * → { bottom, keys } or { error }.
 */
function relationLine(tl, c, shown, y, focus = null) {
  const r = c.relation;
  if (!r || typeof r !== "object") return { error: "relation" };
  const op = { x: "×", "*": "×", "×": "×", "+": "+", "=": "=", "<": "<", ">": ">" }[String(r.op ?? "").trim()];
  const L = String(r.lhs ?? "").trim(), R = String(r.rhs ?? "").trim();
  if (!op || !L || !R) return { error: "relation" };
  const lv = L === "?" ? null : RAT(L), rv = R === "?" ? null : RAT(R);
  if ((L !== "?" && lv == null) || (R !== "?" && rv == null)) return { error: "relation_value" };
  const near = (v) => [...shown].some((s) => Math.abs(s - v) < 1e-9);
  if ((lv != null && !near(lv)) || (rv != null && !near(rv))) return { error: "relation_not_board" };
  let pieces, key;
  if (op === "×" || op === "+") {
    if (lv == null || rv == null) return { error: "relation_slot" };
    if (op === "×") { const k = lv / rv; if (!(Number.isInteger(Math.round(k * 1e9) / 1e9) && k >= 1 && k <= 12)) return { error: "relation_false" }; key = String(Math.round(k)); }
    else { const k = lv - rv; if (!(k > 1e-9)) return { error: "relation_false" }; const fr = (t) => (/\//.test(t) ? t.split("/").map(Number) : [Number(t), 1]); const [a, b] = fr(L), [p, q] = fr(R); key = keyOf(a * q - p * b, b * q); }
    pieces = [[L, lv], ["=", null], ["?", null], [op, null], [R, rv]];
  } else {
    // (exactly one side asked: the relation is the board's question, its slot the asked term)
    if ((lv == null) === (rv == null)) return { error: "relation_slot" };
    key = lv == null ? (op === "=" ? R : null) : rv == null ? (op === "=" ? L : null) : null;
    pieces = [[L, lv], [op, null], [R, rv]];
  }
  const gap = 12, ws = pieces.map(([t]) => textBox(t, "m").w + (t === "?" ? 10 : 0));
  const total = ws.reduce((a, b) => a + b, 0) + gap * (pieces.length - 1);
  if (total > 380) return { error: "relation_too_wide" };
  const h = Math.max(...pieces.map(([t]) => textBox(t, "m").h)) / 2;
  const yc = round1(y + h + 6);
  let x = 200 - total / 2;
  pieces.forEach(([t, v], i) => {
    const role = t === "?" ? ROLE.slot : v != null && focus != null && Math.abs(v - focus) < 1e-9 ? ROLE.focus : undefined;
    tl.add({ ...(i === 0 ? { id: "rel" } : {}), op: "text", at: [round1(x + ws[i] / 2), yc], text: t, size: "m", ...(role ? { role } : {}) }, 260, { gap: i ? 60 : 300 });
    x += ws[i] + gap;
  });
  return { bottom: bottomOf(tl.ops), keys: key ? [key] : [] };
}

/** The board's mix-up marker and relation, under the figure (y from the lowest point drawn), and their asked values. */
function grammarBelow(tl, c, { span = [40, 360], shown = new Set(), focus = null, keys = [] } = {}) {
  const out = { keys: [...keys] };
  // the relation's own asked value is a key the mix-up must not state, so the relation is checked first
  let rel = null;
  if (c.relation != null) {
    const probe = timeline(1);
    rel = relationLine(probe, c, shown, 0, focus);
    if (rel.error) return rel;
    out.keys.push(...rel.keys);
  }
  if (c.mixup != null) {
    const m = mixupMarker(tl, c, span[0], span[1], bottomOf(tl.ops, span[0], span[1]) + 10, out.keys);
    if (m.error) return m;
  }
  if (rel) { const r = relationLine(tl, c, shown, bottomOf(tl.ops) + 4, focus); if (r.error) return r; }
  return out;
}

// ───────────────────────────── maths ─────────────────────────────

function fractionParts(c, tl) {
  const { parts, shade } = c;
  if (!isInt(parts, 2, 12) || !isInt(shade, 0, parts)) return { error: "fraction_range" };
  const whole = c.whole === "bar" ? "bar" : c.whole === "roti" ? "roti" : "circle";
  const facts = { whole, parts, shaded: shade, fraction: `${shade}/${parts}` };
  // round 8 (board grammar): the shaded parts are the focus (an outline plus a tint), the cuts between unshaded parts muted
  const named = shade > 0 && !c.hideResult;
  let span;
  if (whole === "bar") {
    // (round 8: the shaded group is NAMED by a brace over it, its fraction stacked at the apex — room above the bar for it)
    const x0 = 40, y0 = named ? 92 : 70, W = 320, H = 70, pw = W / parts;
    tl.add({ op: "rect", at: [x0, y0], w: W, h: H, weight: 2 }, 900);
    for (let i = 1; i < parts; i++) tl.add({ op: "line", from: [round1(x0 + i * pw), y0], to: [round1(x0 + i * pw), y0 + H], weight: 1, ...(i > shade ? { role: ROLE.muted } : {}) }, 260, { gap: 60 });
    for (let i = 0; i < shade; i++) tl.add({ id: `s${i}`, op: "rect", at: [round1(x0 + i * pw + 3), y0 + 3], w: round1(pw - 6), h: H - 6, fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, 380, { gap: 120 });
    // the parts count under the bar, then the fraction
    // (director11 S3: the board's own words follow the lesson's Hindi mode — "2 equal parts" stayed English over Hindi lines)
    // (to-brain 052 close: by langOf — a lesson's style.lang is "hinglish", "hi" or "en" (brain/propose.js STUDIO_LANG): a Hinglish
    // lesson's board printed "6 equal parts", staged c6-maths-ch07-t03 s1 c1)
    tl.add({ op: "text", at: [200, y0 + H + 30], text: langOf(c) === "hi" ? `${parts} barabar hisse` : `${parts} equal parts`, size: "s", ink: "soft", role: ROLE.muted }, 500);
    // round 4 content: nothing shaded writes no fraction ("0/5" is a number her line never said: W4)
    // (director11 S2: hideResult — a second view of a card that asks this fraction — writes none: the shading is the given)
    if (named) tl.add({ id: "frac", op: "brace", from: [x0 + 3, y0 - 6], to: [round1(x0 + shade * pw - 3), y0 - 6], side: "up", label: `${shade}/${parts}`, size: "m", role: ROLE.focus, weight: 2 }, 800, { gap: 300 });
    span = [x0, x0 + W];
  } else {
    const cx = 130, cy = 150, r = 95;
    tl.add({ op: "circle", c: [cx, cy], r, weight: 2, ...(whole === "roti" ? { fill: "soft" } : {}) }, 900);
    for (let i = 0; i < parts; i++) {
      const a = (i * 360) / parts;
      tl.add({ op: "line", from: [cx, cy], to: [cx + r * Math.sin((a * Math.PI) / 180), cy - r * Math.cos((a * Math.PI) / 180)], weight: 1 }, 220, { gap: 50 });
    }
    for (let i = 0; i < shade; i++) tl.add({ id: `s${i}`, op: "sector", c: [cx, cy], r: r - 2, fromDeg: (i * 360) / parts, toDeg: ((i + 1) * 360) / parts, fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, 380, { gap: 120 });
    if (named) tl.add({ id: "frac", op: "numwork", at: [296, 120], layout: "fraction", rows: [[String(shade)], [String(parts)]], ink: "accent", weight: 2, role: ROLE.focus }, 800, { gap: 300 });
    if (named) tl.add({ op: "highlight", target: "frac", style: "circle", ink: "mark" }, 600, { gap: 300 });
    span = [cx - r, cx + r];
  }
  // (director12 S4: nor does its facts row — "fraction 0/4" under an unshaded bar is a number no board writes)
  if (c.hideResult || shade === 0) delete facts.fraction;
  // round 8: the asked value (a hidden fraction) is a key the mix-up never states; the relation uses the board's own parts
  const g = grammarBelow(tl, c, { span, shown: new Set([1, 1 / parts, shade / parts].filter((v) => v > 0)), focus: named ? shade / parts : null, keys: c.hideResult && shade > 0 ? [keyOf(shade, parts)] : [] });
  if (g.error) return g;
  return { facts: { ...facts, ...(c.mixup ? { mixup: String(c.mixup).slice(0, 40) } : {}) }, counts: { parts, shaded: shade }, legend: { focus: FOCUS_ROW[langOf(c)] } };
}

/**
 * round 7 (main, director3 judgement 2026-11-05): a fraction ON THE NUMBER LINE (c5 "fractions on a line": she says
 * "nishaan" and "gap", so a shaded roti contradicts her). 0 to `wholes` (1-3), each whole split into `den` equal gaps
 * (ticks at every 1/den, only the whole numbers written). Three uses, by what the item asks:
 *   show    (the worked example / an explanation) a dot hops gap by gap from 0 and lands on target a/den, which is written
 *   mark k  (the item names a mark and asks its fraction) that mark is ringed and marked "?": its fraction is never written
 *   target  (the item names a/den and asks where it goes) a/den is written above the line, no point is drawn
 */
/**
 * director8 S3′ (a picture asked for while the card's own board is up): the SAME fractions as equal wholes, one bar each,
 * stacked so their pieces compare by eye. `bars` [{ parts 1-12, shade 0-parts, label? }] (1-3): the label is the bar's
 * fraction ("1/3"), or "?" for the value the card asks (drawn unshaded: the view never answers). → counts.wholes.
 */
function fractionBars(c, tl) {
  const bars = Array.isArray(c.bars) ? c.bars : [];
  if (bars.length < 1 || bars.length > 3) return { error: "fraction_bars_count" };
  for (const b of bars) {
    if (!isInt(b?.parts, 1, 12) || !isInt(b?.shade, 0, b.parts)) return { error: "fraction_bars_range" };
    const label = b.label == null ? `${b.shade}/${b.parts}` : String(b.label);
    // (Learning's D11: an UNNAMED bar — label "" — writes no name at all: a compare card "2/3 ya 3/10?" poses its bars
    // without "?" over a fraction the prompt states and without naming them, which would shade, and so answer, the card)
    if (label === "") continue;
    if (label !== "?" && (!fitsLabel(label) || textProblem(label))) return { error: "fraction_bars_label" };
    // (a "?" bar may be shaded: the shading is the given and its NAME the question — a shade-grid card's second view)
    if (label !== "?") { const m = /^(\d+)\s*\/\s*(\d+)$/.exec(label); if (!m || Number(m[1]) * b.parts !== b.shade * Number(m[2])) return { error: `fraction_bars_label_value:${label}` }; }
  }
  // (round 8: a mix-up or a relation under the bars moves them up so the figure and its grammar share the board)
  const extra = c.mixup != null || c.relation != null;
  const x0 = 30, W = 270, H = 46, gapY = 30, top = extra ? 34 : Math.round((BOARD.h - (bars.length * H + (bars.length - 1) * gapY)) / 2);
  const wholes = [];
  bars.forEach((b, k) => {
    const y0 = top + k * (H + gapY), pw = W / b.parts, label = b.label == null ? `${b.shade}/${b.parts}` : String(b.label);
    // (paced for her explanation, as the fraction line: each bar, its cuts one by one, its shading, then its name — W6)
    // (director10: a two-bar compare is said in ~20 words, ~8 s: the cuts and shading quicken with the parts — W6 refused 7 + 7)
    const cutMs = b.parts > 6 ? 160 : 260, shadeMs = b.shade > 3 ? 260 : 420;
    tl.add({ id: `w${k}`, op: "rect", at: [x0, y0], w: W, h: H, weight: 2 }, 700, { gap: k ? 500 : 0 });
    for (let i = 1; i < b.parts; i++) tl.add({ op: "line", from: [round1(x0 + i * pw), y0], to: [round1(x0 + i * pw), y0 + H], weight: 1 }, cutMs, { gap: b.parts > 6 ? 60 : 140 });
    // round 8: the shaded parts are the focus; the bar's "?" is the answer slot (a dashed box), its named fraction (stacked) the focus
    for (let i = 0; i < b.shade; i++) tl.add({ op: "rect", at: [round1(x0 + i * pw + 3), y0 + 3], w: round1(pw - 6), h: H - 6, fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, shadeMs, { gap: b.shade > 3 ? 120 : 260 });
    if (label !== "") tl.add({ op: "text", at: [x0 + W + 45, y0 + H / 2], text: label, size: "m", ink: label === "?" ? "mark" : "accent", ...(label === "?" ? { role: ROLE.slot } : b.shade > 0 ? { role: ROLE.focus } : {}) }, 500, { gap: 300 });
    // (director11 S1: `ends` — the bars of a 0-1 line keep its 0 and 1, under each bar's ends)
    if (c.ends) {
      tl.add({ op: "text", at: [x0, y0 + H + 16], text: "0", size: "s", ink: "soft" }, 200, { gap: 60 });
      tl.add({ op: "text", at: [x0 + W, y0 + H + 16], text: "1", size: "s", ink: "soft" }, 200, { gap: 40 });
    }
    wholes.push({ parts: b.parts, shaded: b.shade, label });
  });
  // round 8: a "?" bar's own value (when shaded) is the key the mix-up never states; the relation's fractions are the bars'
  const shown = new Set([1, ...bars.flatMap((b) => [1 / b.parts, ...(b.shade ? [b.shade / b.parts] : [])])]);
  const named = bars.filter((b) => b.shade > 0 && b.label !== "?" && b.label !== "");
  const g = grammarBelow(tl, c, { span: [x0, x0 + W], shown, focus: named.length === 1 ? named[0].shade / named[0].parts : null,
    keys: bars.filter((b) => b.label === "?" && b.shade > 0).map((b) => keyOf(b.shade, b.parts)) });
  if (g.error) return g;
  // (one short fact per bar: the facts row keeps values of up to 40 characters)
  return { legend: { focus: FOCUS_ROW[langOf(c)] }, counts: { wholes }, facts: { ...(c.mixup ? { mixup: String(c.mixup).slice(0, 40) } : {}), wholes: `${wholes.length} equal bars`, ...Object.fromEntries(wholes.map((w, k) => [`bar${k + 1}`, w.label === "" ? `${w.parts} equal parts` : `${w.parts} equal parts, ${w.shaded} shaded = ${w.label}`])) } };
}

/**
 * director9 P2 (main: "every picture request draws something new", c4's Cake A / Cake B compare): up to two WHOLES side by
 * side, each a circle cut into `parts` (2-12) pieces — equal, or not (`equal: false`: one half and the rest of the pieces in
 * the other half: "1 bada, 2 chhote") — `shade` pieces coloured, a short title under each. counts.wholes [{ parts, shaded,
 * label: title }]; facts say equal / not equal per whole.
 */
/**
 * round d41 (ST, c6-ch07-t01 reread C1: "the middle piece of three" was drawn as the first): a whole's `shadeAt` [i, …] —
 * which pieces are coloured, by place (0 = the first: from 12 o'clock clockwise on a circle, from the left on a strip),
 * 1 to all of them, distinct, each a piece of the whole; never with `shade`. → the shaded places in order, or null (none
 * given), or { error }.
 */
function shadeAtOf(w) {
  if (w?.shadeAt === undefined) return null;
  const at = w.shadeAt;
  if (w.shade !== undefined || !Array.isArray(at) || at.length < 1 || at.length > w.parts || at.some((i) => !isInt(i, 0, w.parts - 1)) || new Set(at).size !== at.length) return { error: "wholes_shade_at" };
  return [...at].sort((a, b) => a - b);
}
/** The places a whole colours: its `shadeAt`, else its first `shade` pieces. */
const shadedPlaces = (w) => (Array.isArray(w.shadeAt) ? [...w.shadeAt].sort((a, b) => a - b) : Array.from({ length: w.shade ?? 0 }, (_, i) => i));
/** A facts row's shading: "2 shaded" for the first pieces; by place "1 shaded, piece 2" / "2 shaded, pieces 1, 3" (counted
 *  from 1; the count first, as Brain's propose.js reads it). */
// (review C2: the places only up to three, so a row cut at 40 characters never reads as fewer places)
const shadedFact = (w) => (Array.isArray(w.shadeAt) ? `, ${w.shadeAt.length} shaded${w.shadeAt.length <= 3 ? `, piece${w.shadeAt.length > 1 ? "s" : ""} ${shadedPlaces(w).map((i) => i + 1).join(", ")}` : ""}` : w.shade ? `, ${w.shade} shaded` : "");
function wholes(c, tl) {
  const list = Array.isArray(c.wholes) ? c.wholes : [];
  // (Studio 014 item 5: three wholes — the second view of a three-bar ordering card, each bar round)
  if (list.length < 1 || list.length > 3) return { error: "wholes_count" };
  for (const w of list) {
    if (!isInt(w?.parts, 2, 12) || !isInt(w.shade ?? 0, 0, w.parts) || (w.title !== undefined && (!fitsLabel(String(w.title)) || textProblem(String(w.title))))) return { error: "wholes_range" };
    if (shadeAtOf(w)?.error) return { error: "wholes_shade_at" };
  }
  if (c.as === "bar") return wholesAsBars(list, tl);
  const n = list.length, colW = 400 / n, r = n === 1 ? 95 : n === 2 ? 72 : 56, cy = 128, counts = [], facts = {};
  list.forEach((w, k) => {
    const cx = round1(colW * k + colW / 2), places = shadedPlaces(w), shade = places.length;
    // the cuts, in degrees from 12 o'clock: equal pieces, or one half and the other half shared by the rest
    // (Learning's D1: two unequal pieces — the roti's "ek bada, ek chhota" — two thirds and one third)
    const cuts = w.equal === false ? (w.parts === 2 ? [0, 240] : [0, 180, ...Array.from({ length: w.parts - 2 }, (_, i) => 180 + (180 * (i + 1)) / (w.parts - 1))]) : Array.from({ length: w.parts }, (_, i) => (360 * i) / w.parts);
    tl.add({ id: `w${k}`, op: "circle", c: [cx, cy], r, weight: 2 }, 800, { gap: k ? 300 : 0 });
    for (const a of cuts) tl.add({ op: "line", from: [cx, cy], to: [round1(cx + r * Math.sin(rad(a))), round1(cy - r * Math.cos(rad(a)))], weight: 1 }, 220, { gap: 60 });
    const edges = [...cuts, 360];
    for (const i of places) tl.add({ op: "sector", c: [cx, cy], r: r - 2, fromDeg: edges[i], toDeg: edges[i + 1], fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, 380, { gap: 120 });
    const title = w.title !== undefined ? String(w.title) : "";
    if (title) writeFit(tl, title, cx, cy + r + 34, colW - 12, {}, { id: `t${k}`, ink: "accent", gap: 160, size: "s" });
    counts.push({ parts: w.parts, shaded: shade, label: title });
    // (director11 S2: the whole is named by the title DRAWN under it — her line said "1 wala … 2 wala" over Cake A | Cake B)
    facts[`whole${k + 1}`] = `${title ? `${title}: ` : ""}${w.parts} ${w.equal === false ? "unequal" : "equal"} parts${shadedFact(w)}`.slice(0, 40);
  });
  return { counts: { wholes: counts }, facts };
}

/**
 * director10 G4 (a second view of wholes@1): the same wholes as STRIPS, one under the other — equal pieces, or one half and
 * the rest of the pieces in the other half — `shade` pieces coloured, the title beside each. Counts as wholes@1.
 */
function wholesAsBars(list, tl) {
  const x0 = 30, W = 250, H = 46, gapY = 40, top = Math.round((BOARD.h - (list.length * H + (list.length - 1) * gapY)) / 2);
  const counts = [], facts = {};
  list.forEach((w, k) => {
    const y0 = top + k * (H + gapY), places = shadedPlaces(w), shade = places.length;
    // the cuts, as fractions of the strip: equal pieces, or one half and the other half shared by the rest
    const cuts = w.equal === false ? (w.parts === 2 ? [2 / 3] : [0.5, ...Array.from({ length: w.parts - 2 }, (_, i) => 0.5 + (0.5 * (i + 1)) / (w.parts - 1))]) : Array.from({ length: w.parts - 1 }, (_, i) => (i + 1) / w.parts);
    tl.add({ id: `w${k}`, op: "rect", at: [x0, y0], w: W, h: H, weight: 2 }, 900, { gap: k ? 900 : 0 });
    for (const f of cuts) tl.add({ op: "line", from: [round1(x0 + f * W), y0], to: [round1(x0 + f * W), y0 + H], weight: 1 }, 260, { gap: 140 });
    const edges = [0, ...cuts, 1];
    for (const i of places) tl.add({ op: "rect", at: [round1(x0 + edges[i] * W + 3), y0 + 3], w: round1((edges[i + 1] - edges[i]) * W - 6), h: H - 6, fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, 420, { gap: 260 });
    const title = w.title !== undefined ? String(w.title) : "";
    if (title) writeFit(tl, title, x0 + W + 60, y0 + H / 2 + 6, 110, {}, { id: `t${k}`, ink: "accent", gap: 300, size: "s" });
    counts.push({ parts: w.parts, shaded: shade, label: title });
    // (director11 S2: the whole is named by the title DRAWN under it — her line said "1 wala … 2 wala" over Cake A | Cake B)
    facts[`whole${k + 1}`] = `${title ? `${title}: ` : ""}${w.parts} ${w.equal === false ? "unequal" : "equal"} parts${shadedFact(w)}`.slice(0, 40);
  });
  return { counts: { wholes: counts }, facts: { ...facts, view: "strips" } };
}

/**
 * director10 G4 (main: measured@1's second view, "seedha karke scale par napo"): a shape's boundary UNROLLED onto a ruler —
 * its sides laid end to end on one straight line, to scale, each labelled with its length; under them a measuring line from
 * the start to the end, labelled with the total (a number, or "?" — the card's asked perimeter). unit cm | m; sides 2-8.
 * counts { sides, sideValues }.
 */
function unrolled(c, tl) {
  const unit = c.unit === "m" ? "m" : c.unit === "cm" ? "cm" : null;
  if (!unit) return { error: "unit" };
  const sides = Array.isArray(c.sides) ? c.sides.map(Number) : [];
  if (sides.length < 2 || sides.length > 8 || sides.some((v) => !(v > 0 && v <= 10000))) return { error: "unrolled_sides" };
  const num = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10));
  const total = c.total === "?" || c.total == null ? "?" : Number(c.total);
  if (total !== "?" && !(Number.isFinite(total) && Math.abs(total - sides.reduce((a, b) => a + b, 0)) < 1e-6)) return { error: "unrolled_total" };
  // (main, A1: a side whose length the live card asks is drawn, its label "?")
  const hide = new Set(Array.isArray(c.hide) ? c.hide.filter((i) => Number.isInteger(i) && i >= 0 && i < sides.length) : []);
  // (main, B: the shape itself, small, top left — "this shape, laid straight" — not to scale for a polygon)
  const fig = c.figure && typeof c.figure === "object" ? c.figure : null;
  if (fig) {
    const bx = 30, by = 14, bw = 84, bh = 58, pts = figurePoints(fig);
    if (!pts) return { error: "unrolled_figure" };
    const xsF = pts.map((p) => p[0]), ysF = pts.map((p) => p[1]);
    const k = Math.min(bw / Math.max(1e-6, Math.max(...xsF) - Math.min(...xsF)), bh / Math.max(1e-6, Math.max(...ysF) - Math.min(...ysF)));
    const P = pts.map(([px, py]) => [round1(bx + (px - Math.min(...xsF)) * k), round1(by + (py - Math.min(...ysF)) * k)]);
    if (fig.shape === "rect") tl.add({ id: "fig", op: "rect", at: P[0], w: round1(P[2][0] - P[0][0]), h: round1(P[2][1] - P[0][1]), weight: 2 }, 700);
    else tl.add({ id: "fig", op: "polygon", points: P, weight: 2 }, 700);
  }
  // (main, a reader of [20, ?, 20, ?] = 70 cm: a hidden piece drawn to scale was 73 px beside 97 px for "20 cm", and three
  // quarters of 20 is the card's answer. A hidden piece is drawn at one neutral length that never depends on its value — the
  // mean of the shown pieces, or all equal when every piece is hidden — dashed, "not measured"; shown pieces stay to scale
  // among themselves)
  const shown = sides.filter((_, i) => !hide.has(i)), neutral = shown.length ? shown.reduce((a, b) => a + b, 0) / shown.length : 1;
  const drawn = sides.map((v, i) => (hide.has(i) ? neutral : v));
  const x0 = 30, W = 340, y = 120, sum = drawn.reduce((a, b) => a + b, 0);
  let x = x0;
  const xs = [x0];
  sides.forEach((v, i) => {
    const x1 = round1(x + (drawn[i] / sum) * W);
    tl.add({ id: `s${i}`, op: "line", from: [round1(x), y], to: [x1, y], weight: 3, ink: i % 2 ? "accent" : "chalk", ...(hide.has(i) ? { dashed: true } : {}) }, 600, { gap: i ? 300 : 0 });
    tl.add({ op: "line", from: [x1, y - 9], to: [x1, y + 9], weight: 1 }, 160, { gap: 60 });
    // (a piece too short for its label has it below the line; the next above, so neighbours never overlap)
    // (roomy at the next size up: a split board writes small labels one size up — director19 c6 steady 18, the hexagon's six
    // "5 cm" labels collided beside the held board — so a label alternates below whenever the larger one would not fit)
    // (round 8 item 7: … at the split panel's own scale — server/stagecraft/board-first.js SPLIT_BOARD: a 320 panel from this
    // 400 board, 0.8 of its geometry, words kept — so a measured "5 cm" that fits its piece here still alternates there)
    const lab = hide.has(i) ? "?" : `${num(v)} ${unit}`, mid = round1((x + x1) / 2), roomy = textBox(lab, "m").w + 6 <= (x1 - x) * 0.8;
    tl.add({ op: "text", at: [mid, roomy || i % 2 === 0 ? y - 18 : y + 30], text: lab, size: "s", ...(hide.has(i) ? { ink: "mark" } : {}) }, 400, { gap: 120 });
    x = x1; xs.push(x1);
  });
  tl.add({ op: "line", from: [x0, y - 9], to: [x0, y + 9], weight: 1 }, 160, { gap: 0 });
  // the ruler: a measuring line under the pieces, start to end, and the total
  const yr = y + 62;
  tl.add({ id: "ruler", op: "arrow", from: [x0, yr], to: [round1(x), yr], weight: 1 }, 700, { gap: 300 });
  tl.add({ op: "line", from: [x0, yr - 7], to: [x0, yr + 7], weight: 1 }, 160, { gap: 0 });
  tl.add({ id: "total", op: "text", at: [round1((x0 + x) / 2), yr + 30], text: total === "?" ? "?" : `${num(total)} ${unit}`, size: "m", ink: total === "?" ? "mark" : "accent" }, 500, { gap: 300 });
  const sideValues = sides.map((v, i) => (hide.has(i) ? "?" : `${num(v)} ${unit}`));
  return { counts: { sides: sides.length, sideValues }, facts: { ...(fig ? { shape: fig.shape === "rect" ? (fig.w === fig.h ? "square" : "rectangle") : fig.shape === "triangle" ? "triangle" : `${fig.n}-sided shape` } : {}),
    sides: `${sides.length} sides laid in a straight line`, lengths: sideValues.join(", ").slice(0, 40), total: total === "?" ? "?" : `${num(total)} ${unit}` } };
}
/** The outline of an unrolled figure, unscaled (y down): a rect's corners, a triangle from its three sides, a regular n-gon. */
function figurePoints(f) {
  if (f.shape === "rect" && Number(f.w) > 0 && Number(f.h) > 0) { const w = Number(f.w), h = Number(f.h); return [[0, 0], [w, 0], [w, h], [0, h]]; }
  if (f.shape === "triangle" && Array.isArray(f.sides) && f.sides.length === 3) {
    const [a, b, cc] = f.sides.map(Number);
    if (!(a > 0 && b > 0 && cc > 0) || a + b <= cc || a + cc <= b || b + cc <= a) return null;
    const px = (a * a + cc * cc - b * b) / (2 * a), py = Math.sqrt(Math.max(0, cc * cc - px * px));
    return [[0, py], [a, py], [px, 0]];
  }
  if (f.shape === "polygon" && Number.isInteger(f.n) && f.n >= 3 && f.n <= 8) return Array.from({ length: f.n }, (_, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / f.n; return [Math.cos(t), Math.sin(t)]; });
  return null;
}

/**
 * Studio 014 item 5 (dc-r8-director31): `as: "strips"` — the second view of a fraction line that runs past 1, carries two
 * scales, or asks for a fraction to be placed: each scale as a row of WHOLE strips laid end to end (one strip per whole,
 * cut into the line's den equal parts), the line's whole numbers under the joints. A mark the line labels is its parts
 * shaded from 0 up to it, under the line's own label; an asked mark is its parts shaded up to it, named "?" (director11 S1:
 * an asked mark keeps its position); a fraction to place is not drawn (its place is the question). Counts are the line's.
 */
function lineStrips(c, tl) {
  const two = Array.isArray(c.dens), dens = two ? c.dens : [c.den], w = c.wholes ?? c.to ?? 1;
  if (c.from != null && c.from !== 0) return { error: "fraction_line_from" };
  if (!dens.length || dens.length > 2 || !dens.every((d) => isInt(d, 2, 12)) || !isInt(w, 1, 3) || dens.some((d) => d * w > 24) || c.show || (c.hop != null && (two || !isInt(c.hop?.num, 1, c.den * w)))) return { error: "line_strips_range" };
  // each row's shaded run: [parts, label] from its one mark — at most one per row
  const runs = dens.map(() => null);
  const put = (d, a, label) => { const i = dens.indexOf(d); if (i < 0 || !isInt(a, 1, d * w) || runs[i]) return false; runs[i] = [a, label]; return true; };
  for (const m of Array.isArray(c.marks) ? c.marks : []) {
    const ok = Array.isArray(m) ? put(m[0] !== undefined && two ? m[1] : c.den, m[0], `${m[0]}/${m[1]}`) : put(c.den, m?.num, String(m?.label ?? `${m?.num}/${c.den}`));
    if (!ok) return { error: "line_strips_marks" };
  }
  if (c.mark != null && !put(c.den, c.mark, "?")) return { error: "line_strips_marks" };
  // (a hop the line names lands where its parts are shaded: on its own mark, or named a/den as the line names it)
  if (c.hop != null && !(runs[0] && runs[0][0] === c.hop.num) && !put(c.den, c.hop.num, `${c.hop.num}/${c.den}`)) return { error: "line_strips_marks" };
  for (const [, label] of runs.filter(Boolean)) if (!fitsLabel(label) || textProblem(label)) return { error: "line_strips_label" };
  const x0 = 30, W = 330, ww = W / w, H = 36, rowsY = dens.length === 1 ? [118] : [86, 168];
  dens.forEach((d, k) => {
    const y = rowsY[k], pw = ww / d;
    for (let j = 0; j < w; j++) tl.add({ id: `w${k}${j}`, op: "rect", at: [round1(x0 + j * ww), y], w: round1(ww), h: H, weight: 2 }, 500, { gap: j ? 120 : k ? 400 : 0 });
    // (the cuts of every whole in ONE stroke: a zigzag whose top and bottom runs lie on the strips' own edges)
    const pts = [];
    for (let j = 0; j < w; j++) for (let i = 1; i < d; i++) { const x = round1(x0 + j * ww + i * pw), up = (pts.length / 2) % 2 === 0; pts.push([x, up ? y : y + H], [x, up ? y + H : y]); }
    if (pts.length) tl.add({ id: `c${k}`, op: "stroke", points: pts, weight: 1 }, 300 + 40 * d * w, { gap: 120 });
    const run = runs[k];
    if (run) {
      const [a, label] = run;
      // the shaded run, one box per whole it reaches, laid under nothing: drawn before the label, cut lines already over it
      for (let j = 0; j * d < a; j++) { const n = Math.min(d, a - j * d); tl.add({ op: "rect", at: [round1(x0 + j * ww + 2), y + 2], w: round1(n * pw - 4), h: H - 4, fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, 360, { gap: 120 }); }
      const end = x0 + a * pw, hw = textBox(label, "m").w / 2 / 0.8;
      tl.add({ id: `n${k}`, op: "text", at: [round1(Math.min(x0 + W - hw, Math.max(x0 + hw, end))), y - 14], text: label, size: "s", ink: label === "?" ? "mark" : "accent", ...(label === "?" ? { role: ROLE.slot } : {}) }, 420, { gap: 200 });
    }
  });
  const yb = rowsY.at(-1) + H + 18;
  for (let j = 0; j <= w; j++) tl.add({ op: "text", at: [round1(x0 + j * ww), yb], text: String(j), size: "s", ink: "soft" }, 200, { gap: j ? 40 : 200 });
  // (the line's own counts: its scales, and its marks as the line names them — an asked mark "mark N", "?")
  const marks = runs.map((r, k) => (r ? (r[1] === "?" ? { at: `mark ${r[0]}`, label: "?" } : { at: `${r[0]}/${dens[k]}`, label: r[1] }) : null)).filter(Boolean);
  const counts = { lines: dens.map((d) => ({ gaps: d * w, ...(w > 1 ? { gapsPerWhole: d } : {}), ticks: d * w + 1, innerTicks: d * w - 1 })), ...(marks.length ? { marks } : {}), ...(c.hop != null ? { hops: c.hop.num } : {}) };
  return { counts, facts: { view: "whole strips end to end", wholes: w, ...Object.fromEntries(dens.map((d, k) => [`row${k + 1}`, `${w} x ${d} equal parts${runs[k] ? `, ${runs[k][0]} shaded = ${runs[k][1]}` : ""}`])) } };
}
function fractionLine(c, tl) {
  if (c.as === "strips") return lineStrips(c, tl);
  if (Array.isArray(c.dens)) return fractionLine2(c, tl);
  const den = c.den, w = c.wholes ?? c.to ?? 1;
  if (c.from != null && c.from !== 0) return { error: "fraction_line_from" };
  // (2026-11-23, main: the bare line, den 1: 0 to 1 with its two ends labelled and no tick between, the line before it is cut.
  // c5-maths-ch02-t01 s2's asked step "2/5 ke liye 0 se 1 ki line ko kitne barabar gaps mein kaatoge?" is posed over it; it
  // stood on an uncut fraction-bars strip because no board drew this. Narrow: one whole, nothing on it — a mark, marks, hop,
  // show, target or mixup would need a cut it does not have, and is refused. Its second view is none: a bar has nothing to add)
  if (den === 1) {
    if (w !== 1 || c.mark != null || c.target != null || c.show || c.hop != null || c.mixup != null || (Array.isArray(c.marks) && c.marks.length)) return { error: "fraction_line_bare:den 1 is the uncut 0-1 line; it carries no mark, marks, hop, show, target or mixup, and one whole" };
    tl.add({ id: "line", op: "numwork", at: [30, 190], layout: "number_line", rows: [["0", "1"]], range: [0, 1], w: 340, weight: 2 }, 1200);
    return { claims: [], counts: { lines: [{ gaps: 1, ticks: 2, innerTicks: 0 }] }, facts: { line: "0 to 1", cut: "not yet: no tick between 0 and 1" } };
  }
  if (!isInt(den, 2, 12) || !isInt(w, 1, 3) || den * w > 24) return { error: "fraction_line_range" };
  const N = den * w;
  const tgt = Array.isArray(c.target) && isInt(c.target[0], 0, N) && c.target[1] === den ? c.target[0] : null;
  // (2026-11-11, main: a mark or target the line does not have is refused, never dropped for a bare line or another use:
  // mark k is one of the line's marks 1..N; a mark is drawn only on a line that asks it — not with marks, hop or show)
  if (c.target != null && tgt == null) return { error: `mark_target_missing:target ${JSON.stringify(c.target)} (the line draws 0/${den} to ${N}/${den})` };
  if (c.mark != null && !isInt(c.mark, 1, N)) return { error: `mark_target_missing:mark ${JSON.stringify(c.mark)} (the line has marks 1-${N})` };
  if (c.mark != null && ((Array.isArray(c.marks) && c.marks.length) || c.hop != null || c.show || tgt != null)) return { error: "mark_target_missing:mark with marks, hop, show or target is never drawn" };
  const mark = c.mark ?? null;
  if (c.show && tgt == null) return { error: "fraction_line_show" };
  // lesson scripts (Learning, dc-r7-teaching-scripts): `marks` [{ num, label? }] are points the explanation names, each
  // labelled (default num/den) — a label must be the SAME value as its point ("3/6 = 1/2", "1", "4/4 = 1"), checked;
  // `hop` { num } is the counting: one jump per 1/den from 0 to num/den
  const marks = Array.isArray(c.marks) ? c.marks : [];
  for (const m of marks) {
    if (!isInt(m?.num, 1, N)) return { error: "fraction_line_mark" };
    const label = m.label ?? `${m.num}/${den}`;
    if (!fitsLabel(label) || textProblem(label)) return { error: "fraction_line_label" };
    // (d35: a mixed number "W N/D" is one value, W + N/D — "7/4 = 1 3/4" at 7/4 is right, "1 1/4" there is refused)
    const vals = [...String(label).matchAll(/(?<![\d/])(\d+)\s+(\d+)\s*\/\s*(\d+)|(\d+)\s*\/\s*(\d+)|(?<![\d/])(\d+)(?![\d/])/g)]
      .map((x) => (x[1] ? Number(x[1]) + Number(x[2]) / Number(x[3]) : x[4] ? Number(x[4]) / Number(x[5]) : Number(x[6])));
    if (!vals.length || vals.some((v) => Math.abs(v - m.num / den) > 1e-9)) return { error: `fraction_line_label_value:${label}` };
  }
  const hop = c.hop == null ? null : isInt(c.hop?.num, 1, N) ? c.hop.num : -1;
  if (hop === -1) return { error: "fraction_line_hop" };
  // (round 8: labels are stacked fractions, about twice as tall: the line sits lower and the label rows are 50 apart)
  const x0 = 30, W = 340, y = 190;
  const X = (u) => round1(x0 + 12 + (u / w) * (W - 24));
  // (paced for her explanation: the line, then the gaps one by one, ~4-5 s before the point, so a ~12 s line keeps up — W6)
  tl.add({ id: "line", op: "numwork", at: [x0, y], layout: "number_line", rows: [Array.from({ length: w + 1 }, (_, i) => String(i))], range: [0, w], w: W, weight: 2 }, 1200);
  // round 8: the counted span (0 to the point the dot hops to) is the focus — a tinted band under the line, the prototype's
  const focusTo = c.show && tgt != null ? tgt : hop != null && hop > 0 ? hop : null;
  if (focusTo != null) tl.add({ id: "band", op: "rect", at: [X(0), y - 9], w: round1(X(focusTo / den) - X(0)), h: 18, fill: "accent", ink: "accent", weight: 1, role: ROLE.focus }, 400, { gap: 120 });
  const tick = Math.max(90, Math.min(320, Math.round(2400 / N)));
  for (let i = 1; i < N; i++) if (i % den) tl.add({ op: "line", from: [X(i / den), y - 7], to: [X(i / den), y + 7], weight: 1 }, tick, { gap: Math.round(tick / 2) });
  const facts = { line: `0 to ${w}`, gaps: `${den} equal gaps in each whole`, each: `1/${den}` };
  // round 7 (director5 SC1): what the line DRAWS, counted (Brain's R4 reads these: "beech mein 2 marks" over 2 inner ticks)
  const lineCount = { gaps: N, ...(w > 1 ? { gapsPerWhole: den } : {}), ticks: N + 1, innerTicks: N - 1 };
  // (director8 prep: the hops the dot DRAWS are counted too — "0 se 6 hop" over a line it hops 6 times, Brain's dry-run flags)
  const counts = (pts, hops = null) => ({ lines: [lineCount], ...(pts.length ? { marks: pts } : {}), ...(hops != null ? { hops } : {}) });
  const claims = [];
  // round 8 (board grammar item 5): the mix-up marker "on the gaps" — a dashed bracket under the first whole's gaps, under
  // the whole-number labels, its words below. `asked` = the keys this board withholds
  const mixFact = c.mixup ? { mixup: String(c.mixup).slice(0, 40) } : {};
  const lineGrammar = (asked = []) => (c.mixup == null ? {} : mixupMarker(tl, c, X(0), X(1), bottomOf(tl.ops, X(0), X(1)) + 10, asked));
  const hopTo = (n) => {
    const dot = tl.add({ op: "circle", c: [X(0), y], r: 7, fill: "accent", ink: "accent" }, 300, { gap: 200 });
    for (let k = 1; k <= n; k++) {
      const from = X((k - 1) / den), to = X(k / den);
      tl.add({ op: "arrow", from: [from, y - 10], to: [to, y - 10], bend: -0.6, ink: "accent" }, 650, { gap: k === 1 ? 400 : 150 });
      tl.add({ op: "move", target: dot, by: [round1(to - from), 0], arc: 12 }, 650, { with: true });
    }
    claims.push({ id: dot, c: [X(n / den), y] });
  };
  if (marks.length || hop != null) {
    if (hop != null) hopTo(hop);
    // labels above the line in up to three rows: a label moves up a row when it would touch its left neighbour's
    // (round 8: a stacked label is ~44 tall: the rows are 50 apart)
    const rows = [y - 50, y - 100, y - 150], rightEdge = [-Infinity, -Infinity, -Infinity];
    const placed = [...marks].sort((p, q) => p.num - q.num).map((m) => {
      const label = String(m.label ?? `${m.num}/${den}`), x = X(m.num / den), half = textBox(label, "s").w / 2;
      const r = rightEdge.findIndex((e) => x - half >= e + 6);
      if (r >= 0) rightEdge[r] = x + half;
      return { m, label, x, half, r };
    });
    for (const p of placed) {
      if (p.r < 0) return { error: "fraction_line_marks_crowded" };
      // (a label at the board's edge is pulled in, never off it)
      const lx = Math.min(BOARD.w - 4 - p.half, Math.max(4 + p.half, p.x));
      // (a tall tick in mark ink, as on the two-denominator line: three dots read as a count of 3 against "1/8, 1/4, 1/2"
      // — W8 — and the script's board lost to the code's one-mark line, director5 c5-t01 whole-number bias)
      if (hop == null || p.m.num !== hop) tl.add({ op: "line", from: [p.x, y - 14], to: [p.x, y + 14], weight: 3, ink: "mark" }, 300, { gap: 300 });
      const lh = textBox(p.label, "s").h / 2;
      tl.add({ op: "line", from: [p.x, y - 12], to: [p.x, round1(rows[p.r] + lh + 2)], weight: 1, ink: "soft" }, 200, { gap: 60 });
      tl.add({ op: "text", at: [round1(lx), rows[p.r]], text: p.label, size: "s", ink: "mark", ...(hop != null && p.m.num === hop ? { role: ROLE.focus } : {}) }, 400, { gap: 60 });
    }
    const pts = [...placed.map((p) => ({ at: `${p.m.num}/${den}`, label: p.label })), ...(hop != null && !marks.some((m) => m.num === hop) ? [{ at: `${hop}/${den}`, label: "" }] : [])];
    const g = lineGrammar();
    if (g.error) return g;
    return { claims, counts: counts(pts, hop), facts: { ...facts, ...mixFact, ...(marks.length ? { marks: placed.map((p) => p.label).join(", ") } : {}), ...(hop != null ? { hop: `${hop}/${den}`, counted: `${hop} gaps from 0` } : {}) } };
  }
  if (c.show) {
    // the counting IS the method: one hop per gap from 0, the dot riding along; the last mark is the fraction
    hopTo(tgt);
    tl.add({ op: "text", at: [X(tgt / den), y - 50], text: `${tgt}/${den}`, size: "m", ink: "mark", role: ROLE.focus }, 500, { gap: 300 });
    const g = lineGrammar();
    if (g.error) return g;
    return { claims, counts: counts([{ at: `${tgt}/${den}`, label: `${tgt}/${den}` }], tgt), facts: { ...facts, ...mixFact, point: `${tgt}/${den}`, counted: `${tgt} gaps from 0` } };
  }
  if (mark != null) {
    // (the mark the item NAMES is its given: a tall tick in mark ink and a "?" over it; never a dot on it, which is how a
    // board answers "where is it" — W9 reads a dot there as the answer)
    tl.add({ op: "line", from: [X(mark / den), y - 14], to: [X(mark / den), y + 14], weight: 3, ink: "mark" }, 500, { gap: 700 });
    // (round 8: the "?" is the answer slot, in its dashed box, clear above the tick)
    tl.add({ op: "text", at: [X(mark / den), y - 48], text: "?", size: "l", ink: "mark", role: ROLE.slot }, 400, { gap: 300 });
    // (no "each 1/den" here: for the first mark it IS the answer)
    const g = lineGrammar([keyOf(mark, den)]);
    if (g.error) return g;
    return { claims, counts: counts([{ at: `mark ${mark}`, label: "?" }]), facts: { line: facts.line, gaps: facts.gaps, asked: `mark number ${mark} from 0`, fraction: "? (child works it out)", ...mixFact } };
  }
  if (tgt != null) {
    // (main, c5-maths-ch02-t01 reader: the fraction to find, centred at x 200, sat exactly over the line's middle tick — the
    // tick for 1 on a 0-2 line, for 1/2 on a 0-1 line — and read as a pointer to where it is. It is the board's title: in the
    // title row, start-aligned left of the line's 0 end, over no tick)
    tl.add({ op: "text", at: [x0 - 22, 70], text: `${tgt}/${den}`, size: "l", ink: "mark", align: "start" }, 600, { gap: 900 });
    const g = lineGrammar();
    if (g.error) return g;
    return { claims, counts: counts([]), facts: { ...facts, ...mixFact, find: `${tgt}/${den}`, where: "? (child works it out)" } };
  }
  const g = lineGrammar();
  if (g.error) return g;
  return { claims, counts: counts([]), facts: { ...facts, ...mixFact } };
}

/**
 * round 7 (Learning: comparing fractions, c5-maths-ch02-t02): TWO denominators on one line, sharing 0 and the wholes: the
 * first den's ticks and points above the line, the second's below, so "3/5 vs 3/8" is read by where each point sits.
 * `marks` [[a, den], ...] are labelled points (each on its own den's side); `target` [[a, den], ...] only writes the fractions
 * to compare (the asking form: nothing placed, "which is bigger" stays the child's).
 */
function fractionLine2(c, tl) {
  const dens = c.dens, w = c.wholes ?? c.to ?? 1;
  if (c.from != null && c.from !== 0) return { error: "fraction_line_from" };
  if (c.mark != null || c.hop != null || c.show) return { error: "mark_target_missing:a two-denominator line draws marks [[a, d]] and target pairs only" };
  if (dens.length !== 2 || !dens.every((d) => isInt(d, 2, 12)) || dens[0] === dens[1] || !isInt(w, 1, 2) || dens.some((d) => d * w > 24)) return { error: "fraction_line2_range" };
  const pts = (Array.isArray(c.marks) ? c.marks : []).map((m) => (Array.isArray(m) ? m : [m?.num, m?.den]));
  const asks = (Array.isArray(c.target) ? c.target : []).map((m) => (Array.isArray(m) ? m : [m?.num, m?.den]));
  if ([...pts, ...asks].some(([a, d]) => !dens.includes(d) || !isInt(a, 1, d * w))) return { error: "fraction_line2_mark" };
  const x0 = 30, W = 340, y = 160;
  const X = (u) => round1(x0 + 12 + (u / w) * (W - 24));
  tl.add({ id: "line", op: "numwork", at: [x0, y], layout: "number_line", rows: [Array.from({ length: w + 1 }, (_, i) => String(i))], range: [0, w], w: W, weight: 2 }, 1200);
  dens.forEach((d, side) => {
    const dy = side === 0 ? -1 : 1;
    const tick = Math.max(70, Math.min(200, Math.round(1300 / (d * w))));
    for (let i = 1; i < d * w; i++) if (i % d) tl.add({ op: "line", from: [X(i / d), y], to: [X(i / d), y + dy * 12], weight: 1, ink: side ? "accent" : "chalk" }, tick, { gap: Math.round(tick / 2) });
  });
  const facts = { line: `0 to ${w}`, above: `${dens[0]} equal gaps in each whole`, below: `${dens[1]} equal gaps in each whole` };
  for (const [a, d] of pts) {
    const side = dens.indexOf(d), dy = side === 0 ? -1 : 1;
    // (a tall tick in mark ink on its own side: two dots would read as a count of 2 — W8)
    tl.add({ op: "line", from: [X(a / d), y], to: [X(a / d), y + dy * 22], weight: 3, ink: "mark" }, 300, { gap: 300 });
    // (below the line the whole numbers are written: the lower den's labels sit under them)
    // (round 8: the stacked label clears its tick: above, its centre 50 over the line; below, under the whole numbers)
    tl.add({ op: "text", at: [X(a / d), y + dy * (side === 0 ? 50 : 70)], text: `${a}/${d}`, size: "m", ink: "mark" }, 400, { gap: 60 });
  }
  // (a lone fraction to find is the board's title, left of the line's 0 end as on the one-denominator line, never centred
  // over the middle tick; "a vs b" spans several ticks and names a comparison, not a place)
  if (asks.length === 1) tl.add({ op: "text", at: [x0 - 22, 46], text: `${asks[0][0]}/${asks[0][1]}`, size: "l", ink: "mark", align: "start" }, 600, { gap: 900 });
  else if (asks.length) tl.add({ op: "text", at: [200, 46], text: asks.map(([a, d]) => `${a}/${d}`).join("  vs  "), size: "l", ink: "mark" }, 600, { gap: 900 });
  const counts = { lines: dens.map((d) => ({ gaps: d * w, ...(w > 1 ? { gapsPerWhole: d } : {}), ticks: d * w + 1, innerTicks: d * w - 1 })),
    ...(pts.length ? { marks: pts.map(([a, d]) => ({ at: `${a}/${d}`, label: `${a}/${d}` })) } : {}) };
  return { claims: [], counts, facts: { ...facts, ...(pts.length ? { points: pts.map(([a, d]) => `${a}/${d}`).join(", ") } : {}), ...(asks.length ? { compare: asks.map(([a, d]) => `${a}/${d}`).join(" vs "), which: "? (child works it out)" } : {}) } };
}

/**
 * round 4 content: the rectangle her line describes as a grid ("5 columns aur 3 rows", "15 equal parts, unmein 6
 * marked"): rows x cols equal cells, the first `shade` filled, row by row. The column and row counts are written (her
 * own givens); the cell total and the fraction only when her line does not ask for them. Measured: 4 board slots on a
 * local production run (2026-10-10) failed while she pointed at such a rectangle, because no template drew it.
 */
function shadeGrid(c, tl) {
  const { rows, cols } = c;
  // `block: [r, c]`: the top-left r x c cells shaded (her "shaded hissa 2 columns aur 3 rows"); else the first `shade` cells
  const block = Array.isArray(c.block) && isInt(c.block[0], 1, rows) && isInt(c.block[1], 1, cols) ? c.block : null;
  const shade = block ? block[0] * block[1] : c.shade ?? 0;
  if (!isInt(rows, 1, 6) || !isInt(cols, 1, 10) || rows * cols < 2 || !isInt(shade, 0, rows * cols)) return { error: "grid_range" };
  // the fraction (when written) needs ~70 units under the grid: the grid gives up height for it
  const withFrac = !c.hideResult && shade > 0;
  const cell = Math.min(300 / cols, (withFrac ? 140 : 170) / rows, 56);
  const W = cols * cell, H = rows * cell, x0 = 200 - W / 2, y0 = 52 + ((withFrac ? 140 : 170) - H) / 2;
  tl.add({ id: "whole", op: "rect", at: [x0, y0], w: W, h: H, weight: 2 }, 800);
  let k = 0;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const on = block ? r < block[0] && q < block[1] : k++ < shade;
    tl.add({ id: `g${r}_${q}`, op: "rect", at: [x0 + q * cell + 2, y0 + r * cell + 2], w: cell - 4, h: cell - 4, weight: 1,
      ...(on ? { fill: "accent", ink: "accent", role: ROLE.focus } : { ink: "soft", role: ROLE.muted }) }, on ? 200 : 90, { gap: on ? 60 : 20 });
  }
  // the labels only when her line named the columns and rows (a grid laid out for "15 equal parts" invents neither)
  if (c.labels !== false && cols > 1) tl.add({ op: "text", at: [200, y0 - 16], text: `${cols} columns`, size: "s", ink: "soft" }, 400, { gap: 200 });
  if (c.labels !== false && rows > 1) tl.add({ op: "text", at: [200, y0 + H + 18], text: `${rows} rows`, size: "s", ink: "soft" }, 400, { gap: 120 });
  const total = rows * cols;
  // (audit studio-01: a fraction numwork box starts ~35 units ABOVE its `at` row: under the "N rows" label it needs 56, not 34)
  if (withFrac) tl.add({ id: "frac", op: "numwork", at: [186, y0 + H + (c.labels !== false && rows > 1 ? 56 : 14)], layout: "fraction", rows: [[String(shade)], [String(total)]], ink: "accent", weight: 2 }, 700, { gap: 300 });
  return { counts: { rows, cols, parts: total, shaded: shade }, facts: { rows, cols, cells: c.hideResult ? "? (child works it out)" : total, shaded: shade } };
}

/**
 * round 4 content (the owner's review, 2026-10-10: "animation dikha sakte ho, half ka half kaise hota hai" got a static
 * 3/5 roti): a/b OF c/d drawn as the area model a class 6-7 book uses, step by step while she speaks: the whole; cut into
 * d columns, c of them shaded (c/d); the same whole cut into b rows; a of the b rows marked INSIDE the shaded part (a/b of
 * it); then the count: (a × c) of the (b × d) small parts, written as a/b × c/d = ac/bd. Every number from the call.
 */
function fractionOf(c, tl) {
  const { a, b, c: cn, d } = c;
  if (!isInt(b, 2, 6) || !isInt(a, 1, b) || !isInt(d, 2, 6) || !isInt(cn, 1, d)) return { error: "fraction_of_range" };
  // (round 8: the inner fraction is written stacked over the whole: the whole sits lower to hold it)
  const x0 = 60, y0 = 62, W = 280, H = 160, cw = W / d, rh = H / b;
  tl.add({ id: "whole", op: "rect", at: [x0, y0], w: W, h: H, weight: 2 }, 800);
  // step 1: the inner fraction c/d, column by column
  for (let i = 1; i < d; i++) tl.add({ op: "line", from: [x0 + i * cw, y0], to: [x0 + i * cw, y0 + H], weight: 1 }, 220, { gap: 50 });
  for (let i = 0; i < cn; i++) { tl.add({ id: `c${i}`, op: "rect", at: [x0 + i * cw + 3, y0 + 3], w: cw - 6, h: H - 6, fill: "soft", ink: "accent", weight: 1 }, 200, { gap: 100 }); tl.add({ op: "sweep", target: `c${i}`, dir: "down" }, 480, { gap: 0 }); }
  tl.add({ id: "inner", op: "text", at: [x0 + (cn * cw) / 2, y0 - 29], text: `${cn}/${d}`, size: "m", ink: "accent" }, 380, { gap: 160 });
  // step 2: the outer fraction a/b of that part, row by row inside the shaded columns
  tl.pause(400);
  for (let j = 1; j < b; j++) tl.add({ op: "line", from: [x0, y0 + j * rh], to: [x0 + W, y0 + j * rh], weight: 1, ink: "soft" }, 220, { gap: 50 });
  for (let j = 0; j < a; j++) { tl.add({ id: `r${j}`, op: "rect", at: [x0 + 5, y0 + j * rh + 5], w: cn * cw - 10, h: rh - 10, fill: "accent", ink: "mark", weight: 1, role: ROLE.focus }, 220, { gap: 140 }); tl.add({ op: "sweep", target: `r${j}`, dir: "right" }, 520, { gap: 0 }); }
  tl.add({ id: "outer", op: "text", at: [x0 + W + 12, y0 + (a * rh) / 2], text: `${a}/${b}`, size: "m", ink: "mark", align: "start" }, 380, { gap: 160 });
  // step 3: count the small parts: a × c of b × d
  const res = c.hideResult ? "?" : `${a * cn}/${b * d}`;
  tl.pause(300);
  tl.add({ id: "eq", op: "numwork", at: [40, 262], layout: "equation", rows: [[`${a}/${b}`, "×", `${cn}/${d}`, "=", res]], weight: 2 }, 1100, { gap: 300 });
  if (!c.hideResult) tl.add({ op: "highlight", target: "eq", style: "underline", ink: "mark" }, 500, { gap: 200 });
  return { facts: { whole: "rectangle", inner: `${cn}/${d}`, outer: `${a}/${b} of it`, small_parts: b * d, marked: c.hideResult ? "?" : a * cn, result: c.hideResult ? "? (child works it out)" : res } };
}

function combineCount(c, tl) {
  const { a, b } = c;
  const op = c.op === "take_away" ? "take_away" : "add";
  if (!isInt(a, 0, 10) || !isInt(b, 0, 10) || (op === "take_away" && b > a)) return { error: "count_range" };
  const result = op === "add" ? a + b : a - b;
  // hideResult (an OPEN item's reteach): the method is drawn, the result cell is "?" (never the answer: guard.js)
  const res = c.hideResult ? "?" : String(result);
  const dot = (i, x0, y0, id, ink) => ({ id, op: "circle", c: [x0 + (i % 5) * 30, y0 + Math.floor(i / 5) * 30], r: 10, fill: ink, ink });
  for (let i = 0; i < a; i++) tl.add(dot(i, op === "add" ? 40 : 110, 70, `a${i}`, "accent"), 160, { gap: 70 });
  if (op === "add") {
    tl.add({ id: "plus", op: "text", at: [200, 85], text: "+", size: "l" }, 300);
    for (let i = 0; i < b; i++) tl.add(dot(i, 245, 70, `b${i}`, "good"), 160, { gap: 70 });
  } else {
    // take away: cross out the last b dots, one by one
    for (let i = a - b; i < a; i++) {
      const x = 110 + (i % 5) * 30, y = 70 + Math.floor(i / 5) * 30;
      tl.add({ op: "line", from: [x - 12, y - 12], to: [x + 12, y + 12], ink: "mark", weight: 2 }, 220, { gap: 120 });
    }
  }
  // round 7 (M2): adding is PUTTING TOGETHER: the second group slides over and joins the first, filling its rows of five
  const claims = [];
  if (op === "add" && b > 0) {
    tl.pause(300);
    for (let i = 0; i < b; i++) {
      const k = a + i, tx = 40 + (k % 5) * 30, ty = 70 + Math.floor(k / 5) * 30, fx = 245 + (i % 5) * 30, fy = 70 + Math.floor(i / 5) * 30;
      tl.add({ op: "move", target: `b${i}`, by: [tx - fx, ty - fy], arc: 18 }, 900, i ? { with: true } : { gap: 120 });
      claims.push({ id: `b${i}`, c: [tx, ty] });
    }
    tl.add({ op: "erase", target: "plus" }, 300, { with: true });
  }
  const sign = op === "add" ? "+" : "-";
  tl.add({ id: "eq", op: "numwork", at: [120, 220], layout: "equation", rows: [[String(a), sign, String(b), "=", res]], weight: 2 }, 1100, { gap: 350 });
  tl.add({ op: "highlight", target: "eq", style: "underline", ink: "mark" }, 500, { gap: 200 });
  return { facts: { first: a, second: b, operation: op === "add" ? "add" : "take away", result: c.hideResult ? "? (child works it out)" : result }, claims };
}

function numberLineHop(c, tl) {
  const { start, hops } = c;
  if (!isInt(start, -20, 100) || !Array.isArray(hops) || hops.length < 1 || hops.length > 4 || !hops.every((h) => isInt(h, -20, 20) && h !== 0)) return { error: "hops_range" };
  // STUDIO-09 (audit 2026-11-10): only what lays out is drawn and advertised (board-ref.js). Every hop one way, or two hops
  // where the second goes back at most half of the first (a hop back over the whole of the last one puts both hop labels
  // on one spot); every landing within 30 of every other; with two or more hops each at least 2 and at least 1/8 of that
  // spread, 1/5 when a landing is a 3-character number (a 2 beside a 17 puts two landing numbers on top of each other at
  // the board's width). Measured: tests/r7-audit-studio-number-line-hop.test.mjs (a random sample of the range)
  const oneWay = hops.every((h) => Math.sign(h) === Math.sign(hops[0]));
  const halfBack = hops.length === 2 && !oneWay && Math.abs(hops[1]) * 2 <= Math.abs(hops[0]);
  const landings = hops.reduce((acc, h) => [...acc, acc[acc.length - 1] + h], [start]);
  const spread = Math.max(...landings) - Math.min(...landings);
  const k = landings.some((v) => String(v).length >= 3) ? 5 : 8;   // 3-character numbers ("-12", "104") need wider room
  if (!(oneWay || halfBack) || spread > 30 || (hops.length > 1 && hops.some((h) => Math.abs(h) < 2 || Math.abs(h) * k < spread))) return { error: "hops_layout" };
  let pos = start;
  const ends = hops.map((h) => (pos += h));
  const all = [start, ...ends];
  const lo = Math.min(...all), hi = Math.max(...all);
  const span = Math.max(4, hi - lo);
  const x0 = 30, W = 340, y = 170;
  // (main / Learning, 2026-11-08: the padded ends were 1 unit from the start or the last landing, and at the player's digit
  // width "3|4" and "13|14" touched — 41 of 84 boards of start 0-20 × three equal hops of 2-5. The ends are padded
  // enough that every label has its own room — 2 units or more — and a line of counting numbers never starts below 0;
  // if no pad gives room, the ends are drawn unlabelled)
  const room = (a, b, labs) => {
    const px = (v) => ((v - a) / (b - a)) * (W - 24), wd = (t) => String(t).length * 0.6 * 19.2;
    return labs.every((t, i) => i === 0 || px(t) - px(labs[i - 1]) - (wd(t) + wd(labs[i - 1])) / 2 >= 6);
  };
  let a = null, b = null, labelEnds = true;
  for (let pad = Math.max(2, Math.round(span * 0.1)); pad <= 6 && a == null; pad++) {
    const a1 = lo >= 0 ? (lo - pad >= 0 ? lo - pad : 0) : lo - pad, b1 = Math.max(hi + pad, a1 + span + 2);
    if (b1 - a1 > 40) break;
    if (room(a1, b1, [...new Set([a1, ...all, b1])].sort((p, q) => p - q))) { a = a1; b = b1; }
  }
  // (unlabelled ends need no room of their own: one unit of line past each end point leaves the landings their room)
  if (a == null) { a = lo >= 0 ? Math.max(0, lo - 1) : lo - 1; b = Math.max(hi + 1, a + span + 1); labelEnds = false; }
  if (b - a > 40) return { error: "line_too_long" };
  const xOf = (v) => x0 + 12 + ((v - a) / (b - a)) * (W - 24);
  const labels = [...new Set([...(labelEnds ? [a, b] : []), ...all])].sort((p, q) => p - q).map(String);
  tl.add({ op: "numwork", at: [x0, y], layout: "number_line", rows: [labels], range: [a, b], w: W, weight: 2 }, 1100);
  const dot = tl.add({ op: "circle", c: [xOf(start), y], r: 7, fill: "accent", ink: "accent" }, 300);
  all.slice(1).forEach((e, i) => {
    const from = xOf(all[i]), to = xOf(e);
    tl.add({ op: "arrow", from: [from, y - 10], to: [to, y - 10], bend: hops[i] > 0 ? -0.6 : 0.6, ink: "accent" }, 800, { gap: 220 });
    // round 7 (C1 motion ops): the dot JUMPS along the hop as its arrow draws (reduced motion: it lands at once)
    tl.add({ op: "move", target: dot, by: [Math.round((to - from) * 10) / 10, 0], arc: Math.round(Math.min(50, 8 + Math.abs(to - from) * 0.25)) }, 800, { with: true });
    tl.add({ op: "text", at: [(from + to) / 2, y - 22 - Math.min(60, Math.abs(to - from) * 0.3), ], text: `${hops[i] > 0 ? "+" : "-"}${Math.abs(hops[i])}`, size: "s", ink: "accent" }, 300, { with: true });
  });
  tl.add({ op: "circle", c: [xOf(pos), y], r: 7, fill: "good", ink: "good" }, 300);
  // round 8 (Learning's to-studio 006): an ANSWER board's `mark` — { land: true } rings the final landing point and writes its
  // value under the line; { hop: i } thickens hop i and rings its landing, with its value. Answer role (a ring, a tick).
  let marked = null;
  if (c.mark != null) {
    const m = c.mark;
    if (c.hideResult) return { error: "mark_with_hideResult" };
    // (a mark names the landing or one hop the line draws, never both, never a hop it does not draw)
    if (m?.land === true && m?.hop != null) return { error: "mark_target_missing:land and hop both named" };
    const k = m?.land === true ? hops.length - 1 : Number.isInteger(m?.hop) && m.hop >= 0 && m.hop < hops.length ? m.hop : -1;
    if (k < 0) return { error: `mark_target_missing:${m?.hop != null ? `hop ${JSON.stringify(m.hop)}` : "no land or hop"} (the line draws hops 0-${hops.length - 1})` };
    const v = all[k + 1], x = round1(xOf(v));
    if (m.land !== true) tl.add({ op: "arrow", from: [round1(xOf(all[k])), y - 10], to: [x, y - 10], bend: hops[k] > 0 ? -0.6 : 0.6, weight: 3, role: ROLE.answer }, 500, { gap: 300 });
    tl.add({ op: "circle", c: [x, y], r: 13, weight: 2, role: ROLE.answer }, 400, { gap: 200 });
    tl.add({ id: "mark", op: "text", at: [x, y + 58], text: String(v), size: "m", role: ROLE.answer }, 400, { gap: 120 });
    marked = m.land === true ? `lands on ${v}` : `hop ${k + 1} lands on ${v}`;
  }
  const eq = [String(start), ...hops.flatMap((h) => [h > 0 ? "+" : "-", String(Math.abs(h))]), "=", c.hideResult ? "?" : String(pos)];
  // (STUDIO-09: the equation row is centred on the 400-wide board, so a long one with negatives still fits)
  const eqW = textBox(eq.join(" "), "m", [0, 0], "start").w;
  tl.add({ id: "eq", op: "numwork", at: [Math.round(Math.max(12, Math.min(60, (400 - eqW) / 2))), marked ? 276 : 250], layout: "equation", rows: [eq], weight: 2 }, 1000, { gap: 300 });
  return { facts: { start, hops: hops.map((h) => (h > 0 ? `+${h}` : `${h}`)).join(" "), end: c.hideResult ? "? (child works it out)" : pos, ...(marked ? { marked } : {}) } };
}

function columnOp(c, tl) {
  const { a, b } = c;
  const op = c.op === "sub" ? "sub" : "add";
  if (!isInt(a, 0, 99999) || !isInt(b, 0, 99999) || (op === "sub" && b > a)) return { error: "column_range" };
  const r = op === "add" ? a + b : a - b;
  const width = String(Math.max(a, b, r)).length;
  const digits = (n) => String(n).padStart(width, " ").split("");
  const da = digits(a), db = digits(b), dr = digits(r);
  // carries (add) / borrows (sub), computed column by column from the right: the column that RECEIVES one
  const receives = new Set();
  let carry = 0;
  for (let j = width - 1; j >= 0; j--) {
    const x = +da[j] || 0, y = +db[j] || 0;
    if (op === "add") { carry = x + y + carry >= 10 ? 1 : 0; }
    else { carry = x - y - carry < 0 ? 1 : 0; }
    if (carry && j > 0) receives.add(j - 1);
  }
  const cw = 34, right = 200 + (width * cw) / 2, colX = (j) => right - (width - j - 0.5) * cw;
  const rowY = [95, 140, 205];
  // the two numbers, column-aligned, the sign, the rule
  da.forEach((d, j) => { if (d.trim()) tl.add({ op: "text", at: [colX(j), rowY[0]], text: d, size: "l" }, 160, { gap: 40 }); });
  db.forEach((d, j) => { if (d.trim()) tl.add({ op: "text", at: [colX(j), rowY[1]], text: d, size: "l" }, 160, { gap: 40 }); });
  tl.add({ op: "text", at: [right - (width + 0.6) * cw, rowY[1]], text: op === "add" ? "+" : "-", size: "l" }, 200);
  tl.add({ op: "line", from: [right - (width + 1.1) * cw, 170], to: [right + 8, 170], weight: 2 }, 500, { gap: 150 });
  // then the answer, right to left, each column's carry written small above its column just before that column
  const claims = [];
  for (let j = width - 1; j >= 0; j--) {
    if (op === "sub" && receives.has(j)) tl.add({ op: "text", at: [colX(j), 55], text: "-1", size: "s", ink: "mark" }, 260, { gap: 200 });
    // hideResult: each answer cell is "?" (the column method shown, the digits left to the child)
    if (dr[j].trim()) tl.add({ id: `r${j}`, op: "text", at: [colX(j), rowY[2]], text: c.hideResult ? "?" : dr[j], size: "l", ink: "accent" }, 300, { gap: 220 });
    // round 7 (M2): adding, a column that makes ten sends its 1 UP to the next column: the small 1 appears beside this
    // column's answer and rises to the top of the column on its left (ending where the still board wrote it)
    if (op === "add" && receives.has(j - 1)) {
      const id = tl.add({ op: "text", at: [colX(j) + 17, rowY[2] - 18], text: "1", size: "s", ink: "mark" }, 220, { gap: 160 });
      tl.add({ op: "move", target: id, by: [round1(colX(j - 1) - colX(j) - 17), round1(55 - (rowY[2] - 18))], arc: 10 }, 900, { gap: 80 });
      claims.push({ id, at: [colX(j - 1), 55] });
    }
  }
  return { claims, facts: { first: a, second: b, operation: op === "add" ? "add" : "subtract", result: c.hideResult ? "? (child works it out)" : r, carries: receives.size } };
}

const PLACES = ["O", "T", "H", "Th", "TTh", "L", "TL"];
/** The places a place-value `mark` names (to-studio 006), ones first, as PLACES. */
const MARK_PLACES = ["ones", "tens", "hundreds", "thousands", "ten-thousands", "lakhs", "ten-lakhs"];
function placeValue(c, tl) {
  const { value } = c;
  if (!isInt(value, 1, 9999999)) return { error: "value_range" };
  const digits = String(value).split("");
  const n = digits.length;
  const cw = Math.min(52, 320 / n), x0 = 200 - (n * cw) / 2, y0 = 80;
  digits.forEach((d, i) => {
    const place = PLACES[n - 1 - i];
    tl.add({ op: "rect", at: [x0 + i * cw, y0], w: cw - 4, h: 90, weight: 1 }, 260, { gap: 60 });
    tl.add({ op: "text", at: [x0 + i * cw + (cw - 4) / 2, y0 + 22], text: place, size: "s", ink: "soft" }, 200, { with: true });
  });
  // round 7 (M2): the number is written under the boxes digit by digit, then each digit RISES into its place box, ones
  // first (a digit's value is the place it lands in); then the Indian grouping under it
  const claims = [];
  digits.forEach((d, i) => tl.add({ id: `d${i}`, op: "text", at: [x0 + i * cw + (cw - 4) / 2, 222], text: d, size: "l", ink: "accent" }, 200, { gap: 60 }));
  for (let i = n - 1; i >= 0; i--) {
    tl.add({ op: "move", target: `d${i}`, by: [0, y0 + 62 - 222] }, 600, { gap: 160 });
    claims.push({ id: `d${i}`, at: [x0 + i * cw + (cw - 4) / 2, y0 + 62] });
  }
  const indian = value.toLocaleString("en-IN");
  tl.add({ id: "num", op: "text", at: [200, 262], text: indian, size: "l" }, 900, { gap: 300 });
  // round 8 (Learning's to-studio 006): an ANSWER board's `mark` { place, value? } — that place's digit ringed (where it lands
  // in its box); with value: true its value written over the boxes ("8 → 800"), in the answer role
  let marked = null;
  if (c.mark != null) {
    const p = MARK_PLACES.indexOf(c.mark?.place);
    if (p < 0 || p >= n) return { error: `mark_target_missing:place ${JSON.stringify(c.mark?.place ?? null)} (${value} has ${MARK_PLACES.slice(0, n).join(", ")})` };
    const i = n - 1 - p, cx = round1(x0 + i * cw + (cw - 4) / 2);
    tl.add({ op: "circle", c: [cx, y0 + 62], r: round1(Math.min(22, (cw - 4) / 2 - 1)), weight: 2, role: ROLE.answer }, 500, { gap: 300 });
    const digit = digits[i], worth = String(Number(digit) * 10 ** p);
    if (c.mark.value === true) {
      const t = `${digit} → ${worth}`;
      tl.add({ id: "mark", op: "text", at: [cx, 52], text: t, size: "m", role: ROLE.answer, ...(textBox(t, "m").w / 2 > Math.min(cx, 400 - cx) - 22 ? { align: cx < 200 ? "start" : "end", at: [cx < 200 ? 6 : 372, 52] } : {}) }, 500, { gap: 160 });
    }
    marked = `${c.mark.place}: ${digit}${c.mark.value === true ? ` = ${worth}` : ""}`;
  }
  return { facts: { number: indian, digits: n, places: PLACES.slice(0, n).reverse().join(" "), ...(marked ? { marked } : {}) }, claims };
}

/** Learning (c4 s2 e1, 2026-11-08): an optional short `title` over a groups board — "8 ka 1/2 = 4", the fraction the board
 *  shows. → its facts, or { error }. */
function groupsTitle(c, tl) {
  if (c.title === undefined) return {};
  const t = String(c.title);
  if (!fitsLabel(t) || textProblem(t)) return { error: "groups_title" };
  writeFit(tl, t, 200, 26, 360, {}, { id: "title", ink: "accent", gap: 0, size: "m" });
  return { title: t };
}
/**
 * Studio 014 item 5: `as: "rows"` — the second view of groups of unequal sizes: each group a row of cells (one cell per
 * thing), every row starting at the same edge, its size written at its end as the board writes it — so how the groups
 * differ is seen as how far each row runs. Counts are the board's ({ groups, values }).
 */
function groupRows(c, tl) {
  const sizes = c.sizes;
  if (!Array.isArray(sizes) || sizes.length < 2 || sizes.length > 6 || sizes.some((n) => !isInt(n, 1, 10)) || c.equalTo != null) return { error: "groups_rows" };
  const cell = 26, x0 = 60, pitch = sizes.length > 4 ? 40 : 52, top = Math.round((BOARD.h - ((sizes.length - 1) * pitch + cell)) / 2);
  sizes.forEach((n, g) => {
    const y = top + g * pitch;
    tl.add({ id: `g${g}`, op: "rect", at: [x0, y], w: n * cell, h: cell, weight: 2 }, 300 + n * 40, { gap: g ? 200 : 0 });
    const pts = [];
    for (let i = 1; i < n; i++) { const x = x0 + i * cell, up = (pts.length / 2) % 2 === 0; pts.push([x, up ? y : y + cell], [x, up ? y + cell : y]); }
    if (pts.length) tl.add({ op: "stroke", points: pts, weight: 1 }, 200 + n * 30, { gap: 60 });
    tl.add({ op: "text", at: [x0 + n * cell + 22, y + cell / 2], text: String(n), size: "s", ink: "soft" }, 300, { gap: 120 });
  });
  return { counts: { groups: sizes.length, values: sizes.map(String) }, facts: { view: "rows", groups: sizes.length, sizes: sizes.join(", "), total: sizes.reduce((a, b) => a + b, 0), equal: "no" } };
}
/**
 * round d41 (ST, the c4 pencil worked example: "15 pencil" before they are dealt drew nothing to look at — equal-groups needs
 * 2-6 groups, a shade-grid of 15 reads as 3 × 5): `heap: N` (2-40) — N things in ONE heap, no groups, no containers, no sum:
 * the collection before it is shared out. The things are dots on a triangular lattice nearest the centre (the same heap every
 * time for the same N), one at a time; an optional `title` over it ("15 pencil"). counts { heap: N }.
 */
export const HEAP_MAX = 40;
function heapBoard(c, tl) {
  const N = c.heap;
  if (!isInt(N, 2, HEAP_MAX)) return { error: "heap_range" };
  // (a heap is no groups: it takes none of the groups' own params)
  if (["groups", "each", "sizes", "equalTo", "as", "hideResult", "showSum"].some((k) => c[k] !== undefined)) return { error: "heap_with_groups" };
  // (review B1: its title names the heap — every number in it is N, and it names no groups and no sum)
  if (c.title !== undefined) {
    const t = String(c.title);
    if ((t.match(/\d+(?:\.\d+)?/g) ?? []).some((v) => Number(v) !== N) || /\b(?:groups?|samooh)\b/iu.test(t) || /[×=÷+*]|\d\s*x\s*\d/i.test(t)) return { error: "heap_title" };
  }
  const head = groupsTitle(c, tl);
  if (head.error) return head;
  const r = 8, pitch = 21;
  // the lattice points nearest the centre (ties broken by angle, so the heap is the same every time and roughly round)
  const pts = [];
  for (let j = -7; j <= 7; j++) for (let i = -9; i <= 9; i++) {
    const x = (i + (j % 2 ? 0.5 : 0)) * pitch, y = j * pitch * 0.866;
    pts.push({ x, y, d: Math.hypot(x, y * 1.15), a: Math.atan2(y, x) });
  }
  pts.sort((p, q) => p.d - q.d || p.a - q.a);
  const take = pts.slice(0, N).sort((p, q) => p.y - q.y || p.x - q.x);
  // (review C5: centred on the heap's own middle; under a title, its top a fixed gap below the title — no empty band)
  const mx = (Math.min(...take.map((p) => p.x)) + Math.max(...take.map((p) => p.x))) / 2, ys = take.map((p) => p.y), hh = (Math.max(...ys) - Math.min(...ys)) / 2;
  const cx = 200 - mx, cy = (head.title ? 62 + r + hh : 150) - (Math.min(...ys) + Math.max(...ys)) / 2;
  const each = N > 20 ? 50 : 90;
  take.forEach((p, k) => tl.add({ id: `h${k}`, op: "circle", c: [round1(cx + p.x), round1(cy + p.y)], r, fill: "accent", ink: "accent", weight: 1 }, each, { gap: k ? 30 : 200 }));
  // (review C3: the screen's shape is a drawing, never "groups" — Brain's screen contract reads facts.shape first)
  return { counts: { heap: N }, facts: { ...head, shape: "drawing", heap: `${N} things in one heap`, groups: "none yet" } };
}
function equalGroups(c, tl) {
  if (c.heap !== undefined) return heapBoard(c, tl);
  if (c.as === "rows") return groupRows(c, tl);
  if (Array.isArray(c.sizes)) return unequalGroups(c, tl);
  const { groups, each } = c;
  if (!isInt(groups, 2, 6) || !isInt(each, 1, 8)) return { error: "groups_range" };
  const head = groupsTitle(c, tl);
  if (head.error) return head;
  const gw = 340 / groups;
  // round 7 (M2): all the dots first, in one heap under the groups; then they are SHARED OUT, one group at a time, each
  // dot sliding to its place in its group (ending where the still board drew it): "equal groups" seen happening
  const N = groups * each, hc = Math.min(12, N), claims = [];
  for (let g = 0; g < groups; g++) tl.add({ op: "ellipse", c: [30 + g * gw + gw / 2, 110], rx: gw / 2 - 6, ry: 62, weight: 1 }, 300, { gap: 80 });
  const heap = (k) => [200 - ((hc - 1) * 12) / 2 + (k % hc) * 12, 188 + Math.floor(k / hc) * 11];
  for (let k = 0; k < N; k++) tl.add({ id: `g${k}`, op: "circle", c: heap(k), r: 4.5, fill: "accent", ink: "accent", weight: 1 }, 40, { gap: 10 });
  for (let g = 0; g < groups; g++) {
    const gx = 30 + g * gw;
    for (let i = 0; i < each; i++) {
      const cols = each > 4 ? 2 : 1, k = g * each + i;
      const x = gx + gw / 2 + (cols === 2 ? (i % 2 ? 9 : -9) : 0), y = 110 - ((Math.ceil(each / cols) - 1) * 13) / 2 + Math.floor(i / cols) * 13;
      const [hx, hy] = heap(k);
      tl.add({ op: "move", target: `g${k}`, by: [round1(x - hx), round1(y - hy)] }, 650, i ? { with: true } : { gap: 220 });
      claims.push({ id: `g${k}`, c: [round1(hx + round1(x - hx)), round1(hy + round1(y - hy))] });
    }
  }
  // (Studio 015 item 5: `showSum: false` — no sum line under the groups: "5 × 1 = 5" under five whole laddoos, c6-ch07 s3, is
  // no step of the card's)
  if (c.showSum !== undefined && typeof c.showSum !== "boolean") return { error: "groups_show_sum" };
  if (c.showSum !== false) tl.add({ id: "eq", op: "numwork", at: [110, 240], layout: "equation", rows: [[String(groups), "×", String(each), "=", c.hideResult ? "?" : String(groups * each)]], weight: 2 }, 1000, { gap: 300 });
  return { counts: { groups, each }, facts: { ...head, groups, each, ...(c.showSum === false ? {} : { total: c.hideResult ? "? (child works it out)" : groups * each }) }, claims };
}

/**
 * Learning's D1 (c4 s2 checks[1] marbles 7, 3, 3, 3; pencils 6, 3, 3): equal-groups@1 with `sizes` [2-6 groups of 1-10] —
 * the same heap shared out into groups of THESE sizes, the groups not all the same. No equation: whether it is a fair share
 * is the card's question. counts { groups, values: the sizes }.
 */
function unequalGroups(c, tl) {
  const sizes = c.sizes;
  if (sizes.length < 2 || sizes.length > 6 || sizes.some((n) => !isInt(n, 1, 10))) return { error: "groups_sizes" };
  const N = sizes.reduce((a, b) => a + b, 0);
  // (Learning's D7, main 2026-11-09: `equalTo` {groups, each} — the SAME things shared equally, drawn beside the given
  // groups: c4's marbles 7, 3, 3, 3 beside 4 × 4, pencils 6, 3, 3 beside 3 × 4; the card's why compares with that share)
  const eq = c.equalTo && typeof c.equalTo === "object" ? c.equalTo : null;
  if (eq && (!isInt(eq.groups, 2, 6) || !isInt(eq.each, 1, 8) || eq.groups * eq.each !== N)) return { error: "groups_equal_to" };
  const head = groupsTitle(c, tl);
  if (head.error) return head;
  // (with the equal share beside them, the given groups take the left half, the share the right; a line between them)
  const [x0, W] = eq ? [12, 186] : [30, 340];
  const groups = sizes.length, gw = W / groups, hc = Math.min(eq ? 11 : 12, N), claims = [];
  const ry = eq ? 62 : 66;
  for (let g = 0; g < groups; g++) tl.add({ op: "ellipse", c: [round1(x0 + g * gw + gw / 2), 110], rx: round1(gw / 2 - (eq ? 4 : 6)), ry, weight: 1 }, 300, { gap: 80 });
  const hx0 = x0 + W / 2;
  const heap = (k) => [round1(hx0 - ((hc - 1) * 12) / 2 + (k % hc) * 12), 196 + Math.floor(k / hc) * 11];
  for (let k = 0; k < N; k++) tl.add({ id: `g${k}`, op: "circle", c: heap(k), r: 4.5, fill: "accent", ink: "accent", weight: 1 }, 40, { gap: 10 });
  const spot = (gx, w, each, i) => { const cols = each > 4 ? 2 : 1; return [round1(gx + w / 2 + (cols === 2 ? (i % 2 ? 9 : -9) : 0)), round1(110 - ((Math.ceil(each / cols) - 1) * 13) / 2 + Math.floor(i / cols) * 13)]; };
  let k = 0;
  sizes.forEach((each, g) => {
    const gx = x0 + g * gw;
    for (let i = 0; i < each; i++, k++) {
      const [x, y] = spot(gx, gw, each, i);
      const [hx, hy] = heap(k);
      tl.add({ op: "move", target: `g${k}`, by: [round1(x - hx), round1(y - hy)] }, 650, i ? { with: true } : { gap: 220 });
      claims.push({ id: `g${k}`, c: [round1(hx + round1(x - hx)), round1(hy + round1(y - hy))] });
    }
    // each group's own count under it
    tl.add({ op: "text", at: [round1(gx + gw / 2), 196], text: String(each), size: "s", ink: "soft" }, 300, { gap: 120 });
  });
  if (eq) {
    tl.add({ op: "line", from: [204, 50], to: [204, 210], weight: 1, ink: "soft" }, 300, { gap: 300 });
    const ex0 = 210, ew = 180 / eq.groups;
    for (let g = 0; g < eq.groups; g++) {
      const gx = ex0 + g * ew;
      tl.add({ op: "ellipse", c: [round1(gx + ew / 2), 110], rx: round1(ew / 2 - 4), ry, weight: 1 }, 300, { gap: 80 });
      // (the share's dots in another ink, a shade smaller: they are what each WOULD get, not more of the same things — and
      // the gate's W8 counts them as their own family: 16 beside 16, never "32")
      for (let i = 0; i < eq.each; i++) tl.add({ op: "circle", c: spot(gx, ew, eq.each, i), r: 4, fill: "good", ink: "good", weight: 1 }, 40, { gap: 10 });
      tl.add({ op: "text", at: [round1(gx + ew / 2), 196], text: String(eq.each), size: "s", ink: "soft" }, 300, { gap: 120 });
    }
  }
  return { counts: { groups, values: sizes.map(String), ...(eq ? { equalTo: { groups: eq.groups, each: eq.each } } : {}) },
    facts: { ...head, groups, sizes: sizes.join(", "), total: N, equal: sizes.every((n) => n === sizes[0]) ? "yes" : "no", ...(eq ? { equalShare: `${eq.groups} groups of ${eq.each}` } : {}) }, claims };
}

// ───────────────────────────── diagrams ─────────────────────────────

/** Does this label fit `maxW` on one line (m or s) or split over two lines at s? (writeFit's rule, without drawing.) */
function canFit(text, maxW) {
  if (sizeFor(text, maxW)) return true;
  const words = text.split(/\s+/);
  for (let k = 1; k < words.length; k++) if (Math.max(textBox(words.slice(0, k).join(" "), "s").w, textBox(words.slice(k).join(" "), "s").w) <= maxW) return true;
  return false;
}

/** The drawn width of a label as writeFit would lay it out in `maxW` (one line, or the wider of two), or null. */
function fitWidth(text, maxW) {
  const one = sizeFor(text, maxW);
  if (one) return textBox(text, one).w;
  const words = text.split(/\s+/);
  let best = null;
  for (let k = 1; k < words.length; k++) {
    const w = Math.max(textBox(words.slice(0, k).join(" "), "s").w, textBox(words.slice(k).join(" "), "s").w);
    if (w <= maxW && (best === null || w < best)) best = w;
  }
  return best;
}

/** A bent arrow's path as points (its quadratic curve sampled), the same curve shared/whiteboard.js draws. */
function bentLeg(a, b, bend) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  const ctl = [mx - (dy / len) * bend * len * 0.5, my + (dx / len) * bend * len * 0.5];
  return [0, 0.25, 0.5, 0.75, 1].map((t) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * ctl[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * ctl[1] + t * t * b[1]]);
}
/** A token that travels the legs in order (round 7, M2): it appears at the first leg's start, follows each leg, and steps
 *  straight from one leg's end to the next's start. → the claim on where it ends. */
function tour(tl, legs) {
  if (!legs.length) return [];
  const start = legs[0][0];
  const id = tl.add({ op: "circle", c: [round1(start[0]), round1(start[1])], r: 5, fill: "mark", ink: "mark", weight: 1 }, 200, { gap: 260 });
  let at = [round1(start[0]), round1(start[1])];
  for (const leg of legs) {
    const path = leg.map((q) => [round1(q[0] - at[0]), round1(q[1] - at[1])]).filter((q, i) => i || q[0] || q[1]);
    if (path.length) tl.add({ op: "follow", target: id, path }, 800, { gap: 60 });
    at = [at[0] + path.at(-1)[0], at[1] + path.at(-1)[1]];
  }
  return [{ id, c: [round1(at[0]), round1(at[1])] }];
}

function flow(c, tl) {
  const steps = c.steps;
  if (!Array.isArray(steps) || steps.length < 2 || steps.length > 6 || !steps.every(fitsLabel)) return { error: "steps" };
  const n = steps.length;
  // Layout, first that fits every label: one row left to right (≤ 3 steps); one column top to bottom (≤ 3); two columns
  // read top to bottom, then the next column (4-6). Boxes are sized to the board, never to the text. The last box ends 16
  // units above the board's bottom (QA round 5 D09: at 300 its stroke was cut at the phone stage's bottom edge).
  const rowW = 340 / n - 18;
  const layout = n <= 3 && steps.every((t) => canFit(t, rowW - 10)) ? "row" : n <= 3 ? "col" : "two";
  const perCol = layout === "two" ? Math.ceil(n / 2) : n;
  const bw = layout === "row" ? rowW : layout === "col" ? 240 : 160;
  const bh = layout === "row" ? 64 : Math.min(58, 250 / perCol - 18);
  const pos = steps.map((_, i) => layout === "row" ? [30 + i * (bw + 18) + bw / 2, 150]
    : [layout === "col" ? 200 : i < perCol ? 105 : 295, 30 + bh / 2 + (i % perCol) * ((254 - bh) / Math.max(1, perCol - 1))]);
  for (let i = 0; i < n; i++) {
    const [x, y] = pos[i];
    if (i > 0) {
      const [px, py] = pos[i - 1];
      const sameRow = Math.abs(py - y) < 1, sameCol = Math.abs(px - x) < 1;
      const from = sameRow ? [px + bw / 2 + 3, py] : sameCol ? [px, py + bh / 2 + 3] : [px + bw / 2 + 3, py];
      const to = sameRow ? [x - bw / 2 - 3, y] : sameCol ? [x, y - bh / 2 - 3] : [x - bw / 2 - 3, y];
      tl.add({ op: "arrow", from, to, ink: "accent", ...(sameRow || sameCol ? {} : { bend: 0.2 }), __step: i }, 450, { gap: 160 });
    }
    tl.add({ id: `b${i}`, op: "rect", at: [x - bw / 2, y - bh / 2], w: bw, h: bh, round: 10, weight: 2 }, 420, { gap: 80 });
    if (!writeFit(tl, steps[i], x, y + 2, bw - 10, {}, { id: `t${i}` })) return { error: `label_too_wide:${i}` };
  }
  // round 7 (M2): then the process RUNS: a token goes along every arrow in order, step to step, ending at the last step
  const legs = [];
  for (let i = 1; i < n; i++) {
    const a = tl.ops.find((o) => o.op === "arrow" && o.__step === i);
    if (a) legs.push(a.bend ? bentLeg(a.from, a.to, a.bend) : [a.from, a.to]);
  }
  for (const o of tl.ops) delete o.__step;
  const claims = tour(tl, legs);
  return { facts: Object.fromEntries([["steps", n], ...steps.map((s, i) => [`step${i + 1}`, s])]), claims };
}

function cycle(c, tl) {
  const stages = c.stages;
  if (!Array.isArray(stages) || stages.length < 3 || stages.length > 6 || !stages.every(fitsLabel)) return { error: "stages" };
  const n = stages.length, cx = 200, cy = 152, rx = n <= 4 ? 130 : 128, ry = 100, legs = [], placed = [];
  const at = (i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
  for (let i = 0; i < n; i++) {
    const maxW = n <= 4 ? 160 : 140;
    const fw = fitWidth(stages[i], maxW);
    if (fw === null) return { error: `label_too_wide:${i}` };
    const [x0, y] = at(i);
    // keep the word on the board: its centre moves in from the edge by half its width
    const x = Math.min(400 - fw / 2 - 4, Math.max(fw / 2 + 4, x0));
    writeFit(tl, stages[i], x, y, maxW, {}, { id: `t${i}`, ms: 550, gap: 120, ink: i === 0 ? "accent" : undefined });
    placed.push({ x, y, w: fw });
    const [nx0, ny] = at((i + 1) % n);
    const nxt = stages[(i + 1) % n], nh = (fitWidth(nxt, n <= 4 ? 160 : 140) ?? 0) / 2 + 4;
    const nx = Math.min(400 - nh, Math.max(nh, nx0));
    // the arrow runs between the two labels along the loop, shortened so it never touches either word
    const sx = x + (nx - x) * 0.32, sy = y + (ny - y) * 0.32, ex = x + (nx - x) * 0.68, ey = y + (ny - y) * 0.68;
    tl.add({ op: "arrow", from: [sx, sy], to: [ex, ey], bend: -0.25, ink: "accent" }, 450, { gap: 140 });
    legs.push(bentLeg([sx, sy], [ex, ey], -0.25));
  }
  if (c.centre && fitsLabel(c.centre)) {
    // (round 8 item 7: the centre word fits BETWEEN the stage words on its row, not only within 150: with the measured faces
    // "water cycle" fits 150 at m and ran into "collection" at the left)
    const row = placed.filter((p) => Math.abs(p.y - cy) < 40);
    const room = Math.min(cx - Math.max(cx - 77, ...row.filter((p) => p.x < cx).map((p) => p.x + p.w / 2)), Math.min(cx + 77, ...row.filter((p) => p.x > cx).map((p) => p.x - p.w / 2)) - cx);
    const size = sizeFor(c.centre, 2 * room - 4);
    if (size) tl.add({ op: "text", at: [cx, cy], text: c.centre, size, ink: "soft" }, 500, { gap: 200 });
  }
  tl.add({ op: "highlight", target: "t0", style: "circle", ink: "mark" }, 600, { gap: 300 });
  // round 7 (M2): then one turn of the cycle: a token travels every arrow in order, back to where it began (a cycle
  // never ends: the last stage leads to the first)
  const claims = tour(tl, legs);
  return { facts: Object.fromEntries([["stages", n], ...stages.map((s, i) => [`stage${i + 1}`, s])]), claims };
}

/** Studio 014 (dc-r8-director31 item 5): a unit word, one spelling per unit ("metre" and "m" are one unit). */
const UNIT_ONE = { m: "m", metre: "m", meter: "m", metres: "m", meters: "m", cm: "cm", km: "km", mm: "mm" };
/**
 * Studio 014 item 1: a compare@1 table whose every item is a quantity in ONE unit ("20 cm"; "36 cm ka 1/3" — a share of a
 * length) as the to-scale bars its `scale` view draws: one bar per item in table order, or — when one column holds ONE length
 * and the other column's lengths add up to it exactly ("16 cm" | "6 cm", "6 cm", "2 cm", "2 cm") — that whole as one bar cut
 * at its pieces. A share's bar is the whole it is a share of, uncut and labelled as the table labels it: the share's own
 * length is what such a card asks (c6-ch07-t01 c2, "kiska hissa lamba hai?"), so it is never cut or shaded.
 * → { unit, whole?: { title, label, n, pieces: [{ label, n }], piecesTitle }, bars?: [{ title, label, n }] } or null. PURE.
 */
export function compareScaleOf(c) {
  const Q = /^(\d+(?:\.\d+)?)\s*(\p{L}+)(?:\s+ka\s+(\d+)\s*\/\s*(\d+))?$/u;
  const cols = [];
  for (const side of [c?.left, c?.right]) {
    if (!side || !Array.isArray(side.items) || !side.items.length) return null;
    const items = side.items.map((t) => {
      const label = String(t ?? "").trim(), m = Q.exec(label);
      if (!m) return null;
      const n = Number(m[1]), unit = UNIT_ONE[m[2].toLowerCase()] ?? m[2].toLowerCase();
      if (m[3] && !(Number(m[3]) >= 1 && Number(m[3]) <= Number(m[4]) && Number(m[4]) <= 12)) return null;
      return n > 0 && n <= 10000 ? { label, n, unit, share: !!m[3] } : null;
    });
    if (items.some((x) => !x)) return null;
    cols.push({ title: String(side.title ?? "").trim(), items });
  }
  const all = cols.flatMap((col) => col.items);
  if (new Set(all.map((x) => x.unit)).size !== 1) return null;
  const unit = all[0].unit;
  for (const [w, p] of [[0, 1], [1, 0]]) {
    const W = cols[w], P = cols[p];
    if (W.items.length !== 1 || P.items.length < 2 || [...W.items, ...P.items].some((x) => x.share)) continue;
    if (Math.abs(P.items.reduce((a, x) => a + x.n, 0) - W.items[0].n) > 1e-6) continue;
    return { unit, whole: { title: W.title, label: W.items[0].label, n: W.items[0].n, piecesTitle: P.title, pieces: P.items.map(({ label, n }) => ({ label, n })) } };
  }
  // (bars all of one length restate the table's "the same" and draw nothing new: "3 bachche 2 roti | 5 bachche 2 roti")
  if (all.length > 4 || new Set(all.map((x) => x.n)).size < 2) return null;
  return { unit, bars: cols.flatMap((col) => col.items.map(({ label, n }, i) => ({ title: i ? "" : col.title, label, n }))) };
}
/** compare@1 `scale` (Studio 014 item 1): the table's lengths as bars in proportion (compareScaleOf), every word the table's
 *  own. Counts are the table's (derivedCounts reads left / right, as for the table). */
function compareScale(c, tl) {
  const s = compareScaleOf(c);
  if (!s) return { error: "compare_scale_items" };
  // (laid out for the split's panel too — board-first SPLIT_BOARD: 0.8 of this geometry with every word one size up — so two
  // words side by side are spaced by their m widths at that scale, never only by their widths here)
  const K = 0.8, wm = (t) => textBox(t, "m").w, after = (x, w0, t, pad = 10) => round1(x + (w0 + pad + wm(t) / 2) / K);
  const H = 26;
  if (s.whole) {
    const w = s.whole, x0 = 30, W = 250, y = 120;
    if (w.title) tl.add({ id: "t0", op: "text", at: [after(x0, 0, w.title, 0), y - 46], text: w.title, size: "s", ink: "accent" }, 400, { gap: 0 });
    tl.add({ id: "b0", op: "rect", at: [x0, y], w: W, h: H, weight: 2 }, 800, { gap: 200 });
    const lx = after(x0 + W, 0, w.label);
    if (K * lx + wm(w.label) / 2 > K * 396) return { error: "compare_scale_label" };
    tl.add({ id: "l0", op: "text", at: [lx, y + H / 2], text: w.label, size: "s", ink: "accent" }, 400, { gap: 120 });
    let x = x0;
    w.pieces.forEach((p, i) => {
      const x1 = round1(x + (p.n / w.n) * W), mid = round1((x + x1) / 2);
      if (i < w.pieces.length - 1) tl.add({ id: `k${i}`, op: "line", from: [x1, y - 6], to: [x1, y + H + 6], weight: 2, ink: "accent" }, 300, { gap: 160 });
      // (a piece too short for its label has it above the bar, the next below, so neighbours never overlap — as unrolled@1)
      const roomy = wm(p.label) + 6 <= (x1 - x) * K;
      tl.add({ id: `p${i}`, op: "text", at: [mid, roomy || i % 2 === 0 ? y + H + 20 : y - 18], text: p.label, size: "s" }, 400, { gap: 100 });
      x = x1;
    });
    if (w.piecesTitle) tl.add({ id: "t1", op: "text", at: [after(x0, 0, w.piecesTitle, 0), y + H + 62], text: w.piecesTitle, size: "s", ink: "accent" }, 400, { gap: 200 });
    return { facts: { view: "to scale", whole: `${w.label}: ${w.pieces.length} pieces`.slice(0, 40), pieces: w.pieces.map((p) => p.label).join(", ").slice(0, 40) } };
  }
  const max = Math.max(...s.bars.map((b) => b.n)), x0 = 30, W = 340, gap = s.bars.length > 3 ? 62 : 76;
  const top = Math.round((BOARD.h - ((s.bars.length - 1) * gap + H)) / 2) + 10;
  const facts = { view: "to scale" };
  for (const [i, b] of s.bars.entries()) {
    const y = top + i * gap, len = round1(Math.max(4, (b.n / max) * W));
    // (over each bar its column's title and its length, as the table writes them: words never run past the board)
    const tx = after(x0, 0, b.title || "", 0), lx = b.title ? after(x0, wm(b.title), b.label, 14) : after(x0, 0, b.label, 0);
    if (K * lx + wm(b.label) / 2 > K * 396) return { error: "compare_scale_label" };
    if (b.title) tl.add({ id: `t${i}`, op: "text", at: [tx, y - 14], text: b.title, size: "s", ink: "accent" }, 400, { gap: i ? 200 : 0 });
    tl.add({ id: `l${i}`, op: "text", at: [lx, y - 14], text: b.label, size: "s" }, 400, { gap: 80 });
    tl.add({ id: `b${i}`, op: "rect", at: [x0, y], w: len, h: H, weight: 2 }, 600 + Math.round(len * 2), { gap: 120 });
    facts[`bar${i + 1}`] = `${b.title ? `${b.title}: ` : ""}${b.label}`.slice(0, 40);
  }
  return { facts };
}
function compare(c, tl) {
  const { left, right } = c;
  const ok = (side) => side && fitsLabel(side.title) && Array.isArray(side.items) && side.items.length >= 1 && side.items.length <= 4 && side.items.every(fitsLabel);
  if (!ok(left) || !ok(right)) return { error: "sides" };
  if (c.scale === true) { if (c.mark != null) return { error: "compare_scale_mark" }; return compareScale(c, tl); }
  const colW = 175;
  // one size for both titles and one for all the items: the table reads as a table
  const titleSize = [left, right].every((d) => sizeFor(d.title, colW - 8) === "m") ? "m" : "s";
  const itemSize = [...left.items, ...right.items].every((t) => sizeFor(t, colW - 8) === "m") ? "m" : "s";
  for (const [i, side] of [left, right].entries()) {
    const x = 20 + i * 190 + colW / 2;
    if (!writeFit(tl, side.title, x, 36, colW - 8, {}, { id: `h${i}`, ink: "accent", gap: 150, size: titleSize })) return { error: "title_too_wide" };
    tl.add({ op: "line", from: [x - colW / 2 + 8, 62], to: [x + colW / 2 - 8, 62], ink: "accent", weight: 1 }, 300, { gap: 40 });
  }
  tl.add({ op: "line", from: [200, 30], to: [200, 280], weight: 1, ink: "soft" }, 500);
  const rows = Math.max(left.items.length, right.items.length);
  // (Learning 007, c6-ch07-t05: a stacked mixed fraction — "2 1/2 litre" — is taller than a line of words, and the added
  // answer line ran into it at the fixed 52 pitch: the rows are spaced by the tallest cell's real height)
  const cells = [...left.items, ...right.items, ...(c.mark?.add != null ? [String(c.mark.add)] : [])];
  let pitch = Math.max(52, ...cells.map((t) => textBox(String(t), itemSize, [0, 0], "middle").h + 14));
  // (Studio 015 item 5, c6-ch07 s3 e2 "5/2 laddoo, 1 se zyada": an item that wraps onto two lines, a stacked fraction in it, rose
  // across the title's rule and the live gate refused the board (W2 text_clear_of_lines) at run time. The rows are laid from
  // each cell's real extent: the first row starts clear of the rule, each row clear of the one above; a table that then runs
  // off the board is refused here, at author time — never on the child's screen)
  const RULE_Y = 62, GAP = 6;
  for (const [i, side] of [left, right].entries()) { const pl = fitPlan(side.title, colW - 8, titleSize); if (pl && fitExtent(pl, 36).bottom > RULE_Y - 2) return { error: `title_crosses_rule:${i}` }; }
  const ext = Array.from({ length: rows }, (_, r) => [left, right].map((side) => { const t = side.items[r]; if (!t) return null; const pl = fitPlan(t, colW - 8, itemSize); return pl ? fitExtent(pl, 0) : null; }).filter(Boolean));
  const above = (r) => Math.max(0, ...ext[r].map((e) => -e.top)), below = (r) => Math.max(0, ...ext[r].map((e) => e.bottom));
  const y0 = rows ? Math.max(100, RULE_Y + GAP + above(0)) : 100;
  for (let r = 1; r < rows; r++) pitch = Math.max(pitch, below(r - 1) + GAP + above(r));
  if (rows && y0 + (rows - 1) * pitch + below(rows - 1) > 290) return { error: "items_too_tall" };
  for (let r = 0; r < rows; r++) {
    for (const [i, side] of [left, right].entries()) {
      const t = side.items[r];
      if (!t) continue;
      if (!writeFit(tl, t, 20 + i * 190 + colW / 2, y0 + r * pitch, colW - 8, {}, { id: `c${i}${r}`, ms: 480, gap: i ? 60 : 220, size: itemSize })) return { error: `item_too_wide:${i}.${r}` };
    }
  }
  // round 8 (Learning's to-studio 006): an ANSWER board's `mark` — the chosen column (or one item in it) ringed and ticked,
  // or one value added to that column (`add`, written in the answer role: its own tick). A posing board never carries one.
  let marked = null;
  if (c.mark != null) {
    const m = c.mark;
    const i = m?.side === "left" ? 0 : m?.side === "right" ? 1 : -1;
    if (i < 0) return { error: `mark_target_missing:side ${JSON.stringify(m?.side ?? null)} (left or right)` };
    const side = [left, right][i], x = 20 + i * 190 + colW / 2;
    if (m.item != null && !(Number.isInteger(m.item) && m.item >= 0 && m.item < side.items.length)) return { error: `mark_target_missing:${m.side} item ${JSON.stringify(m.item)} (the column has items 0-${side.items.length - 1})` };
    if (m.item != null && m.add != null) return { error: "mark_target_missing:item and add both named (add appends, it rings nothing)" };
    if (m.add != null) {
      const t = String(m.add).trim();
      if (!t || t.includes("?") || [...t].length > 24 || !fitsLabel(t) || textProblem(t) || side.items.length >= 4) return { error: "mark_add" };
      if (!writeFit(tl, t, x, y0 + side.items.length * pitch, colW - 36, {}, { id: "mark", ms: 480, gap: 300, size: itemSize, role: ROLE.answer })) return { error: "mark_add_too_wide" };
      marked = `${side.title}: ${t}`;
    } else {
      const target = m.item != null ? `c${i}${m.item}` : `h${i}`;
      tl.add({ id: "mark", op: "highlight", target, style: "circle", role: ROLE.answer }, 600, { gap: 300 });
      marked = m.item != null ? `${side.title}: ${side.items[m.item]}` : side.title;
    }
  }
  // each column as its title and its items (sim lab 4ae682b3 p29: keys "left1" / "left2" on the facts row were spoken to the
  // child as names: "Screen par left1 standing line…", "Ab left2 ko imagine karo")
  const lists = (side, items) => {
    const out = {}; let k = 0, cur = "";
    for (const t of items) {
      if (cur && cur.length + 2 + t.length > 40) { out[`${side}${k ? "More" : "Items"}`] = cur; k++; cur = ""; }
      cur = cur ? `${cur}, ${t}` : t;
    }
    if (cur && k < 2) out[`${side}${k ? "More" : "Items"}`] = cur;
    return out;
  };
  return { facts: { left: left.title, right: right.title, rows, ...lists("left", left.items), ...lists("right", right.items), ...(marked ? { marked: marked.slice(0, 40) } : {}) } };
}

function parts(c, tl) {
  const { whole, parts: ps } = c;
  if (!fitsLabel(whole) || !Array.isArray(ps) || ps.length < 2 || ps.length > 6 || !ps.every(fitsLabel)) return { error: "parts" };
  const cx = 200, cy = 150;
  const ws = sizeFor(whole, 130);
  if (!ws) return { error: "whole_too_wide" };
  tl.add({ id: "whole", op: "ellipse", c: [cx, cy], rx: 74, ry: 32, weight: 2 }, 700);
  tl.add({ op: "text", at: [cx, cy + 2], text: whole, size: ws, ink: "accent" }, 450, { gap: 40 });
  const n = ps.length;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / n;
    const lx = cx + 150 * Math.cos(a), ly = cy + 112 * Math.sin(a);
    const fw = fitWidth(ps[i], 140);
    if (fw === null) return { error: `part_too_wide:${i}` };
    const half = fw / 2 + 4;
    tl.add({ op: "line", from: [cx + 78 * Math.cos(a), cy + 36 * Math.sin(a)], to: [cx + 118 * Math.cos(a), cy + 88 * Math.sin(a)], weight: 1 }, 320, { gap: 140 });
    writeFit(tl, ps[i], Math.min(400 - half, Math.max(half, lx)), Math.min(270, Math.max(30, ly)), 140, {}, { id: `p${i}`, ms: 450 });
  }
  return { facts: { whole, parts: n, ...Object.fromEntries(ps.map((p, i) => [`part${i + 1}`, p])) } };
}

/** Vetted sketches: code-drawn strokes plus named anchor points a label may point at (left / right label columns). */
const SKETCH = {
  plant: {
    // round 7 (C1 board richness): drawn as a teacher draws it: soil, roots branching under it, a curved stem, two real
    // leaves with midribs, a hanging fruit on its own stalk and a five-petal flower; every anchor ON the part it names
    strokes: [
      { op: "line", from: [128, 250], to: [272, 250], ink: "soft", weight: 2 },                             // soil
      // the ground under it, hatched as a textbook does, clear of the roots; "soil" points at the first hatch, so its
      // leader no longer runs along the soil line
      ...[136, 152, 168, 236, 252, 268].map((x) => ({ op: "line", from: [x, 253], to: [x - 8, 263], ink: "soft", weight: 1 })),
      { op: "stroke", points: [[140, 256], [134, 262]], ink: "soft", weight: 1 },
      { op: "stroke", points: [[260, 256], [254, 262]], ink: "soft", weight: 1 },
      { op: "stroke", points: [[200, 250], [199, 268], [201, 286]], ink: "chalk", weight: 2 },               // tap root
      { op: "stroke", points: [[200, 258], [186, 268], [176, 280]], ink: "chalk", weight: 1 },               // side roots
      { op: "stroke", points: [[200, 262], [214, 272], [224, 284]], ink: "chalk", weight: 1 },
      { op: "stroke", points: [[200, 250], [203, 210], [199, 160], [200, 104]], ink: "good", weight: 3 },     // stem
      { op: "polygon", points: [[201, 196], [184, 184], [164, 180], [148, 186], [164, 198], [184, 200]], fill: "good", ink: "good" }, // leaf (left)
      { op: "line", from: [199, 194], to: [154, 187], ink: "chalk", weight: 1 },                             // its midrib
      { op: "polygon", points: [[200, 164], [217, 152], [237, 148], [253, 154], [237, 166], [217, 168]], fill: "good", ink: "good" }, // leaf (right)
      { op: "line", from: [202, 162], to: [247, 155], ink: "chalk", weight: 1 },
      { op: "stroke", points: [[200, 140], [190, 144], [184, 150]], ink: "good", weight: 1 },               // fruit stalk
      { op: "circle", c: [180, 158], r: 8, fill: "mark", ink: "mark" },                                      // fruit
      { op: "circle", c: [200, 74], r: 8, fill: "accent", ink: "accent" },                                   // petals
      { op: "circle", c: [212, 83], r: 8, fill: "accent", ink: "accent" },
      { op: "circle", c: [207, 97], r: 8, fill: "accent", ink: "accent" },
      { op: "circle", c: [193, 97], r: 8, fill: "accent", ink: "accent" },
      { op: "circle", c: [188, 83], r: 8, fill: "accent", ink: "accent" },
      { op: "circle", c: [200, 87], r: 5, fill: "mark", ink: "mark" },                                       // its centre
    ],
    anchors: { flower: [212, 80], leaf: [240, 156], stem: [201, 220], root: [210, 276], soil: [128, 263], fruit: [176, 160] },
  },
  circuit: {
    // round 7 (C1 board richness): a closed circuit as a textbook draws it: a cell (long and short plate) on the left,
    // a bulb with its filament on top, a switch on the right, wires joining them; every anchor ON the part it names
    strokes: [
      { op: "line", from: [150, 110], to: [182, 110], weight: 2 },                                          // wire: top left
      { op: "line", from: [218, 110], to: [250, 110], weight: 2 },                                          // wire: top right
      { op: "line", from: [250, 110], to: [250, 166], weight: 2 },                                          // wire: right, to the switch
      { op: "line", from: [250, 206], to: [250, 230], weight: 2 },                                          // wire: right, below it
      { op: "line", from: [250, 230], to: [150, 230], weight: 2 },                                          // wire: bottom
      { op: "line", from: [150, 230], to: [150, 182], weight: 2 },                                          // wire: left, to the cell
      { op: "line", from: [150, 158], to: [150, 110], weight: 2 },
      { op: "line", from: [132, 182], to: [168, 182], weight: 3, ink: "accent" },                           // cell: long plate (+)
      { op: "line", from: [141, 170], to: [159, 170], weight: 3, ink: "accent" },                           // cell: short plate (-)
      { op: "line", from: [150, 170], to: [150, 158], weight: 2 },
      { op: "circle", c: [200, 110], r: 18, ink: "mark" },                                                  // bulb
      { op: "stroke", points: [[189, 117], [194, 103], [200, 115], [206, 103], [211, 117]], ink: "mark", weight: 1 }, // its filament
      { op: "circle", c: [250, 166], r: 3, fill: "chalk" },                                                 // switch: its two posts
      { op: "circle", c: [250, 206], r: 3, fill: "chalk" },
      { op: "line", from: [250, 206], to: [266, 172], weight: 2, ink: "good" },                             // switch: the lever
    ],
    anchors: { cell: [140, 182], bulb: [200, 96], switch: [258, 189], wire: [200, 230] },   // the cell: on its long plate
  },
  cellPlant: {
    // round 7 (C1 board richness): a plant cell as a textbook draws it: a wall, the membrane just inside it, a large
    // vacuole, the nucleus, chloroplasts in the cytoplasm; every anchor on the part it names. 156 wide, so the label
    // columns (x 58 and 342) stay clear of the wall
    strokes: [
      { op: "rect", at: [122, 70], w: 156, h: 160, weight: 3, ink: "good" },                                 // cell wall
      { op: "rect", at: [129, 77], w: 142, h: 146, weight: 1, ink: "chalk" },                                // membrane
      { op: "ellipse", c: [195, 160], rx: 40, ry: 45, fill: "soft", ink: "soft" },                            // vacuole
      { op: "circle", c: [245, 108], r: 15, fill: "accent", ink: "accent" },                                  // nucleus
      { op: "ellipse", c: [152, 98], rx: 10, ry: 6, fill: "good", ink: "good" },                              // chloroplasts
      { op: "ellipse", c: [252, 198], rx: 10, ry: 6, fill: "good", ink: "good" },
      { op: "ellipse", c: [152, 192], rx: 10, ry: 6, fill: "good", ink: "good" },
    ],
    anchors: { wall: [122, 150], membrane: [129, 214], vacuole: [195, 160], nucleus: [245, 108], chloroplast: [252, 198], cytoplasm: [258, 150] },
  },
  cellAnimal: {
    // an animal cell: a rounded membrane (no wall), cytoplasm, a nucleus with its nucleolus
    strokes: [
      { op: "ellipse", c: [200, 150], rx: 80, ry: 82, weight: 2, ink: "chalk" },                              // membrane
      { op: "circle", c: [207, 146], r: 22, fill: "accent", ink: "accent" },                                  // nucleus
      { op: "circle", c: [211, 141], r: 6, fill: "mark", ink: "mark" },                                       // nucleolus
    ],
    anchors: { membrane: [120, 150], nucleus: [214, 158], cytoplasm: [165, 190] },
  },
  atom: {
    // an atom (helium: 2 protons, 2 neutrons, 2 electrons, so it is neutral): the nucleus, one shell, two electrons on it
    strokes: [
      { op: "circle", c: [200, 150], r: 75, ink: "soft", weight: 1 },                                         // the shell
      { op: "circle", c: [200, 150], r: 20, ink: "chalk", weight: 1 },                                        // the nucleus
      { op: "circle", c: [193, 144], r: 6, fill: "accent", ink: "accent" },                                   // protons
      { op: "circle", c: [207, 156], r: 6, fill: "accent", ink: "accent" },
      { op: "circle", c: [207, 144], r: 6, fill: "chalk", ink: "chalk" },                                     // neutrons
      { op: "circle", c: [193, 156], r: 6, fill: "chalk", ink: "chalk" },
      { op: "circle", c: [253, 203], r: 5, fill: "mark", ink: "mark" },                                       // electrons, opposite on the shell
      { op: "circle", c: [147, 97], r: 5, fill: "mark", ink: "mark" },
    ],
    // anchors spread down the right column in the order they are labelled (shell, nucleus, neutron, electron), so no two
    // leaders cross; the electron's leader is the short one to the lower electron
    anchors: { proton: [193, 144], neutron: [207, 144], nucleus: [200, 130], electron: [253, 203], shell: [200, 75] },
  },
  flower: {
    strokes: [
      { op: "line", from: [200, 290], to: [200, 175], weight: 3, ink: "good" },
      { op: "ellipse", c: [160, 120], rx: 30, ry: 16, ink: "accent", fill: "accent" },
      { op: "ellipse", c: [240, 120], rx: 30, ry: 16, ink: "accent", fill: "accent" },
      { op: "ellipse", c: [200, 85], rx: 16, ry: 28, ink: "accent", fill: "accent" },
      { op: "circle", c: [200, 125], r: 15, ink: "mark", fill: "mark" },
      { op: "ellipse", c: [200, 168], rx: 30, ry: 9, ink: "good", fill: "good" },
      { op: "ellipse", c: [228, 240], rx: 24, ry: 9, ink: "good", fill: "good" },
    ],
    anchors: { petal: [160, 120], centre: [200, 125], stamen: [205, 118], pistil: [200, 130], sepal: [200, 168], stem: [200, 210], leaf: [228, 240] },
  },
  leaf: {
    strokes: [
      { op: "stroke", points: [[110, 150], [150, 100], [210, 80], [270, 95], [310, 150], [270, 205], [210, 220], [150, 200], [110, 150]], ink: "good" },
      { op: "line", from: [70, 160], to: [300, 150], ink: "good", weight: 2 },
      { op: "line", from: [170, 154], to: [205, 105], ink: "good", weight: 1 },
      { op: "line", from: [230, 152], to: [262, 108], ink: "good", weight: 1 },
      { op: "line", from: [170, 156], to: [205, 202], ink: "good", weight: 1 },
      { op: "line", from: [230, 152], to: [262, 196], ink: "good", weight: 1 },
    ],
    anchors: { blade: [250, 180], midrib: [200, 154], vein: [205, 108], stalk: [85, 159], tip: [305, 150], margin: [150, 100] },
  },
  insect: {
    strokes: [
      { op: "circle", c: [130, 150], r: 22, ink: "chalk" },
      { op: "ellipse", c: [190, 150], rx: 34, ry: 26, ink: "chalk" },
      { op: "ellipse", c: [275, 150], rx: 52, ry: 32, ink: "chalk" },
      { op: "stroke", points: [[120, 132], [100, 100], [88, 92]], ink: "chalk" },
      { op: "stroke", points: [[136, 130], [128, 96], [120, 84]], ink: "chalk" },
      { op: "line", from: [175, 172], to: [160, 215] }, { op: "line", from: [190, 176], to: [192, 222] }, { op: "line", from: [205, 172], to: [222, 215] },
      { op: "line", from: [175, 128], to: [160, 85] }, { op: "line", from: [190, 124], to: [192, 78] }, { op: "line", from: [205, 128], to: [222, 85] },
    ],
    anchors: { head: [130, 150], thorax: [190, 150], abdomen: [275, 150], antenna: [95, 98], leg: [192, 220], eye: [124, 146] },
  },
};
function label(c, tl) {
  const sk = SKETCH[c.sketch];
  if (!sk) return { error: "sketch" };
  const labels = Array.isArray(c.labels) ? c.labels.filter((l) => l && sk.anchors[l.anchor] && fitsLabel(l.text)) : [];
  if (labels.length < 2 || labels.length > 6 || new Set(labels.map((l) => l.anchor)).size !== labels.length) return { error: "labels" };
  sk.strokes.forEach((s, i) => tl.add({ ...s, id: `k${i}` }, s.op === "line" ? 280 : 520, { gap: 50 }));
  tl.pause(250);
  // labels go to the side their anchor is on, stacked, so leaders never cross the sketch's middle
  const left = labels.filter((l) => sk.anchors[l.anchor][0] < 200).sort((p, q) => sk.anchors[p.anchor][1] - sk.anchors[q.anchor][1]);
  const right = labels.filter((l) => sk.anchors[l.anchor][0] >= 200).sort((p, q) => sk.anchors[p.anchor][1] - sk.anchors[q.anchor][1]);
  const place = (list, x) => list.forEach((l, i) => {
    const y = 40 + (i * 230) / Math.max(1, list.length - 1 || 1) + (list.length === 1 ? 90 : 0);
    // a label wider than its column is moved in from the board's edge (4 units clear), never off it
    const w = textBox(l.text, "s").w;
    if (w > 120) throw new Error("label_too_wide");
    const lx = x < 200 ? Math.max(x, 4 + w / 2) : Math.min(x, 396 - w / 2);
    tl.add({ id: `l_${l.anchor}`, op: "label", at: [lx, Math.min(285, y)], text: l.text, to: sk.anchors[l.anchor], ink: "accent" }, 700, { gap: 220 });
  });
  try { place(left, 58); place(right, 342); } catch { return { error: "label_too_wide" }; }
  return { facts: { sketch: c.sketch, labels: labels.length, ...Object.fromEntries(labels.map((l, i) => [`label${i + 1}`, l.text])) } };
}


// ───────────────────────────── geometry and data (W2-B fixer, major 2) ─────────────────────────────
// Code-drawn like the number templates: every angle, vertex, cell and bar height is computed here from a few numbers and
// the kit's own words (codePick reads them from the posed item or the worked example).

const rad = (d) => (d * Math.PI) / 180;
/** An arc of radius r round (cx, cy) from 0° to `deg` (counter-clockwise, screen y down), as stroke points. */
const arcPts = (cx, cy, r, deg) => Array.from({ length: Math.max(3, Math.round(deg / 12) + 1) }, (_, k) => {
  const a = rad((deg * k) / Math.max(2, Math.round(deg / 12)));
  return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
});

/** An arc of radius r round (cx, cy) from a0° to a1° (counter-clockwise, screen y down), as rounded stroke points. */
const arcSpan = (cx, cy, r, a0, a1) => { const k = Math.max(3, Math.round(Math.abs(a1 - a0) / 12) + 1); return Array.from({ length: k }, (_, j) => { const a = rad(a0 + ((a1 - a0) * j) / (k - 1)); return [round1(cx + r * Math.cos(a)), round1(cy - r * Math.sin(a))]; }); };
/** Does segment p-q cross box b (Liang-Barsky, exact)? */
const segCrossesBox = (p, q, b) => {
  let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
  for (const [pp, qq] of [[-dx, p[0] - b.x], [dx, b.x + b.w - p[0]], [-dy, p[1] - b.y], [dy, b.y + b.h - p[1]]]) {
    if (pp === 0) { if (qq < 0) return false; continue; }
    const r = qq / pp; if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 <= t1;
};
/** Does polyline `pts` come within `pad` of box b (negative: only through its inside)? */
const polyHits = (pts, b, pad = 2) => { const g = { x: b.x - pad, y: b.y - pad, w: b.w + 2 * pad, h: b.h + 2 * pad }; return g.w > 0 && g.h > 0 && pts.some((p, i) => i > 0 && segCrossesBox(pts[i - 1], p, g)); };
const boxesMeet = (a, b, pad = 3) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
/** A text whose box is centred on (cx, cy): its op `at` and its box. */
const centredText = (t, size, cx, cy) => { const b0 = textBox(t, size); const at = [round1(cx), round1(cy - (b0.y + b0.h / 2))]; return { at, box: textBox(t, size, at) }; };
/** A text out along direction phi (degrees) from (ox, oy), its box `gap` beyond radius r. → { at, box, far } (far: the
 *  distance from (ox, oy) to the box's far edge along phi). */
const outwardText = (t, size, ox, oy, phi, r, gap) => {
  const b0 = textBox(t, size), ext = Math.abs((b0.w / 2) * Math.cos(rad(phi))) + Math.abs((b0.h / 2) * Math.sin(rad(phi))), d = r + gap + ext;
  return { ...centredText(t, size, ox + d * Math.cos(rad(phi)), oy - d * Math.sin(rad(phi))), far: d + ext };
};

/**
 * angle@1: 1-3 angles side by side, each two arms from a corner and its arc. `deg` 10-180 is the angle inside the arms;
 * 181-350 is a REFLEX angle (Learning's reader pass, 2026-11-11: "260°", "the 300° outside a 60° corner"): the arms open
 * at 360 − deg and the arc runs the long way round, OUTSIDE the arms, its degrees (or name) written beyond the arc on the
 * side away from both arms; `inside` (reflex only) also draws the corner's own arc, small, labelled with its degrees
 * (`inside: true`) or a short label ("?", "x"). A `mark` on a reflex angle thickens the OUTSIDE arc.
 */
function angle(c, tl) {
  const list = Array.isArray(c.angles) ? c.angles : [];
  if (list.length < 1 || list.length > 3 || !list.every((a) => a && isInt(a.deg, 10, 350) && (a.name === undefined || fitsLabel(a.name)) && (a.len === undefined || a.len === "short" || a.len === "long")
    && (a.inside === undefined || (a.deg > 180 && (a.inside === true || (typeof a.inside === "string" && fitsLabel(a.inside) && !textProblem(a.inside))))))) return { error: "angles" };
  const n = list.length, colW = 400 / n, Lbase = n === 1 ? 150 : n === 2 ? 110 : 82;
  // round 8 (Learning's to-studio 006): an ANSWER board's `mark` { index, show? } — "deg": angle i's measured arc, larger,
  // with its degrees written in the answer role (its tick); "bigger" (or none): angle i's arc thickened and its name ringed.
  // (2026-11-11: a mark naming an angle the board does not draw is refused, never moved to another angle)
  let mk = null;
  if (c.mark != null) {
    const i = c.mark?.index, show = c.mark?.show ?? "bigger";
    if (!["deg", "bigger"].includes(show)) return { error: "mark_show" };
    if (!Number.isInteger(i) || i < 0 || i >= n) return { error: `mark_target_missing:angle ${JSON.stringify(i ?? null)} (the board draws angles 0-${n - 1})` };
    mk = { i, show };
  }
  const facts = { angles: n }, claims = [], geo = [];
  for (const [i, a] of list.entries()) {
    if (a.deg > 180) {
      const g = reflexAngle(c, tl, a, i, n, colW, mk?.i === i ? mk : null);
      if (g.error) return g;
      claims.push(g.claim);
      facts[`angle${i + 1}`] = g.fact;
      geo.push(g);
      continue;
    }
    const th = rad(a.deg);
    // the arms are as long as the column allows for this opening (an obtuse angle spans more than its arm)
    // (Learning: "short arms, long arms, the same angle": `len` "short" draws the arms at half length; the opening is the same)
    const L = Math.min(Lbase, (colW - 14) / (Math.max(1, Math.cos(th)) - Math.min(0, Math.cos(th)))) * (a.len === "short" ? 0.5 : 1);
    const xs = [0, L, L * Math.cos(th)], minX = Math.min(...xs), maxX = Math.max(...xs);
    const vx = i * colW + colW / 2 - (minX + maxX) / 2, vy = n === 1 ? 215 : 205;
    tl.add({ id: `h${i}`, op: "line", from: [vx, vy], to: [vx + L, vy], weight: 2 }, 520, { gap: i ? 260 : 120 });
    // round 7 (M2): the second arm is drawn along the first, then TURNS open by the angle (an angle is an amount of turn);
    // it ends exactly where the still board drew it (a claim expand() checks)
    tl.add({ id: `r${i}`, op: "line", from: [vx, vy], to: [vx + L, vy], weight: 2, ink: "accent" }, 420, { gap: 90 });
    tl.add({ op: "rotate", target: `r${i}`, deg: -a.deg, about: [vx, vy] }, 700 + a.deg * 6, { gap: 120 });
    claims.push({ id: `r${i}`, to: [vx + L * Math.cos(th), vy - L * Math.sin(th)] });
    tl.add({ op: "circle", c: [vx, vy], r: 4, fill: "accent", ink: "accent", weight: 1 }, 160, { gap: 40 });
    if (a.deg === 90) tl.add({ id: `m${i}`, op: "stroke", points: [[vx + 20, vy], [vx + 20, vy - 20], [vx, vy - 20]], ink: "mark", weight: 2 }, 420, { gap: 200 });
    else tl.add({ id: `m${i}`, op: "stroke", points: arcPts(vx, vy, n === 1 ? 34 : 26, a.deg), ink: "mark", weight: 2 }, 520, { gap: 200 });
    const name = a.name ?? `${a.deg}°`;
    const nx = vx + (minX + maxX) / 2;
    if (n === 1) writeFit(tl, name, nx, 34, 380, {}, { id: `n${i}`, ink: "accent", gap: 220 });
    else writeFit(tl, name, nx, 262, colW - 8, {}, { id: `n${i}`, ink: "accent", gap: 220, size: "s" });
    facts[`angle${i + 1}`] = name;
    // one angle: its parts named in the kit's own words (arm, corner / vertex), leaders to the drawing
    if (n === 1 && c.arm && fitsLabel(c.arm)) tl.add({ op: "label", at: [vx + L * 0.72, vy + 34], text: c.arm, to: [vx + L * 0.72, vy + 4], ink: "soft" }, 520, { gap: 200 });
    if (n === 1 && c.vertex && fitsLabel(c.vertex)) tl.add({ op: "label", at: [Math.max(textBox(c.vertex, "s").w / 2 + 6, vx - 46), vy + 40], text: c.vertex, to: [vx - 3, vy + 3], ink: "soft" }, 520, { gap: 160 });
    geo.push({ vx, vy, L, th, deg: a.deg, name });
  }
  // Studio 014 item 2 (dc-r8-director31 ruling 2, c4-ch01-t02's picture turns drew nothing new): `tester` — the second view of
  // an angles board: each angle as drawn, then a right-angle corner (the paper tester the class 4 lesson folds) laid on it in a
  // lighter stroke, its corner on the angle's corner and one edge along its first arm, so the turned arm is seen inside the
  // corner, along its edge, or outside it. Nothing is written that names less, equal or more; a 90° angle keeps its mark.
  if (c.tester === true) {
    if (mk || geo.some((g) => g.reflex || g.deg > 180)) return { error: "angle_tester" };
    // (ONE tester for every angle on the board — the same corner whatever an angle's arm length — kept inside its column)
    const T0 = n === 1 ? 80 : n === 2 ? 60 : 50;
    for (const [i, g] of geo.entries()) {
      const T = round1(Math.min(T0, (i + 1) * colW - 6 - g.vx));
      tl.add({ id: `q${i}`, op: "polygon", points: [[round1(g.vx), round1(g.vy)], [round1(g.vx + T), round1(g.vy)], [round1(g.vx + T), round1(g.vy - T)], [round1(g.vx), round1(g.vy - T)]], ink: "soft", weight: 2 }, 600, { gap: i ? 200 : 400 });
    }
    facts.tester = "a right-angle corner laid on each angle";
  }
  if (mk) {
    const { i, show } = mk;
    const gi = geo[i];
    if (gi.reflex) {
      // (a reflex angle's mark is on its OUTSIDE arc — the angle asked — never the corner's inside arc)
      tl.add({ op: "stroke", points: gi.outArc, weight: 3, role: ROLE.answer }, 500, { gap: 300 });
      if (show === "deg") tl.add({ id: "mark", op: "text", at: gi.markAt, text: `${gi.deg}°`, size: gi.markSize, role: ROLE.answer }, 400, { gap: 120 });
      else tl.add({ id: "mark", op: "highlight", target: `n${i}`, style: "circle", role: ROLE.answer }, 500, { gap: 200 });
    } else {
      const { vx, vy, L, deg } = gi;
      const R = Math.min(L * 0.62, n === 1 ? 52 : 40);
      if (deg === 90) tl.add({ op: "stroke", points: [[vx + R * 0.6, vy], [vx + R * 0.6, vy - R * 0.6], [vx, vy - R * 0.6]], weight: 3, role: ROLE.answer }, 500, { gap: 300 });
      else tl.add({ op: "stroke", points: arcPts(vx, vy, show === "deg" ? R : n === 1 ? 34 : 26, deg), weight: 3, role: ROLE.answer }, 500, { gap: 300 });
      if (show === "deg") {
        // the degrees on the bisector, outside the arc (a narrow angle's out along its opening, never across an arm)
        const half = rad(deg / 2), d = Math.min(L - 8, Math.max(R + 26, 30 / Math.sin(Math.max(half, rad(6)))));
        const t = `${deg}°`, at = [round1(vx + d * Math.cos(half)), round1(vy - d * Math.sin(half))];
        tl.add({ id: "mark", op: "text", at, text: t, size: "s", role: ROLE.answer }, 400, { gap: 120 });
      } else tl.add({ id: "mark", op: "highlight", target: `n${i}`, style: "circle", role: ROLE.answer }, 500, { gap: 200 });
    }
    facts.marked = show === "deg" ? `angle ${i + 1}: ${gi.deg}°` : `angle ${i + 1} is bigger`;
  }
  return { facts, claims };
}

/**
 * One REFLEX angle (181-350°) in column i: the arms open at 360 − deg, the arc the long way round (outside), its label
 * beyond the arc on the side facing away from both arms (the opening's bisector turned 180°: at least 90° from each arm),
 * so it never meets an arm or the inside arc. The figure is laid out round its corner first, then shrunk until it fits
 * its column and the board's height, and centred there. `mk` (this angle's answer mark) places the mark's degrees too.
 */
function reflexAngle(c, tl, a, i, n, colW, mk) {
  // (the arm and corner names of a one-angle board sit where a reflex arc and its label go: not drawn here, so refused)
  if (n === 1 && (c.arm || c.vertex)) return { error: "angle_reflex_parts" };
  const open = 360 - a.deg, th = rad(open), half = open / 2, phi = 180 + half;
  const r = n === 1 ? 34 : 26, rIn = n === 1 ? 20 : 16;
  const size = n === 1 ? "m" : "s";
  const name = a.name ?? `${a.deg}°`;
  // (an answer mark "deg" with no name of its own: the mark's degrees ARE the label, in the answer role, in the name's place)
  const nameDrawn = !(mk?.show === "deg" && a.name === undefined);
  const inT = a.inside === true ? `${open}°` : a.inside ?? null;
  let L = (n === 1 ? 120 : n === 2 ? 100 : 76) * (a.len === "short" ? 0.5 : 1);
  for (let tries = 0; tries < 12; tries++, L *= 0.9) {
    if (L < r + 12) break;
    // laid out round a corner at (0, 0)
    const armA = [[0, 0], [L, 0]], armB = [[0, 0], [round1(L * Math.cos(th)), round1(-L * Math.sin(th))]];
    const outArc = arcSpan(0, 0, r, open, 360);
    const inArc = inT == null ? null : open === 90 ? [[14, 0], [14, -14], [0, -14]] : arcSpan(0, 0, rIn, 0, open);
    const lines = [armA, armB, outArc, ...(inArc ? [inArc] : [])];
    // every word clear of both arms, both arcs and every word before it, its DRAWN box judged (an answer's tick
    // included): pushed further out step by step; a word that finds no room is refused (a shorter arm cannot help)
    const texts = [];
    const place = (key, t, sz, role, atStep) => {
      for (let k = 0; k <= 12; k++) {
        const { at } = atStep(k), box = opGeometry({ op: "text", at, text: t, size: sz, ...(role ? { role } : {}) }).box;
        if (lines.some((p) => polyHits(p, box)) || texts.some((u) => boxesMeet(u.box, box))) continue;
        const far = Math.max(...[[box.x, box.y], [box.x + box.w, box.y], [box.x, box.y + box.h], [box.x + box.w, box.y + box.h]].map(([x, y]) => x * Math.cos(rad(phi)) - y * Math.sin(rad(phi))));
        const out = { key, t, size: sz, at, box, far };
        texts.push(out);
        return out;
      }
      return null;
    };
    if (inT != null) {
      const b0 = textBox(inT, "s"), circ = Math.hypot(b0.w / 2, b0.h / 2);
      const d0 = Math.max(rIn + 6 + circ, (circ + 3) / Math.sin(rad(Math.min(90, half))));
      if (!place("inside", inT, "s", null, (k) => centredText(inT, "s", (d0 + 4 * k) * Math.cos(rad(half)), -(d0 + 4 * k) * Math.sin(rad(half))))) return { error: "angle_reflex_crowded:inside" };
    }
    const nt0 = nameDrawn ? place("name", name, size, null, (k) => outwardText(name, size, 0, 0, phi, r, 8 + 4 * k)) : null;
    if (nameDrawn && !nt0) return { error: "angle_reflex_crowded:name" };
    if (mk?.show === "deg") {
      const t = `${a.deg}°`, sz = nameDrawn ? "s" : size;
      if (!place("mark", t, sz, ROLE.answer, (k) => outwardText(t, sz, 0, 0, phi, nt0 ? nt0.far : r, (nt0 ? 6 : 8) + 4 * k))) return { error: "angle_reflex_crowded:mark" };
    }
    const pts = [...armA, ...armB, ...outArc, ...texts.flatMap((t) => [[t.box.x, t.box.y], [t.box.x + t.box.w, t.box.y + t.box.h]])];
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    if (maxX - minX > colW - 10 || maxY - minY > 276) continue;
    // centred in its column, and on the board's height
    const vx = round1(i * colW + colW / 2 - (minX + maxX) / 2), vy = round1(BOARD.h / 2 - (minY + maxY) / 2);
    const sh = (p) => [round1(p[0] + vx), round1(p[1] + vy)];
    const at = (t) => [round1(t.at[0] + vx), round1(t.at[1] + vy)];
    tl.add({ id: `h${i}`, op: "line", from: [vx, vy], to: [round1(vx + L), vy], weight: 2 }, 520, { gap: i ? 260 : 120 });
    tl.add({ id: `r${i}`, op: "line", from: [vx, vy], to: [round1(vx + L), vy], weight: 2, ink: "accent" }, 420, { gap: 90 });
    tl.add({ op: "rotate", target: `r${i}`, deg: -open, about: [vx, vy] }, 700 + open * 6, { gap: 120 });
    tl.add({ op: "circle", c: [vx, vy], r: 4, fill: "accent", ink: "accent", weight: 1 }, 160, { gap: 40 });
    if (inArc) {
      tl.add({ op: "stroke", points: inArc.map(sh), ink: "soft", weight: 2 }, 360, { gap: 160 });
      const t = texts.find((x) => x.key === "inside");
      tl.add({ id: `in${i}`, op: "text", at: at(t), text: inT, size: "s", ink: inT === "?" ? "mark" : "soft" }, 300, { gap: 60 });
    }
    // the reflex arc goes the long way round, from the second arm on round to the first
    tl.add({ id: `m${i}`, op: "stroke", points: outArc.map(sh), ink: "mark", weight: 2 }, 900, { gap: 200 });
    const nt = texts.find((x) => x.key === "name");
    if (nt) tl.add({ id: `n${i}`, op: "text", at: at(nt), text: name, size, ink: name === "?" ? "mark" : "accent" }, 400, { gap: 220 });
    const mt = texts.find((x) => x.key === "mark");
    return { reflex: true, vx, vy, L, deg: a.deg, name, outArc: outArc.map(sh), ...(mt ? { markAt: at(mt), markSize: mt.size } : {}),
      claim: { id: `r${i}`, to: [round1(vx + L * Math.cos(th)), round1(vy - L * Math.sin(th))] },
      fact: (inT != null ? `${nameDrawn ? name : `${a.deg}°`}, inside ${inT}` : nameDrawn ? name : `${a.deg}°`).slice(0, 40) };
  }
  return { error: "angle_reflex_fit" };
}

/**
 * round 7 (main + Learning, c7 staged: vertically opposite angles, parallel lines): LINES, not one angle.
 *   kind "cross"    two lines crossing at a point: `deg` (20-160) between them, `ends` up to 4 letters [A, B, C, D] (line 1's
 *                   left / right ends, line 2's lower / upper ends), `point` (the crossing, "O"), `angles` [{ at 1-4, value?,
 *                   name? }]: at 1 = between B and D (deg), 2 = D-A (180-deg), 3 = A-C (deg), 4 = C-B (180-deg).
 *   kind "parallel" two parallel lines (`names` ["AB", "CD"]: two letters each, at the ends; or one name each), parallel
 *                   marks on both; `transversal` { deg 30-150, name? } crossing both, `angles` [{ at 1-8 }] (1-4 round the
 *                   upper crossing, 5-8 the lower, numbered as for a cross); `gap` (a label, "3 cm") marks the gap between
 *                   the lines at two places — the same gap.
 * A labelled angle writes its `value` in degrees (which must BE the angle drawn there), or "?" (the asked angle), or its
 * `name` ("a", "∠1"). counts.angles: the degrees written; counts.marks: every angle label [{ at: "angle 1", label }].
 * 2026-11-11 (Learning's reader pass: "saamne wala kona", "bagal wala kona"): an ANSWER board's `mark` { at k, show? } —
 * angle k (one of `angles`: the board labels only those) gets its arc thickened in the answer role and, with "deg" (the
 * default), its degrees written as its label in the answer role (a "?" becomes the angle, e.g. 60°); "ring" rings its
 * label instead. A mark on an angle the board does not label is refused (mark_target_missing), never moved.
 * round d41 (ST item 5, S7's Q3: c7-ch05-t01's reasons say "… = 180°" over crossings that never write 180): a cross's
 * `straight: true | "?"` — the STRAIGHT ANGLE on line 1, above it: one wide arc from the right ray round to the left ray,
 * outside the angles' own arcs and labels, written "180°" (or "?", asked) beside it, so angles 1 and 2 are seen to fill it.
 */
function lines(c, tl) {
  const okLetter = (t) => typeof t === "string" && /^[A-Z][A-Z]?$/.test(t);
  const list = Array.isArray(c.angles) ? c.angles : [];
  const kind = c.kind === "parallel" ? "parallel" : c.kind === "cross" ? "cross" : null;
  if (!kind) return { error: "lines_kind" };
  const deg = kind === "cross" ? c.deg : c.transversal?.deg;
  if (kind === "cross" && !isInt(deg, 20, 160)) return { error: "lines_deg" };
  if (kind === "parallel" && c.transversal != null && !isInt(deg, 30, 150)) return { error: "lines_transversal" };
  const maxAt = kind === "cross" ? 4 : c.transversal ? 8 : 0;
  if (list.length > maxAt || list.some((a) => !a || !isInt(a.at, 1, maxAt) || (a.value !== undefined && a.value !== "?" && !isInt(a.value, 1, 179)) || (a.name !== undefined && !fitsLabel(a.name)))) return { error: "lines_angles" };
  if (new Set(list.map((a) => a.at)).size !== list.length) return { error: "lines_angles_repeat" };
  // (a written value must be the angle drawn there: 1 and 3 are `deg`, 2 and 4 its supplement)
  const trueAt = (at) => ((at - 1) % 2 === 0 ? deg : 180 - deg);
  for (const a of list) if (typeof a.value === "number" && a.value !== trueAt(a.at)) return { error: `lines_angle_value:${a.at}` };
  if (c.straight !== undefined && (kind !== "cross" || (c.straight !== true && c.straight !== "?"))) return { error: "lines_straight" };
  let mk = null;
  if (c.mark != null) {
    const at = c.mark?.at, show = c.mark?.show ?? "deg";
    if (!["deg", "ring"].includes(show)) return { error: "mark_show" };
    if (!list.some((a) => a.at === at)) return { error: `mark_target_missing:angle ${JSON.stringify(at ?? null)} (the board labels angles ${list.map((a) => a.at).join(", ") || "none"})` };
    mk = { at, show };
  }
  const facts = {}, marks = [], written = [];
  // the four rays from a crossing at (x, y): 0 right, deg up-right, 180 left, 180+deg down-left (screen y grows down)
  const ray = (x, y, a, L) => [round1(x + L * Math.cos(rad(a))), round1(y - L * Math.sin(rad(a)))];
  const arcBetween = (x, y, r, a0, a1) => { const n = Math.max(4, Math.round((a1 - a0) / 10) + 1); return Array.from({ length: n }, (_, k) => ray(x, y, a0 + ((a1 - a0) * k) / (n - 1), r)); };
  const labelAngles = (x, y, base) => {
    for (const a of list.filter((q) => q.at > base && q.at <= base + 4)) {
      const i = a.at - base, from = [0, deg, 180, 180 + deg][i - 1], to = [deg, 180, 180 + deg, 360][i - 1];
      const r = 28 + (i % 2 ? 0 : 4);
      // (the marked angle: its arc in the answer role, thicker; "deg" writes its degrees as its label)
      const m = mk?.at === a.at ? mk : null;
      const arcStyle = m ? { weight: 3, role: ROLE.answer } : { ink: "mark", weight: 2 };
      if (Math.round(to - from) === 90) {
        const p1 = ray(x, y, from, 16), p2 = ray(x, y, to, 16), p3 = [round1(p1[0] + p2[0] - x), round1(p1[1] + p2[1] - y)];
        tl.add({ op: "stroke", points: [p1, p3, p2], ...arcStyle }, 360, { gap: 120 });
      } else tl.add({ op: "stroke", points: arcBetween(x, y, r, from, to), ...arcStyle }, 420, { gap: 140 });
      const shown = m?.show === "deg" ? trueAt(a.at) : a.value;
      const text = shown === "?" ? "?" : typeof shown === "number" ? `${shown}°` : a.name ?? "?";
      // (out along the angle's bisector, and further out while its box — an answer's tick included — would cross a line)
      const op = { id: m?.show === "deg" ? "mark" : `a${a.at}`, op: "text", text, size: "s", ...(m?.show === "deg" ? { role: ROLE.answer } : { ink: text === "?" ? "mark" : "accent" }) };
      const drawnLines = tl.ops.filter((o) => o.op === "line").map((o) => [o.from, o.to]);
      let d = r + 22, lab;
      for (; d <= r + 70; d += 4) {
        const [lx, ly] = ray(x, y, (from + to) / 2, d);
        lab = { ...op, at: [lx, round1(ly + 5)] };
        const b = opGeometry(lab).box;
        if (!drawnLines.some((pq) => polyHits(pq, b, -2))) break;
      }
      tl.add(lab, 360, { gap: 80 });
      if (m?.show === "ring") tl.add({ id: "mark", op: "highlight", target: `a${a.at}`, style: "circle", role: ROLE.answer }, 500, { gap: 200 });
      if (m) facts.marked = `angle ${a.at}: ${text}`;
      marks.push({ at: `angle ${a.at}`, label: text });
      if (typeof shown === "number") written.push(shown);
    }
  };
  if (kind === "cross") {
    const ends = Array.isArray(c.ends) ? c.ends : [];
    if (ends.length > 4 || ends.some((e) => !okLetter(e)) || (c.point !== undefined && !okLetter(c.point))) return { error: "lines_names" };
    const x = 200, y = 150, L = 125;
    const [A, B] = [ray(x, y, 180, L), ray(x, y, 0, L)], [C, D] = [ray(x, y, 180 + deg, L), ray(x, y, deg, L)];
    tl.add({ id: "l1", op: "line", from: A, to: B, weight: 2 }, 600);
    tl.add({ id: "l2", op: "line", from: C, to: D, weight: 2, ink: "accent" }, 600, { gap: 160 });
    tl.add({ op: "circle", c: [x, y], r: 4, fill: "accent", ink: "accent", weight: 1 }, 160, { gap: 60 });
    [[A, 180], [B, 0], [C, 180 + deg], [D, deg]].forEach(([p, a], k) => { if (ends[k]) tl.add({ op: "text", at: [round1(p[0] + 14 * Math.cos(rad(a))), round1(p[1] - 14 * Math.sin(rad(a)) + 5)], text: ends[k], size: "s" }, 220, { gap: 40 }); });
    // (the point's name inside the arcs, in the lower right angle, clear of both lines)
    if (c.point) { const [px, py] = ray(x, y, (180 + deg + 360) / 2, 16); tl.add({ op: "text", at: [px, py + 5], text: c.point, size: "s" }, 220, { gap: 40 }); }
    labelAngles(x, y, 0);
    if (c.straight !== undefined) {
      // (the straight angle: an arc at 108 — past every angle's label, which sit at most 98 out — from 0° round to 180°; its
      // words beside the arc in the wider of angles 1 and 2, clear of line 2)
      const R = 108, text = c.straight === "?" ? "?" : "180°";
      tl.add({ id: "straight", op: "stroke", points: arcBetween(x, y, R, 0, 180), ink: text === "?" ? "mark" : "accent", weight: 2 }, 700, { gap: 300 });
      // (out from the arc until the words' box is clear of it)
      const mid = deg >= 90 ? deg / 2 : (deg + 180) / 2, arcPts = arcBetween(x, y, R, 0, 180);
      let at = null;
      for (let d = R + 14; d <= R + 40 && !at; d += 2) {
        const p = ray(x, y, mid, d), b = opGeometry({ op: "text", at: p, text, size: "s" }).box;
        if (!arcPts.slice(1).some((q, i) => polyHits([arcPts[i], q], b, 3))) at = p;
      }
      if (!at) return { error: "lines_straight_room" };
      tl.add({ id: "straightT", op: "text", at, text, size: "s", ink: text === "?" ? "mark" : "accent" }, 400, { gap: 100 });
      marks.push({ at: "straight angle", label: text });
      if (text !== "?") written.push(180);
      facts.straight = `angles 1 and 2 on line 1: ${text}`;
    }
    // (no stray digits in the row her line is written from: "two lines", "first line AB" — a "2" or "line1" is a number W17
    // holds her to)
    Object.assign(facts, { lines: `two lines crossing${c.point ? ` at ${c.point}` : ""}`, ...(ends.length === 4 ? { first: `line ${ends[0]}${ends[1]}`, second: `line ${ends[2]}${ends[3]}` } : {}) });
  } else {
    const names = Array.isArray(c.names) ? c.names.slice(0, 2) : [];
    if (names.some((n) => typeof n !== "string" || !(/^[A-Z]{2}$/.test(n) || fitsLabel(n)))) return { error: "lines_names" };
    if (c.gap !== undefined && !fitsLabel(c.gap)) return { error: "lines_gap" };
    if (c.transversal?.name !== undefined && !/^[A-Z]{2}$/.test(c.transversal.name)) return { error: "lines_transversal_name" };
    const ys = [105, 205], x0 = 40, x1 = 360;
    ys.forEach((y, k) => {
      tl.add({ id: `p${k}`, op: "line", from: [x0, y], to: [x1, y], weight: 2 }, 600, { gap: k ? 160 : 0 });
      // (parallel marks: one chevron on each line, the same way)
      tl.add({ op: "stroke", points: [[292, y - 6], [300, y], [292, y + 6]], ink: "soft", weight: 2 }, 200, { gap: 40 });
      const n = names[k];
      if (n && /^[A-Z]{2}$/.test(n)) { tl.add({ op: "text", at: [x0 - 14, y + 5], text: n[0], size: "s" }, 200, { gap: 40 }); tl.add({ op: "text", at: [x1 + 14, y + 5], text: n[1], size: "s" }, 200, { gap: 40 }); }
      else if (n) tl.add({ op: "text", at: [x1 - 28, y - 12], text: n, size: "s" }, 200, { gap: 40 });
    });
    if (c.gap !== undefined) for (const gx of [80, 240]) {
      tl.add({ op: "line", from: [gx, ys[0] + 4], to: [gx, ys[1] - 4], weight: 1, ink: "soft" }, 260, { gap: 80 });
      tl.add({ op: "text", at: [gx + 30, (ys[0] + ys[1]) / 2 + 5], text: c.gap, size: "s", ink: "soft" }, 260, { gap: 40 });
    }
    if (c.transversal) {
      const dx = 50 / Math.tan(rad(deg)), I1 = [round1(200 + dx), ys[0]], I2 = [round1(200 - dx), ys[1]];
      const P = ray(I1[0], I1[1], deg, 45), Q = ray(I2[0], I2[1], 180 + deg, 45);
      tl.add({ id: "t", op: "line", from: Q, to: P, weight: 2, ink: "accent" }, 600, { gap: 160 });
      if (c.transversal.name) { tl.add({ op: "text", at: [P[0] + 10, P[1] - 4], text: c.transversal.name[0], size: "s" }, 200, { gap: 40 }); tl.add({ op: "text", at: [Q[0] - 10, Q[1] + 12], text: c.transversal.name[1], size: "s" }, 200, { gap: 40 }); }
      labelAngles(I1[0], I1[1], 0);
      labelAngles(I2[0], I2[1], 4);
    }
    Object.assign(facts, { lines: "two parallel lines", ...(names.length ? { names: names.join(", ") } : {}), ...(c.transversal ? { transversal: c.transversal.name ?? "1 line crossing both" } : {}), ...(c.gap ? { gap: `${c.gap} at two places` } : {}) });
  }
  // (the angles it WRITES: the asked "?" is no fact)
  if (written.length) facts.angles = marks.filter((m) => m.label !== "?").map((m) => m.label).join(" | ").slice(0, 40);
  return { facts, counts: { ...(written.length ? { angles: written } : {}), ...(marks.length ? { marks, labels: marks.length } : {}) } };
}

const SIDES = { triangle: 3, square: 4, rectangle: 4, quadrilateral: 4, pentagon: 5, hexagon: 6, octagon: 8, circle: 0 };
/** A shape's corners round (cx, cy), radius R, turned by `turn` degrees. */
function corners(shape, cx, cy, R, turn = 0) {
  const k = SIDES[shape];
  const base = shape === "rectangle" ? [[-1.1, -0.62], [1.1, -0.62], [1.1, 0.62], [-1.1, 0.62]].map(([x, y]) => [x * R * 0.82, y * R * 0.82])
    : shape === "quadrilateral" ? [[-0.95, -0.55], [0.75, -0.8], [1.0, 0.55], [-0.7, 0.75]].map(([x, y]) => [x * R, y * R])
    : Array.from({ length: k }, (_, i) => { const a = rad(-90 + (360 * i) / k + (shape === "square" ? 45 : 0)); return [R * Math.cos(a), R * Math.sin(a)]; });
  const t = rad(turn);
  return base.map(([x, y]) => [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)]);
}
/**
 * Studio 015 item 1 (dc-r8-director32 item 8, c4-ch01-t02 "ek taraf 8 cm, doosri taraf 10 cm — kya yeh roti circle hai?"): a
 * round shape that is NOT a circle. `shape: "oval"` (an ellipse) or `shape: "uneven"` (a closed smooth outline with no symmetry,
 * the same every time for the same params), with `centre` and `radii`: up to three labels ("8 cm", "10 cm"), each a radius
 * drawn from the centre to the outline AT ITS OWN LENGTH — the outline is built through them, so the picture is true of the
 * numbers. An oval's two different radii are its half-axes (the longer across, the shorter up); a third lies between them, at
 * the place on the outline that is that far. `threeRadii: true` is the radii view (Studio 014's, on these shapes): the board's
 * radii and, up to three, radii to other places of the outline, each at its own length and unlabelled (no number the board
 * does not state). The outline is one closed stroke (not a circle op: the W15 gate reads it as a round shape, not a circle).
 */
const radiusOf = (t) => { const m = /(\d+(?:\.\d+)?)\s*(cm|mm|km|m)?\b/.exec(String(t ?? "")); return m ? { n: Number(m[1]), unit: m[2] ?? "" } : null; };
/** The outline's radius at `deg` (degrees, counter-clockwise from 3 o'clock) through control points [deg, r] (cosine
 *  interpolation: smooth, and never beyond its two neighbours — no overshoot past the longest radius). */
function polarThrough(ctrl) {
  const pts = [...ctrl].map(([d, r]) => [((d % 360) + 360) % 360, r]).sort((a, b) => a[0] - b[0]);
  return (deg) => {
    const d = ((deg % 360) + 360) % 360;
    let i = pts.findIndex((p) => p[0] > d);
    if (i < 0) i = 0;
    const b = pts[i], a = pts[(i - 1 + pts.length) % pts.length];
    const span = ((b[0] - a[0]) + 360) % 360 || 360, t = (((d - a[0]) + 360) % 360) / span;
    return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * t)) / 2;
  };
}
const UNEVEN_AT = [200, 340, 90], UNEVEN_EXTRA = [20, 60, 125, 160, 245, 290];
/** → { r(deg) in the labels' unit, radii: [{ deg, len, label|null }] (the board's), more: [{ deg }] (the view's extra places), facts } | { error } */
function roundOutline(c) {
  const labels = c.radii === undefined ? [] : c.radii;
  if (!Array.isArray(labels) || labels.length > 3 || labels.some((x) => !fitsLabel(x) || textProblem(String(x)))) return { error: "round_radii" };
  const ls = labels.map(radiusOf);
  if (ls.some((x) => !x || !(x.n > 0)) || new Set(ls.map((x) => x.unit)).size > 1) return { error: "round_radii_numbers" };
  if (c.shape === "oval") {
    // (round d41, ST: an oval with NO written radii — c4-ch01-t02's egg, to compare with a circle: the labels answered the card —
    // is drawn 3 : 2, nothing written on it; its radii view draws three radii unlabelled, the longest, the shortest and one
    // between, so they are seen to differ. One radius alone still cannot say which oval)
    if (!ls.length) {
      const a = 3, b = 2, r = (deg) => { const t = rad(deg); return (a * b) / Math.hypot(b * Math.cos(t), a * Math.sin(t)); };
      // (150°, upper left: the centre's label, bottom left, has its leader along 225°)
      return { r, radii: [], more: [0, 90, 150].map((deg) => ({ deg })), unit: "", facts: { shape: "oval, not a circle", radii: "none" } };
    }
    const ns = ls.map((x) => x.n), a = Math.max(...ns), b = Math.min(...ns);
    if (ns.length < 2) return { error: "oval_radii" };
    if (a === b) return { error: "oval_is_circle" };
    const r = (deg) => { const t = rad(deg); return (a * b) / Math.hypot(b * Math.cos(t), a * Math.sin(t)); };
    let usedA = false, usedB = false;
    const radii = [];
    for (const [k, x] of ls.entries()) {
      if (x.n === a && !usedA) { usedA = true; radii.push({ deg: 0, len: a, label: String(labels[k]) }); continue; }
      if (x.n === b && !usedB) { usedB = true; radii.push({ deg: 90, len: b, label: String(labels[k]) }); continue; }
      if (!(x.n > b && x.n < a)) return { error: "oval_radii" };
      // (between the half-axes: the place in the lower left where the outline is that far from the centre)
      const s2 = ((a * a * b * b) / (x.n * x.n) - b * b) / (a * a - b * b);
      radii.push({ deg: 180 + (Math.asin(Math.sqrt(s2)) * 180) / Math.PI, len: x.n, label: String(labels[k]) });
    }
    const more = [225, 135, 300].filter((d) => radii.every((q) => Math.abs(q.deg - d) > 30)).slice(0, Math.max(0, 3 - radii.length)).map((deg) => ({ deg }));
    return { r, radii, more, unit: ls[0].unit, facts: { shape: "oval, not a circle", radii: labels.join(", ") || "none" } };
  }
  // uneven: the board's radii at three set places; between them, places drawn from the params' own seed, inside the range of
  // the board's lengths (a single length or equal lengths: up to a fifth shorter), so no length is longer than the longest drawn
  const ns = ls.map((x) => x.n);
  const hi = ns.length ? Math.max(...ns) : 10, lo = ns.length ? Math.min(Math.min(...ns), hi * 0.95) * (new Set(ns).size > 1 ? 0.9 : 0.8) : 8;
  const rnd = seeded(`uneven|${labels.join("|")}|${c.name ?? ""}`);
  const ctrl = [...ls.map((x, k) => [UNEVEN_AT[k], x.n]), ...UNEVEN_AT.slice(ls.length).map((d) => [d, lo + (hi - lo) * (0.3 + 0.6 * rnd())]),
    ...UNEVEN_EXTRA.map((d) => [d, lo + (hi - lo) * rnd()])];
  const r = polarThrough(ctrl);
  const radii = ls.map((x, k) => ({ deg: UNEVEN_AT[k], len: x.n, label: String(labels[k]) }));
  return { r, radii, more: UNEVEN_AT.slice(ls.length).map((deg) => ({ deg })), unit: ls[0]?.unit ?? "", facts: { shape: "uneven round, not a circle", radii: labels.join(", ") || "none" } };
}
/** The room a small label takes on a split's panel (0.8 of this board, words one size up): its "m" box over 0.8, centred. */
const panelBox = (text, at) => { const b = textBox(text, "m", at), w = b.w / 0.8, h = b.h / 0.8; return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w, h }; };
/** A label for the radius cx,cy → e: beside it, clear of every stroke drawn so far (`avoid`: polylines) and every label placed
 *  (`boxes`), inside the board — at the split panel's scale too. → its `at`, or null. */
function radiusLabel(text, cx, cy, e, avoid, boxes) {
  const size = "s", dx = e[0] - cx, dy = e[1] - cy, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (const [t, off] of [0.5, 0.65, 0.35, 0.8, 0.2].flatMap((t) => [16, 22, 30, 40].map((o) => [t, o])).concat([0.5, 0.65, 0.8, 0.35, 0.9].flatMap((t) => [50, 60].map((o) => [t, o])))) for (const s of ny <= 0 ? [1, -1] : [-1, 1]) {
    const mx = cx + dx * t + nx * off * s, my = cy + dy * t + ny * off * s;
    const b0 = textBox(text, size), at = [round1(mx), round1(my - (b0.y + b0.h / 2))], box = panelBox(text, at);
    if (box.x < 4 || box.x + box.w > 396 || box.y < 4 || box.y + box.h > 296) continue;
    if (avoid.some((pts) => polyHits(pts, box, 2)) || boxes.some((b) => boxesMeet(b, box))) continue;
    return at;
  }
  return null;
}
function roundShape(c, tl) {
  for (const k of ["name", "centre"]) if (c[k] !== undefined && !fitsLabel(c[k])) return { error: `label_${k}` };
  if (c.copies !== undefined && c.copies !== 1) return { error: "round_copies" };
  const o = roundOutline(c);
  if (o.error) return o;
  const cx = 200, cy = 138, R = 105;
  const degs = Array.from({ length: 72 }, (_, i) => i * 5);
  const k = R / Math.max(...degs.map(o.r), ...o.radii.map((q) => q.len));
  const at = (deg, len) => [round1(cx + len * k * Math.cos(rad(deg))), round1(cy - len * k * Math.sin(rad(deg)))];
  const outline = [...degs.map((d) => at(d, o.r(d))), at(0, o.r(0))];
  tl.add({ id: "o", op: "stroke", points: outline, weight: 2 }, 1100);
  tl.add({ id: "ctr", op: "circle", c: [cx, cy], r: 4, fill: "accent", ink: "accent", weight: 1 }, 200, { gap: 160 });
  const avoid = [outline];
  const drawn = [...o.radii, ...(c.threeRadii === true ? o.more : [])].slice(0, 3);
  const segs = drawn.map((q) => ({ ...q, e: at(q.deg, q.len ?? o.r(q.deg)) }));
  segs.forEach((q, i) => { tl.add({ id: `rad${i}`, op: "arrow", from: [cx, cy], to: q.e, ink: "accent", weight: 2 }, 520, { gap: i ? 160 : 200 }); avoid.push([[cx, cy], q.e]); });
  // (the centre's name bottom left, the shape's bottom right: placed first, so the radii's labels keep clear of them)
  const boxes = [];
  const cAt = c.centre ? [round1(Math.max(panelBox(c.centre, [0, 0]).w / 2 + 6, 62)), 282] : null, nAt = c.name ? [round1(400 - panelBox(c.name, [0, 0]).w / 2 - 6), 282] : null;
  if (cAt) boxes.push(panelBox(c.centre, cAt));
  if (nAt) boxes.push(panelBox(c.name, nAt));
  for (const q of segs.filter((x) => x.label)) {
    const p = radiusLabel(q.label, cx, cy, q.e, avoid, boxes);
    if (!p) return { error: "round_label_room" };
    tl.add({ op: "text", at: p, text: q.label, size: "s", ink: "accent" }, 420, { gap: 60 });
    boxes.push(panelBox(q.label, p));
  }
  if (c.centre) tl.add({ op: "label", at: cAt, text: c.centre, to: [cx - 3, cy + 3], ink: "soft" }, 600, { gap: 200 });
  if (c.name) tl.add({ op: "text", at: nAt, text: c.name, size: "s", ink: "accent" }, 500, { gap: 200 });
  return { counts: { sides: 0 }, facts: { ...o.facts, ...(c.name ? { name: c.name } : {}), ...(c.centre ? { centre: "marked" } : {}), ...(drawn.length ? { radiiDrawn: drawn.length } : {}) } };
}
/**
 * Studio 015 item 2 (c4-ch01-t02's follow-up: a 12 cm string went slack while the pencil turned): `shape: "circle"` with
 * `radius` (a label with its length, "12 cm") and `slack: { from, to, depth }` — the outline is the circle of the string's
 * length except between the two angles (degrees, counter-clockwise from 3 o'clock), where it comes in towards the centre by
 * up to `depth` (in the radius's unit, deepest midway): never outside the circle — a slack string lets the pencil come closer,
 * not go further. `guide: true` draws the tight circle faint behind it. The radius is drawn at full length where the string
 * was tight; `slackRadii: true` (the radii view) adds one into the dent, shorter, unlabelled (no number the board does not state).
 */
function slackShape(c, tl) {
  for (const k of ["name", "centre", "radius"]) if (c[k] !== undefined && !fitsLabel(c[k])) return { error: `label_${k}` };
  const s = c.slack, L = radiusOf(c.radius);
  if (!L || !(L.n > 0)) return { error: "slack_radius" };
  const from = Number(s?.from), to = Number(s?.to), depth = Number(s?.depth);
  const span = (((to - from) % 360) + 360) % 360;
  if (![from, to, depth].every(Number.isFinite) || span < 20 || span > 240 || !(depth > 0) || depth > L.n * 0.6) return { error: "slack" };
  if (c.copies !== undefined && c.copies !== 1 || c.diameter || c.chord || c.arc) return { error: "slack_with" };
  const cx = 200, cy = 138, R = 100, k = R / L.n;
  const inDent = (deg) => (((deg - from) % 360) + 360) % 360 < span;
  const r = (deg) => { if (!inDent(deg)) return L.n; const t = ((((deg - from) % 360) + 360) % 360) / span; return L.n - depth * Math.sin(Math.PI * t) ** 2; };
  const at = (deg, len) => [round1(cx + len * k * Math.cos(rad(deg))), round1(cy - len * k * Math.sin(rad(deg)))];
  // (the outline sampled every 5° and at the dent's own ends and middle; rounding toward the centre keeps it inside the circle)
  const mid = from + span / 2;
  const degs = [...new Set([...Array.from({ length: 72 }, (_, i) => i * 5), from, to, mid].map((d) => round1(((d % 360) + 360) % 360)))].sort((a, b) => a - b);
  const inside = (deg) => {
    let p = at(deg, r(deg));
    for (let m = 0.05; Math.hypot(p[0] - cx, p[1] - cy) > R && m < 1; m += 0.05) { const t = rad(deg), q = r(deg) * k - m; p = [round1(cx + q * Math.cos(t)), round1(cy - q * Math.sin(t))]; }
    return p;
  };
  const outline = [...degs.map(inside), inside(degs[0])];
  if (c.guide === true) tl.add({ id: "guide", op: "circle", c: [cx, cy], r: R, ink: "soft", weight: 1 }, 700);
  tl.add({ id: "o", op: "stroke", points: outline, weight: 2 }, 1100, { gap: c.guide === true ? 200 : 180 });
  tl.add({ id: "ctr", op: "circle", c: [cx, cy], r: 4, fill: "accent", ink: "accent", weight: 1 }, 200, { gap: 160 });
  const full = mid + 150, avoid = [outline], boxes = [];
  const cAt = c.centre ? [round1(Math.max(panelBox(c.centre, [0, 0]).w / 2 + 6, 62)), 282] : null, nAt = c.name ? [round1(400 - panelBox(c.name, [0, 0]).w / 2 - 6), 282] : null;
  if (cAt) boxes.push(panelBox(c.centre, cAt));
  if (nAt) boxes.push(panelBox(c.name, nAt));
  const e0 = at(full, L.n);
  tl.add({ id: "rad0", op: "arrow", from: [cx, cy], to: e0, ink: "accent", weight: 2 }, 520, { gap: 200 });
  avoid.push([[cx, cy], e0]);
  if (c.slackRadii === true) { const e1 = inside(mid); tl.add({ id: "rad1", op: "arrow", from: [cx, cy], to: e1, ink: "accent", weight: 2 }, 520, { gap: 160 }); avoid.push([[cx, cy], e1]); }
  const p = radiusLabel(String(c.radius), cx, cy, e0, avoid, boxes);
  if (!p) return { error: "slack_label_room" };
  tl.add({ op: "text", at: p, text: String(c.radius), size: "s", ink: "accent" }, 420, { gap: 60 });
  if (c.centre) tl.add({ op: "label", at: cAt, text: c.centre, to: [cx - 3, cy + 3], ink: "soft" }, 600, { gap: 200 });
  if (c.name) tl.add({ op: "text", at: nAt, text: c.name, size: "s", ink: "accent" }, 500, { gap: 200 });
  return { counts: { sides: 0, radius: String(c.radius) }, facts: { shape: "slack outline, inside the circle", radius: String(c.radius), ...(c.guide === true ? { guide: "the tight circle, faint" } : {}), ...(c.name ? { name: c.name } : {}) } };
}
function shape(c, tl) {
  if (c.shape === "oval" || c.shape === "uneven") return roundShape(c, tl);
  if (c.shape === "circle" && c.slack !== undefined) return slackShape(c, tl);
  if (!(c.shape in SIDES)) return { error: "shape" };
  const copies = c.copies === 2 ? 2 : 1;
  for (const k of ["name", "side", "corner", "centre", "radius", "diameter", "chord", "arc"]) if (c[k] !== undefined && !fitsLabel(c[k])) return { error: `label_${k}` };
  const names = Array.isArray(c.names) ? c.names : [];
  if (names.some((x) => !fitsLabel(x))) return { error: "names" };
  if (c.shape === "circle") {
    if (copies !== 1) return { error: "circle_copies" };
    const cx = 200, cy = 138, r = 100;
    tl.add({ id: "o", op: "circle", c: [cx, cy], r, weight: 2 }, 1000);
    tl.add({ id: "ctr", op: "circle", c: [cx, cy], r: 4, fill: "accent", ink: "accent", weight: 1 }, 200, { gap: 160 });
    // round 7 (Learning, c6 circles: "a circle can't show a radius or diameter"): a radius and a diameter are drawn as
    // ARROWS (a measure, not a cut: W8 refuses a round whole cut by lines through its centre), each label beside its segment,
    // never on it (W2); a chord is a line clear of the centre (it cuts nothing W8 counts); an arc is a stroke just outside the rim
    const at = (deg, rr = r) => [round1(cx + rr * Math.cos(rad(deg))), round1(cy + rr * Math.sin(rad(deg)))];
    if (c.diameter) {
      tl.add({ id: "dia", op: "arrow", from: at(180), to: at(0), ink: "good", weight: 2 }, 600, { gap: 200 });
      tl.add({ op: "text", at: [cx - 46, cy + 20], text: c.diameter, size: "s", ink: "good" }, 420, { gap: 60 });
    }
    // (Studio 014 item 3: `radii: 3` — the second view of a circle with its radius drawn: the same radius at three places, a
    // third of a turn apart (never two in one line: no diameter), each under the board's own radius label)
    // (each label beside its arrow's tip, kept inside the board at the split panel's scale: 0.8, words one size up)
    if (c.radius && c.radii === 3) {
      const hw = textBox(c.radius, "m").w / 2 / 0.8 + 4;
      for (const [k, deg] of [-90, 30, 150].entries()) {
        const e = at(deg);
        tl.add({ id: `rad${k}`, op: "arrow", from: [cx, cy], to: e, ink: "accent", weight: 2 }, 520, { gap: k ? 160 : 200 });
        const lx = deg === -90 ? cx + hw + 6 : e[0] + Math.sign(Math.cos(rad(deg))) * hw, ly = deg === -90 ? e[1] + 6 : e[1] + 22;
        tl.add({ op: "text", at: [round1(Math.min(400 - hw, Math.max(hw, lx))), round1(ly)], text: c.radius, size: "s", ink: "accent" }, 420, { gap: 60 });
      }
    } else if (c.radius) {
      const e = at(-50), hw = textBox(c.radius, "s").w / 2;
      tl.add({ id: "rad", op: "arrow", from: [cx, cy], to: e, ink: "accent", weight: 2 }, 520, { gap: 200 });
      // (beyond the radius's end, outside the rim: clear of the segment and of the circle, pulled in at the board's edge)
      tl.add({ op: "text", at: [round1(Math.min(400 - hw - 4, e[0] + hw + 10)), round1(e[1] + 4)], text: c.radius, size: "s", ink: "accent" }, 420, { gap: 60 });
    }
    if (c.chord) {
      const a = at(150), b = at(30);
      tl.add({ id: "chord", op: "line", from: a, to: b, ink: "mark", weight: 2 }, 520, { gap: 200 });
      tl.add({ op: "text", at: [cx, round1(a[1] + 22)], text: c.chord, size: "s", ink: "mark" }, 420, { gap: 60 });
    }
    if (c.arc) {
      const pts = Array.from({ length: 9 }, (_, i) => at(200 + i * 7.5, r + 9));
      tl.add({ id: "arc", op: "stroke", points: pts, ink: "accent", weight: 3 }, 600, { gap: 200 });
      const m = at(230, r + 30);
      tl.add({ op: "text", at: [Math.max(m[0], textBox(c.arc, "s").w / 2 + 6), m[1]], text: c.arc, size: "s", ink: "accent" }, 420, { gap: 60 });
    }
    if (c.centre) tl.add({ op: "label", at: [Math.max(textBox(c.centre, "s").w / 2 + 6, 62), 262], text: c.centre, to: [cx - 3, cy + 3], ink: "soft" }, 600, { gap: 200 });
    // (the radii view's name is kept inside the split panel: 0.8 of this geometry, words one size up)
    if (c.name) tl.add({ op: "text", at: [c.radii === 3 && c.radius ? round1(Math.min(300, 400 - textBox(c.name, "m").w / 2 / 0.8 - 4)) : 300, 270], text: c.name, size: sizeFor(c.name, 180) ?? "s", ink: "accent" }, 500, { gap: 200 });
    return { counts: { sides: 0 }, facts: { shape: c.name ?? "circle", ...(c.centre ? { centre: "marked" } : {}), ...(c.radius ? { radius: "drawn" } : {}), ...(c.diameter ? { diameter: "drawn" } : {}),
      ...(c.chord ? { chord: "drawn" } : {}), ...(c.arc ? { arc: "drawn" } : {}) } };
  }
  // (Studio 015 item 3: `tester: { on, corner, turned }` — Studio 014's right-angle tester laid at corner `corner` (0-3) of copy
  // `on` of a rectangle or square: square to the page (`turned: false`: on a turned tile its edges miss the tile's) or turned
  // with the shape (`turned: true`: its edges along the tile's two sides — it fits))
  const ts = c.tester;
  if (ts !== undefined && (!["rectangle", "square"].includes(c.shape) || !ts || typeof ts !== "object" || !isInt(ts.on ?? 0, 0, copies - 1) || !isInt(ts.corner, 0, 3) || typeof ts.turned !== "boolean"))
    return { error: "shape_tester" };
  const R = copies === 1 ? 100 : 70;
  let testerFact = null;
  for (let k = 0; k < copies; k++) {
    const cx = copies === 1 ? 200 : 105 + k * 190, cy = 140;
    const pts = corners(c.shape, cx, cy, R, k ? 25 : 0);
    tl.add({ id: `p${k}`, op: "polygon", points: pts, weight: 2, ...(k ? { ink: "accent" } : {}) }, 1100, { gap: k ? 320 : 120 });
    pts.forEach((p) => tl.add({ op: "circle", c: p, r: 3.5, fill: "mark", ink: "mark", weight: 1 }, 110, { gap: 40 }));
    if (names[k]) tl.add({ op: "text", at: [cx, 268], text: names[k], size: "m", ink: k ? "accent" : undefined }, 360, { gap: 120 });
    if (ts && (ts.on ?? 0) === k) {
      const P = pts[ts.corner], nx = pts[(ts.corner + 1) % 4], pv = pts[(ts.corner + 3) % 4];
      const unit = (a) => { const d = Math.hypot(a[0] - P[0], a[1] - P[1]) || 1; return [(a[0] - P[0]) / d, (a[1] - P[1]) / d]; };
      const T = 0.32 * Math.min(Math.hypot(nx[0] - P[0], nx[1] - P[1]), Math.hypot(pv[0] - P[0], pv[1] - P[1]));
      const [u, v] = ts.turned ? [unit(nx), unit(pv)] : [[Math.sign(cx - P[0]) || 1, 0], [0, Math.sign(cy - P[1]) || 1]];
      const q = (a, b) => [round1(P[0] + T * (a * u[0] + b * v[0])), round1(P[1] + T * (a * u[1] + b * v[1]))];
      tl.add({ id: "tester", op: "polygon", points: [q(0, 0), q(1, 0), q(1, 1), q(0, 1)], ink: "soft", weight: 2 }, 600, { gap: 300 });
      testerFact = ts.turned ? "a right-angle tester laid on a corner, turned with the shape" : "a right-angle tester laid on a corner, square to the page";
    }
    if (copies === 1) {
      // a side and a corner named, leaders from outside the shape
      const [a, b] = [pts[0], pts[1]];
      if (c.side) {
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1;
        const w = textBox(c.side, "s").w / 2 + 6;
        tl.add({ op: "label", at: [Math.min(400 - w, Math.max(w, mx + (dx / d) * 52)), Math.min(285, Math.max(22, my + (dy / d) * 40))], text: c.side, to: [mx, my], ink: "soft" }, 560, { gap: 220 });
      }
      if (c.corner) {
        const v = pts[pts.length - 1], dx = v[0] - cx, dy = v[1] - cy, d = Math.hypot(dx, dy) || 1;
        const w = textBox(c.corner, "s").w / 2 + 6;
        tl.add({ op: "label", at: [Math.min(400 - w, Math.max(w, v[0] + (dx / d) * 46)), Math.min(285, Math.max(22, v[1] + (dy / d) * 34))], text: c.corner, to: v, ink: "soft" }, 560, { gap: 160 });
      }
      if (c.name) tl.add({ op: "text", at: [200, 278], text: c.name, size: sizeFor(c.name, 300) ?? "s", ink: "accent" }, 480, { gap: 200 });
    }
  }
  const k = SIDES[c.shape];
  return { counts: { sides: k, corners: k }, facts: { shape: c.name ?? c.shape, sides: k, corners: k, ...(copies === 2 ? { copies: 2, second: "same shape, turned" } : {}), ...(testerFact ? { tester: testerFact } : {}) } };
}

function symmetry(c, tl) {
  if (c.line !== undefined && !fitsLabel(c.line)) return { error: "line_label" };
  if (c.dot !== undefined && !isInt(c.dot, 1, 6)) return { error: "dot" };
  tl.add({ id: "fold", op: "line", from: [200, 18], to: [200, 282], dashed: true, ink: "accent", weight: 2 }, 900);
  if (c.line) tl.add({ op: "text", at: [300, 30], text: c.line, size: "s", ink: "accent" }, 480, { gap: 80 });
  if (c.dot) {
    const d = c.dot, u = 25, y = 150;
    tl.add({ id: "dot", op: "circle", c: [200 - d * u, y], r: 8, fill: "accent", ink: "accent" }, 300, { gap: 300 });
    tl.add({ op: "text", at: [200 - (d * u) / 2, y - 26], text: String(d), size: "m", ink: "soft" }, 300, { gap: 200 });
    // round 7 (M2): the image starts ON the dot and jumps across the line, as far again on the other side
    tl.add({ id: "img", op: "circle", c: [200 - d * u, y], r: 8, fill: "good", ink: "good" }, 200, { gap: 200 });
    tl.add({ op: "arrow", from: [200 - d * u + 10, y + 16], to: [200 + d * u - 10, y + 16], bend: 0.35, ink: "mark" }, 900, { gap: 120 });
    tl.add({ op: "move", target: "img", by: [2 * d * u, 0], arc: 34 }, 900, { with: true });
    tl.add({ op: "text", at: [200 + (d * u) / 2, y - 26], text: String(d), size: "m", ink: "soft" }, 300, { gap: 200 });
    return { facts: { line: c.line ?? "mirror line", left: d, right: d }, ground: "grid", claims: [{ id: "img", c: [200 + d * u, y] }] };
  }
  // a figure and its mirror half, drawn one half after the other
  tl.add({ id: "L", op: "stroke", points: [[200, 52], [150, 92], [118, 150], [150, 212], [200, 252]], weight: 2 }, 900, { gap: 260 });
  tl.add({ op: "circle", c: [164, 140], r: 9, fill: "accent", ink: "accent" }, 260, { gap: 80 });
  // round 7 (M2): the mirror half is the first half FOLDED over the line: traced on top of it, then turned over the fold
  // (a scale of -1 about the line: halfway through it lies flat along the fold)
  tl.add({ id: "R", op: "stroke", points: [[200, 52], [150, 92], [118, 150], [150, 212], [200, 252]], weight: 2, ink: "good" }, 500, { gap: 320 });
  tl.add({ id: "Rd", op: "circle", c: [164, 140], r: 9, fill: "good", ink: "good" }, 200, { gap: 40 });
  tl.add({ op: "scale", target: "R", k: [-1, 1], about: [200, 150] }, 1500, { gap: 240 });
  tl.add({ op: "move", target: "Rd", by: [72, 0], arc: 24 }, 1500, { with: true });
  return { facts: { line: c.line ?? "mirror line", halves: "match" }, ground: "grid",
    claims: [{ id: "R", points: [[200, 52], [250, 92], [282, 150], [250, 212], [200, 252]] }, { id: "Rd", c: [236, 140] }] };
}

const UNITS = ["cm", "m", "km", "mm", "units"];
function areaGrid(c, tl) {
  const { w, h } = c;
  if (!isInt(w, 1, 1000) || !isInt(h, 1, 1000)) return { error: "dims" };
  const mode = c.mode === "perimeter" ? "perimeter" : "area";
  const unit = UNITS.includes(c.unit) ? ` ${c.unit}` : "";
  const grid = w <= 12 && h <= 8;
  const cell = grid ? Math.min(260 / w, 165 / h, 34) : 0;
  const sc = grid ? cell : Math.min(260 / w, 165 / h);
  const W = Math.max(60, w * sc), H = Math.max(40, h * sc);
  const x0 = 200 - W / 2 - 20, y0 = 48 + (165 - H) / 2;
  tl.add({ id: "box", op: "rect", at: [x0, y0], w: W, h: H, weight: 2 }, 900);
  if (grid) {
    for (let i = 1; i < w; i++) tl.add({ op: "line", from: [x0 + i * cell, y0], to: [x0 + i * cell, y0 + H], weight: 1, ink: "soft" }, 160, { gap: 30 });
    for (let j = 1; j < h; j++) tl.add({ op: "line", from: [x0, y0 + j * cell], to: [x0 + W, y0 + j * cell], weight: 1, ink: "soft" }, 160, { gap: 30 });
    // round 7 (M2): area is rows of squares: each row fills from the left, one after the other
    if (mode === "area") for (let j = 0; j < h; j++) {
      const id = tl.add({ op: "rect", at: [x0 + 2, y0 + j * cell + 2], w: W - 4, h: cell - 4, fill: "accent", ink: "accent", weight: 1 }, 160, { gap: 140 });
      tl.add({ op: "sweep", target: id, dir: "right" }, 520, { gap: 0 });
    }
  }
  tl.add({ op: "text", at: [x0 + W / 2, y0 - 14], text: `${w}${unit}`, size: "s", ink: "accent" }, 360, { gap: 200 });
  tl.add({ op: "text", at: [x0 + W + 8, y0 + H / 2], text: `${h}${unit}`, size: "s", ink: "accent", align: "start" }, 360, { gap: 120 });
  if (mode === "perimeter") {
    const o = 7;
    tl.add({ op: "arrow", from: [x0 + o, y0 + o], to: [x0 + W - o, y0 + o], ink: "mark" }, 420, { gap: 220 });
    tl.add({ op: "arrow", from: [x0 + W - o, y0 + o], to: [x0 + W - o, y0 + H - o], ink: "mark" }, 360, { gap: 40 });
    tl.add({ op: "arrow", from: [x0 + W - o, y0 + H - o], to: [x0 + o, y0 + H - o], ink: "mark" }, 420, { gap: 40 });
    tl.add({ op: "arrow", from: [x0 + o, y0 + H - o], to: [x0 + o, y0 + o], ink: "mark" }, 360, { gap: 40 });
  }
  const result = mode === "area" ? w * h : 2 * (w + h);
  const res = c.hideResult ? "?" : String(result);
  const long = [String(w), "+", String(h), "+", String(w), "+", String(h), "=", res];
  // the four sides written out when they fit the board's width, else 2 × (length + breadth) in its two steps
  const row = mode === "area" ? [String(w), "×", String(h), "=", res]
    : textBox(long.join(" "), "m").w <= 350 ? long : ["2", "×", String(w + h), "=", res];
  tl.add({ id: "eq", op: "numwork", at: [30, 262], layout: "equation", rows: [row], weight: 2 }, 1100, { gap: 300 });
  const val = c.hideResult ? "? (child works it out)" : `${result}${unit}${mode === "area" && unit ? " sq" : ""}`.trim();
  return { counts: { sides: 4, corners: 4, sideValues: [`${w}${unit}`.trim(), `${h}${unit}`.trim(), `${w}${unit}`.trim(), `${h}${unit}`.trim()], ...(grid ? { rows: h, cols: w } : {}) },
    facts: { length: `${w}${unit}`.trim(), breadth: `${h}${unit}`.trim(), ...(mode === "area" ? { squares: grid ? (c.hideResult ? "?" : w * h) : "not drawn", area: val } : { perimeter: val }) } };
}

/** The smallest friendly step that draws `max` in ≤ 6 gridlines. */
function niceStep(max) {
  for (let p = 1; p <= 1e6; p *= 10) for (const m of [1, 2, 2.5, 5]) { const s = m * p; if (Number.isInteger(s) && Math.ceil(max / s) <= 6) return s; }
  return null;
}
function barChart(c, tl) {
  const bars = Array.isArray(c.bars) ? c.bars : [];
  if (bars.length < 2 || bars.length > 6 || !bars.every((b) => b && fitsLabel(b.label) && isInt(b.value, 0, 100000))) return { error: "bars" };
  const max = Math.max(...bars.map((b) => b.value));
  const step = max > 0 ? niceStep(max) : null;
  if (!step) return { error: "scale" };
  const top = Math.ceil(max / step) * step;
  const x0 = 72, y0 = 238, CH = 176, CW = 312, n = bars.length, colW = CW / n;
  tl.add({ id: "ax", op: "line", from: [x0, y0], to: [x0 + CW, y0], weight: 2 }, 500);
  tl.add({ id: "ay", op: "line", from: [x0, y0], to: [x0, y0 - CH - 10], weight: 2 }, 500, { gap: 60 });
  for (let v = 0; v <= top; v += step) {
    const y = y0 - (v / top) * CH;
    tl.add({ op: "line", from: [x0 - 5, y], to: [x0, y], weight: 1 }, 80, { gap: 20 });
    tl.add({ op: "text", at: [x0 - 9, y + 1], text: String(v), size: "s", align: "end", ink: "soft" }, 160, { with: true });
  }
  const bw = Math.min(46, colW - 16);
  bars.forEach((b, i) => {
    const cx = x0 + (i + 0.5) * colW, hh = (b.value / top) * CH;
    if (!writeFit(tl, b.label, cx, y0 + 22, colW - 4, {}, { id: `l${i}`, size: "s", gap: i ? 120 : 240 })) throw new Error("label_too_wide");
    // round 7 (M2): each bar GROWS up from the axis to its value (its fill sweeps up)
    if (hh >= 2) { tl.add({ id: `b${i}`, op: "rect", at: [cx - bw / 2, y0 - hh], w: bw, h: hh, fill: "accent", ink: "accent", weight: 1 }, 260, { gap: 60 }); tl.add({ op: "sweep", target: `b${i}`, dir: "up" }, 600, { gap: 0 }); }
    tl.add({ id: `v${i}`, op: "text", at: [cx, y0 - hh - 13], text: String(b.value), size: "s" }, 260, { gap: 60 });
  });
  return { facts: { bars: n, scale: `steps of ${step}`, ...Object.fromEntries(bars.map((b, i) => [`bar${i + 1}`, `${b.label} ${b.value}`])) } };
}

/**
 * round 7 (C1 studio-board-richness): a TRUE-SCALE timeline (timeline.js: the kit's own "label (year)" chains). Time runs
 * right along an arrow; each event is a dot at its year's true place, then its year and label, alternately above and below,
 * spread apart so no two labels touch and joined to their dot by a leader line. Events appear in time order.
 */
function timelineBoard(c, tl) {
  const ev = Array.isArray(c.events) ? c.events.filter((e) => isInt(e?.year, 100, 2100) && fitsLabel(e?.label)) : [];
  if (ev.length < 3 || ev.length > 6 || new Set(ev.map((e) => e.year)).size !== ev.length) return { error: "events" };
  ev.sort((a, b) => a.year - b.year);
  const lo = ev[0].year, hi = ev.at(-1).year;
  // one fact per event (a value is ≤ 40 chars): her line names what is on the board, year by year
  const facts = { ...Object.fromEntries(ev.map((e, i) => [`event${i + 1}`, `${e.year} ${e.label}`])), span: `${lo} to ${hi}` };
  // an event is a TICK across the axis (a dot would read as a count to W8: "3 dots" is a number, a year is not)
  const tick = (x, y, across) => tl.add({ op: "line", from: across === "v" ? [x, y - 9] : [x - 9, y], to: across === "v" ? [x, y + 9] : [x + 9, y], weight: 3, ink: "accent" }, 220, { gap: 220 });
  // spread label centres along one axis: inside [a, b], each at least its half-size + 8 from the next (forward, then back)
  const spread = (list, a, b) => {
    list.forEach((q, i) => { q.p = Math.max(q.p, a + q.h / 2, i ? list[i - 1].p + (list[i - 1].h + q.h) / 2 + 8 : -Infinity); });
    for (let i = list.length - 1; i >= 0; i--) { const q = list[i]; q.p = Math.min(q.p, b - q.h / 2, i < list.length - 1 ? list[i + 1].p - (list[i + 1].h + q.h) / 2 - 8 : Infinity); }
    return list.every((q) => q.p - q.h / 2 >= a - 0.5);
  };
  const twoLine = (t, maxW) => { const w = fitWidth(t, maxW); return w && w <= maxW ? w : null; };
  // 1. across: time runs right; labels alternate above and below, each over its year's true place where it fits
  {
    const y = 150, x0 = 44, W = 296, LW = ev.length <= 4 ? 160 : 118;   // the last tick stays clear of the arrowhead (380)
    const xOf = (yr) => x0 + ((yr - lo) / (hi - lo)) * W;
    const sides = [[], []];
    ev.forEach((e, i) => { const w = twoLine(e.label, LW); sides[i % 2].push({ e, p: xOf(e.year), h: w ?? Infinity }); });
    if (sides.every((sd) => sd.every((q) => Number.isFinite(q.h)) && spread(sd, 8, 392))) {
      tl.add({ op: "arrow", from: [24, y], to: [380, y], weight: 2 }, 700);
      const at = new Map(sides.flatMap((sd, k) => sd.map((q) => [q.e.year, { ...q, up: k === 0 }])));
      for (const e of ev) {
        const q = at.get(e.year), tx = xOf(e.year);
        tick(tx, y, "v");
        const yy = q.up ? y - 34 : y + 30, ly = q.up ? y - 78 : y + 78;
        tl.add({ op: "line", from: [tx, q.up ? y - 12 : y + 12], to: [q.p, q.up ? yy + 12 : yy - 22], weight: 1, ink: "soft" }, 220, { gap: 40 });
        tl.add({ op: "text", at: [q.p, yy], text: String(e.year), size: "s", ink: "accent" }, 260, { gap: 20 });
        if (!writeFit(tl, e.label, q.p, ly, LW, {}, { ms: 480, gap: 30, size: "s" })) return { error: "label_too_wide" };   // one size for every label
      }
      return { facts };
    }
  }
  // 2. down: time runs down a true-scale axis; each event's year and label on one row to its right (5-6 events)
  {
    const x = 56, y0 = 30, H = 240, LX = 132, LW = 400 - LX - 10;
    const yOf = (yr) => y0 + ((yr - lo) / (hi - lo)) * H;
    const rows = ev.map((e) => ({ e, p: yOf(e.year), one: textBox(e.label, "s").w <= LW }));
    for (const r of rows) { r.h = r.one ? 18 : 40; if (!r.one && !twoLine(r.e.label, LW)) return { error: "label_too_wide" }; }
    if (!spread(rows, 14, 290)) return { error: "timeline_crowded" };
    tl.add({ op: "arrow", from: [x, 12], to: [x, 292], weight: 2 }, 700);
    for (const r of rows) {
      const ty = yOf(r.e.year);
      tick(x, ty, "h");
      tl.add({ op: "line", from: [x + 12, ty], to: [x + 22, r.p], weight: 1, ink: "soft" }, 200, { gap: 40 });
      tl.add({ op: "text", at: [x + 26, r.p + 5], text: String(r.e.year), size: "s", ink: "accent", align: "start" }, 240, { gap: 20 });
      if (r.one) tl.add({ op: "text", at: [LX, r.p + 5], text: r.e.label, size: "s", align: "start" }, 420, { gap: 30 });
      else {
        const ws = r.e.label.split(/\s+/); let k = 1, best = null;
        for (; k < ws.length; k++) { const a = ws.slice(0, k).join(" "), b = ws.slice(k).join(" "); const w = Math.max(textBox(a, "s").w, textBox(b, "s").w); if (w <= LW && (!best || w < best.w)) best = { a, b, w }; }
        tl.add({ op: "text", at: [LX, r.p - 6], text: best.a, size: "s", align: "start" }, 260, { gap: 30 });
        tl.add({ op: "text", at: [LX, r.p + 16], text: best.b, size: "s", align: "start" }, 260, { gap: 0 });
      }
    }
    return { facts };
  }
}

/**
 * round 7 (C1 studio-board-richness, maps decision dc-r7-maps-no-outline): places at their TRUE latitude/longitude on a
 * labelled 5° grid with a compass, and nothing that could be read as a boundary (no outline, coastline or state shape).
 * Every place must be in the gazetteer (places.js: its coordinates and their source); the name drawn is the call's (the
 * kit's own word). The frame is the places' extent padded and snapped to 5°, one scale both ways (a degree of latitude is
 * as tall as a degree of longitude is wide), then widened in 5° steps to the board's room. The grid is edge ticks and
 * small crosses where grid lines meet, never lines a word would sit on (a cross a name needs the room of is left out).
 * Each name sits beside its pin where that is clear, else further out on a leader line; laid out first, drawn after.
 */
function placesBoard(c, tl) {
  const names = Array.isArray(c.places) ? c.places.filter((n) => fitsLabel(n)) : [];
  const pins = [];
  for (const n of names) { const p = placeNamed(n); if (p && !pins.some((q) => q.id === p.id)) pins.push({ ...p, name: n.trim() }); }
  if (pins.length < 3 || pins.length > 6) return { error: "places" };
  const TROPIC = 23.44, MERIDIAN = 82.5;
  // a named line keeps 3° of frame on each side (its name goes beside it)
  const lats = [...pins.map((p) => p.lat), ...(c.tropic ? [TROPIC - 2, TROPIC + 2] : [])], lons = [...pins.map((p) => p.lon), ...(c.meridian ? [MERIDIAN - 2, MERIDIAN + 2] : [])];
  // the frame: padded 2.5° (a name needs room beside its pin), snapped out to 5°, at least 10° each way; then widened in
  // 5° steps (10° at most, on the side the places are nearer) toward the board's room at that one scale
  const snap = (lo, hi) => { let a = Math.floor((lo - 2.5) / 5) * 5, b = Math.ceil((hi + 2.5) / 5) * 5; while (b - a < 10) { a -= 5; if (b - a < 10) b += 5; } return [a, b]; };
  let [la, lb] = snap(Math.min(...lats), Math.max(...lats)), [oa, ob] = snap(Math.min(...lons), Math.max(...lons));
  const k = Math.min(286 / (ob - oa), 236 / (lb - la));
  const grow = (a, b, lo, hi, room) => { const span = b - a; while ((b - a + 5) * k <= room && b - a + 5 <= span + 10) { if (lo - a <= b - hi) a -= 5; else b += 5; } return [a, b]; };
  [oa, ob] = grow(oa, ob, Math.min(...lons), Math.max(...lons), 286);
  [la, lb] = grow(la, lb, Math.min(...lats), Math.max(...lats), 236);
  // (with the Tropic drawn, the frame sits left so the line's name can go in the margin beside its right end)
  const w = (ob - oa) * k, h = (lb - la) * k, x0 = 54 + (c.tropic ? 0 : (286 - w) / 2), y0 = 18 + (236 - h) / 2;
  const X = (lon) => x0 + (lon - oa) * k, Y = (lat) => y0 + (lb - lat) * k;
  const box = (x, y, bw, bh) => ({ x, y, w: bw, h: bh });
  const hits = (a, b, pad = 3) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
  const inFrame = (b) => b.x > x0 + 2 && b.x + b.w < x0 + w - 2 && b.y > y0 + 2 && b.y + b.h < y0 + h - 2;
  // a segment meets a box (sampled every 2 units: leaders are short)
  const segHits = (a, b, r, pad = 2) => { const n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let i = 0; i <= n; i++) { const x = a[0] + ((b[0] - a[0]) * i) / n, y = a[1] + ((b[1] - a[1]) * i) / n; if (x > r.x - pad && x < r.x + r.w + pad && y > r.y - pad && y < r.y + r.h + pad) return true; } return false; };
  // the fixed marks: edge ticks, the named lines, the pins
  const ticks = [], marks = [], segs = [];
  for (let lat = la + 5; lat < lb; lat += 5) { const y = Y(lat); ticks.push([[x0, y], [x0 + 6, y]], [[x0 + w - 6, y], [x0 + w, y]]); marks.push(box(x0, y - 1, 6, 2), box(x0 + w - 6, y - 1, 6, 2)); }
  for (let lon = oa + 5; lon < ob; lon += 5) { const x = X(lon); ticks.push([[x, y0 + h - 6], [x, y0 + h]], [[x, y0], [x, y0 + 6]]); marks.push(box(x - 1, y0 + h - 6, 2, 6), box(x - 1, y0, 2, 6)); }
  const ty = Y(TROPIC), mx = X(MERIDIAN);
  if (c.tropic) { marks.push(box(x0, ty - 1.5, w, 3)); segs.push([[x0, ty], [x0 + w, ty]]); }
  if (c.meridian) { marks.push(box(mx - 1.5, y0, 3, h)); segs.push([[mx, y0], [mx, y0 + h]]); }
  const pinBox = pins.map((p) => box(X(p.lon) - 6, Y(p.lat) - 6, 12, 12));
  marks.push(...pinBox);
  const clear = (b, except) => inFrame(b) && !marks.some((m) => m !== except && hits(b, m)) && !segs.some(([a, z]) => segHits(a, z, b));
  // the named lines' own names, inside the frame
  // (a name too long for the room either side of a crossing line breaks onto two lines: "Tropic of" / "Cancer")
  const lineText = (text, cands) => {
    const fhs = textBox("x", "s").h;
    for (const parts of [[text], text.includes(" ") ? [text.slice(0, text.lastIndexOf(" ")), text.slice(text.lastIndexOf(" ") + 1)] : null].filter(Boolean)) {
      for (const [x, y, align] of cands) {
        const up = y < (c.tropic ? ty : y0 + h / 2);   // stacked away from the line
        const rows = parts.map((t, r) => ({ t, at: [x, up ? y - (parts.length - 1 - r) * fhs : y + r * fhs] }));
        const bs = rows.map((q) => textBox(q.t, "s", q.at, align));
        const margin = x > x0 + w;   // a margin spot: on the board, outside the frame, clear of the compass
        const ok = margin ? bs.every((b) => b.x + b.w <= 396 && b.y >= 2 && b.y + b.h <= 298 && b.y > y0 + 50) : bs.every((b) => clear(b));
        if (ok) { marks.push(...bs); return { rows, align }; }
      }
    }
    return null;
  };
  const tropicAt = c.tropic ? lineText("Tropic of Cancer", [[x0 + w + 6, ty + 5, "start"], [x0 + w - 12, ty - 11, "end"], [x0 + 12, ty - 11, "start"], [x0 + w - 12, ty + 22, "end"], [x0 + 12, ty + 22, "start"], [x0 + w / 2, ty - 11, "middle"], [x0 + w / 2, ty + 22, "middle"], [x0 + w / 4, ty - 11, "start"], [x0 + w / 4, ty + 22, "start"], [x0 + (3 * w) / 4, ty - 11, "end"], [x0 + (3 * w) / 4, ty + 22, "end"]]) : null;
  // a named line whose name fits nowhere is left off (nothing is drawn yet: the board is laid out again without it)
  if (c.tropic && !tropicAt) return placesBoard({ ...c, tropic: false }, tl);
  const meridianAt = c.meridian ? lineText("82.5°E", [[mx + 7, y0 + 32, "start"], [mx - 7, y0 + 32, "end"], [mx + 7, y0 + h - 14, "start"], [mx - 7, y0 + h - 14, "end"], [mx + 7, y0 + h / 2, "start"], [mx - 7, y0 + h / 2, "end"]]) : null;
  if (c.meridian && !meridianAt) return placesBoard({ ...c, meridian: false }, tl);
  // each pin's name: beside it (no leader), else 30 or 52 units out on a leader that crosses nothing
  const placed = [];
  const fh = textBox("x", "s").h;
  pins.forEach((p, i) => {
    const [x, y] = [X(p.lon), Y(p.lat)], tw = textBox(p.name, "s").w;
    const near = [[x + 9 + tw / 2, y], [x - 9 - tw / 2, y], [x, y - 8 - fh / 2], [x, y + 8 + fh / 2]];
    const far = [];
    for (const d of [30, 52]) for (const [ux, uy] of [[1, 0], [-1, 0], [0, -1], [0, 1], [0.7, -0.7], [-0.7, -0.7], [0.7, 0.7], [-0.7, 0.7]]) far.push([x + ux * (d + tw / 2), y + uy * d]);
    for (const [cx, cy] of [...near, ...far]) {
      const at = [cx, cy + fh * 0.25];                      // a label's `at` is its baseline; its box is centred on cy
      const b = textBox(p.name, "s", at, "middle");
      if (!clear(b, pinBox[i])) continue;
      const lead = Math.hypot(cx - x, cy - y) > 30;
      if (lead) {
        const from = [Math.min(Math.max(x, b.x), b.x + b.w), y < b.y ? b.y - 2 : y > b.y + b.h ? b.y + b.h + 2 : Math.min(Math.max(y, b.y), b.y + b.h)];
        if (marks.some((m) => m !== pinBox[i] && segHits(from, [x, y], m, 1))) continue;
        segs.push([from, [x, y]]);
      }
      marks.push(b);
      placed.push({ p, i, at, lead });
      return;
    }
  });
  if (placed.length < 3) return { error: `places_crowded:${placed.length}of${pins.length}` };
  // the crosses where grid lines meet, except where a name or a leader is
  const crosses = [];
  for (let lat = la + 5; lat < lb; lat += 5) for (let lon = oa + 5; lon < ob; lon += 5) {
    const r = box(X(lon) - 3, Y(lat) - 3, 6, 6);
    if (!marks.some((m) => !pinBox.includes(m) && hits(r, m, 2)) && !segs.some(([a, z]) => segHits(a, z, r))) crosses.push([X(lon), Y(lat)]);
  }
  // draw: frame, ticks, degree labels, crosses, compass, named lines, pins and names
  const latStep = 5 * k < 22 ? 10 : 5, lonStep = 5 * k < 40 ? 10 : 5;
  tl.add({ op: "rect", at: [x0, y0], w, h, weight: 1, ink: "soft" }, 500);
  for (const [a, z] of ticks) tl.add({ op: "line", from: a, to: z, weight: 1, ink: "soft" }, 50, { gap: 0 });
  // the frame's own edges are labelled too (a 10° frame still shows 3 degrees each way: an axis, not a claim); at the
  // bottom-left corner the latitude sits just above the corner and the longitude starts at it, so the two never touch
  for (let lat = la; lat <= lb; lat += 5) if (lat % latStep === 0) tl.add({ op: "text", at: [x0 - 6, Y(lat) + (lat === la ? -2 : 5)], text: `${lat}°N`, size: "s", ink: "soft", align: "end" }, 140, { gap: 10 });
  const lonLabels = []; for (let lon = oa + 5; lon <= ob; lon += 5) if (lon % lonStep === 0) lonLabels.push(lon);
  if (lonLabels.length < 3) lonLabels.unshift(oa);   // the corner only when the axis needs it (it is never crowded then: 5° ≥ 47 units)
  for (const lon of lonLabels) tl.add({ op: "text", at: [lon === oa ? x0 - 2 : X(lon), y0 + h + 17], text: `${lon}°E`, size: "s", ink: "soft", ...(lon === oa ? { align: "start" } : {}) }, 140, { gap: 10 });
  for (const [x, y] of crosses) { tl.add({ op: "line", from: [x - 3, y], to: [x + 3, y], weight: 1, ink: "soft" }, 30, { gap: 0 }); tl.add({ op: "line", from: [x, y - 3], to: [x, y + 3], weight: 1, ink: "soft" }, 30, { gap: 0 }); }
  const cx = Math.min(386, x0 + w + 26);
  tl.add({ op: "arrow", from: [cx, y0 + 44], to: [cx, y0 + 14], weight: 2 }, 300, { gap: 120 });
  tl.add({ op: "text", at: [cx, y0 + 8], text: "N", size: "s" }, 200, { gap: 20 });
  if (c.tropic) {
    tl.add({ id: "tropic", op: "line", from: [x0, ty], to: [x0 + w, ty], weight: 2, ink: "good", dashed: true }, 600, { gap: 200 });
    for (const q of tropicAt.rows) tl.add({ op: "text", at: q.at, text: q.t, size: "s", ink: "good", align: tropicAt.align }, 300, { gap: 30 });
  }
  if (c.meridian) {
    tl.add({ id: "meridian", op: "line", from: [mx, y0], to: [mx, y0 + h], weight: 2, ink: "good", dashed: true }, 600, { gap: 200 });
    for (const q of meridianAt.rows) tl.add({ op: "text", at: q.at, text: q.t, size: "s", ink: "good", align: meridianAt.align }, 300, { gap: 30 });
  }
  tl.pause(200);
  placed.sort((a, b) => a.i - b.i).forEach(({ p, at }, n) => {
    tl.add({ id: `pin${n}`, op: "circle", c: [X(p.lon), Y(p.lat)], r: 4, fill: "accent", ink: "accent" }, 260, { gap: 260 });
    tl.add({ id: `place${n}`, op: "label", at, text: p.name, to: [X(p.lon), Y(p.lat)], ink: "accent" }, 420, { gap: 30 });
  });
  const facts = Object.fromEntries(placed.map(({ p }, n) => [`place${n + 1}`, p.name]));
  const north = placed.reduce((a, b) => (b.p.lat > a.p.lat ? b : a)), south = placed.reduce((a, b) => (b.p.lat < a.p.lat ? b : a));
  return { facts: { ...facts, northmost: north.p.name, southmost: south.p.name, ...(c.tropic ? { line: "Tropic of Cancer" } : {}) } };
}

/**
 * round 7 (C1 M3, the zoom): a decimal LOCATED by zooming into the one unit it lies in, as a textbook draws it. The number
 * line a..a+2 is drawn; the unit [a, a+1] that holds the value lights up; a copy of that unit lifts off and STRETCHES into
 * the full-width line below (a scale about its left end, then a slide down: the zoom), joined to the unit by two guide
 * lines; the stretched unit gets its ten tenths, and the value is marked on it. Every label is a normal size: the zoom is
 * in the drawing, never in the text. The stretched unit ends exactly on the lower line (a claim expand() checks).
 */
/**
 * round 7 (Learning, staged c4-c5 large numbers: "4815 lies between 4000 and 5000", rounding): a number line on a big
 * scale. `from` 0-99999 to `to` (≤ 100000), ticks every `step` (2-10 intervals; fewer when the labels are long, so they
 * never touch), `marks` [{ value, label? }] (1-3): a tall tick at the value with its label — the value itself by default,
 * "?" for the asked one, or a short word ("Ram ka ghar"). counts: lines [{ gaps, ticks, innerTicks }], marks [{ at, label }].
 * round d41 (ST, c4-ch06-t01's reader, Pass 6 C: "6 khaane" written on the 9 tick invites reading the end mark as the length):
 * `spans` [{ from, to, label? }] (1-2) — a brace UNDER the line from one tick to another, its label at the brace's middle, on
 * the span itself and on no mark. The label is the count of spaces it covers by default ("6 khaane" / "6 spaces"), "?" for
 * the asked one (a slot), or a short label whose every number is that count or the span's length (to − from): "6 cm",
 * "40 m". Both ends lie on ticks of the scale. A second span is drawn under the first.
 */
/** A span label's numbers, each by the word after it: a count of spaces (SPAN_COUNT_WORDS: khaane, chhalaang, spaces, jumps …)
 *  is `n`, any other number `len`. */
export function spanLabelTrue(label, n, len) {
  for (const m of String(label).matchAll(/(\d+(?:\.\d+)?)\s*(\p{L}*)/gu)) {
    const v = Number(m[1]), counted = SPAN_COUNT_WORDS.includes(m[2].toLowerCase());
    if (v !== (counted ? n : len)) return false;
  }
  return true;
}
function scaleSpans(c, tl, X, y) {
  const spans = c.spans;
  if (spans === undefined) return { facts: [] };
  if (!Array.isArray(spans) || spans.length < 1 || spans.length > 2) return { error: "scale_spans" };
  const out = [];
  for (const [k, sp] of spans.entries()) {
    const a = sp?.from, b = sp?.to;
    if (!isInt(a, c.from, c.to) || !isInt(b, c.from, c.to) || b <= a || (a - c.from) % c.step || (b - c.from) % c.step) return { error: "scale_span_range" };
    const n = (b - a) / c.step, words = SPAN_WORD[langOf(c)];
    let label;
    if (sp.label === undefined) label = `${n} ${words[n === 1 ? 0 : 1]}`;
    else {
      label = String(sp.label).trim();
      if (label !== "?" && (!fitsLabel(label) || textProblem(label))) return { error: "scale_span_label" };
      // (a number on the span is what the span is, by its word: before khaane / spaces / gaps the count of spaces, else the
      // length to − from — on a scale of 2s, "12 khaane" over 6 spaces is refused; review A1)
      if (label !== "?" && !spanLabelTrue(label, n, b - a)) return { error: "scale_span_label_value" };
    }
    if (out.some((q) => q.a === a && q.b === b)) return { error: "scale_spans_same" };
    // (under the tick labels, or under the span before it: the brace's top a little below what is drawn over that stretch)
    const top = round1(bottomOf(tl.ops, X(a) - 2, X(b) + 2) + 8);
    // (a label wider than the room at the scale's end is refused by name, not by the validator's id: review C4)
    { const lb = textBox(label, "m", braceLabelAt({ from: [X(a), top], to: [X(b), top], side: "down" }, label, "m")); if (lb.x < 0 || lb.x + lb.w > BOARD.w) return { error: "scale_span_label_room" }; }
    tl.add({ id: `span${k}`, op: "brace", from: [X(a), top], to: [X(b), top], side: "down", label, size: "m", ink: label === "?" ? "mark" : "accent", weight: 2, ...(label === "?" ? { role: ROLE.slot } : {}) }, 700, { gap: 400 });
    out.push({ a, b, n, label });
  }
  return { facts: out };
}
function numberLineScale(c, tl) {
  const { from, to, step } = c;
  if (!isInt(from, 0, 99999) || !isInt(to, 1, 100000) || to <= from || !isInt(step, 1, 100000) || (to - from) % step) return { error: "scale_range" };
  const N = (to - from) / step, digits = String(to).length;
  if (N < 2 || N > 10) return { error: "scale_ticks" };
  const marks = Array.isArray(c.marks) ? c.marks : [];
  if (marks.length > 3 || marks.some((m) => !isInt(m?.value, from, to) || (m.label !== undefined && m.label !== "?" && (!fitsLabel(String(m.label)) || textProblem(String(m.label)))))) return { error: "scale_marks" };
  const x0 = 30, W = 340, y = 180;
  const X = (u) => round1(x0 + 12 + ((u - from) / (to - from)) * (W - 24));
  // (App's render check, 2026-11-07: tick labels draw at 19.2 units, 11.5 a digit — "100200300…" at 0-1000 step 100, and
  // "80000100000" — so a label needs digits × 11.5 + 6 of its own; when a step is narrower, every k-th tick is labelled, both
  // ends always, and an inner label too close to the end gives way to it)
  const px = (W - 24) / N, need = (k) => [String(from + k * step).length, digits].reduce((a, b) => Math.max(a, b)) * 0.6 * 19.2 + 6;
  // (k divides N when it can, so the labelled ticks stay evenly spaced: 0, 5000, 10000 — never 0, 3000, 6000, 10000)
  const k0 = Math.max(1, Math.ceil(need(N) / px)), every = Array.from({ length: N - k0 + 1 }, (_, j) => k0 + j).find((k) => N % k === 0) ?? N;
  const shown = Array.from({ length: N + 1 }, (_, i) => i === 0 || i === N || (i % every === 0 && (N - i) * px >= need(N)));
  tl.add({ id: "line", op: "numwork", at: [x0, y], layout: "number_line", rows: [Array.from({ length: N + 1 }, (_, i) => (shown[i] ? String(from + i * step) : ""))], range: [from, to], w: W, weight: 2 }, 1200);
  // (paced for her explanation, as the fraction line: each step of the scale marked in turn, then the values — W6)
  for (let i = 1; i < N; i++) tl.add({ op: "line", from: [X(from + i * step), y - 7], to: [X(from + i * step), y + 7], weight: 1 }, 320, { gap: 160 });
  // (labels above in up to two rows: a label moves up when it would touch its left neighbour)
  const rows = [y - 46, y - 74, y - 102], right = [-Infinity, -Infinity, -Infinity], pts = [];
  for (const m of [...marks].sort((a, b) => a.value - b.value)) {
    const label = m.label === undefined ? String(m.value) : String(m.label), x = X(m.value), half = textBox(label, "s").w / 2;
    const r = right.findIndex((e) => x - half >= e + 6);
    if (r < 0) return { error: "scale_marks_crowded" };
    right[r] = x + half;
    const lx = Math.min(BOARD.w - 4 - half, Math.max(4 + half, x));
    tl.add({ op: "line", from: [x, y - 14], to: [x, y + 14], weight: 3, ink: "mark" }, 500, { gap: 700 });
    tl.add({ op: "line", from: [x, y - 12], to: [x, rows[r] + 6], weight: 1, ink: "soft" }, 300, { gap: 120 });
    tl.add({ op: "text", at: [round1(lx), rows[r]], text: label, size: "s", ink: label === "?" ? "mark" : "accent" }, 500, { gap: 120 });
    pts.push({ at: String(m.value), label });
  }
  const sp = scaleSpans(c, tl, X, y);
  if (sp.error) return sp;
  return { counts: { lines: [{ gaps: N, ticks: N + 1, innerTicks: N - 1 }], ...(pts.length ? { marks: pts } : {}), labels: shown.filter(Boolean).length },
    facts: { line: `${from} to ${to}`, step: `every ${step}`, ...(pts.length ? { marks: pts.map((q) => (q.label === "?" ? "?" : q.label)).join(", ").slice(0, 40) } : {}),
      ...Object.fromEntries(sp.facts.map((q, k) => [`span${k + 1}`, `${q.a} to ${q.b}: ${q.label}`.slice(0, 40)])) } };
}

function numberLineZoom(c, tl) {
  const v = Number(c.value);
  if (!(v > 0 && v < 10) || Math.abs(Math.round(v * 100) - v * 100) > 1e-6 || Number.isInteger(v)) return { error: "zoom_value" };
  // (4 labels on the top line and 6 on the lower one: evenly spaced, so both read as axes, not as answers — W9)
  const a = Math.floor(v), lo = a, hi = a + 3;
  const fmt = (x) => String(+x.toFixed(2));
  const y1 = 80, y2 = 212, x0 = 30, W = 340;
  const X1 = (u) => x0 + 12 + ((u - lo) / (hi - lo)) * (W - 24), X2 = (u) => x0 + 12 + (u - a) * (W - 24);
  tl.add({ id: "top", op: "numwork", at: [x0, y1], layout: "number_line", rows: [[fmt(lo), fmt(lo + 1), fmt(lo + 2), fmt(hi)]], range: [lo, hi], w: W, weight: 2 }, 900);
  tl.add({ id: "unit", op: "line", from: [X1(a), y1], to: [X1(a + 1), y1], weight: 3, ink: "accent" }, 450, { gap: 200 });
  // the zoom: the unit's copy stretches to the full width about its left end, then slides down onto the lower line
  const k = round1((X2(a + 1) - X2(a)) / (X1(a + 1) - X1(a)) * 100) / 100;
  tl.add({ id: "z", op: "line", from: [X1(a), y1], to: [X1(a + 1), y1], weight: 3, ink: "accent" }, 200, { gap: 120 });
  // (it lifts off the line first, so the stretch happens in clear space, never along the line it came from)
  const mid = Math.round((y2 - y1) / 2);
  tl.add({ op: "move", target: "z", by: [0, mid] }, 600, { gap: 120 });
  tl.add({ op: "scale", target: "z", k: [k, 1], about: [X1(a), y1 + mid] }, 1100, { gap: 80 });
  tl.add({ op: "move", target: "z", by: [round1(X2(a) - X1(a)), y2 - y1 - mid] }, 700, { gap: 60 });
  // (the guides start below the top line's labels, never through them)
  tl.add({ op: "line", from: [X1(a), y1 + 34], to: [X2(a), y2 - 8], weight: 1, ink: "soft", dashed: true }, 300, { gap: 60 });
  tl.add({ op: "line", from: [X1(a + 1), y1 + 34], to: [X2(a + 1), y2 - 8], weight: 1, ink: "soft", dashed: true }, 300, { gap: 40 });
  // the zoomed unit: its ten tenths, its ends and the value
  tl.add({ id: "bottom", op: "numwork", at: [x0, y2], layout: "number_line", rows: [[0, 2, 4, 6, 8, 10].map((t) => fmt(a + t / 10))], range: [a, a + 1], w: W, weight: 2 }, 700, { gap: 120 });
  for (let i = 1; i < 10; i++) tl.add({ op: "line", from: [X2(a + i / 10), y2 - 5], to: [X2(a + i / 10), y2 + 5], weight: 1 }, 60, { gap: 10 });
  tl.add({ id: "val", op: "circle", c: [round1(X2(v)), y2], r: 6, fill: "mark", ink: "mark" }, 300, { gap: 200 });
  tl.add({ id: "valT", op: "text", at: [round1(X2(v)), y2 - 22], text: fmt(v), size: "m", ink: "mark" }, 300, { gap: 40 });
  const claims = [{ id: "z", from: [X2(a), y2], to: [round1(X1(a) + (X1(a + 1) - X1(a)) * k + (X2(a) - X1(a))), y2] }];
  return { claims, facts: { value: fmt(v), between: `${fmt(a)} and ${fmt(a + 1)}`, tenths: "the unit split into 10 tenths" } };
}

/**
 * round 7 (C1 studio-board-richness): a table (table.js: every cell computed). 2-4 columns, 1-10 rows; the rule it comes
 * from on top, the header in accent, then the rows one by one so the pattern is seen growing.
 */
function tableBoard(c, tl) {
  const head = Array.isArray(c.head) ? c.head.map(String) : [];
  const rows = Array.isArray(c.rows) ? c.rows.map((r) => (Array.isArray(r) ? r.map(String) : [])) : [];
  const cols = head.length;
  if (cols < 2 || cols > 4 || rows.length < 1 || rows.length > 10 || rows.some((r) => r.length !== cols)) return { error: "table_shape" };
  if ([...head, ...rows.flat()].some((t) => !t || [...t].length > 10 || textProblem(t))) return { error: "table_cell" };
  const rule = typeof c.rule === "string" && fitsLabel(c.rule) ? c.rule : null;
  const top = rule ? 52 : 22, rh = Math.min(34, (286 - top) / (rows.length + 1)), cw = Math.min(110, 340 / cols);
  const x0 = 200 - (cw * cols) / 2, w = cw * cols, h = rh * (rows.length + 1);
  const size = rh >= 28 ? "m" : "s";
  if ([...head, ...rows.flat()].some((t) => textBox(t, size).w > cw - 10)) return { error: "table_cell_wide" };
  if (rule) tl.add({ op: "text", at: [200, 30], text: rule, size: "m", ink: "accent" }, 500);
  tl.add({ op: "rect", at: [x0, top], w, h, weight: 2 }, 600, { gap: 120 });
  for (let j = 1; j < cols; j++) tl.add({ op: "line", from: [x0 + j * cw, top], to: [x0 + j * cw, top + h], weight: 1 }, 220, { gap: 40 });
  tl.add({ op: "line", from: [x0, top + rh], to: [x0 + w, top + rh], weight: 2 }, 260, { gap: 40 });
  const cy = (i) => top + rh * i + rh / 2 + (size === "m" ? 7 : 5);
  head.forEach((t, j) => tl.add({ op: "text", at: [x0 + cw * (j + 0.5), cy(0)], text: t, size, ink: "accent" }, 260, { gap: j ? 20 : 120 }));
  rows.forEach((r, i) => r.forEach((t, j) => tl.add({ op: "text", at: [x0 + cw * (j + 0.5), cy(i + 1)], text: t, size }, 200, { gap: j ? 20 : 160 })));
  return { facts: { ...(rule ? { rule } : {}), ...Object.fromEntries(rows.slice(0, 10).map((r, i) => [`row${i + 1}`, r.join(" | ")])) } };
}

/**
 * round 7 (C1 studio-board-richness, geometry by constraint): a shape TO SCALE from the measures the kit states
 * (geometry.js). A rectangle / square with its two dimensions on its sides, a triangle built from its three sides (the
 * triangle inequality checked; each side's length outside its midpoint), a circle with a drawn radius "r = 5 cm".
 */
// round 7 (M2, main via Brain's S4 harness: a c6 perimeter child asked for a picture and got none): the shape's NAME in the
// kit's word over its top-left corner, and "perimeter" over its top-right when the board traces it, so a request that names
// the thing ("rectangle ki picture", "perimeter dikhao") is answered. → the facts it adds.
function nameShape(tl, c, word, b) {
  if (!c.name) return {};
  const y = Math.max(20, b.y - 16);
  tl.add({ op: "text", at: [b.x, y], text: word, size: "s", ink: "soft", align: "start" }, 300, { gap: 120 });
  const per = c.lang === "hi" ? "parimap" : "perimeter";
  if (c.trace && textBox(word, "s").w + textBox(per, "s").w + 16 <= b.w) {
    tl.add({ op: "text", at: [b.x + b.w, y], text: per, size: "s", ink: "mark", align: "end" }, 300, { gap: 60 });
    return { name: word, shows: "perimeter" };
  }
  return { name: word };
}
// the perimeter IS the walk round the boundary: a marker runs every side in turn, back to where it began (each side one
// follow, so a line naming the sides one by one lands on each) → the claim that it ends where it started
function traceBoundary(tl, corners) {
  const [s0] = corners;
  const id = tl.add({ op: "circle", c: [round1(s0[0]), round1(s0[1])], r: 6, fill: "mark", ink: "mark", weight: 1 }, 200, { gap: 260 });
  let at = [round1(s0[0]), round1(s0[1])];
  for (const q of [...corners.slice(1), s0]) {
    const d = [round1(q[0] - at[0]), round1(q[1] - at[1])];
    tl.add({ op: "follow", target: id, path: [d] }, 650, { gap: 40 });
    at = [at[0] + d[0], at[1] + d[1]];
  }
  return [{ id, c: [round1(at[0]), round1(at[1])] }];
}

/** Does a right-angled walk (R D L U per side) with these lengths come back to where it started? */
function closes(sides, walk) {
  let x = 0, y = 0;
  for (let i = 0; i < sides.length; i++) { const d = sides[i], w = walk[i]; if (w === "R") x += d; else if (w === "L") x -= d; else if (w === "D") y += d; else if (w === "U") y -= d; else return false; }
  return Math.abs(x) < 1e-9 && Math.abs(y) < 1e-9;
}
/** round 8 (board grammar item 5): measured@1 with an optional `mixup` marker on the boundary — a dashed bracket under the
 *  shape's bottom edge (its whole width), its words under it. */
function measuredBoard(c, tl) {
  const r = measuredFigure(c, tl);
  if (r.error || c.mixup == null) return r;
  const shape = tl.ops.find((o) => o.id === "shape");
  let b; try { b = opGeometry(shape).box; } catch { return { error: "mixup" }; }
  const m = mixupMarker(tl, c, round1(b.x), round1(b.x + b.w), bottomOf(tl.ops, b.x, b.x + b.w) + 10, []);
  if (m.error) return m;
  return { ...r, facts: { ...r.facts, mixup: String(c.mixup).slice(0, 40) } };
}
function measuredFigure(c, tl) {
  const unit = c.unit === "m" ? "m" : c.unit === "cm" ? "cm" : null;
  if (!unit) return { error: "unit" };
  const num = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10));
  const fmt = (v) => `${num(v)} ${unit}`;
  const BW = 280, BH = 190, cx = 200, cy = 150;          // the drawing's box on the board (labels outside it)
  if (c.shape === "rect" || c.shape === "square") {
    const w = Number(c.w), h = Number(c.h);
    if (!(w > 0 && h > 0) || w / h > 8 || h / w > 8) return { error: "rect_measures" };
    // the side label needs its own width to the right of the shape: the shape is scaled into what is left
    const sideW = textBox(fmt(h), "m").w + 14;
    const k = Math.min((360 - sideW) / w, BH / h);
    const W = w * k, H = h * k, x = (400 - (W + sideW)) / 2, y = cy - H / 2;
    tl.add({ id: "shape", op: "rect", at: [x, y], w: W, h: H, weight: 2 }, 900);
    const named = nameShape(tl, c, c.shape === "square" ? "square" : "rectangle", { x, y, w: W, h: H });
    tl.add({ op: "text", at: [x + W / 2, y + H + 26], text: fmt(w), size: "m", ink: "accent" }, 400, { gap: 160 });
    tl.add({ op: "text", at: [x + W + 12, y + H / 2 + 7], text: fmt(h), size: "m", ink: "accent", align: "start" }, 400, { gap: 120 });
    const claims = c.trace ? traceBoundary(tl, [[x, y], [x + W, y], [x + W, y + H], [x, y + H]]) : [];
    return { claims, counts: { sides: 4, corners: 4, sideValues: [fmt(w), fmt(h), fmt(w), fmt(h)] }, facts: { shape: c.shape === "square" ? "square" : "rectangle", [c.shape === "square" ? "side" : "length"]: fmt(w), ...(c.shape === "square" ? {} : { breadth: fmt(h) }), ...named } };
  }
  if (c.shape === "triangle") {
    const [a, b, d] = Array.isArray(c.sides) ? c.sides.map(Number) : [];
    if (![a, b, d].every((v) => v > 0) || a + b <= d || a + d <= b || b + d <= a) return { error: "not_a_triangle" };
    // base = the longest side, the apex from the other two (law of cosines)
    const [base, s1, s2] = [a, b, d].sort((p, q) => q - p);
    const px = (base * base + s1 * s1 - s2 * s2) / (2 * base), py = Math.sqrt(Math.max(0, s1 * s1 - px * px));
    const k = Math.min(BW / base, BH / py);
    const ox = cx - (base * k) / 2, oy = cy + (py * k) / 2;
    const A = [ox, oy], B = [ox + base * k, oy], C = [ox + px * k, oy - py * k];
    tl.add({ id: "shape", op: "polygon", points: [A, B, C], weight: 2 }, 1000);
    const g = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const label = (P, Q, len) => {
      const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
      const dx = m[0] - g[0], dy = m[1] - g[1], n = Math.hypot(dx, dy) || 1;
      tl.add({ op: "text", at: [m[0] + (dx / n) * 38, m[1] + (dy / n) * 38 + 7], text: fmt(len), size: "m", ink: "accent" }, 380, { gap: 140 });
    };
    label(A, B, base); label(A, C, s1); label(B, C, s2);
    const named = nameShape(tl, c, "triangle", { x: ox, y: C[1], w: base * k, h: oy - C[1] });
    const claims = c.trace ? traceBoundary(tl, [A, C, B]) : [];
    return { claims, counts: { sides: 3, corners: 3, sideValues: [base, s1, s2].map(fmt) }, facts: { shape: "triangle", sides: [base, s1, s2].map(num).join(", ") + ` ${unit}`, ...named } };
  }
  // round 7 (main, director4 S2: the c6 pentagon showed no side lengths): a polygon with its side LENGTHS written along
  // its sides (drawn regular: a shape with these lengths has no single drawing, so it is labelled, not to scale), corner
  // names outside its corners, and the perimeter walk. sides: 3-8 lengths; names (optional) one per corner.
  const POLY = { pentagon: 5, hexagon: 6, octagon: 8, quadrilateral: 4, polygon: 0 };
  if (c.shape in POLY) {
    const sides = Array.isArray(c.sides) ? c.sides.map(Number) : [];
    const n = POLY[c.shape] || sides.length;
    if (n < 3 || n > 8 || sides.length !== n || !sides.every((v) => v > 0)) return { error: "polygon_sides" };
    const names = Array.isArray(c.names) ? c.names.map(String) : [];
    if (names.length && (names.length !== n || names.some((x) => !fitsLabel(x) || [...x].length > 3))) return { error: "polygon_names" };
    // director9 (c6 "L-shape kamra", 8 contradictions: drawn as a regular hexagon): a right-angled outline is drawn TO SCALE.
    // `walk` names each side's direction (R D L U, clockwise from the top-left corner); a 6-sided shape whose sides close as
    // an L (R D L D L U: 8, 3, 5, 4, 3, 7) is one without being told. A walk that does not close is refused.
    const walk = typeof c.walk === "string" ? c.walk.toUpperCase() : n === 6 && closes(sides, "RDLDLU") ? "RDLDLU" : null;
    if (walk !== null) {
      if (walk.length !== n || !/^[RDLU]+$/.test(walk) || !closes(sides, walk)) return { error: "polygon_walk" };
      const V = [[0, 0]];
      for (let i = 0; i < n - 1; i++) { const [x, y] = V[i], d = sides[i]; V.push(walk[i] === "R" ? [x + d, y] : walk[i] === "L" ? [x - d, y] : walk[i] === "D" ? [x, y + d] : [x, y - d]); }
      const xs = V.map((v) => v[0]), ys = V.map((v) => v[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
      const k = Math.min((BW - 40) / w, (BH - 20) / h), ox = cx - (w * k) / 2 - Math.min(...xs) * k, oy = cy - (h * k) / 2 - Math.min(...ys) * k;
      const P = V.map(([x, y]) => [round1(ox + x * k), round1(oy + y * k)]);
      tl.add({ id: "shape", op: "polygon", points: P, weight: 2 }, 1000);
      const boxes = [];
      const boxOf = (t, at) => { const b = textBox(t, "s"); return { x0: at[0] - b.w / 2 - 2, x1: at[0] + b.w / 2 + 2, y0: at[1] - b.h, y1: at[1] + 3 }; };
      const hits = (q) => boxes.some((b) => q.x0 < b.x1 && b.x0 < q.x1 && q.y0 < b.y1 && b.y0 < q.y1);
      // the outward normal of side i (a clockwise walk's outside is to its left)
      const normal = (i) => { const A = P[i], B = P[(i + 1) % n]; return [Math.sign(B[1] - A[1]), -Math.sign(B[0] - A[0])]; };
      for (let i = 0; i < n; i++) {
        const A = P[i], B = P[(i + 1) % n], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        const [nx, ny] = normal(i), t = fmt(sides[i]), half = textBox(t, "s").w / 2;
        const at = [round1(m[0] + nx * (half + 10)), round1(m[1] + ny * 16 + 5)];
        boxes.push(boxOf(t, at));
        tl.add({ op: "text", at, text: t, size: "s", ink: "accent" }, 320, { gap: 120 });
      }
      // a corner's name on its outward diagonal (the sum of its two sides' outward normals: into the notch at the inner
      // corner), pushed out
      // until it is clear of every side's length
      names.forEach((nm, i) => {
        const [x, y] = P[i], a = normal((i + n - 1) % n), b = normal(i);
        let d = [a[0] + b[0], a[1] + b[1]];
        if (!d[0] && !d[1]) d = a;
        let at = null;
        for (const r of [12, 20, 28, 36]) { const q = [round1(x + d[0] * r), round1(y + d[1] * r + 5)]; if (!hits(boxOf(nm, q))) { at = q; break; } }
        if (!at) return;
        boxes.push(boxOf(nm, at));
        tl.add({ op: "text", at, text: nm, size: "s", ink: "soft" }, 200, { gap: 40 });
      });
      const claims = c.trace ? traceBoundary(tl, P) : [];
      return { claims, counts: { sides: n, corners: n, sideValues: sides.map(fmt) },
        facts: { shape: `${n}-sided shape`, outline: walk === "RDLDLU" ? "L-shape, right angles" : "right angles", sides: sides.map(num).join(", ") + ` ${unit}`, ...(names.length ? { corners: names.join(" ") } : {}) } };
    }
    const P = Array.from({ length: n }, (_, i) => { const a = ((-90 + 180 / n + (360 * i) / n) * Math.PI) / 180; return [round1(cx + 92 * Math.cos(a)), round1(cy + 4 + 92 * Math.sin(a))]; });
    tl.add({ id: "shape", op: "polygon", points: P, weight: 2 }, 1000);
    for (let i = 0; i < n; i++) {
      const A = P[i], B = P[(i + 1) % n], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const dx = m[0] - cx, dy = m[1] - cy - 4, d = Math.hypot(dx, dy) || 1;
      tl.add({ op: "text", at: [round1(m[0] + (dx / d) * 30), round1(m[1] + (dy / d) * 30 + 6)], text: fmt(sides[i]), size: "s", ink: "accent" }, 320, { gap: 120 });
    }
    names.forEach((nm, i) => { const [x, y] = P[i], dx = x - cx, dy = y - cy - 4, d = Math.hypot(dx, dy) || 1;
      tl.add({ op: "text", at: [round1(x + (dx / d) * 16), round1(y + (dy / d) * 16 + 6)], text: nm, size: "s", ink: "soft" }, 200, { gap: 40 }); });
    const claims = c.trace ? traceBoundary(tl, P) : [];
    return { claims, counts: { sides: n, corners: n, sideValues: sides.map(fmt) }, facts: { shape: c.shape === "polygon" ? `${n}-sided shape` : c.shape, sides: sides.map(num).join(", ") + ` ${unit}`, ...(names.length ? { corners: names.join(" ") } : {}) } };
  }
  if (c.shape === "circle") {
    const r = Number(c.r);
    if (!(r > 0)) return { error: "radius" };
    const R = 84;
    tl.add({ id: "shape", op: "circle", c: [cx, cy], r: R, weight: 2 }, 900);
    tl.add({ op: "circle", c: [cx, cy], r: 3, fill: "accent", ink: "accent" }, 200, { gap: 120 });
    // (Studio 014 item 3: `radii: 3` — the second view: the same radius at three places, a third of a turn apart, never two
    // in one line (no diameter: a worked step asks for it), its length written once below as the board writes it)
    if (c.radii === 3) for (const [k, deg] of [0, 120, 240].entries()) tl.add({ id: `rad${k}`, op: "arrow", from: [cx, cy], to: [round1(cx + R * Math.cos(rad(deg))), round1(cy - R * Math.sin(rad(deg)))], weight: 2, ink: "accent" }, 500, { gap: 120 });
    else tl.add({ op: "arrow", from: [cx, cy], to: [cx + R, cy], weight: 2, ink: "accent" }, 500, { gap: 120 });   // an arrow: a radius, not a cut (W8)
    // the label below the circle: text keeps its readable size while the drawing scales, so inside it can meet the rim
    tl.add({ op: "text", at: [cx, cy + R + 30], text: `r = ${fmt(r)}`, size: "m", ink: "accent" }, 420, { gap: 80 });
    return { counts: { sides: 0, radius: fmt(r) }, facts: { shape: "circle", radius: fmt(r) } };
  }
  return { error: "shape" };
}

/** The templates that draw a `mark` (each refuses one naming what it does not draw), and those that draw `marks`. */
const MARKED = new Set(["fraction-line@1", "number-line-hop@1", "place-value@1", "compare@1", "angle@1", "lines@1"]);
const MARKS = new Set(["fraction-line@1", "number-line-scale@1"]);
const BUILD = {
  "fraction-parts@1": fractionParts, "fraction-bars@1": fractionBars, "wholes@1": wholes, "unrolled@1": unrolled, "lines@1": lines, "fraction-line@1": fractionLine, "fraction-of@1": fractionOf, "combine-count@1": combineCount, "number-line-hop@1": numberLineHop, "number-line-scale@1": numberLineScale, "column-op@1": columnOp,
  "place-value@1": placeValue, "equal-groups@1": equalGroups, "flow@1": flow, "cycle@1": cycle, "compare@1": compare, "parts@1": parts, "label@1": label,
  "angle@1": angle, "shape@1": shape, "symmetry@1": symmetry, "area-grid@1": areaGrid, "bar-chart@1": barChart, "timeline@1": timelineBoard, "table@1": tableBoard, "measured@1": measuredBoard, "places@1": placesBoard, "number-line-zoom@1": numberLineZoom,
  // code-only (the claims board): not offered to any model, so not in TEMPLATES
  "shade-grid@1": shadeGrid,
};

/**
 * A template call → a validated, linted WhiteboardScript.
 * @param {{ template: string, [k: string]: unknown }} call
 * @param {{ band?: string, lessonId?: string, scriptId?: string }} [opts]
 * @returns {{ ok: boolean, script: any, facts: any, errors: string[] }}
 */
/** The claims a settled board breaks (ids). Exported for tests as _claimsBroken. */
export function _claimsBroken(script, claims) { return claimsBroken(script, claims); }
function claimsBroken(script, claims) {
  if (!claims.length) return [];
  const end = new Map(settledScript(script).ops.map((o) => [o.id, o]));
  const same = (p, q) => Array.isArray(p) && Array.isArray(q) && Math.abs(p[0] - q[0]) <= 1 && Math.abs(p[1] - q[1]) <= 1;
  return claims.filter((cl) => {
    const o = end.get(cl.id);
    if (!o) return true;
    for (const k of ["at", "c", "from", "to"]) if (cl[k] && !same(o[k], cl[k])) return true;
    if (cl.points && (!Array.isArray(o.points) || o.points.length !== cl.points.length || o.points.some((q, i) => !same(q, cl.points[i])))) return true;
    return false;
  }).map((cl) => cl.id);
}

/**
 * round 7 (main, director6 #2: "every template emits screen.counts"): the counts of a template that does not count its own
 * drawing, from its call and its facts row — word boards included: a compare board's columns (title, how many items, and
 * the quantities its items state: "2 tukde" → { n: 2, what: "tukde" }), a flow's or cycle's steps, a timeline's events, a
 * table's rows and columns, a chart's bars and values, labels, places, hops, digits. → counts, or null.
 */
function derivedCounts(call, facts = {}) {
  // (director8 bridge rows: "8 ka 1/2 = 4" → { n: 4, what: "8 ka 1/2" }; "= 4 laddoo" → { n: 4, what: "laddoo" })
  const qty = (t) => {
    const x = String(t ?? "").trim();
    const m = x.match(/^(\d+)\s+(\p{L}[\p{L} ]{0,20}?)(?=\s*(?:[=,(]|$))/u);
    if (m) return { n: Number(m[1]), what: m[2].trim() };
    const e = x.match(/^(.{0,20}?)\s*=\s*(\d+)\s*(\p{L}[\p{L} ]{0,20})?$/u);
    return e && (e[3] || e[1]) ? { n: Number(e[2]), what: (e[3] || e[1]).trim().slice(0, 24) } : null;
  };
  const col = (side) => side && typeof side === "object" ? { title: String(side.title ?? "").slice(0, 24), items: (side.items ?? []).length,
    quantities: (side.items ?? []).map(qty).filter(Boolean) } : null;
  switch (call.template) {
    case "compare@1": { const cols = [col(call.left), col(call.right)].filter(Boolean); return cols.length ? { columns: cols } : null; }
    case "flow@1": return Number.isInteger(facts.steps) ? { steps: facts.steps } : null;
    case "cycle@1": return Number.isInteger(facts.stages) ? { steps: facts.stages } : null;
    case "timeline@1": return Array.isArray(call.events) ? { events: call.events.length } : null;
    case "table@1": return Array.isArray(call.rows) ? { rows: call.rows.length, cols: (call.head ?? call.rows[0] ?? []).length } : null;
    case "parts@1": return Number.isInteger(facts.parts) ? { parts: facts.parts } : null;
    case "label@1": return Number.isInteger(facts.labels) ? { labels: facts.labels } : null;
    case "bar-chart@1": return Array.isArray(call.bars) ? { bars: call.bars.length, values: call.bars.map((b) => `${b.label} ${b.value}`) } : null;
    case "places@1": return Array.isArray(call.places) ? { places: call.places.length } : null;
    case "angle@1": return Array.isArray(call.angles) ? { angles: call.angles.map((a) => a?.deg).filter(Number.isFinite) } : null;
    case "number-line-hop@1": return Array.isArray(call.hops) ? { hops: call.hops.length } : null;
    case "number-line-zoom@1": return { lines: [{ gaps: 10, ticks: 11, innerTicks: 9 }] };
    case "combine-count@1": return Number.isInteger(call.a) && Number.isInteger(call.b) ? { amounts: [call.a, call.b] } : null;
    case "fraction-of@1": return Number.isInteger(call.b) && Number.isInteger(call.d) ? { rows: call.b, cols: call.d, parts: call.b * call.d } : null;
    case "column-op@1": return { rows: 2 };
    case "place-value@1": return Number.isInteger(facts.digits) ? { digits: facts.digits } : null;
    case "symmetry@1": return { halves: 2 };
    default: return null;
  }
}

/**
 * round 8 (board grammar item 4): a legend built from the meaning roles the board uses — one swatch per role, drawn in the
 * role's own SHAPE (a tinted box, a dashed box, a ring, a dashed line), and its label (≤ 24 characters, the board's
 * language) — laid out below the figure in at most 3 rows. Drawn when the call asks (`legend: true`), or when a board that
 * uses the new grammar (a mix-up marker or a relation line) carries two or more meaning roles; never with `legend: false`.
 * Since 2026-11-10 the default on every full board with two or more meaning roles; never in a split panel.
 */
function legendRows(tl, c, labels = {}) {
  const used = MEANING_ROLES.filter((r) => tl.ops.some((o) => o.role === r));
  // (main 2026-11-10: the legend is the default on every FULL board with 2+ meaning roles — Learning's checker takes BOARD_WORDS;
  // a split panel or a picture view passes legend: false, server/stagecraft/board-first.js)
  if (c.legend === false || !used.length || (c.legend !== true && used.length < 2)) return {};
  const words = { ...LEGEND[langOf(c)], ...labels };
  const items = used.map((r) => ({ r, t: String(words[r] ?? r) }));
  if (items.some((i) => [...i.t].length > 24 || textProblem(i.t))) return { error: "legend_label" };
  const SW = 22, GAP = 8, SEP = 22, RH = 28;
  const rows = [];
  for (const it of items) {
    it.w = SW + GAP + textBox(it.t, "s").w;
    const row = rows.at(-1);
    if (row && row.w + SEP + it.w <= 380) { row.items.push(it); row.w += SEP + it.w; } else rows.push({ items: [it], w: it.w });
  }
  if (rows.length > 3) return { error: "legend_rows" };
  let y = bottomOf(tl.ops) + 22;
  tl.pause(200);
  rows.forEach((row, k) => {
    let x = 200 - row.w / 2;
    for (const it of row.items) {
      const cy = round1(y), x0 = round1(x);
      const sw = it.r === ROLE.focus ? { op: "rect", at: [x0, round1(cy - 7)], w: SW, h: 14, fill: "accent", weight: 2 }
        : it.r === ROLE.slot ? { op: "rect", at: [x0 + 2, round1(cy - 8)], w: SW - 4, h: 16, weight: 2 }
        : it.r === ROLE.answer ? { op: "circle", c: [x0 + SW / 2, cy], r: 8, weight: 2 }
        : { op: "line", from: [x0, cy], to: [x0 + SW, cy], weight: 2 };
      tl.add({ ...sw, ...(k || x0 !== round1(200 - row.w / 2) ? {} : { id: "legend" }), role: it.r }, 200, { with: true });
      tl.add({ op: "text", at: [round1(x0 + SW + GAP), cy], text: it.t, size: "s", align: "start", ink: "soft" }, 200, { with: true });
      x += it.w + SEP;
    }
    y += RH;
  });
  return { legend: items.map((i) => i.t).join(", ") };
}

export function expand(call0, { band = "B3", lessonId = "", scriptId, lang = null, keys = null } = {}) {
  // (director11 S3: the lesson's language — the whiteboard intent's style.lang, "hi" in Hindi mode — for the words a template writes)
  // (round 8: `keys` — the open card's keys — a template's own words, the mix-up marker, must never state one)
  const call = call0 && ((lang && call0.lang == null) || Array.isArray(keys)) ? { ...call0, ...(lang && call0.lang == null ? { lang } : {}), ...(Array.isArray(keys) ? { _keys: keys.map(String) } : {}) } : call0;
  const build = BUILD[call?.template];
  if (!build) return { ok: false, script: null, facts: null, errors: [`unknown_template:${call?.template}`] };
  // (2026-11-11, main: 361 wrong marks passed build, lint and W1/W2 — those judge fit, not meaning. A `mark` on a template
  // that draws none was dropped without a word: refused, as every template refuses a mark naming what it does not draw)
  if (call.mark != null && !MARKED.has(call.template)) return { ok: false, script: null, facts: null, errors: [`mark_target_missing:${call.template} draws no mark`] };
  if (call.marks != null && !(Array.isArray(call.marks) && !call.marks.length) && !MARKS.has(call.template)) return { ok: false, script: null, facts: null, errors: [`mark_target_missing:${call.template} draws no marks`] };
  const tl = timeline(PACE[band] ?? 1);
  let r;
  try { r = build(call, tl); } catch (e) { return { ok: false, script: null, facts: null, errors: [`build:${String(e?.message ?? e).slice(0, 60)}`] }; }
  if (r.error) return { ok: false, script: null, facts: null, errors: [r.error] };
  // round 8: the legend of the roles the board uses, below the figure; a board that grew (a mix-up, a relation, a legend
  // under the figure) is a taller board, never a cut one
  const lg = legendRows(tl, call, r.legend ?? {});
  if (lg.error) return { ok: false, script: null, facts: null, errors: [lg.error] };
  const counts = r.counts ?? derivedCounts(call, r.facts);
  const facts = { kind: KIND_OF[call.template] ?? "animation", archetype: call.template, onScreen: { ...r.facts, ...(lg.legend ? { key: lg.legend.slice(0, 40) } : {}) }, ...(counts ? { counts } : {}) };
  const raw = script(call, tl.ops, tl.t, facts, { lessonId, scriptId, ground: r.ground ?? "chalk" });
  const tall = Math.ceil(bottomOf(tl.ops) + 12);
  if (tall > raw.board.h) raw.board = { ...raw.board, h: Math.min(600, tall) };
  const n = normalizeScript(raw, { strict: true });
  if (!n.ok) return { ok: false, script: null, facts: null, errors: n.errors.slice(0, 6) };
  // round 7 (M2, "the motion's end is the explained state"): every motion a template adds claims where its op ENDS — the
  // place the still board drew it (the turned arm at the angle, the carried 1 over its column, the shared-out dot in its
  // group). The settled board must agree with every claim, or the template fails (the ladder steps down).
  const bad = claimsBroken(n.script, r.claims ?? []);
  if (bad.length) return { ok: false, script: null, facts: null, errors: bad.slice(0, 6).map((id) => `motion_claim:${id}`) };
  const lint = lintScript(n.script);
  if (lint.length) return { ok: false, script: null, facts: null, errors: lint.slice(0, 6).map((i) => `${i.check}:${i.id}`) };
  return { ok: true, script: n.script, facts: n.script.facts, errors: [] };
}
