#!/usr/bin/env node
// Round 7 F (dc-r7-teaching-scripts): the one-command check for an authored lesson script, data/lesson-scripts/<topicId>.json.
// Every gate a script must pass before the Director may walk it, in one place (the test and the pipeline both call it):
//   S  structure against its kit: every kit skill in kit order, real misconceptions and items, a full worked example with
//      no faded blanks, 2-3 keyed checks that never print their key, remediation that never falls back to counting, every
//      kit misconception checked somewhere, c5 number-line boards only;
//   W  Studio's whiteboard gate (certifyBoardRef's W-checks) on every board, against a stand-in for what she will say over
//      it; W6 timing is left to the turn-time gate on her real line (Studio re-times every board to it);
//   V  Brain's runtime validator (server/director/script.js validateTopicScript): every skill walkable, no errors.
// The blind solve is NOT done here (it is a separate Claude agent's job, keys stripped): `--blind <file>` writes the
// key-free packet for it, and `--keys <file>` the matching keys to compare its answers against.
//
//   node scripts/lesson-scripts/check.mjs <topicId>                     exit 1 on any error
//   node scripts/lesson-scripts/check.mjs <topicId> --blind q.json --keys k.json
//   node scripts/lesson-scripts/check.mjs --all
//   node scripts/lesson-scripts/check.mjs <topicId> --since <rev>     also list every part whose spoken text changed since <rev>
//   LESSON_SCRIPTS_DIR=data/lesson-scripts-staged node scripts/lesson-scripts/check.mjs <topicId> --standard
//                                                                     hold a staged script to the pilots' standard for this run
//   node scripts/lesson-scripts/check.mjs <topicId> --d32 [--rules]   hold a script to Learning 020's rules for this run; --rules
//                                                                     lists stated-rule sentences (R) and askWhole candidates (A)
//   node scripts/lesson-scripts/check.mjs <topicId> --d33 [--rules]   hold a script to Learning 021's rules for this run and list
//                                                                     the boards that answer their own card (B); --rules adds the
//                                                                     whyAlt-as-help lines (H) and operation pairs (O)
//   node scripts/lesson-scripts/check.mjs <topicId> --d34 [--rules]   hold a script to Learning 022's rules for this run and list the
//                                                                     givens that change (G) and names on cards (N); --rules adds
//                                                                     every fraction comparison sentence, computed (C)
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { BOARD_REFS, resolveBoardRef } from "../../server/forge/explainer/board-ref.js";
// (Learning 022 rule 1: a board is read for a "?" as it is drawn)
import { expand as expandBoard } from "../../server/forge/explainer/templates.js";
import { toSpoken } from "../../server/voice/spoken.js";
// (Learning 018, A.1: the view a picture turn draws beside a board is read from the same call Studio draws it with — read-only)
import { pictureTurn, altCall, scriptLineSays } from "../../server/stagecraft/board-first.js";
import { canon as gradeCanon, sameAnswer as gradeSame } from "../../server/grading/script-answer.js";
// (Learning 021 rule 1: the frozen safety predicate the walk reads a child's reply with, imported, never copied or changed)
import { scanSafety } from "../../server/director/safety.js";
// (to-brain 052 A5: the engine's own word count and its limit for the turn after a right answer, imported, never copied)
import { spanLabelTrue } from "../../server/forge/explainer/templates.js";
import { wordsIn as engineWords, VPC_MAX, ackFitsKind } from "../../server/director/state.js";
import { FRAMES } from "../../server/brain/say.js";
// (Learning 024 rule 3: the walk's own start-line forms, said where a script has no joints.startAnyway; read, never copied)
import { FALLBACK_JOINTS } from "../../server/director/help.js";
// (to-brain 052 A6: the predicates' refusal pattern, from its one place)
import { PICTURE_REFUSAL } from "../../evals/hybrid-side-by-side/d31-predicates.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
// LESSON_SCRIPTS_DIR (relative to the repo root): check a staged folder, e.g. data/lesson-scripts-v2, before it goes live
export const SCRIPTS = join(ROOT, process.env.LESSON_SCRIPTS_DIR || "data/lesson-scripts");

export const kitTopic = (topicId) => {
  const f = join(ROOT, "data/kits", `${topicId.split("-").slice(0, 2).join("-")}.json`);
  return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")).topics.find((t) => t.topicId === topicId) ?? null : null;
};
export const scriptOf = (topicId) => JSON.parse(readFileSync(join(SCRIPTS, `${topicId}.json`), "utf8"));
export const allTopics = () => readdirSync(SCRIPTS).filter((f) => /^c\d+-.*\.json$/.test(f)).map((f) => f.slice(0, -5)).sort();

/** Board parameter ranges (Studio's templates, server/forge/explainer/templates.js and board-ref.js). */
/** A board whose template has no range rule here is left to Studio's own resolver and gate (certifyBoardRef), as long as
 *  Studio lists it as a maths template (BOARD_REFS): never refused only because this file does not know it yet. */
export const rangeOk = (b) => (RANGE[b.template] ? RANGE[b.template](b.params ?? {}) : BOARD_REFS[b.template]?.subject === "maths");
export const RANGE = {
  "fraction-parts@1": (p) => p.parts >= 2 && p.parts <= 12 && p.shade >= 0 && p.shade <= p.parts,
  "fraction-of@1": (p) => p.b >= 2 && p.b <= 6 && p.d >= 2 && p.d <= 6 && p.a >= 1 && p.a <= p.b && p.c >= 1 && p.c <= p.d,
  // Studio cb7108d7: `sizes` [2-6 groups of 1-10] draws the same heap shared into groups of THOSE sizes (unequal allowed)
  // (round d41: `heap` 2-40 alone — N things in one heap, no groups — with a title at most)
  "equal-groups@1": (p) => (p.heap !== undefined ? Number.isInteger(p.heap) && p.heap >= 2 && p.heap <= 40 && ["groups", "each", "sizes", "equalTo", "as", "hideResult", "showSum"].every((k) => p[k] === undefined)
      // (its title names the heap: every number N, no groups, no sum — as the template takes it)
      && (p.title === undefined || (!(String(p.title).match(/\d+(?:\.\d+)?/g) ?? []).some((v) => Number(v) !== p.heap) && !/\b(?:groups?|samooh)\b/iu.test(String(p.title)) && !/[×=÷+*]|\d\s*x\s*\d/i.test(String(p.title))))
    : Array.isArray(p.sizes) ? p.sizes.length >= 2 && p.sizes.length <= 6 && p.sizes.every((n) => Number.isInteger(n) && n >= 1 && n <= 10)
    : p.groups >= 2 && p.groups <= 6 && p.each >= 1 && p.each <= 8),
  "compare@1": (p) => p.left?.items?.length >= 1 && p.right?.items?.length >= 1,
  // (round d41: as the template takes it — 2-10 steps from `from` to `to`, ≤ 3 marks on the scale, and `spans` 1-2 from tick to tick
  // whose label's numbers are the span's count of spaces or its length)
  "number-line-scale@1": (p) => {
    const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    if (!int(p.from, 0, 99999) || !int(p.to, 1, 100000) || p.to <= p.from || !int(p.step, 1, 100000) || (p.to - p.from) % p.step || !int((p.to - p.from) / p.step, 2, 10)) return false;
    if (p.marks != null && (!Array.isArray(p.marks) || p.marks.length > 3 || !p.marks.every((m) => int(m?.value, p.from, p.to)))) return false;
    if (p.spans === undefined) return true;
    return Array.isArray(p.spans) && p.spans.length >= 1 && p.spans.length <= 2 && new Set(p.spans.map((sp) => `${sp?.from}-${sp?.to}`)).size === p.spans.length && p.spans.every((sp) => int(sp?.from, p.from, p.to) && int(sp?.to, p.from, p.to) && sp.to > sp.from
      && (sp.from - p.from) % p.step === 0 && (sp.to - p.from) % p.step === 0
      // (a label's numbers by their words: before khaane / spaces / gaps the count of spaces, else the length — the template's rule)
      && (sp.label === undefined || (String(sp.label).trim() !== "" && (String(sp.label).trim() === "?" || spanLabelTrue(String(sp.label).trim(), (sp.to - sp.from) / p.step, sp.to - sp.from)))));
  },
  // (round d41: as the template takes them — 1-3 wholes of 2-12 pieces, `shade` the first pieces or `shadeAt` the pieces by place
  // (0 = the first; distinct; 1 to all of them), never both)
  "wholes@1": (p) => Array.isArray(p.wholes) && p.wholes.length >= 1 && p.wholes.length <= 3 && p.wholes.every((w) => Number.isInteger(w?.parts) && w.parts >= 2 && w.parts <= 12
    && (w.shade == null || (Number.isInteger(w.shade) && w.shade >= 0 && w.shade <= w.parts))
    && (w.shadeAt === undefined || (w.shade === undefined && Array.isArray(w.shadeAt) && w.shadeAt.length >= 1 && w.shadeAt.length <= w.parts && new Set(w.shadeAt).size === w.shadeAt.length
      && w.shadeAt.every((i) => Number.isInteger(i) && i >= 0 && i < w.parts)))),
  // Studio 3dc6208a: measured@1 also draws polygons (sides 3-8, all labelled; names one per corner, ≤ 3 chars)
  "measured@1": (p) => ["m", "cm"].includes(p.unit) && (["rect", "square", "triangle", "circle"].includes(p.shape)
    || (["pentagon", "hexagon", "octagon", "quadrilateral", "polygon"].includes(p.shape) && Array.isArray(p.sides)
      && p.sides.length === ({ pentagon: 5, hexagon: 6, octagon: 8, quadrilateral: 4 }[p.shape] ?? p.sides.length) && p.sides.length >= 3 && p.sides.length <= 8
      && p.sides.every((v) => Number(v) > 0) && (!p.names || (p.names.length === p.sides.length && p.names.every((x) => [...String(x)].length <= 3))))),
  "shape@1": (p) => typeof p.shape === "string",
  "number-line-hop@1": (p) => Number.isInteger(p.start) && Array.isArray(p.hops),
  // marks label points and hop draws the solved jumps; a CHECK uses mark k or target [a, den], never both
  "fraction-line@1": (p) => {
    // Studio (director7): dens [d1, d2] draws both scales on one line, d1 above and d2 below; marks are [num, den] pairs
    if (Array.isArray(p.dens)) return p.den === undefined && p.dens.length === 2 && p.dens.every((d) => Number.isInteger(d) && d >= 2 && d <= 12)
      && [1, 2, 3].includes(p.to) && p.hop === undefined && p.mark === undefined && p.target === undefined
      && (p.marks ?? []).every((m) => Array.isArray(m) && p.dens.includes(m[1]) && Number.isInteger(m[0]) && m[0] >= 0 && m[0] <= m[1] * p.to);
    // (2026-11-23, main: den 1 is the bare uncut 0-1 line, nothing on it — c5-maths-ch02-t01 s2's "kitne barabar gaps mein kaatoge?")
    if (p.den === 1) return (p.to ?? 1) === 1 && (p.wholes ?? 1) === 1 && p.mark === undefined && p.target === undefined && p.hop === undefined && !p.show && p.mixup === undefined && !(p.marks ?? []).length;
    const inLine = (n) => Number.isInteger(n) && n >= 0 && n <= p.den * p.to;
    return p.den >= 2 && p.den <= 12 && [1, 2, 3].includes(p.to) && (p.marks ?? []).every((m) => inLine(m.num))
      && (p.hop === undefined || inLine(p.hop.num)) && (p.mark === undefined || inLine(p.mark)) && !(p.mark !== undefined && p.target !== undefined)
      && (p.target === undefined || (Array.isArray(p.target) && p.target[1] === p.den && inLine(p.target[0])));
  },
};
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
/** The prompt prints the key as a word (a two-way choice "X or Y" and yes/no keys are not a leak). */
export function leaks(prompt, key) {
  const p = String(prompt).toLowerCase(), k = String(key).toLowerCase().trim();
  if (!k || /^(yes|no)$/.test(k)) return false;
  // a choice question is not a leak (Brain's rule: a key is never inside a NON-choice question): it offers options
  // with "or" / Hinglish "ya", and the key is one of them
  if (/\b(or|ya)\b/.test(p) && /\?/.test(p)) return false;
  return new RegExp(`(^|[^\\w/])${esc(k)}([^\\w/]|$)`).test(p);
}

/** Every board beat with its stand-in line and what it must withhold. */
export function beatsOf(skill, version = 1) {
  const we = skill.workedExample;
  if (version >= 2) {
    // v2: her line IS the authored Said (spoken nearly verbatim), so the stand-in is its hi + en forms
    const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
    return [
      ...skill.explain.map((e) => ({ id: e.id, board: e.board, line: [said(e.point), ...(e.mustSay ?? []).map(said)].join(" "), withhold: { values: [e.ask?.key].filter(Boolean) }, check: false })),   // the beat's board shows the idea; only its exact key is withheld
      { id: "we", board: we.board, line: [said(we.problem), ...we.givens.map(said), ...we.steps.flatMap((x) => [said(x.do), x.result])].join(" "),
        withhold: { values: [we.yourStep?.key, ...(we.yourStep?.accept ?? [])].filter(Boolean) }, check: false },
      // a check with no board of its own borrows the last explain beat's board at runtime (Brain's cardBeatRef); certify the
      // board the child will actually see against THAT check's answers (Studio 2026-11-05)
      ...skill.checks.map((c) => { const own = !!c.board; const fb = [...skill.explain].reverse().find((e) => e.board)?.board;
        return { id: own ? c.id : `${c.id} (borrows the last explain board)`, board: c.board ?? fb, line: said(c.prompt), withhold: { values: [c.key, ...(c.accept ?? [])] }, check: true }; }),
      ...skill.remediation.map((r, i) => ({ id: `rem${i + 1}`, board: r.board, line: said(r.say), withhold: { values: [r.then?.key, ...(r.then?.accept ?? [])].filter(Boolean) }, check: false })),
      // v2.1 (director5, dc-r7-script-walk-v3): the follow-up card after a remediation carries its own board, gated as a check
      ...skill.remediation.map((r, i) => ({ id: `rem${i + 1}.then`, board: r.then?.board, line: said(r.then?.prompt), withhold: { values: [r.then?.key, ...(r.then?.accept ?? [])].filter(Boolean) }, check: true })),
      // director9 (dc-r7-script-walk-v6-1): a card's answerBoard is drawn only in its close, under her verdict and the card's
      // own why, so it is certified against that line and may show the key
      ...[...skill.explain.filter((e) => e.ask?.answerBoard).map((e) => [`${e.id}.answer`, e.ask]), ...skill.checks.filter((c) => c.answerBoard).map((c) => [`${c.id}.answer`, c]),
        ...skill.remediation.map((r, i) => [`rem${i + 1}.then.answer`, r.then]).filter(([, t]) => t?.answerBoard),
        ...(we.yourStep?.answerBoard ? [["we.answer", we.yourStep]] : [])]
        .map(([id, c]) => ({ id, board: c.answerBoard, line: `${c.key ?? ""} ${said(c.why)}`, withhold: null, check: false })),
      // Learning 022 rule 2: a worked step's resultBoard is drawn after the step, under its told and its confirmation (it may show the result)
      ...(we.steps ?? []).map((x, j) => (x.resultBoard ? { id: `we.step${j + 1}.result`, board: x.resultBoard, line: [said(x.told), said(x.ask?.right), x.result ?? ""].join(" "), withhold: null, check: false } : null)).filter(Boolean),
      // director8 (dc-r7-script-walk-v6, R1): the bridge is its own segment on its own authored board
      ...(skill.bridgeToNext && skill.bridgeBoard ? [{ id: "bridge", board: skill.bridgeBoard, line: said(skill.bridgeToNext), withhold: null, check: false }] : []),
    ].filter((b) => b.board);
  }
  return [
    ...skill.explain.map((e) => ({ id: e.id, board: e.board, line: e.point, withhold: null, check: false })),
    { id: "we", board: we.board, line: [we.problem, ...we.steps.map((x) => x.result), we.answer].join(" "), withhold: null, check: false },
    ...skill.checks.map((c) => ({ id: c.id, board: c.board, line: c.prompt, withhold: { values: [c.key, ...(c.accept ?? [])] }, check: true })),
    ...skill.remediation.map((r, i) => ({ id: `rem${i + 1}`, board: r.board, line: r.move, withhold: null, check: false })),
  ].filter((b) => b.board);
}

/** S: structure against the kit. → error strings */
export function structureErrors(s, kit) {
  if ((s.version ?? 1) >= 2) return structureErrorsV2(s, kit);
  const e = [];
  if (!kit) return [`no kit topic ${s.topicId}`];
  if (s.skills.map((k) => k.skillId).join() !== kit.skills.map((k) => k.id).join()) e.push("skills are not the kit's, in kit order");
  const mis = new Set(kit.misconceptions.map((m) => m.id)), items = new Map(kit.items.map((i) => [i.id, i]));
  for (const k of s.skills) {
    const at = (x) => `${k.skillId}/${x}`;
    if (!k.hook?.convey || !k.hook.interestSlots?.length) e.push(at("hook"));
    if (k.explain.length < 2) e.push(at("explain: fewer than 2 beats"));
    for (const b of k.explain) if (!b.board || !b.point) e.push(at(`${b.id}: board and point`));
    const we = k.workedExample;
    if (!(we.problem && we.givens?.length && we.steps.length >= 2 && we.answer && we.why)) e.push(at("worked example incomplete"));
    if (/_{2,}/.test(JSON.stringify(we))) e.push(at("worked example has faded blanks"));
    if (k.checks.length < 2 || k.checks.length > 3) e.push(at("2-3 checks"));
    for (const c of k.checks) {
      if (!mis.has(c.targets)) e.push(at(`${c.id} targets ${c.targets}, not a kit misconception`));
      if (!c.key || (!wrongsOf(c).length && !(Array.isArray(c.wrongAnswers) && c.wrongAnswers.length)) || wrongsOf(c).includes(String(c.key).trim())) e.push(at(`${c.id} key and the misconception's answer`));
      if (leaks(c.prompt, c.key)) e.push(at(`${c.id} prompt prints its key`));
      const p = c.board?.params ?? {};
      if (c.board?.template === "fraction-line@1" && (p.hop || (p.marks ?? []).length || (p.mark === undefined && !p.target && !p.dens))) e.push(at(`${c.id} check line shows instead of asking (use mark or target)`));
    }
    if (k.ladder.length < 3) e.push(at("ladder: fewer than 3 rungs"));
    for (const r of k.ladder) if (!items.has(r.itemId)) e.push(at(`ladder ${r.itemId} is not a kit item`));
    for (const r of k.remediation) {
      if (!mis.has(r.targets) || !r.move || !r.then || !r.thenKey) e.push(at(`remediation ${r.targets}`));
      if (/\bcount (them|the (pieces|parts|squares|units))\b/i.test(r.move)) e.push(at("remediation falls back to counting"));
    }
    for (const b of beatsOf(k, s.version ?? 1)) {
      if (!rangeOk(b.board)) e.push(at(`${b.id} ${b.board.template} params out of range ${JSON.stringify(b.board.params)}`));
    }
  }
  if ((s.skills.at(-1)?.bridgeToNext ?? null) !== null) e.push("the last skill has a bridge");
  const checked = new Set(s.skills.flatMap((k) => k.checks.map((c) => c.targets)));
  for (const m of mis) if (!checked.has(m)) e.push(`misconception ${m} is never checked`);
  return e;
}

/** The interests a v2 hook slot may name, and the words its spoken use must contain (server/persona/signals.js). */
async function interestWords() { return (await import("../../server/persona/signals.js")).INTERESTS; }
/** Hindi function words: a Said.hi without any of them reads as English (F1). */
const HINGLISH = /\b(hai|hain|ho|hota|hoti|hote|ko|ka|ki|ke|mein|me|se|par|aur|ya|toh|to|kya|kitna|kitni|kitne|kaun|kaunsa|kaunsi|kaise|kyun|nahi|nahin|yeh|ye|woh|wo|isme|isko|usko|apna|apni|dekho|batao|socho|chalo|ab|phir|jab|agar|bhi|sirf|wala|wali|wale|liye|tak|baad|pehle|ek|do|teen|char|chaar|paanch|ne|kisne|kisko|kyunki|kam|zyada|bada|badi|chhota|chhoti|khaya|kiya|liya|diya|gaya|hua|lagta|lagti|dono|sabse|kitna|matlab|jaise|waala|barabar|hissa|hisse)\b/i;
/** F1: a spoken/shown field is { hi, en }, both present, and hi reads as Hinglish. */
export function saidErrors(x, at) {
  if (!x || typeof x !== "object" || typeof x.hi !== "string" || typeof x.en !== "string" || !x.hi.trim() || !x.en.trim()) return [`${at}: not a Said { hi, en }`];
  const e = [];
  if (!HINGLISH.test(x.hi)) e.push(`${at}: hi reads as English ("${x.hi.slice(0, 50)}")`);
  if (/!/.test(x.hi) || /!/.test(x.en)) e.push(`${at}: '!' in a spoken line`);
  return e;
}
const keyedErrors = (a, at, mis) => {
  if (!a || typeof a !== "object") return [`${at}: no keyed ask`];
  const e = saidErrors(a.prompt, `${at}.prompt`);
  if (a.key == null || String(a.key).trim() === "") e.push(`${at}: no key`);
  else if (leaks(a.prompt?.hi ?? "", a.key) || leaks(a.prompt?.en ?? "", a.key)) e.push(`${at}: prompt prints its key`);
  if (a.targets !== undefined && !mis.has(a.targets)) e.push(`${at}: targets ${a.targets}, not a kit misconception`);
  if (a.wrongIfMis !== undefined && wrongsOf(a).includes(String(a.key).trim())) e.push(`${at}: wrongIfMis equals the key`);
  return e;
};

/** S (v2, dc-r7-script-walk-v2): F1 Hinglish Said fields, F2 keyed explain beats, F3 worked yourStep, F4 slots that fit. */
/**
 * v2.1 (director5 judgement, dc-r7-script-walk-v3): Brain's validateSkillScriptV2 rules for version ≥ 2.1, mirrored with
 * its error texts (Brain 2026-11-05): no "Asha"/"Riya" in a spoken field (a card character is the {friend} slot); no gap
 * "?" read aloud; an explain ask's key is not a number its point says; ≤ 3 worked steps (yourStep counted) for class ≤ 5;
 * every remediation has a board or a then.board.
 */
const SKIP = new Set(["board", "convey", "move", "targets", "key", "accept", "wrongIfMis", "itemId", "id"]);
/** 048 G8: a card's named wrong answer(s): `wrongIfMis` is one string or a list of the ways it is said ("barabar", "dono barabar"). */
export const wrongsOf = (c) => (Array.isArray(c?.wrongIfMis) ? c.wrongIfMis : c?.wrongIfMis != null ? [c.wrongIfMis] : []).map((x) => String(x ?? "").trim()).filter(Boolean);
const NAME_RE = /(?<![\p{L}])(?:Asha|Riya)(?![\p{L}])/u;
const GAP_RE = [/(?:^|\s|[=:(])\?(?=\s|$|[.,)])/, /\?\s*(?:cm|m|km|kg|g)\b/];
const firstNum = (k) => (String(k ?? "").match(/\d+(?:\/\d+|\.\d+)?/) ?? [null])[0];
export function v21Errors(s) {
  const e = [];
  const walk = (x, path) => {
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (!x || typeof x !== "object") return;
    if (typeof x.hi === "string" && typeof x.en === "string") {
      for (const f of ["hi", "en"]) {
        if (NAME_RE.test(x[f])) e.push(`${path}.${f}: names "Asha"/"Riya"; a card character is the {friend} slot`);
        if (GAP_RE.some((re) => re.test(x[f]))) e.push(`${path}.${f}: a "?" inside the sentence would be read aloud; write the gap in words`);
      }
      return;
    }
    for (const [k, v] of Object.entries(x)) if (!SKIP.has(k)) walk(v, path ? `${path}.${k}` : k);
  };
  for (const k of s.skills) {
    walk(k, k.skillId);
    k.explain.forEach((b, i) => {
      const n = firstNum(b.ask?.key);
      const esc = n?.replace(/[./]/g, (c) => `\\${c}`);
      if (n && [b.point?.hi, b.point?.en].some((t) => new RegExp(`(?<![\\d/.])${esc}(?![\\d/.])`).test(String(t ?? ""))))
        e.push(`${k.skillId}/explain[${i}].ask: its key ${n} is said in the beat's point (an echo, not a transfer)`);
    });
    const steps = (k.workedExample?.steps?.length ?? 0) + 1;
    if ((s.classLevel ?? 9) <= 5 && steps > 3) e.push(`${k.skillId}/workedExample: ${steps} steps; at most 3 for class ${s.classLevel}`);
    k.remediation.forEach((r, i) => { if (!r.board && !r.then?.board) e.push(`${k.skillId}/remediation[${i}]: its follow-up card needs a board (board or then.board)`); });
  }
  return e;
}

/**
 * v2.2 (director6 judgement, dc-r7-script-walk-v4; Brain's v4 runtime): then-card prompts ≤ THEN_MAX characters (a long one
 * was cut to its last sentence 10/10 times); every check and then-card has its own board; a then-card never repeats the
 * worked problem (same numbers); worked steps are spoken "<do>: <result>, kyunki <why>." and the answer "Toh poora jawab:
 * <answer>, kyunki <why>.", so a result is Hinglish (no English words), a why does not start with "kyunki", and the
 * answer carries neither "kyunki" nor a leading "Toh".
 */
export const THEN_MAX = 120;
export const SAY_MAX_WORDS = 45;
export const SIMPLER_MAX_WORDS = 35;
/**
 * director11 D2: what a card's why says it is pointing at, against the board drawn under it at the close. PURE.
 *  - a line / mark / ring (rekha, nishaan, line, mark) over a fraction picture (bars, wholes, parts, groups, grid) is a
 *    mismatch: it belongs on a fraction-line or number-line-scale (geometry boards draw their own lines)
 *  - a bar / strip (patti) is drawn as bars, or as a bar whole
 *  - a round whole (cake, roti, pizza, laddoo, watermelon) is drawn as wholes or a round fraction-parts, not a line or bars
 *  - group sizes listed in the why ("7, 3, 3, 3") are the groups drawn: never one equal-groups of another size
 *  - a "not equal" why never closes over a board that draws only equal parts (D1: the judged figure, not the ideal one)
 */
export function whyFigureErrors(why, board) {
  const t = `${why?.hi ?? ""} ${why?.en ?? ""}`.toLowerCase();
  if (!t.trim() || !board?.template) return [];
  const p = board.params ?? {}, tpl = board.template, out = [];
  const isLine = tpl === "fraction-line@1" || tpl === "number-line-scale@1";
  const isBar = tpl === "fraction-bars@1" || (tpl === "fraction-parts@1" && p.whole === "bar") || (tpl === "wholes@1" && p.as === "bar");
  const isRound = (tpl === "wholes@1" && p.as !== "bar") || (tpl === "fraction-parts@1" && p.whole !== "bar");
  // only where the board is a fraction picture: in geometry a "rekha" is a line segment and a "nishaan" a chalk mark on a
  // wheel, both drawn by their own templates
  const fractionBoard = ["fraction-bars@1", "wholes@1", "fraction-parts@1", "equal-groups@1", "shade-grid@1"].includes(tpl);
  if (/\b(rekha|nishaan|number line|on the line|mark)\b/.test(t) && fractionBoard) out.push(`its why points at a line or a mark, the board is ${tpl}`);
  if (/\b(patti|strip|bars?)\b/.test(t) && !/chocolate bar/.test(t) && !isBar && !isLine) out.push(`its why points at a bar, the board is ${tpl}`);
  if (/\b(cake|roti|pizza|laddoo|tarbooz|watermelon)\b/.test(t) && (isLine || tpl === "fraction-bars@1")) out.push(`its why points at a round whole, the board is ${tpl}`);
  const sizes = /\b(?:groups?|samooh)\s+(\d+(?:\s*,\s*\d+)+(?:\s*(?:,|and|aur)\s*\d+)?)/.exec(t);
  if (sizes && tpl === "equal-groups@1") {
    const ns = sizes[1].split(/\s*(?:,|and|aur)\s*/).map(Number);
    if (Array.isArray(p.sizes)) { if (ns.join() !== p.sizes.join()) out.push(`its why lists groups ${ns.join(", ")}, the board draws groups ${p.sizes.join(", ")}`); }
    else if (new Set(ns).size > 1) out.push(`its why lists unequal groups ${ns.join(", ")}, the board draws ${p.groups} equal groups of ${p.each}`);
  }
  const notEqual = /\b(not equal|barabar nahi|unequal)\b/.test(t);
  const onlyEqual = (tpl === "wholes@1" && (p.wholes ?? []).every((w) => w.equal !== false)) || (tpl === "equal-groups@1" && !(Array.isArray(p.sizes) && new Set(p.sizes).size > 1)) || (tpl === "fraction-parts@1");
  if (notEqual && onlyEqual) out.push(`its why judges "not equal", the board draws only equal parts (draw the judged figure)`);
  return out;
}

/**
 * director12 D6: a card's PROMPT names the figure it is posed on, so the board on screen while it is asked must draw it:
 *  - "patti" / strip / bar → bars (a bar whole or fraction bars), never a number line
 *  - "rekha" / number line / "nishaan" / mark → a line, never a fraction picture
 *  - "ringed" / "gola lagaya" or "<fraction> wala nishaan" → that mark is drawn on the posing board
 * PURE. Geometry boards draw their own lines and are left alone.
 */
export function promptFigureErrors(prompt, board) {
  const t = `${prompt?.hi ?? ""} ${prompt?.en ?? ""}`.toLowerCase();
  if (!t.trim() || !board?.template) return [];
  const p = board.params ?? {}, tpl = board.template, out = [];
  const isLine = tpl === "fraction-line@1" || tpl === "number-line-scale@1";
  const isBar = tpl === "fraction-bars@1" || (tpl === "fraction-parts@1" && p.whole === "bar") || (tpl === "wholes@1" && p.as === "bar");
  const fractionBoard = ["fraction-bars@1", "wholes@1", "fraction-parts@1", "equal-groups@1", "shade-grid@1"].includes(tpl);
  if (/\b(patti|strip|bars?)\b/.test(t) && !/chocolate bar/.test(t) && isLine) out.push(`its prompt says "patti"/bar, it is posed on a line (${tpl}): pose it on bars`);
  if (/\b(rekha|nishaan|number line|on the line)\b/.test(t) && fractionBoard) out.push(`its prompt points at a line or a mark, it is posed on ${tpl}`);
  const marks = [...(p.marks ?? []), ...(p.mark ? [p.mark] : [])];
  if (/\b(ringed|circled)\b|gol(a)? (kiya|lagaya|ghera)|ghera hua/.test(t) && !marks.length) out.push(`its prompt names a ringed mark, the posing board (${tpl}) draws no mark`);
  return out;
}

/**
 * The posed figure of a board: what is drawn, never what answers (shade, marks, labels, hops). Equivalent drawings of
 * one figure compare equal, so a card may pose it one way and reveal it another:
 *   fractions   fraction-bars@1 parts are "bars of these denominators"; a 0-1 fraction-line@1 is "a line of these
 *               denominators" (director12 D6: a card that says "patti" is posed on bars, never on a line, so the two differ)
 *   a shape     area-grid@1 (w = h → square), shape@1 and measured@1 are "this kind of shape" (its unknown side is the
 *               answer, so dimensions are not part of the figure)
 *   groups      equal-groups@1 is its total (groups × each), the same as a shade-grid@1 of that many cells (the
 *               undivided collection); a card whose prompt gives the groups keeps them
 * PURE.
 */
export function figureOf(board) {
  if (!board?.template) return null;
  const p = board.params ?? {};
  const sorted = (xs) => [...new Set([...xs].map(Number))].sort((a, b) => a - b);   // distinct denominators
  const kind = (k) => ({ rect: "rectangle", rectangle: "rectangle", square: "square" }[k] ?? k);
  switch (board.template) {
    case "fraction-bars@1": return `bars${JSON.stringify(sorted((p.bars ?? []).map((x) => x.parts)))}`;
    case "fraction-line@1": return (p.from ?? 0) === 0 && (p.to ?? 1) === 1 ? `line${JSON.stringify(sorted(p.dens ?? [p.den]))}` : `line${JSON.stringify([p.dens ?? [p.den], p.from, p.to])}`;
    case "area-grid@1": return `shape["${Number(p.w) === Number(p.h) ? "square" : "rectangle"}"]`;
    case "shape@1": case "measured@1": return `shape["${kind(p.shape)}"]`;
    case "fraction-parts@1": return `parts${JSON.stringify([p.parts, p.whole ?? null])}`;
    case "wholes@1": return p.as === "bar" && (p.wholes ?? []).every((w) => w.equal !== false) ? `bars${JSON.stringify(sorted((p.wholes ?? []).map((w) => w.parts)))}`
      : `wholes${JSON.stringify((p.wholes ?? []).map((w) => [w.parts, w.equal !== false]))}`;
    // (round d41: a heap of N is the same undivided collection as N in groups — its answer board may deal it out)
    case "equal-groups@1": return `groups[${p.heap !== undefined ? Number(p.heap) : Array.isArray(p.sizes) ? p.sizes.reduce((a, b) => a + Number(b), 0) : Number(p.groups) * Number(p.each)}]`;
    case "shade-grid@1": return `groups[${Number(p.rows) * Number(p.cols)}]`;
    case "number-line-scale@1": return `scale${JSON.stringify([p.from, p.to, p.step])}`;
    // (to-studio 006, D14.7a: an answer mark on these four is a highlight on the same figure)
    case "compare@1": case "angle@1": case "number-line-hop@1": case "place-value@1": { const { mark, ...rest } = p; return `${board.template}${JSON.stringify(rest)}`; }
    // (a crossing is the same figure whatever its angles are labelled: the posing board asks "?", the answer board names it)
    case "lines@1": return p.kind === "cross" ? `cross[${p.deg}]` : `lines${JSON.stringify({ ...p, angles: undefined })}`;
    // (hideResult only hides the answer cell: a posing board with it and its answer board without it draw the same figure)
    default: { const { hideResult, ...rest } = p; return `${board.template}${JSON.stringify(rest)}`; }
  }
}
/** MAIN-RULINGS M12 (round d41, S4 Q4: c4-maths-ch03-t02 s3 c1, posing "Theek neeche ?", answer "Theek neeche 15 tareekh"): Learning
 *  022/023 rule 1 ask a card posed over a "?" board for the answer board that fills the slot, and director10 cause #2 compared every
 *  compare@1 item, so the filled board read as another figure. In the same-figure reading, a compare@1 answer board is its posing board's
 *  figure where every item is equal except asked slots: a posing item that is "?" or ends in "?", filled on the answer board by the same
 *  item with its "?" replaced by a value. Nothing wider: the same titles, the same number of items in each column, every other item and
 *  parameter equal (a ring, `mark`, aside). The walk does not read figureOf or this (checker only: director10 cause #2). */
export function filledSlotFigure(answer, posing) {
  if (answer?.template !== "compare@1" || posing?.template !== "compare@1") return false;
  const { mark: m1, left: aL, right: aR, ...aRest } = answer.params ?? {}, { mark: m2, left: pL, right: pR, ...pRest } = posing.params ?? {};
  if (JSON.stringify(aRest) !== JSON.stringify(pRest)) return false;
  let filled = 0;
  for (const [a, p] of [[aL, pL], [aR, pR]]) {
    if (!a || !p) { if (a || p) return false; continue; }
    const { items: ai = [], ...aCol } = a, { items: pi = [], ...pCol } = p;
    if (JSON.stringify(aCol) !== JSON.stringify(pCol) || ai.length !== pi.length) return false;
    for (let i = 0; i < pi.length; i++) {
      const x = String(pi[i] ?? ""), y = String(ai[i] ?? "");
      if (x === y) continue;
      const slot = /^(.*?)\s*\?\s*$/.exec(x);
      if (!slot) return false;
      const pre = slot[1];
      if (!y.startsWith(pre) || /\?/.test(y) || !y.slice(pre.length).trim()) return false;
      filled++;
    }
  }
  return filled > 0;
}
/** state.js scriptWhyOf drops a why longer than this. */
export const WHY_MAX_WORDS = 22;
const EN_WORDS = /\b(each|is|are|piece|pieces|gap|gaps|the|and|of|part|parts|so|left|more|less)\b/i;
const numsOf = (t) => (String(t ?? "").match(/\d+(?:\/\d+|\.\d+)?/g) ?? []).sort().join(",");
/**
 * The {friend} slot's own names (server/director/friend.js FRIENDS, FRIENDS_F, FRIENDS_M) never appear written into a
 * script, keys and accepts included: the slot may fill with the same name in the same lesson, and then two characters
 * share it ("Tara painted 3/5 … {friend} painted 2/5 … who painted more? Tara").
 */
export const FRIEND_POOL = ["Zoya", "Kabir", "Meera", "Arjun", "Ishaan", "Tara", "Diya", "Aman"];
const POOL_RE = new RegExp(`(?<![\\p{L}])(?:${FRIEND_POOL.join("|")})(?![\\p{L}])`, "u");
export function poolNameErrors(s) {
  const e = [];
  const walk = (x, path) => {
    if (typeof x === "string") { if (POOL_RE.test(x)) e.push(`${path}: names "${x.match(POOL_RE)[0]}", a {friend}-slot name; use another name`); return; }
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) walk(v, path ? `${path}.${k}` : k);
  };
  walk(s, "");
  return e;
}
/** director14 D9.1: a spoken field (any { hi, en } text) never quotes a bare symbol: the voice reads "'?' wala nishaan".
 * Say it in words ("question mark wala nishaan"); the board keeps its "?". Boards ({ template, params }) are not walked. */
export function spokenSymbolErrors(s) {
  const e = [], Q = `['"\u2018\u2019\u201C\u201D]`;
  const bad = new RegExp(`${Q}\\s*[^\\p{L}\\p{N}\\s'"\u2018\u2019\u201C\u201D]{1,3}\\s*${Q}`, "u");
  const walk = (x, path) => {
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (!x || typeof x !== "object" || x.template) return;
    for (const lang of ["hi", "en"]) if (typeof x[lang] === "string" && bad.test(x[lang])) e.push(`${path}${lang === "en" ? " (en)" : ""}: a quoted symbol is read out (${x[lang].match(bad)[0]}); say it in words`);
    for (const [k, v] of Object.entries(x)) if (k !== "hi" && k !== "en") walk(v, path ? `${path}.${k}` : k);
  };
  walk(s.skills, "skills");
  return e;
}

/** director19 D14.7b (batch D's hand fixes: "barabar", "90°", "reflex" got past the number-only rule): the values a card's key
 * and accept list carry. `nums`: a fraction, or a number above 10, with or without its unit or sign ("90°", "₹50", "4000 m",
 * "1/4 km"); `words`: a word key or word accept form (4+ letters, not a yes/no or a number word) that the card's own prompt
 * does not already offer (a choice card's options are said in its prompt: naming one is not a leak). */
const YESNO = /^(yes|no|haan|han|nahi|nahin|ji|right|wrong|sahi|galat|true|false|same|equal|barabar|dono|both|none|never|always|kabhi|hamesha|koi)$/i;
const NUMWORD = /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|ek|do|teen|chaar|char|paanch|chhah|chhe|saat|aath|nau|das|half|aadha|aadhi)$/i;
// (comparatives, order and quantity words are the teaching's own vocabulary: never a key's giveaway on their own)
const COMMON = /^(zyada|jyada|kam|bada|badi|bade|chhota|chhoti|chhote|more|less|bigger|smaller|larger|longer|shorter|lamba|lambi|chhoti|pehle|pehla|pehli|baad|first|last|next|saare|sare|sab|all|jodo|jod|ghatao|ghata|add|subtract|guna|baanto|upar|neeche|aage|peeche|left|right|daayen|baayen|seedha|ulta|plus|minus|times|ganit|aur|or|and)$/i;
export function keyValues(c) {
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const prompt = ` ${said(c?.prompt).toLowerCase()} `;
  const inPrompt = (w) => new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "u").test(prompt);
  const forms = [c?.key, ...(c?.accept ?? [])].map((v) => String(v ?? "").trim()).filter(Boolean);
  const nums = new Set(), words = new Set();
  for (const f of forms) {
    const m = f.match(/^(?:₹|rs\.?\s*)?(\d+(?:[./]\d+)?)\s*(?:°|%|[\p{L}.]{1,12})?$/iu);
    if (m && !(/^\d+$/.test(m[1]) && Number(m[1]) <= 10)) nums.add(m[1]);
  }
  // (a word key: the key itself, one word; a choice card — any of its key or accept forms offered in its prompt — names
  // its options aloud, so none of them leaks)
  const k = String(c?.key ?? "").trim().toLowerCase();
  const choice = forms.some((f) => inPrompt(f.toLowerCase()));
  if (!choice && /^[\p{L}][\p{L}-]{3,}$/u.test(k) && !YESNO.test(k) && !NUMWORD.test(k) && !COMMON.test(k)) words.add(k);
  return { nums: [...nums], words: [...words] };
}
/** The numbers the walk's points (point, mustSay, simpler) have taught by the end of each skill: a constant of the topic ("a
 * right angle is 90°") said again in a why or a remediation is the lesson, not a giveaway (D14.7b unit values only). */
export function taughtBy(s) {
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const out = new Map(); const acc = new Set();
  for (const k of s.skills ?? []) {
    for (const b of k.explain ?? []) for (const n of [said(b.point), ...(b.mustSay ?? []).map(said), said(b.simpler)].join(" ").match(/\d+(?:[./]\d+)?/g) ?? []) acc.add(n);
    out.set(k.skillId, new Set(acc));
  }
  return out;
}
const hasWord = (t, w) => new RegExp(`(?<![\\p{L}])${w}(?![\\p{L}])`, "iu").test(String(t ?? ""));

/** director14 D9.2 + director15 D10.4: a remediation never states a value of a card still to come. Its say, its simpler
 * and its then-card (prompt, key, why, simpler) are checked against every keyed card of its skill (a remediation can fire
 * at any of them: explain asks, the worked yourStep, checks; other then-cards) and of every later skill: their keys AND
 * their distractors (`wrongIfMis`), choice cards included (steady 44: c5-t02's s1 remediation said 1/4, e2's key, firing
 * at e1; c5-t01's whole-number-bias remediation used e3's distractor 1/5). A value is matched by its fraction or number
 * with its unit ("1/4 km" by "1/4"); bare whole numbers 0-10 are too common to police in teaching lines, except that a
 * then-card's own key a/b states b when a card still to come has the whole-number key b (c5-t01: the count-marks
 * then-card's 1/8 m gave e2's "8 gaps" before e2 was posed again). */
export function remediationKeyErrors(s) {
  const e = [], TAUGHT = taughtBy(s);
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const cardsOf = (k) => [...(k.explain ?? []).map((b) => [b.id, b.ask]), ["workedExample.yourStep", k.workedExample?.yourStep],
    ...(k.checks ?? []).map((c) => [c.id, c]), ...(k.remediation ?? []).map((r, i) => [`remediation[${i}].then`, r.then])].filter(([, c]) => c);
  const core = (v) => {
    const m = String(v ?? "").trim().match(/^(\d+(?:[./]\d+)?)(?:\s*[\p{L}]{1,6})?$/u);
    if (!m) return null;
    return /^\d+$/.test(m[1]) && Number(m[1]) <= 10 ? null : m[1];
  };
  const whole = (v) => { const m = String(v ?? "").trim().match(/^(\d+)(?:\s*[\p{L}]{1,6})?$/u); return m && Number(m[1]) >= 2 ? m[1] : null; };
  const hasNum = (t, c) => new RegExp(`(^|[^\\d/.])${c.replace(/[./]/g, "\\$&")}([^\\d/]|$)`).test(` ${t} `);
  // (director16 ruling: keys of ALL later cards stay forbidden; distractors only within the SAME skill)
  const valuesOf = (kk, list, distractors = true) => list.flatMap(([id, c]) => [["key", c.key], ...(distractors ? wrongsOf(c).map((w) => ["distractor", w]) : [])]
    .map(([kind, v]) => ({ where: `${kk.skillId}/${id}`, card: c, kind, v: core(v), w: kind === "key" ? whole(v) : null })));
  s.skills.forEach((k, si) => {
    const later = s.skills.slice(si + 1).flatMap((kk) => valuesOf(kk, cardsOf(kk), false));
    (k.remediation ?? []).forEach((r, i) => {
      // (still to come: from the first card that can call this remediation — the first of the walk's asks, yourStep and checks
      // targeting its misconception — on, every then-card of the skill, and every later skill; a card already behind is not)
      const walk = cardsOf(k).filter(([id]) => !id.startsWith("remediation["));
      const f = walk.findIndex(([, c]) => c.targets === r.targets);
      const ahead = [...valuesOf(k, f < 0 ? walk : walk.slice(f)), ...valuesOf(k, cardsOf(k).filter(([id]) => id.startsWith("remediation["))), ...later];
      const parts = [["", ` ${said(r.say)} ${said(r.simpler)} `], [".then", ` ${said(r.then?.prompt)} ${r.then?.key ?? ""} ${said(r.then?.why)} ${said(r.then?.simpler)} `]];
      for (const [part, t] of parts) for (const a of ahead) {
        if (a.card === r.then) continue;
        // (D14.7b: unit and word keys from the card's key and accept list; keys only, not distractors)
        if (a.kind === "key") { const kv = keyValues(a.card), taught = TAUGHT.get(a.where.split("/")[0]) ?? new Set();
          for (const n of kv.nums) if (n !== a.v && !taught.has(n) && hasNum(t, n)) e.push(`${k.skillId}/remediation[${i}]${part}: states ${n}, the key of ${a.where} still to come`);
          for (const w of kv.words) if (hasWord(t, w)) e.push(`${k.skillId}/remediation[${i}]${part}: says "${w}", the key of ${a.where} still to come`); }
        if (a.v && hasNum(t, a.v)) e.push(`${k.skillId}/remediation[${i}]${part}: states ${a.v}, the ${a.kind} of ${a.where} still to come`);
        if (part && a.w && /\//.test(core(r.then?.key) ?? "") && core(r.then.key).split("/")[1] === a.w) e.push(`${k.skillId}/remediation[${i}].then: its key ${r.then.key} states ${a.w}, the key of ${a.where} still to come`);
      }
    });
  });
  return [...new Set(e)];
}

/** director15 D10 (Brain R4 drops the code-side "Diya hai … Dhoondhna hai …" recital, so the worked problem is the one
 * line always said): every number a worked example's givens or find use is stated in its problem. */
export function workedProblemNumberErrors(s) {
  const e = [], nums = (t) => String(t ?? "").match(/\d+(?:[./]\d+)?/g) ?? [];
  for (const k of s.skills) {
    const we = k.workedExample;
    if (!we?.problem) continue;
    for (const lang of ["hi", "en"]) {
      const have = new Set(nums(we.problem[lang]).flatMap((n) => [n, ...n.split("/")]));
      const extra = [...(we.givens ?? []).map((g) => g?.[lang]), we.find?.[lang]].flatMap(nums).filter((n) => !have.has(n));
      if (extra.length) e.push(`${k.skillId}/workedExample: its givens/find use ${[...new Set(extra)].join(", ")}, which its problem${lang === "en" ? " (en)" : ""} never states`);
    }
  }
  return e;
}

/** director16 D11.1 (dc-r7-held-board): every spoken part of a unit names only the figure its unit's card board draws (a
 * line, bars or strips, a round whole; unequal parts; group sizes): the point, mustSay, simpler, worked steps, remediation
 * say and simpler, the bridge. The board gate (W10) checks the counts; this checks the figure. */
export function unitFigureErrors(s) {
  const e = [];
  for (const u of unitsOf(s)) {
    if (!u.board) continue;
    for (const [field, t] of u.parts) {
      if (field === "next.point" || typeof t === "string") continue;
      // a card's own question (and the worked problem) follows the prompt rule (D6: a cake story may be posed on a line)
      if (/(^|\.)(prompt|problem|find)$/.test(field)) { for (const m of promptFigureErrors(t, u.board)) e.push(`${u.id} ${field}: ${m}`); continue; }
      // an imagined thing ("ek roti socho") is not a claim about the board
      const imagined = /\b(socho|soch lo|maan lo|imagine|think of|suppose|jaise ki)\b/i.test(`${t.hi ?? ""} ${t.en ?? ""}`);
      for (const m of whyFigureErrors(t, u.board)) if (!(imagined && /round whole/.test(m))) e.push(`${u.id} ${field}: ${m.replace(/^its why/, "it")} (the unit's card board)`);
    }
  }
  return e;
}

/** director16 D11.2: no rhetorical question in a spoken field that is not a card. Only a card asks: a point, mustSay,
 * simpler, worked step, remediation say, why or bridge is a statement ("Neeche ka 4? Patti ke 4 barabar tukde." was cut
 * whole by the "?"-drop). A card's prompt and the worked problem (its question) may ask. */
export function rhetoricalQuestionErrors(s) {
  const e = [];
  // (director21 S2/E1: a card's reask and the teach-back's prompt are questions; a problemAlt may pose its problem as one;
  // Learning 019 A.1: a card's `hindi` form is its question)
  const ok = (path) => /\.(ask\.prompt|prompt|problem|ask|reask|problemAlt|hindi)$/.test(path) || /checks\[\d+\]\.prompt$/.test(path) || /then\.prompt$/.test(path) || /yourStep\.prompt$/.test(path);
  const walk = (x, path) => {
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (!x || typeof x !== "object" || x.template) return;
    for (const lang of ["hi", "en"]) if (typeof x[lang] === "string" && /[?？]/.test(x[lang]) && !ok(path)) e.push(`${path}${lang === "en" ? " (en)" : ""}: a question outside a card ("${x[lang].match(/[^.!?]*[?？]/)[0].trim()}"); say it as a statement`);
    for (const [k, v] of Object.entries(x)) if (k !== "hi" && k !== "en") walk(v, path ? `${path}.${k}` : k);
  };
  walk(s.skills, "skills");
  return e;
}

/** director17 D12 (c5-t02: the s1 worked board showed 1/6 and 1/3 shaded, so the yourStep "which is bigger" was a picture
 * read; c2's order card was posed on labelled shaded bars): no card is posed on a board that shows its answer — its
 * answerBoard itself, or two or more wholes / bars already shaded or named so the compare or order reads off the picture.
 * The yourStep is posed over its own board, else the worked example's. */
export function answerOnBoardErrors(s) {
  const e = [];
  const shown = (board) => {
    const p = board?.params ?? {};
    const xs = board?.template === "fraction-bars@1" ? (p.bars ?? []) : board?.template === "wholes@1" ? (p.wholes ?? []) : [];
    // (a "?" bar is the one asked: its shading is the given and its name the question)
    return xs.filter((x) => x.label !== "?").filter((x) => (x.shade ?? 0) > 0 || (Array.isArray(x.shadeAt) && x.shadeAt.length > 0) || (x.label != null && x.label !== "?" && x.label !== "" && /\d+\s*\/\s*\d+/.test(String(x.label))) || /\d+\s*\/\s*\d+/.test(String(x.title ?? ""))).length;
  };
  for (const k of s.skills) {
    const we = k.workedExample;
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [b.id, b.ask, b.ask.board ?? b.board]),
      ...(we?.yourStep ? [["workedExample.yourStep", we.yourStep, we.yourStep.board ?? we.board]] : []),
      ...k.checks.map((c) => [c.id, c, c.board]), ...k.remediation.map((r, i) => [`remediation[${i}].then`, r.then, r.then?.board])];
    for (const [id, c, board] of cards) {
      if (!board || !c) continue;
      if (shown(board) >= 2) e.push(`${k.skillId}/${id}: posed on ${board.template} with ${shown(board)} wholes already shaded or named (the compare reads off the picture); pose it on unnamed, unshaded bars`);
    }
  }
  return e;
}

/** director17 D12 (c5-t02 e1's why "1/8 bas 1/4 ka aadha" gave e2's key): a card's why — said at its close, before the next
 * card — never states the key of a card still to come in its skill (fractions and numbers above 10). */
export function whyKeyErrors(s) {
  const e = [], TAUGHT = taughtBy(s);
  const core = (v) => { const m = String(v ?? "").trim().match(/^(\d+(?:[./]\d+)?)(?:\s*[\p{L}]{1,6})?$/u); if (!m) return null; return /^\d+$/.test(m[1]) && Number(m[1]) <= 10 ? null : m[1]; };
  const hasNum = (t, c) => new RegExp(`(^|[^\\d/.])${c.replace(/[./]/g, "\\$&")}([^\\d/]|$)`).test(` ${t} `);
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  // (within the skill: a later skill re-uses the basic fractions as its own new idea)
  for (const k of s.skills) { const seq = [...k.explain.filter((b) => b.ask).map((b) => [`${k.skillId}/${b.id}`, b.ask]),
    ...(k.workedExample?.yourStep ? [[`${k.skillId}/workedExample.yourStep`, k.workedExample.yourStep]] : []), ...k.checks.map((c) => [`${k.skillId}/${c.id}`, c])];
  seq.forEach(([where, c], i) => {
    const own = core(c.key);
    const ownKv = keyValues(c);
    for (const [later, l] of seq.slice(i + 1)) {
      const v = core(l.key);
      if (v && v !== own && hasNum(said(c.why), v)) e.push(`${where}.why: states ${v}, the key of ${later} still to come`);
      // (D14.7b: unit and word keys, from the later card's key and accept list; a value this card also answers is its own)
      const kv = keyValues(l);
      for (const n of kv.nums) if (n !== v && n !== own && !ownKv.nums.includes(n) && !(TAUGHT.get(k.skillId) ?? new Set()).has(n) && hasNum(said(c.why), n)) e.push(`${where}.why: states ${n}, the key of ${later} still to come`);
      for (const w of kv.words) if (!ownKv.words.includes(w) && String(c.key ?? "").toLowerCase() !== w && hasWord(said(c.why), w)) e.push(`${where}.why: says "${w}", the key of ${later} still to come`);
    }
  }); }
  return [...new Set(e)];
}

/** director18 D13 (c4 s2: e1's point "12 … 4 barabar group, har group mein 3" solved e3 "In 12 kanchon ka 1/4"): a point
 * (with its mustSay and simpler) never states the key of a later card in its skill — a fraction or number above 10 by
 * together with every number that card's prompt gives (the point solved the card). */
export function pointKeyErrors(s) {
  const e = [];
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const nums = (t) => (String(t ?? "").replace(/,(?=\d{3}\b)/g, "").match(/\d+(?:[./]\d+)?/g) ?? []);
  const hasNum = (t, c) => new RegExp(`(^|[^\\d/.])${c.replace(/[./]/g, "\\$&")}([^\\d/]|$)`).test(` ${t} `);
  for (const k of s.skills) {
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [b.id, b.ask]), ...(k.workedExample?.yourStep ? [["workedExample.yourStep", k.workedExample.yourStep]] : []), ...k.checks.map((c) => [c.id, c])];
    k.explain.forEach((b) => {
      const t = [said(b.point), ...(b.mustSay ?? []).map(said), said(b.simpler)].join(" ");
      const ownAt = cards.findIndex(([id]) => id === b.id), own = said(b.ask?.prompt);
      for (const [id, c] of cards.slice(ownAt + 1)) {
        const m = String(c.key ?? "").trim().match(/^(\d+(?:[./]\d+)?)(?:\s*[\p{L}]{1,8})?$/u);
        if (!m) continue;
        const key = m[1];
        // (a prompt fraction gives its parts: "1/4 of 12" is solved by "12 … 4 barabar group, har group mein 3"; 0 and 1 are trivial)
        const prompt = [...new Set(nums(said(c.prompt)).flatMap((n) => (n.includes("/") ? n.split("/") : [n])).filter((n) => n !== key && n !== "0" && n !== "1"))];
        // (the point SOLVES that card: its key with every number the card's prompt gives; teaching the notation "1/3" before a
        // 1/3 card is the lesson, not a leak)
        if (hasNum(own, key)) continue;   // (the point's own question names it: e1 "1/3 isi line par hai ya 3 ke paas?")
        // (two or more of its numbers, and a key the card does not name itself: a choice card "1/4 ya 1/8?" names its key)
        if (hasNum(said(c.prompt), key)) continue;
        if (hasNum(t, key) && prompt.length >= 2 && prompt.every((n) => hasNum(t, n))) e.push(`${k.skillId}/${b.id} point: states ${key}, the key of ${k.skillId}/${id} still to come, with its prompt's ${prompt.join(", ")} (the point solves that card)`);
      }
    });
  }
  return e;
}

/** director18 D13 (c5-t02 e1's why was a verbless fragment after "kyunki"): a card's why — said after code's "kyunki" — is
 * a full clause with a verb. A cheap check on the Hinglish copula/verb forms and the English verbs; a why it cannot read is
 * listed for the manual read, never passed silently. */
export function whyVerbErrors(s) {
  const e = [];
  // (an equation is a clause: "4 + 5 + 6 = 15 cm"; this is a manual-read list, not a gate: "2 patti, lambai ek hi, par … bati
  // hai" has a verb and is still a fragment, so a verb test cannot prove a full clause)
  const EQ = /=/;
  const HI = /\b(hai|hain|tha|thi|the|hoga|hogi|honge|hota|hoti|hote|ho|hua|hui|hue|gaya|gayi|gaye|raha|rahi|rahe|sakta|sakti|sakte|milta|milti|milte|mila|mili|aata|aati|aate|aaya|aayi|aaye|jaata|jaati|jaate|lagta|lagti|lagte|banta|banti|bante|bana|bani|bane|padta|padti|chahiye|karta|karti|karte|kiya|ki|kiye|deta|deti|dete|leta|leti|lete|rukta|rukti|pahunchta|pahunchti|jaayein|aayein|baithta|baithti|bachta|bachti|bacha|bachi|bache|batata|batati|ginta|gintey|dikhta|dikhti)\b/i;
  const EN = /\b(is|are|was|were|be|been|has|have|had|makes?|made|gives?|gave|takes?|took|reaches?|stops?|sits?|lies?|comes?|goes?|gets?|got|fits?|needs?|means?|shows?|covers?|leaves?|counts?|equals?|adds?|cuts?|lands?|ends?|holds?|stays?)\b/i;
  for (const k of s.skills) {
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [b.id, b.ask]), ...(k.workedExample?.yourStep ? [["workedExample.yourStep", k.workedExample.yourStep]] : []), ...k.checks.map((c) => [c.id, c]), ...k.remediation.map((r, i) => [`remediation[${i}].then`, r.then])];
    for (const [id, c] of cards) {
      if (!c?.why) continue;
      if (c.why.hi && !HI.test(c.why.hi) && !EQ.test(c.why.hi)) e.push(`${k.skillId}/${id}.why: no verb found after "kyunki" ("${c.why.hi}"); make it a full clause (or read it by hand)`);
      if (c.why.en && !EN.test(c.why.en) && !EQ.test(c.why.en)) e.push(`${k.skillId}/${id}.why (en): no verb found after "because" ("${c.why.en}"); make it a full clause (or read it by hand)`);
    }
  }
  return e;
}

/** director18 D13 (dc-r7-script-walk-v6-10): her joints are authored per topic. `joints` { asidePark, asideReturn,
 * hindiSwitch, askAgain }, each ≥ 3 distinct { hi, en } forms (a single authored sentence is said every time), each ≤ 16
 * words, in the topic's own words; never naming a topic the child did not raise.
 * director19 D14 (dc-r7-script-walk-v6-11; the park's second sentence said twice, the return's {said} dropped or parroted in
 * first person, "ab Hindi mein baantte hain", "Mujhe theek se sunai nahi diya" to a child who spoke clearly):
 * - no form carries {said}: a child's sentence cannot be said back grammatically by code. The only slot is {aside} (Brain's
 *   alias {topic}), in the aside kinds.
 * - asidePark: ONE sentence holding {aside} that promises the return and nothing else (no next action: the walk says what is
 *   next), asking nothing, promising no "question".
 * - asideReturn: ONE question on {aside}, and nothing after it (the return is its own turn; the child answers next).
 * - hindiSwitch: one plain sentence that she will say it in Hindi (.hi) / in English (.en): no odd verb, no "?", nothing
 *   beyond its turn ("ab se", "from now on": v6.10, c5-t02 steady 38).
 * - askAgain: neutral ("Ek baar aur batao."): never claims she did not hear, never a question (a yes/no card would read it as
 *   the card).
 * - no form holds an English word whose Hindi twin the same script's spoken Hindi uses (data/lesson-twins.json,
 *   shared with Brain's dry-matrix predicate). */
// (director20 S1: backTo, coming back to an earlier card: one sentence, no slot, no question)
export const JOINT_KINDS = ["asidePark", "asideReturn", "hindiSwitch", "askAgain", "backTo"];
// (director21 J1, v2.4: four seams, three forms each, one sentence that asks nothing and names nothing: after her aside reply and
// before the lesson; after a miss verdict and before a remediation; after "try it first" and before the card; after the AI line
// and before the lesson)
export const SEAM_KINDS = ["afterAside", "beforeRemediation", "afterTryFirst", "afterAiLine"];
// (the v2.4 fields switch on with "version": 2.4, or with a teachback on a v2.3 script while the runtime walks versions up to 2.3)
function isV24(s) { return (s?.version ?? 1) >= 2.4 || !!s?.teachback; }
const jointKindsOf = (s) => (isV24(s) ? [...JOINT_KINDS, ...SEAM_KINDS] : JOINT_KINDS);
export const JOINT_MAX_WORDS = 16;
export const TWINS = JSON.parse(readFileSync(new URL("../../data/lesson-twins.json", import.meta.url), "utf8")).twins;
const wordRe = (w) => new RegExp(`(?<![\\p{L}])${w.replace(/\s+/g, "\\s+")}(?![\\p{L}])`, "iu");
/** The twin pairs whose Hindi side the script's own spoken Hindi uses (joints excluded). */
export function twinsUsedBy(s) {
  const { joints, ...rest } = s ?? {};
  const hiText = [];
  const walk = (x, k) => { if (typeof x === "string") { if (k === "hi") hiText.push(x); } else if (Array.isArray(x)) x.forEach((y) => walk(y, k)); else if (x && typeof x === "object") for (const [kk, v] of Object.entries(x)) walk(v, kk === "hi" ? "hi" : k === "hi" ? "hi" : kk); };
  walk(rest, null);
  const t = hiText.join(" \n ");
  return TWINS.filter((p) => p.hi.some((h) => wordRe(h).test(t)));
}
const sentencesOf = (t) => String(t ?? "").trim().split(/(?<=[.!?？।])\s+(?=\S)/).filter((x) => /[\p{L}\p{N}{]/u.test(x));
/** director20 R2: when the child says "samajh nahi aaya" or "pata nahi" to her opening, one plain sentence of what today is
 * about (`greetSimpler` { hi, en }), then the hook: one sentence, no question, at most 20 words. */
export function greetErrors(s) {
  const g = s.greetSimpler; if (!g) return ["greetSimpler: one plain sentence { hi, en } of what today is about (director20 R2)"];
  const e = [];
  for (const lang of ["hi", "en"]) { const t = String(g[lang] ?? "").trim(); const at = `greetSimpler${lang === "en" ? " (en)" : ""}`;
    if (!t) { e.push(`${at}: empty`); continue; }
    if (/[?？]/.test(t) || t.split(/(?<=[.!?])\s+(?=\S)/).length !== 1) e.push(`${at}: one plain sentence, no question`);
    if (t.split(/\s+/).length > 20) e.push(`${at}: at most 20 words`); }
  return e;
}
export function jointErrors(s) {
  const e = [], j = s.joints;
  if (!j || typeof j !== "object") return ["joints: a { asidePark, asideReturn, hindiSwitch, askAgain } block, three forms each (D13)"];
  const norm = (t) => String(t ?? "").toLowerCase().replace(/\{[a-z]+\}/g, "{}").replace(/[^\p{L}\p{N}{} ]+/gu, " ").replace(/\s+/g, " ").trim();
  const TOPICS = /\b(cricket|football|kabaddi|ipl|cartoon|cartoons|movie|movies|film|game|games|video game|mobile|phone|gaana|gaane|song|dance|doraemon|chhota bheem|pokemon|youtube)\b/i;
  const twins = twinsUsedBy(s);
  for (const kind of jointKindsOf(s)) {
    const forms = j[kind];
    if (!Array.isArray(forms) || forms.length < 3) { e.push(`joints.${kind}: at least 3 forms (got ${Array.isArray(forms) ? forms.length : 0})`); continue; }
    for (const lang of ["hi", "en"]) {
      const seen = new Set();
      forms.forEach((f, i) => {
        const t = String(f?.[lang] ?? "").trim(), at = `joints.${kind}[${i}]${lang === "en" ? " (en)" : ""}`;
        if (!t) { e.push(`${at}: empty`); return; }
        const n = norm(t);
        if (seen.has(n)) e.push(`${at}: the same form twice`); seen.add(n);
        const w = t.replace(/\{[a-z]+\}/g, "X").split(/\s+/).filter(Boolean).length;
        if (w > JOINT_MAX_WORDS) e.push(`${at}: ${w} words > ${JOINT_MAX_WORDS}`);
        const aside = /^aside/.test(kind);
        for (const slot of t.match(/\{[^}]*\}/g) ?? []) {
          if (slot === "{said}") e.push(`${at}: no {said}: a child's words cannot be said back by code (D14); return on {aside}`);
          else if (!["{aside}", "{topic}"].includes(slot) || !aside) e.push(`${at}: slot ${slot} is not allowed here`);
        }
        if (aside && !/\{(aside|topic)\}/.test(t)) e.push(`${at}: an aside ${kind === "asidePark" ? "park" : "return"} names it with {aside}`);
        if (TOPICS.test(t.replace(/\{[a-z]+\}/g, ""))) e.push(`${at}: names a topic (${t.match(TOPICS)[0]}) the child may not have raised; use {aside}`);
        const sents = sentencesOf(t);
        if (kind === "asidePark") {
          if (sents.length !== 1) e.push(`${at}: a park is ONE sentence that promises the return (got ${sents.length}); the walk says what is next`);
          if (/sawaal|question/i.test(t)) e.push(`${at}: a park promises no question (none may be open)`);
          if (/[?？]/.test(t)) e.push(`${at}: asks nothing`);
          if (/\b(pehle|abhi\s+yeh|chalo|let'?s|first)\b/i.test(t)) e.push(`${at}: a park promises the return and nothing else (no next action: the walk says it)`);
        }
        if (kind === "asideReturn" && (sents.length !== 1 || !/[?？]$/.test(t) || (t.match(/[?？]/g) ?? []).length !== 1)) e.push(`${at}: a return is ONE question on {aside} and nothing after it (D14)`);
        if (kind === "hindiSwitch") {
          if (/[?？]/.test(t)) e.push(`${at}: asks nothing`);
          if (sents.length !== 1) e.push(`${at}: one plain sentence`);
          // (dc-r8-director25: the switch promises what follows, other and easier words, not "Hindi": the scripts have no Hindi-only
          // text. The en is the same line in English; it never promises English)
          if (lang === "en" && /\benglish\b/i.test(t)) e.push(`${at}: the en is the same line in English; it never promises English`);
          if (/\b(baant|milaa|chal|naap|gin)\w*/i.test(t) && lang === "hi") e.push(`${at}: an odd verb for switching language ("${t.match(/\b(baant|milaa|chal|naap|gin)\w*/i)[0]}"): say she will say it in Hindi`);
          if (/\bab se\b|\baage se\b|\bhamesha\b|from now on|\bfrom now\b|from here on/i.test(t)) e.push(`${at}: a switch promises nothing beyond this turn (no "ab se" / "from now on")`);
        }
        if (kind === "backTo" && (sents.length !== 1 || /[?？]/.test(t))) e.push(`${at}: one sentence that brings her back to the earlier card, asking nothing`);
        if (SEAM_KINDS.includes(kind)) {
          if (sents.length !== 1 || /[?？]/.test(t)) e.push(`${at}: a seam is one sentence that asks nothing (J1)`);
          // (a seam joins two authored parts; it states no fact, verdict or promise of its own)
          if (/\b(sahi|galat|right|wrong|correct|zaroor|promise|baad mein|later)\b/i.test(t)) e.push(`${at}: a seam judges nothing and promises nothing ("${t.match(/\b(sahi|galat|right|wrong|correct|zaroor|promise|baad mein|later)\b/i)[0]}")`);
        }
        if (kind === "askAgain") {
          if (/[?？]/.test(t)) e.push(`${at}: never a question (a yes/no card would take it as the card)`);
          if (/sunai|suna nahi|sun nahi|saaf nahi|chhoot|hear|heard|missed|clearly|awaaz/i.test(t)) e.push(`${at}: never claims she did not hear (the child may have spoken clearly)`);
        }
        if (lang === "hi") for (const p of twins) for (const en of p.en) if (wordRe(en).test(t.replace(/\{[a-z]+\}/g, ""))) e.push(`${at}: "${en}" while this script says "${p.hi.find((h) => true)}" (twins.json): use the script's word`);
      });
    }
  }
  // (dc-r8-director25 H4: helpSpent and afterKeyGoOn, said by the help function when the ladder is empty; optional, so a script
  // written before them still passes) (dc-r8-director26 J1: beforeWorked, the lead into a worked problem; optional likewise)
  // (dc-r8-director26 N1, B2: helpToCard, a point's card after its wordings are spent; checkinStop, the stop menu; optional likewise)
  for (const k of Object.keys(j)) if (!jointKindsOf(s).includes(k) && !["helpSpent", "afterKeyGoOn", "beforeWorked", "helpToCard", "checkinStop", ...D27_JOINTS, ...D28_JOINTS, ...D29_JOINTS, ...D33_JOINTS, ...D34_JOINTS, "afterWorked"].includes(k)) e.push(`joints.${k}: not a joint kind (${jointKindsOf(s).join(", ")})`);
  return e;
}

/** director15 D10.2 (c4 steady 78: "Kya tab ek hissa is aadhe se bada hoga?" over a half labelled "?"): an ask's board
 * never puts "?" on a value its prompt states: a bar of p parts labelled "?" when the prompt names 1/p (in digits or as
 * aadha / tihaai / chauthai), or a line's "?" mark k/den when the prompt says k/den. */
export function askBoardQuestionErrors(s) {
  const e = [];
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const WORD = { 2: /\b(aadh[aeiā]+|half|halves)\b/i, 3: /\b(tihaa?i|ek-tihaa?i|thirds?)\b/i, 4: /\b(chautha+i|ek-chautha+i|quarters?)\b/i };
  const states = (t, n, d) => new RegExp(`(^|[^\\d/])${n}/${d}([^\\d]|$)`).test(t) || (n === 1 && WORD[d]?.test(t));
  const asks = (k) => [...(k.explain ?? []).filter((b) => b.ask).map((b) => [b.id, b.ask.prompt, b.ask.board ?? b.board]),
    ["workedExample.yourStep", k.workedExample?.yourStep?.prompt, k.workedExample?.yourStep?.board ?? k.workedExample?.board],
    ...(k.checks ?? []).map((c) => [c.id, c.prompt, c.board]), ...(k.remediation ?? []).map((r, i) => [`remediation[${i}].then`, r.then?.prompt, r.then?.board])];
  for (const k of s.skills) for (const [id, prompt, board] of asks(k)) {
    if (!prompt || !board) continue;
    const t = said(prompt), p = board.params ?? {};
    // (director16: D10 checked only the unit fraction 1/p, so "2/3 ya 3/10" over two "?" bars passed; any n/p is a statement)
    if (board.template === "fraction-bars@1") for (const b of p.bars ?? []) {
      const said = b.label === "?" && (states(t, 1, b.parts) || new RegExp(`(^|[^\\d/])\\d+/${b.parts}([^\\d]|$)`).test(t));
      if (said) e.push(`${k.skillId}/${id}: its board labels a bar of ${b.parts} parts "?" though its prompt states that bar's fraction`);
    }
    if (board.template === "fraction-line@1" && Number.isInteger(p.mark) && p.den && states(t, p.mark, p.den)) e.push(`${k.skillId}/${id}: its board marks ${p.mark}/${p.den} "?" though its prompt states it`);
  }
  return e;
}

export function v22Errors(s) {
  const e = [];
  for (const k of s.skills) {
    const at = (x) => `${k.skillId}/${x}`;
    const we = k.workedExample ?? {};
    const weNums = numsOf(we.problem?.hi);
    k.checks.forEach((c, i) => { if (!c.board) e.push(at(`checks[${i}]: a check carries its own board`)); });
    k.remediation.forEach((r, i) => {
      const t = r.then ?? {};
      for (const lang of ["hi", "en"]) {
        const len = [...String(t.prompt?.[lang] ?? "")].length;
        if (len > THEN_MAX) e.push(at(`remediation[${i}].then: prompt${lang === "en" ? " (en)" : ""} ${len} > ${THEN_MAX} characters`));
      }
      if (!t.board) e.push(at(`remediation[${i}].then: a then-card carries its own board`));
      // director8 / Brain v6: the runtime splits a long turn (say, then card) but never cuts authored text, so a say is short
      for (const lang of ["hi", "en"]) {
        const w = String(r.say?.[lang] ?? "").split(/\s+/).filter(Boolean).length;
        if (w > SAY_MAX_WORDS) e.push(at(`remediation[${i}].say${lang === "en" ? " (en)" : ""}: ${w} words > ${SAY_MAX_WORDS}`));
      }
      if (weNums && numsOf(t.prompt?.hi) === weNums) e.push(at(`remediation[${i}].then: repeats the worked problem's numbers (${weNums})`));
    });
    for (const [i, st] of (we.steps ?? []).entries()) {
      if (/[a-z]/i.test(String(st.result)) && EN_WORDS.test(String(st.result)) && !(isD27(s) && HINGLISH.test(String(st.result)))) e.push(at(`workedExample.steps[${i}].result: '${st.result}' is spoken; write it in Hinglish`));
      if (/^\s*kyunki\b/i.test(st.why?.hi ?? "")) e.push(at(`workedExample.steps[${i}].why: starts with "kyunki" (the runtime adds it)`));
    }
    if (/^\s*kyunki\b/i.test(we.why?.hi ?? "")) e.push(at(`workedExample.why: starts with "kyunki" (the runtime adds it)`));
    // director8 (dc-r7-script-walk-v6, R2): a close's "why" comes only from the closed card's own authored why, so every
    // keyed card carries one; and a bridge points at its own board (bridgeBoard), never at a board that was not drawn
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [`${b.id}.ask`, b.ask]), ...k.checks.map((c, i) => [`checks[${i}]`, c]),
      ...k.remediation.map((r, i) => [`remediation[${i}].then`, r.then ?? {}])];
    for (const [where, c] of cards) {
      // (director20 S1: a card whose question is not its last sentence carries `ask`, the question alone, re-asked after a hint)
      if (c.ask !== undefined) for (const lang of ["hi", "en"]) { const q = String(c.ask?.[lang] ?? "").trim();
        if (!/[?？]$/.test(q) || (q.match(/[?？]/g) ?? []).length !== 1 || q.split(/\s+/).length > 20) e.push(at(`${where}.ask${lang === "en" ? " (en)" : ""}: the card's question alone, one sentence ending in "?", at most 20 words`)); }
      if (!String(c.why?.hi ?? "").trim() || !String(c.why?.en ?? "").trim()) { e.push(at(`${where}: an authored why { hi, en } for its key`)); continue; }
      if (/^\s*kyunki\b/i.test(c.why.hi)) e.push(at(`${where}.why: starts with "kyunki" (the runtime adds it)`));
      if (/^\s*toh\b/i.test(c.why.hi)) e.push(at(`${where}.why: a clause with no leading "Toh"`));
    }
    // director10 cause #2 (Studio, main 2026-11-08): an ask poses the figure its answerBoard reveals; the board on screen
    // while it is asked (its own `board`, else its beat's) must draw that same figure, unmarked. Compared by figureOf.
    const shown = [...k.explain.filter((b) => b.ask?.answerBoard).map((b) => [`${b.id}.ask`, b.ask, b.ask.board ?? b.board]),
      ...k.checks.map((c, i) => [`checks[${i}]`, c, c.board]).filter(([, c]) => c.answerBoard),
      ...k.remediation.map((r, i) => [`remediation[${i}].then`, r.then, r.then?.board]).filter(([, c]) => c?.answerBoard),
      // (main on d35: an own step with NO board of its own is posed on the worked board or the last step's resultBoard; its answerBoard
      // may be any figure — forcing the posed one gave the step away. Rule 1 reads its why, whyShort and the close over that answerBoard)
      ...(we.yourStep?.answerBoard && we.yourStep.board ? [["workedExample.yourStep", we.yourStep, we.yourStep.board]] : [])];
    for (const [where, c, board] of shown) {
      if (["compare@1", "angle@1", "number-line-hop@1", "place-value@1"].includes(board?.template) && board?.params?.mark !== undefined) e.push(at(`${where}: its posing board carries an answer mark (to-studio 006): only an answerBoard does`));
      const a = figureOf(c.answerBoard), b = figureOf(board);
      // director11 D1: a judgement card may reveal the judged figure and then the equal one beside it (wholes appended)
      const appended = c.answerBoard?.template === "wholes@1" && board?.template === "wholes@1"
        // (d32, main: the appended wholes keep the posed drawing's own shape; a circle posed and strips answered is a new figure)
        && (c.answerBoard.params?.as ?? null) === (board.params?.as ?? null)
        && figureOf({ template: "wholes@1", params: { ...(board.params?.as ? { as: board.params.as } : {}), wholes: (c.answerBoard.params?.wholes ?? []).slice(0, (board.params?.wholes ?? []).length) } }) === b;
      // (dc-r8-director28 item 6, Learning 017 C: a card that asks the child to count the marks of a line it names — the count-marks
      // card, "12 barabar gaps ke beech kitne marks?" — is posed over the line it starts from, never over the line whose ticks it asks
      // to count; its answerBoard adds that line. Allowed where the answer's lines begin with the posing board's and the key is a count.)
      const countPosed = /^\d+$/.test(String(c.key ?? "").trim()) && /^line\[/.test(String(a)) && /^line\[/.test(String(b ?? ""))
        && String(a).replace(/\]$/, ",").startsWith(String(b).replace(/\]$/, ",")) && a !== b;
      // (MAIN-RULINGS M11, round d41, S5 Q5: an own step that writes a numeral from its words, posed on a compare@1 word list, answers on
      // the numeral laid in its places — a place-value@1 board whose value is exactly the step's key. That pair only, that value only)
      const placeAnswer = where === "workedExample.yourStep" && board?.template === "compare@1" && c.answerBoard?.template === "place-value@1"
        && c.answerBoard.params?.mark === undefined && keyValueOf(c.key) != null && String(Number(c.answerBoard.params?.value)) === keyValueOf(c.key);
      if (a !== b && !appended && !countPosed && !placeAnswer && !filledSlotFigure(c.answerBoard, board)) e.push(at(`${where}: its answerBoard poses ${a}, the board on screen while it is asked draws ${b ?? "nothing"}: give it its own unmarked board`));
    }
    // director11 D1/D2 (dc-r7-script-walk-v6-3): the board a card closes over (its answerBoard, else its own board) draws
    // the figure its why names, in the answer state it judges. whyFigureErrors compares them.
    const closes = [...k.explain.filter((b) => b.ask).map((b) => [`${b.id}.ask`, b.ask, b.ask.board ?? b.board]),
      ...k.checks.map((c, i) => [`checks[${i}]`, c, c.board]), ...k.remediation.map((r, i) => [`remediation[${i}].then`, r.then, r.then?.board]).filter(([, c]) => c),
      ...(we.yourStep ? [["workedExample.yourStep", { ...we.yourStep, why: we.yourStep.why ?? we.why }, we.yourStep.board ?? we.board]] : [])];
    for (const [where, c, own] of closes) for (const m of whyFigureErrors(c.why, c.answerBoard ?? own)) e.push(at(`${where}: ${m}`));
    // director12 D6: and its prompt names the figure it is POSED on (its own board, else the beat's)
    for (const [where, c, posed] of closes) for (const m of promptFigureErrors(c.prompt, posed)) e.push(at(`${where}: ${m}`));
    // integration 13 (Brain, state.js scriptWhyOf): the runtime silently drops a why over WHY_MAX_WORDS, so the checker
    // refuses one: every authored why (cards, worked example, its steps and yourStep) in hi and en
    const whys = [...cards.map(([where, c]) => [where, c.why]), ["workedExample", we.why], ...(we.steps ?? []).map((st, i) => [`workedExample.steps[${i}]`, st.why]),
      ...(we.yourStep?.why ? [["workedExample.yourStep", we.yourStep.why]] : [])];
    for (const [where, w] of whys) for (const lang of ["hi", "en"]) {
      const n = String(w?.[lang] ?? "").split(/\s+/).filter(Boolean).length;
      if (n > WHY_MAX_WORDS) e.push(at(`${where}.why${lang === "en" ? " (en)" : ""}: ${n} words > ${WHY_MAX_WORDS} (the runtime drops it)`));
    }
    // (director17 D12, dc-r7-script-walk-v6-9 N2: from v2.3 a bridge belongs to the next card's unit and has no board of its own)
    if ((s.version ?? 1) >= 2.3) { if (k.bridgeBoard) e.push(at("bridgeBoard: a bridge is spoken over the next card's board (v6.9 N2); remove it")); }
    else if (k.bridgeToNext && !k.bridgeBoard?.template) e.push(at("bridgeToNext: a bridgeBoard { template, params } it points at"));
    // director9 (dc-r7-script-walk-v6-1, format v2.3, additive): an authored smaller re-explanation on every beat, worked
    // step and card. Brain says it on "samajh nahi aaya" / "pata nahi"; the model no longer writes one (it stated wrong maths).
    const said2 = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
    const items = [...k.explain.map((b) => [b.id, b.simpler, said2(b.point) + " " + said2(b.ask?.prompt) + " " + (b.ask?.key ?? ""), b.ask?.key]),
      ...(we.steps ?? []).map((st, i) => [`workedExample.steps[${i}]`, st.simpler, said2(we.problem) + " " + said2(st.do) + " " + (st.result ?? "") + " " + (we.givens ?? []).map(said2).join(" "), null]),
      ...(we.yourStep ? [["workedExample.yourStep", we.yourStep.simpler, said2(we.problem) + " " + said2(we.yourStep.prompt) + " " + (we.givens ?? []).map(said2).join(" ") + " " + (we.steps ?? []).map((x) => x.result).join(" "), we.yourStep.key]] : []),
      ...k.checks.map((c, i) => [`checks[${i}]`, c.simpler, said2(c.prompt), c.key]),
      ...k.remediation.map((r, i) => [`remediation[${i}].then`, r.then?.simpler, said2(r.then?.prompt), r.then?.key]),
      // director10 (dc-r7-script-walk-v6-2, item 1): the remediation's own check-in ("samjhe?") had no smaller line
      ...k.remediation.map((r, i) => [`remediation[${i}]`, r.simpler, said2(r.say), null])];
    const nums = (t) => new Set((String(t ?? "").replace(/,(?=\d{2,3}\b)/g, "").match(/\d+(?:[./]\d+)?/g) ?? []));
    // director10 (item 3): a keyed card's why names its value, so the close and the board say the same thing. Enforced
    // for numeric and fraction keys, in hi and en (a word or name key is the author's call).
    for (const [where, c] of cards) {
      const kn = [...nums(c.key)];
      if (c.key == null || !kn.length || /^\s*(yes|no|haan|nahi)\s*$/i.test(String(c.key))) continue;
      for (const lang of ["hi", "en"]) if (!kn.every((n) => nums(c.why?.[lang]).has(n))) e.push(at(`${where}.why${lang === "en" ? " (en)" : ""}: names its value ${kn.join(", ")}`));
    }
    for (const [where, sm, givens, key] of items) {
      if (!String(sm?.hi ?? "").trim() || !String(sm?.en ?? "").trim()) { e.push(at(`${where}: a simpler { hi, en } (≤ ${SIMPLER_MAX_WORDS} words, no "?", never the key)`)); continue; }
      for (const lang of ["hi", "en"]) {
        const t = String(sm[lang]);
        const w = t.split(/\s+/).filter(Boolean).length;
        if (w > SIMPLER_MAX_WORDS) e.push(at(`${where}.simpler${lang === "en" ? " (en)" : ""}: ${w} words > ${SIMPLER_MAX_WORDS}`));
        if (/\?/.test(t)) e.push(at(`${where}.simpler${lang === "en" ? " (en)" : ""}: no "?" (it is said, not asked)`));
        const have = nums(givens + " " + (key ?? ""));
        const extra = [...nums(t)].filter((n) => !have.has(n));
        if (extra.length) e.push(at(`${where}.simpler${lang === "en" ? " (en)" : ""}: numbers ${extra.join(", ")} are not in its givens or key`));
      }
      if (key != null && where !== "workedExample.steps" && !/^\s*(yes|no|haan|nahi)\s*$/i.test(String(key)) && leaks(sm.hi, key)) e.push(at(`${where}.simpler: states its key ${key}`));
    }
    if (/\bkyunki\b/i.test(we.answer?.hi ?? "") || /^\s*toh\b/i.test(we.answer?.hi ?? "")) e.push(at(`workedExample.answer: a clause with no "kyunki" and no leading "Toh" (the why says why)`));
  }
  return e;
}

export function structureErrorsV2(s, kit) {
  const e = [];
  if (!kit) return [`no kit topic ${s.topicId}`];
  if (s.skills.map((k) => k.skillId).join() !== kit.skills.map((k) => k.id).join()) e.push("skills are not the kit's, in kit order");
  const mis = new Set(kit.misconceptions.map((m) => m.id)), items = new Map(kit.items.map((i) => [i.id, i]));
  const words = s.__interests ?? {};
  for (const k of s.skills) {
    const at = (x) => `${k.skillId}/${x}`;
    if (!k.hook?.convey || !(k.hook.interestSlots?.length >= 1)) e.push(at("hook"));
    for (const [i, sl] of (k.hook?.interestSlots ?? []).entries()) {
      e.push(...saidErrors(sl.use, at(`hook.slot${i}.use`)));
      const ws = words[sl.interest];
      if (!ws) e.push(at(`hook.slot${i}: interest '${sl.interest}' is not one of the 12`));
      else if (!ws.some((w) => new RegExp(`\\b${w}`, "i").test(sl.use?.hi ?? ""))) e.push(at(`hook.slot${i}: use.hi names no ${sl.interest} word`));
    }
    if (!(k.explain.length >= 1 && k.explain.length <= 4)) e.push(at("explain: 1-4 beats"));
    for (const [i, b] of k.explain.entries()) {
      if (!b.convey) e.push(at(`${b.id}: convey`));
      if (!(b.mustSay?.length >= 1 && b.mustSay.length <= 3)) e.push(at(`${b.id}: 1-3 mustSay`));
      for (const [j, m] of (b.mustSay ?? []).entries()) e.push(...saidErrors(m, at(`${b.id}.mustSay${j}`)).filter((x) => !/reads as English/.test(x)));   // a term may be one word
      if (b.point) e.push(...saidErrors(b.point, at(`${b.id}.point`)));
      if (b.board && !b.point) e.push(at(`${b.id}: a board with no spoken point`));
      e.push(...keyedErrors(b.ask, at(`${b.id}.ask`), mis));
      if (i === 0 && !b.ask) e.push(at("F2: the first beat ends in no keyed question"));
    }
    const we = k.workedExample ?? {};
    for (const f of ["problem", "find", "answer", "why"]) e.push(...saidErrors(we[f], at(`we.${f}`)));
    for (const [j, g] of (we.givens ?? []).entries()) e.push(...saidErrors(g, at(`we.given${j}`)));
    if (!(we.steps?.length >= 1)) e.push(at("we: at least one shown step before yourStep"));
    for (const [j, st] of (we.steps ?? []).entries()) {
      e.push(...saidErrors(st.do, at(`we.step${j}.do`)), ...saidErrors(st.why, at(`we.step${j}.why`)));
      if (st.result == null || String(st.result).trim() === "") e.push(at(`we.step${j}: no result`));
    }
    e.push(...keyedErrors(we.yourStep, at("we.yourStep"), mis));
    const keyNum = String(we.yourStep?.key ?? "").match(/\d+(?:[./]\d+)?/)?.[0];
    if (keyNum && !String(we.answer?.en ?? "").includes(keyNum)) e.push(at(`we: answer.en does not carry yourStep's key ${keyNum}`));
    if (/_{2,}/.test(JSON.stringify(we))) e.push(at("we: faded blanks"));
    if (k.checks.length < 2 || k.checks.length > 3) e.push(at("2-3 checks"));
    for (const c of k.checks) {
      e.push(...keyedErrors({ ...c }, at(c.id), mis));
      if (!c.targets) e.push(at(`${c.id}: targets`));
      if (!wrongsOf(c).length && !(Array.isArray(c.wrongAnswers) && c.wrongAnswers.length)) e.push(at(`${c.id}: wrongIfMis`)); // d35 follow-up 1: or a wrongAnswers entry
      const p = c.board?.params ?? {};
      if (c.board?.template === "fraction-line@1" && (p.hop || (p.marks ?? []).length || (p.mark === undefined && !p.target && !p.dens))) e.push(at(`${c.id} check line shows instead of asking (use mark or target)`));
    }
    if (k.ladder.length < 3) e.push(at("ladder: fewer than 3 rungs"));
    for (const r of k.ladder) if (!items.has(r.itemId)) e.push(at(`ladder ${r.itemId} is not a kit item`));
    const targeted = new Set([...k.checks.map((c) => c.targets), ...k.explain.map((b) => b.ask?.targets)].filter(Boolean));
    const remFor = new Set(k.remediation.map((r) => r.targets));
    for (const t of targeted) if (!remFor.has(t)) e.push(at(`no remediation for ${t}`));
    for (const [j, r] of k.remediation.entries()) {
      // director14 D9.3 (c5-t02 s1 steady 6: the then-card posed on its own answer, 1/7 and 1/9 already marked): a follow-up
      // card is never posed with every value it names already marked (a reference mark the prompt names, "1/3 ka mark", is fine)
      const tp = r.then?.board?.params ?? {};
      if (r.then?.board?.template === "fraction-line@1") {
        const val = (a, b) => Math.round((Number(a) / Number(b)) * 1e6);
        const named = [...new Set([...`${r.then.prompt?.hi ?? ""} ${r.then.prompt?.en ?? ""}`.matchAll(/(\d+)\/(\d+)/g)].map((m) => val(m[1], m[2])))];
        const marked = new Set((tp.marks ?? []).map((m) => (Array.isArray(m) ? val(m[0], m[1]) : val(m.num, tp.den))));
        if (tp.hop || (named.length && named.every((v) => marked.has(v)))) e.push(at(`remediation[${j}].then is posed with its values already marked (its answer shows): drop the marks`));
      }
      if (!mis.has(r.targets) || !r.move) e.push(at(`remediation${j} ${r.targets}`));
      e.push(...saidErrors(r.say, at(`rem${j}.say`)), ...keyedErrors(r.then, at(`rem${j}.then`), mis));
      if (/\bcount (them|the (pieces|parts|squares|units))\b/i.test(r.move ?? "")) e.push(at("remediation falls back to counting"));
    }
    if (k.bridgeToNext != null) e.push(...saidErrors(k.bridgeToNext, at("bridgeToNext")));
    for (const b of beatsOf(k, 2)) if (!rangeOk(b.board)) e.push(at(`${b.id} ${b.board.template} params out of range ${JSON.stringify(b.board.params)}`));
  }
  if ((s.skills.at(-1)?.bridgeToNext ?? null) !== null) e.push("the last skill has a bridge");
  const checked = new Set(s.skills.flatMap((k) => [...k.checks.map((c) => c.targets), ...k.explain.map((b) => b.ask?.targets)]).filter(Boolean));
  for (const m of mis) if (!checked.has(m)) e.push(`misconception ${m} is never checked`);
  if ((s.version ?? 1) >= 2.1) e.push(...v21Errors(s));
  if ((s.version ?? 1) >= 2.2) e.push(...v22Errors(s), ...poolNameErrors(s));
  if ((s.version ?? 1) >= 2.3) e.push(...spokenSymbolErrors(s), ...remediationKeyErrors(s), ...askBoardQuestionErrors(s), ...workedProblemNumberErrors(s), ...unitFigureErrors(s), ...rhetoricalQuestionErrors(s), ...answerOnBoardErrors(s), ...whyKeyErrors(s), ...pointKeyErrors(s), ...jointErrors(s), ...greetErrors(s), ...oneTermErrors(s), ...repeatErrors(s), ...crossingBoardErrors(s), ...markGroundErrors(s), ...spokenKeyErrors(s), ...earlierKeyErrors(s), ...ladderRepeatErrors(s, kit), ...thenSayErrors(s), ...frameRepeatErrors(s, kit), ...wordKeySpreadErrors(s), ...yesNoSpreadErrors(s), ...placeValueKeyErrors(s), ...sayBoardNumberErrors(s), ...negatedClaimErrors(s), ...sharedSentenceErrors(s), ...friendVerbErrors(s), ...bridgeTrueErrors(s), ...hookReuseErrors(s), ...d22Errors(s), ...d24Errors(s), ...d25Errors(s), ...voiceTextErrors(s), ...d27Errors(s), ...d28Errors(s), ...d29Errors(s), ...d30Errors(s), ...d31Errors(s), ...d32Errors(s), ...d33Errors(s), ...d34Errors(s), ...d35Errors(s), ...d36Errors(s), ...d41Errors(s));
  return e;
}

/** W: Studio's whiteboard gate on every board (W6 left to turn time). → { errors, w6 } */
/** director16 dc-r7-held-board (v6.8, D11): the board follows the card. A UNIT is a card plus the teaching that leads into
 * it — an explain point and its ask, the worked example and its yourStep, a remediation and its then-card, a bridge and the
 * next skill's first card — and the whole unit is spoken over ONE board, its card's: an explain beat's ask board (else the
 * beat's board), the yourStep's board (else the worked board), the then-card's board, the next skill's first card board.
 * A check is its own unit. → [{ id, board, parts: [[field, { hi, en } | string]], withhold }] */
export function unitsOf(s) {
  const out = [];
  const firstBoard = (k) => k?.explain?.[0] ? (k.explain[0].ask?.board ?? k.explain[0].board) : null;
  const vals = (c) => ({ values: [c?.key, ...(c?.accept ?? [])].filter(Boolean) });
  s.skills.forEach((k, si) => {
    for (const e of k.explain) out.push({ id: `${k.skillId}/${e.id}`, board: e.ask?.board ?? e.board, withhold: vals(e.ask),
      parts: [["point", e.point], ...(e.mustSay ?? []).map((m, i) => [`mustSay[${i}]`, m]), ["simpler", e.simpler], ["ask.prompt", e.ask?.prompt]] });
    const we = k.workedExample;
    out.push({ id: `${k.skillId}/worked`, board: we.yourStep?.board ?? we.board, withhold: vals(we.yourStep),
      parts: [["problem", we.problem], ...(we.givens ?? []).map((g, i) => [`givens[${i}]`, g]), ["find", we.find],
        ...(we.steps ?? []).flatMap((st, i) => [[`steps[${i}].do`, st.do], [`steps[${i}].result`, st.result], [`steps[${i}].why`, st.why], [`steps[${i}].simpler`, st.simpler]]),
        ["yourStep.prompt", we.yourStep?.prompt], ["yourStep.simpler", we.yourStep?.simpler]] });
    const fb = [...k.explain].reverse().find((e) => e.board)?.board;
    for (const c of k.checks) out.push({ id: `${k.skillId}/${c.id}`, board: c.board ?? fb, withhold: vals(c), parts: [["prompt", c.prompt], ["simpler", c.simpler]] });
    // (a remediation's say is posed with its then-card in one move, over the then-card's board — director16 D11.1: its own picture
    // is no longer drawn; only a help re-teach after a check draws r.board — so the say is judged against the then-card's board)
    // (dc-r8-director27 P1, on the scripts that carry its fields: a remediation with a board of its own pages it at its own first
    // word and its then-card's board at the card's — so the say and its simpler are judged against the remediation's board, the
    // card against its own)
    k.remediation.forEach((r, i) => {
      if (isD27(s) && r.board && r.then?.board && JSON.stringify(r.board) !== JSON.stringify(r.then.board)) {
        out.push({ id: `${k.skillId}/remediation[${i}]`, board: r.board, withhold: vals(r.then), parts: [["say", r.say], ["simpler", r.simpler]], own: true });
        out.push({ id: `${k.skillId}/remediation[${i}].then`, board: r.then.board, withhold: vals(r.then), parts: [["then.prompt", r.then.prompt], ["then.simpler", r.then.simpler]] });
        return;
      }
      out.push({ id: `${k.skillId}/remediation[${i}]`, board: r.then?.board ?? r.board, withhold: vals(r.then),
        parts: [["say", r.say], ["simpler", r.simpler], ["then.prompt", r.then?.prompt], ["then.simpler", r.then?.simpler]] });
    });
    const next = s.skills[si + 1];
    if (k.bridgeToNext && next) out.push({ id: `${k.skillId}/bridge`, board: firstBoard(next), withhold: vals(next.explain?.[0]?.ask),
      parts: [["bridgeToNext", k.bridgeToNext], ["next.point", next.explain?.[0]?.point]] });
  });
  return out.map((u) => ({ ...u, parts: u.parts.filter(([, t]) => t && (typeof t === "string" ? t.trim() : t.hi || t.en)) }));
}

let ownTakeN = 0;
/** dc-r8-director27: whether a remediation's own board is drawn under a line of hers, as the walk draws it (board-first's preselect,
 *  then takePreselected re-gating it on her real line). */
export async function ownBoardTaken(s, kit, board, text, { spoken = true } = {}) {
  const BF = await import("../../server/stagecraft/board-first.js");
  const { gateCtxFor } = await import("../../server/stagecraft/board-sync.js");
  const id = `chk-own-${ownTakeN++}`;
  const ask = { intent: { intentId: `${id}:wb:1`, lessonId: id, kind: "whiteboard", beat: "explain", style: { band: "B3" }, boardRef: board, scriptBeat: { scriptId: "s", beatId: "remediation", kind: "remediation" } },
    line: { lessonId: id, text: "" }, mode: "continue", kit: { topicId: s.topicId, content: [] } };
  const p = BF.preselect(ask, { kit });
  if (p?.by !== "script") return false;
  const real = { ...ask, line: { lessonId: id, text } };
  // (the say draws it, so the say speaks it; a simpler is said over it once it is up, so its words need only pass its gate)
  return !!BF.takePreselected(real, gateCtxFor(real, { kit, redact: [], prior: [] })) && (!spoken || BF.scriptBoardSpoken(real));
}
export async function boardErrors(s, kit) {
  const [{ resolveBoardRef }, { expand, BOARD_WORDS = [], ownWordsOf }, { gateWhiteboard }, { retimeToLine, refWholes }] = await Promise.all([
    import("../../server/forge/explainer/board-ref.js"), import("../../server/forge/explainer/templates.js"),
    import("../../server/studio/qa/whiteboard.js"), import("../../server/stagecraft/board-sync.js")]);
  const errors = [], w6 = [];
  // (v2.3+, the held board: every teaching line is gated with its whole unit over the unit's card board; a card's close
  // keeps its answerBoard, said under her verdict and the card's why)
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const held = (s.version ?? 1) >= 2.3;
  const all = held ? unitsOf(s).filter((u) => u.board) : [];
  // (dc-r8-director27 P1: a remediation's own board is taken as the walk takes it — preselected as the script's and re-gated on each
  // line said over it, the say and its simpler, as tests/r7-board-ref does — not through the unit stand-in)
  for (const u of all.filter((x) => x.own)) for (const [field, t] of u.parts) {
    const text = typeof t === "string" ? t : t?.hi;
    if (text && !(await ownBoardTaken(s, kit, u.board, text, { spoken: field === "say" }))) errors.push(`${u.id} ${field}: its own board is not taken under its words (the walk would keep what is up)`);
  }
  const units = all.filter((u) => !u.own).map((u) => ({ skillId: u.id.split("/")[0], b: { id: u.id.split("/").slice(1).join("/"), board: u.board, line: u.parts.map(([, t]) => said(t)).join(" "), withhold: u.withhold } }));
  const beats = held ? [...units, ...s.skills.flatMap((k) => beatsOf(k, s.version ?? 1).filter((b) => /\.answer$/.test(b.id)).map((b) => ({ skillId: k.skillId, b })))]
    : s.skills.flatMap((k) => beatsOf(k, s.version ?? 1).map((b) => ({ skillId: k.skillId, b })));
  for (const { skillId, b } of beats) { const k = { skillId };
    const r = resolveBoardRef(b.board, { kit });
    if (!r.ok) { errors.push(`${k.skillId}/${b.id}: ${r.why}`); continue; }
    const text = String(b.line ?? "");
    // (as certifyBoardRef since Studio's 5982e751: a bar whose parts her line names is a whole of its own, never an unspoken "2")
    const lineNs = new Set((text.match(/\d+/g) ?? []).map(Number));
    const wn = (r.call.bars ?? []).every((x) => lineNs.has(Number(x?.parts))) ? refWholes(b.board) : null;
    const g = gateWhiteboard(retimeToLine(expand(r.call).script, text), { reply: text, speechMs: Math.max(1500, text.split(/\s+/).length * 400), withhold: b.withhold ?? { values: [] }, kit, asked: true, ...(wn ? { wholes: wn } : {}),
      // (to-learning 010, Studio r8 board grammar: the legend Studio draws from a board's roles — "shaded part", "your answer"
      // — is the template's own words, accepted as board-sync's TEMPLATE_WORDS accepts them)
      // (round d41: and the words this board writes of its own — a scale's unlabelled span, "6 khaane" / "6 spaces")
      ...(BOARD_WORDS.length ? { extraWords: [...BOARD_WORDS, ...(ownWordsOf ? ownWordsOf(r.call) : [])] } : {}) });
    const failed = g.checks.filter((c) => !c.pass);
    const timingOnly = (c) => c.id === "W6.timing" || (c.id === "W19.settled" && Array.isArray(c.detail) && c.detail.every((d) => d === "W6.timing"));
    const bad = failed.filter((c) => !timingOnly(c));
    if (bad.length) errors.push(`${k.skillId}/${b.id}: ${bad.map((c) => `${c.id} ${JSON.stringify(c.detail)}`).join(" | ")}`);
    else if (failed.length) w6.push(`${k.skillId}/${b.id}`);
  }
  // (main, d33: an authored picture is drawn only when a child asks for it, so nothing above builds it. The two-pass read of a new staged
  // script found a closing question's `pictureBoard` that does not draw (equal-groups of 9 a group, over the template's 8): its caption
  // would be said over nothing. Every `pictureBoard`, wherever it sits, must resolve and expand to a script with something in it)
  const pics = [];
  (function walk(o, at) {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, `${at}[${i}]`)); return; }
    if (o.pictureBoard && typeof o.pictureBoard === "object") pics.push({ at: `${at}.pictureBoard`, board: o.pictureBoard });
    for (const [k, v] of Object.entries(o)) if (k !== "pictureBoard") walk(v, at ? `${at}.${k}` : k);
  })(s, "");
  for (const { at, board } of pics) {
    try {
      const r = resolveBoardRef(board, { kit });
      if (!r.ok) { errors.push(`${at}: does not draw (${r.why})`); continue; }
      const ops = expand(r.call)?.script?.ops ?? expand(r.call)?.script ?? null;
      if (!ops || (Array.isArray(ops) && !ops.length)) errors.push(`${at}: draws nothing`);
    } catch (err) { errors.push(`${at}: does not draw (${String(err?.message ?? err).slice(0, 120)})`); }
  }
  return { errors, w6 };
}

/** V: Brain's runtime validator. → error strings */
export async function runtimeErrors(s, kit) {
  const m = await import("../../server/director/script.js");
  if ((s.version ?? 1) >= 2) {
    // Brain's v2 validator (dc-r7-script-walk-v2): per skill until a topic-level one exists
    if (m.validateTopicScriptV2) { const r = m.validateTopicScriptV2(s, kit); return [...(r.errors ?? []).map(String), ...((r.ok ?? []).length !== s.skills.length ? [`walkable ${(r.ok ?? []).length}/${s.skills.length}`] : [])]; }
    if (m.validateSkillScriptV2) return s.skills.flatMap((k) => { const r = m.validateSkillScriptV2(k, kit, s); return (r?.errors ?? (Array.isArray(r) ? r : [])).map((x) => `${k.skillId}: ${typeof x === "string" ? x : JSON.stringify(x)}`); });
    return ["Brain's v2 validator is not in this tree yet (server/director/script.js validateSkillScriptV2)"];
  }
  const { validateTopicScript } = m;
  const r = validateTopicScript(s, kit);
  const e = (r.errors ?? []).map((x) => (typeof x === "string" ? x : JSON.stringify(x)));
  if ((r.ok ?? []).length !== s.skills.length) e.push(`walkable ${(r.ok ?? []).length}/${s.skills.length} skills`);
  return e;
}

/** All three gates for one topic. */
export async function checkTopic(topicId) {
  const s = scriptOf(topicId), kit = kitTopic(topicId);
  if ((s.version ?? 1) >= 2) Object.defineProperty(s, "__interests", { value: await interestWords(), enumerable: false });
  const S = structureErrors(s, kit);
  // (Learning 021 rule 1: a safety matter, on for every script at once)
  S.push(...safetyErrors(s));
  if (isV24(s)) S.push(...chapterSynonymErrors(topicId, allTopics().filter((t) => t !== topicId).map((t) => ({ topicId: t, s: scriptOf(t) })).concat([{ topicId, s }])));
  const W = kit ? await boardErrors(s, kit) : { errors: [], w6: [] };
  if (kit) W.errors.push(...await allBoardsResolve(s, kit));
  const V = kit ? await runtimeErrors(s, kit) : [];
  return { topicId, ok: !S.length && !W.errors.length && !V.length, structure: S, boards: W.errors, timingOnly: W.w6, runtime: V };
}

/** The blind solver's packet (prompts only) and the matching keys, for every check and remediation follow-up. */
export function blindPacket(topicId) {
  const s = scriptOf(topicId), questions = [], keys = [], examples = [];
  if ((s.version ?? 1) >= 2) {
    // v2: every keyed question the child is asked (explain asks, the worked yourStep with the steps shown before it,
    // checks, remediation follow-ups), in English for the solver; keys stripped
    const ask = (id, prompt, a, extra = {}) => { questions.push({ id, classLevel: s.classLevel, prompt: prompt.en, ...extra }); keys.push({ id, key: a.key, accept: a.accept ?? [] }); };
    for (const k of s.skills) {
      // an explain ask follows her spoken point (and what the board shows); a remediation follow-up follows her say
      for (const b of k.explain) ask(`${k.skillId}/${b.id}`, b.ask.prompt, b.ask, b.point ? { context: { saidJustBefore: b.point.en } } : {});
      const we = k.workedExample;
      ask(`${k.skillId}/we`, we.yourStep.prompt, we.yourStep, { context: { problem: we.problem.en, shownSteps: we.steps.map((x) => `${x.do.en}: ${x.result}`) } });
      for (const c of k.checks) ask(`${k.skillId}/${c.id}`, c.prompt, c);
      k.remediation.forEach((r, i) => ask(`${k.skillId}/rem${i + 1}`, r.then.prompt, r.then, r.say ? { context: { saidJustBefore: r.say.en } } : {}));
      examples.push({ id: `${k.skillId}/we`, classLevel: s.classLevel, problem: we.problem.en, givens: we.givens.map((g) => g.en), find: we.find.en,
        steps: [...we.steps.map((x) => ({ do: x.do.en, result: x.result, why: x.why.en })), { do: "(the child's step)", result: we.yourStep.key }], answer: we.answer.en, why: we.why.en });
    }
    return { questions, keys, examples };
  }
  for (const k of s.skills) {
    for (const c of k.checks) { const id = `${k.skillId}/${c.id}`; questions.push({ id, classLevel: s.classLevel, prompt: c.prompt }); keys.push({ id, key: c.key, accept: c.accept ?? [] }); }
    k.remediation.forEach((r, i) => { const id = `${k.skillId}/rem${i + 1}`; questions.push({ id, classLevel: s.classLevel, prompt: r.then }); keys.push({ id, key: r.thenKey, accept: r.thenAccept ?? [] }); });
    const { board, ...we } = k.workedExample;
    examples.push({ id: `${k.skillId}/we`, classLevel: s.classLevel, ...we });
  }
  return { questions, keys, examples };
}

/** dc-r8-director27, Learning 016 A and D (the walk uses them in Brain 042): where the child said "haan" to a check-in, she now does
 *  one small thing.
 *  - `explain[].quick` { prompt, key, accept, say } on every explain beat: a question of 14 words or fewer that the point just said
 *    or its board shows answers in a word or two; its key is not its card's key (and neither is accepted for the other); `say`
 *    states the answer in one line of 12 words or fewer, asking nothing.
 *  - `workedExample.steps[].ask` { prompt, key, accept, right } on at least one step of every worked example of two or more steps:
 *    the question whose answer is that step's result (14 words or fewer); `right` confirms it with its reason (15 words or fewer);
 *    its key is not the child's own step's key.
 *  - Lengths the walk relies on: a worked `problem` 30 words or fewer; a told step ("do: result, kyunki why") 30 or fewer; the
 *    longest lead-in, the problem, the told steps before the first question and that question 75 or fewer; `wrap.covered` 20 per
 *    sentence (wrap.ack's 8 is d24's).
 *  - joints.afterKeyReturn (three forms: after a key, one sentence that says this will come again and that they go back to the
 *    earlier question) and joints.tiredBye (two forms: one sentence to a child who says she is tired, before the goodbye; no taste
 *    claim, no promise).
 *  The rules apply to the four pilots and to any script that declares one of the fields, so the 30 staged scripts are not failed
 *  for lacking them. */
// (dc-r8-director31 item 10: c5-maths-ch02-t03 went live as judged, the fifth live script, held to every pilot rule;
// director32: c6-maths-ch07-t01 the sixth)
// (to-brain 052 D: c4-maths-ch01-t02 live, b3c7e81fd, the seventh; director35 clause 53: staged again, release 61)
export const D27_PILOTS = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c6-maths-ch06-t01", "c5-maths-ch02-t03", "c6-maths-ch07-t01"];
export const D27_JOINTS = ["afterKeyReturn", "tiredBye"];
export const QUICK_PROMPT_MAX = 14, QUICK_SAY_MAX = 12, ASK_PROMPT_MAX = 14, ASK_RIGHT_MAX = 15, WORKED_PROBLEM_MAX = 30, TOLD_STEP_MAX = 30, WORKED_OPEN_MAX = 75, COVERED_MAX = 20;
export function isD27(s) {
  if (D27_PILOTS.includes(s?.topicId)) return true;
  return (s?.skills ?? []).some((k) => (k.explain ?? []).some((b) => b.quick) || (k.workedExample?.steps ?? []).some((x) => x.ask))
    || D27_JOINTS.some((j) => s?.joints?.[j]);
}
const d27Words = (t) => String(t ?? "").replace(/\{[a-zA-Z]+\}/g, "X").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const d27Norm = (t) => String(t ?? "").toLowerCase().replace(/[‐–—-]/g, " ").replace(/[^\p{L}\p{N}/.₹ ]+/gu, " ").replace(/\s+/g, " ").trim();
/** a told step as the walk says it: "do: result, kyunki why" */
export const toldStepText = (x, l = "hi") => `${x?.do?.[l] ?? ""}: ${x?.result ?? ""}, ${l === "hi" ? "kyunki" : "because"} ${x?.why?.[l] ?? ""}`;
export function d27Errors(s) {
  if (!isD27(s)) return [];
  const e = [];
  const has = (t, forms) => { const n = ` ${d27Norm(t)} `; return forms.some((f) => { const x = d27Norm(f); return x && n.includes(` ${x} `); }); };
  const keyed = (q, at, { promptMax, lineField, lineMax }) => {
    if (!q || typeof q !== "object") { e.push(`${at}: missing`); return false; }
    for (const l of ["hi", "en"]) {
      const p = String(q.prompt?.[l] ?? "").trim(), a = `${at}.prompt${l === "en" ? " (en)" : ""}`;
      if (!p) { e.push(`${a}: empty`); continue; }
      if (d27Words(p) > promptMax) e.push(`${a}: ${d27Words(p)} words > ${promptMax}`);
      if (!/[?？]\s*$/.test(p) || (p.match(/[?？]/g) ?? []).length !== 1) e.push(`${a}: one question, ending on it`);
      const t = String(q[lineField]?.[l] ?? "").trim(), b = `${at}.${lineField}${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${b}: empty`); continue; }
      if (d27Words(t) > lineMax) e.push(`${b}: ${d27Words(t)} words > ${lineMax}`);
      if (/[?？]/.test(t)) e.push(`${b}: asks nothing`);
      if (sentencesOf(t).length !== 1) e.push(`${b}: one sentence`);
    }
    if (typeof q.key !== "string" || !q.key.trim()) e.push(`${at}.key: a key`);
    if (!Array.isArray(q.accept) || !q.accept.length || q.accept.some((x) => typeof x !== "string" || !x.trim())) e.push(`${at}.accept: a list of the ways a child says it`);
    // (the line said after it states the answer: its key or an accepted form, in either language)
    const forms = [q.key, ...(q.accept ?? [])];
    if (q.key && !has(`${q[lineField]?.hi ?? ""}`, forms) && !has(`${q[lineField]?.en ?? ""}`, forms)) e.push(`${at}.${lineField}: states the answer (its key or an accepted form)`);
    return true;
  };
  const same = (a, b) => d27Norm(a) && d27Norm(a) === d27Norm(b);
  for (const k of s.skills ?? []) {
    for (const b of k.explain ?? []) {
      const at = `${k.skillId}/${b.id}.quick`;
      // (dc-r8-director28, Learning 017 B: a quick question is kept only where its point and card do not fit one turn; d29Errors
      // reads where it may stand. Scripts not yet under 017 keep director27's rule.)
      if (!b.quick) { if (!isD29(s)) e.push(`${at}: every explain beat has a quick question { prompt, key, accept, say } (dc-r8-director27)`); continue; }
      if (!keyed(b.quick, at, { promptMax: QUICK_PROMPT_MAX, lineField: "say", lineMax: QUICK_SAY_MAX })) continue;
      const card = b.ask;
      if (card) {
        const cf = [card.key, ...(card.accept ?? [])], qf = [b.quick.key, ...(b.quick.accept ?? [])];
        if (cf.some((x) => qf.some((y) => same(x, y)))) e.push(`${at}: its key or an accepted form is the card's (${card.key}): after it the card must still need its own thinking`);
        for (const l of ["hi", "en"]) if (leaks(b.quick.prompt?.[l] ?? "", card.key) || has(b.quick.say?.[l] ?? "", [card.key])) e.push(`${at}${l === "en" ? " (en)" : ""}: names the card's key ${card.key}`);
      }
    }
    const we = k.workedExample;
    if (!we) continue;
    const S = `${k.skillId}/workedExample`;
    for (const l of ["hi", "en"]) { const n = d27Words(we.problem?.[l]); if (n > WORKED_PROBLEM_MAX) e.push(`${S}.problem${l === "en" ? " (en)" : ""}: ${n} words > ${WORKED_PROBLEM_MAX}`); }
    const steps = we.steps ?? [];
    steps.forEach((x, j) => { const n = d27Words(toldStepText(x)); if (n > TOLD_STEP_MAX) e.push(`${S}.steps[${j}]: told, ${n} words > ${TOLD_STEP_MAX}`); });
    if (steps.length >= 2 && !steps.some((x) => x.ask)) e.push(`${S}: a worked example of ${steps.length} steps asks the child at least one step (steps[].ask, dc-r8-director27)`);
    steps.forEach((x, j) => {
      if (!x.ask) return;
      const at = `${S}.steps[${j}].ask`;
      if (!keyed(x.ask, at, { promptMax: ASK_PROMPT_MAX, lineField: "right", lineMax: ASK_RIGHT_MAX })) return;
      const y = we.yourStep;
      if (y && [x.ask.key, ...(x.ask.accept ?? [])].some((a) => [y.key, ...(y.accept ?? [])].some((b) => same(a, b)))) e.push(`${at}: its key is the child's own step's (${y.key}): ask another step`);
      if (y) for (const l of ["hi", "en"]) if (has(x.ask.right?.[l] ?? "", [y.key])) e.push(`${at}.right${l === "en" ? " (en)" : ""}: gives the child's own step's answer ${y.key}`);
      // (its answer is this step's result)
      if (!has(String(x.result), [x.ask.key, ...(x.ask.accept ?? [])])) e.push(`${at}: its key is not this step's result ("${x.result}")`);
    });
    // (the problem is said with what follows it up to the first question: a step's ask, else the child's own step)
    const first = steps.findIndex((x) => x.ask);
    const lead = Math.max(0, ...(s.joints?.beforeWorked ?? []).map((f) => d27Words(f?.hi)));
    const told = (first < 0 ? steps : steps.slice(0, first)).reduce((n, x) => n + d27Words(toldStepText(x)), 0);
    const q = first < 0 ? we.yourStep?.prompt?.hi : steps[first].ask?.prompt?.hi;
    const open = lead + d27Words(we.problem?.hi) + told + d27Words(q);
    if (open > WORKED_OPEN_MAX) e.push(`${S}: the lead-in, the problem${told ? ", the told steps" : ""} and the first question are ${open} words > ${WORKED_OPEN_MAX}`);
  }
  for (const l of ["hi", "en"]) for (const c of sentencesOf(s.wrap?.covered?.[l])) if (d27Words(c) > COVERED_MAX) e.push(`wrap.covered${l === "en" ? " (en)" : ""}: "${c.slice(0, 30)}…" ${d27Words(c)} words > ${COVERED_MAX}`);
  for (const k of s.skills ?? []) for (const l of ["hi", "en"]) if (k.covered && d27Words(k.covered[l]) > COVERED_MAX) e.push(`${k.skillId}.covered${l === "en" ? " (en)" : ""}: ${d27Words(k.covered[l])} words > ${COVERED_MAX}`);
  const j = s.joints ?? {};
  const TASTE = /\b(mujhe|mera|meri|mere|achha laga|achha lagta|maza aaya|pasand|i like|i loved|i enjoyed|i feel|i'm (?:happy|sad|glad|proud))\b/i;
  const PROMISE = promiseRe();
  for (const [kind, n] of [["afterKeyReturn", 3], ["tiredBye", 2]]) {
    const forms = j[kind];
    if (!Array.isArray(forms) || forms.length < n) { e.push(`joints.${kind}: ${n} forms (got ${Array.isArray(forms) ? forms.length : 0}; dc-r8-director27)`); continue; }
    const seen = new Set();
    forms.forEach((f, i) => { for (const l of ["hi", "en"]) {
      const t = String(f?.[l] ?? "").trim(), at = `joints.${kind}[${i}]${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${at}: empty`); continue; }
      if (sentencesOf(t).length !== 1) e.push(`${at}: one sentence`);
      if (/[?？]/.test(t)) e.push(`${at}: asks nothing`);
      if (d27Words(t) > JOINT_MAX_WORDS) e.push(`${at}: ${d27Words(t)} words > ${JOINT_MAX_WORDS}`);
      if (/\{[^}]*\}/.test(t)) e.push(`${at}: no slot`);
      if (TASTE.test(t)) e.push(`${at}: no claim of taste or feeling ("${t.match(TASTE)[0]}")`);
      if (l === "hi") { const x = d27Norm(t); if (seen.has(x)) e.push(`${at}: the same form twice`); seen.add(x); }
      if (kind === "afterKeyReturn") {
        if (!/\b(phir|dobara|fir|again)\b/i.test(t)) e.push(`${at}: says this will come again`);
        if (!/\b(pichhl\w*|pehle wal\w*|wapas|earlier|back)\b/i.test(t)) e.push(`${at}: says they go back to the earlier question`);
      }
      if (kind === "tiredBye") {
        if (PROMISE.test(t)) e.push(`${at}: promises nothing ("${t.match(PROMISE)[0]}")`);
        if (!/\b(thak|thaka|thaki|thakaan|thakna|tired|aaram|rest)\w*/i.test(t)) e.push(`${at}: speaks to her being tired`);
        if (/\b(bye|alvida|phir milenge|phir milte|goodbye|see you)\b/i.test(t)) e.push(`${at}: the goodbye is its own line; this one comes before it`);
      }
    } });
  }
  return e;
}

/** dc-r8-director27, Brain 043 (two script fields; the walk uses them in the same order): a right answer goes on.
 *  - `whyShort` { hi, en } beside a card's `why` (an explain card, a remediation's follow-up card, a check; not the closing question, not
 *    the worked example's own card): the why cut to its core, 10 words or fewer, said in the why's place after a right verdict when the
 *    why and what comes next do not fit in one turn. Every number in it is in the card's prompt, key or why; it asks nothing and does not
 *    open on "kyunki" (the walk joins it to the verdict as it joins a why). A card with a why and no whyShort is a compile hole, never an
 *    error here (the staged scripts have none and walk as before).
 *  - `joints.workedInvite`: three forms, each one question of 10 words or fewer that invites the child to do the next problem together —
 *    said where a right verdict stands alone before a worked example. No promise, no praise, no slot.
 *  The rules apply to any script that has the fields. */
export const D28_JOINTS = ["workedInvite"];
export const WHY_SHORT_MAX = 10, INVITE_MAX = 10;
export function d28Errors(s) {
  const e = [];
  const said = (x) => (x && typeof x === "object" ? String(x.hi ?? "") : String(x ?? ""));
  const nums = (t) => new Set((String(t ?? "").replace(/₹/g, " ").match(/\d+(?:[./]\d+)?/g) ?? []));
  const PRAISE = /\b(shabash|bahut\s+(?:achha|badhiya)|well\s+done|great|good\s+job|wah|kamaal|super|excellent|badhiya)\b/i;
  const PROMISE = /\b(zaroor|pakka|promise|wada|vaada|surely|i will|i'll|main\s+\w+\s+(?:dungi|karungi|aaungi))\b/i;
  for (const k of s.skills ?? []) {
    const cards = [...(k.explain ?? []).filter((b) => b.ask).map((b) => [`${k.skillId}/${b.id}.ask`, b.ask]),
      ...(k.remediation ?? []).map((r, i) => [`${k.skillId}/remediation[${i}].then`, r.then]).filter(([, c]) => c && typeof c === "object"),
      ...(k.checks ?? []).map((c) => [`${k.skillId}/${c.id}`, c])];
    for (const [where, c] of cards) {
      if (!c.whyShort) continue;
      const at = `${where}.whyShort`;
      if (!c.why) { e.push(`${at}: a card with no why has no short why`); continue; }
      if (typeof c.whyShort !== "object") { e.push(`${at}: { hi, en }`); continue; }
      const own = new Set([...nums(said(c.prompt)), ...nums(c.prompt?.en), ...nums(c.key), ...nums(said(c.why)), ...nums(c.why?.en), ...(c.accept ?? []).flatMap((a) => [...nums(a)])]);
      for (const l of ["hi", "en"]) {
        const t = String(c.whyShort?.[l] ?? "").trim(), a = `${at}${l === "en" ? " (en)" : ""}`;
        if (!t) { e.push(`${a}: empty`); continue; }
        const n = d27Words(t);
        if (n > WHY_SHORT_MAX) e.push(`${a}: ${n} words > ${WHY_SHORT_MAX}`);
        if (n >= d27Words(c.why?.[l])) e.push(`${a}: no shorter than the why (${n} words)`);
        for (const x of nums(t)) if (!own.has(x)) e.push(`${a}: states ${x}, which the card's prompt, key and why do not`);
        if (/[?？]/.test(t)) e.push(`${a}: asks nothing`);
        if (l === "hi" && /^\s*(?:kyunki|toh)\b/i.test(t)) e.push(`${a}: no leading "kyunki" or "toh" (the walk joins it to the verdict as it joins the why)`);
        if (l === "en" && /^\s*(?:because|so)\b/i.test(t)) e.push(`${a}: no leading "because" or "so"`);
        if (PRAISE.test(t)) e.push(`${a}: praises ("${t.match(PRAISE)[0]}"); the verdict before it is the praise`);
      }
    }
    const y = k.workedExample?.yourStep;
    if (y?.whyShort) e.push(`${k.skillId}/workedExample.yourStep.whyShort: the child's own step has no short why`);
  }
  if (s.teachback?.whyShort) e.push(`teachback.whyShort: the closing question has no short why`);
  const forms = s.joints?.workedInvite;
  if (forms != null) {
    if (!Array.isArray(forms) || forms.length !== 3) e.push(`joints.workedInvite: 3 forms (got ${Array.isArray(forms) ? forms.length : 0}; Brain 043 R2)`);
    else {
      for (const l of ["hi", "en"]) {
        const seen = new Set();
        forms.forEach((f, i) => {
          const t = String(f?.[l] ?? "").trim(), at = `joints.workedInvite[${i}]${l === "en" ? " (en)" : ""}`;
          if (!t) { e.push(`${at}: empty`); return; }
          if (d27Words(t) > INVITE_MAX) e.push(`${at}: ${d27Words(t)} words > ${INVITE_MAX}`);
          if (sentencesOf(t).length !== 1 || !/[?？]$/.test(t) || (t.match(/[?？]/g) ?? []).length !== 1) e.push(`${at}: one question, ending on it`);
          if (/\{[^}]*\}/.test(t)) e.push(`${at}: no slot`);
          if (/\d/.test(t)) e.push(`${at}: no number`);
          if (PRAISE.test(t)) e.push(`${at}: no praise ("${t.match(PRAISE)[0]}")`);
          if (PROMISE.test(t)) e.push(`${at}: no promise ("${t.match(PROMISE)[0]}")`);
          if (!/\b(saath|milkar|together)\b/i.test(t)) e.push(`${at}: invites the child to do it together`);
          const x = d27Norm(t); if (seen.has(x)) e.push(`${at}: the same form twice`); seen.add(x);
        });
      }
    }
  }
  return e;
}

/** dc-r8-director28, Learning 017 (the walk's side is Brain 044): a point and its card share a turn again; quick questions and the
 *  invitation go; worked examples ask the reasoning step. Word counts are of the `hi` text (d27Words).
 *  A. Fit, the parts that share a turn:
 *   1. each hook slot 20 words or fewer, one or two sentences; hook + the skill's first point + its card 75 or fewer;
 *   2. every later point + its card 61 or fewer;
 *   (a beat over its limit is an error unless it keeps a `quick`: the script's record that the pair could not be cut, B.2)
 *   3. a remediation's `say` + its follow-up card 49 or fewer: MEASURED AND REPORTED, never failed (where it cannot be cut it stays
 *      whole and the walk says it alone, ending on a check-in: fitReport lists it);
 *   4. a worked example's opening, from the problem's first word to the end of its first question (an asked step, else the child's
 *      own step), 53 or fewer; at most one told step stands between, and it is 10 words or fewer as told.
 *  B. A `quick` is an error on a beat that fits; on a beat that does not, its key and every accepted form are not in the point.
 *  D. An asked step and the child's own step never ask a bare sum ("24 + 18 kitna?", "Pehle 7 aur 9 jodo", "2 × 42 kitna hoga?"):
 *     the asked step is where the child decides what to do, and the arithmetic may be told.
 *  E. `joints.stepMiss`: three forms of 4 words or fewer, each saying the answer was not it, naming no answer, asking nothing.
 *     `joints.workedInvite` is gone.
 *  The rules apply to the scripts under 017 (D29_PILOTS); the staged scripts are reported by the compile report, not failed here. */
// (dc-r8-director31 item 10: every live script — the four pilots and c5-maths-ch02-t03, live as judged; director32: c6-maths-ch07-t01)
// (to-brain 052 D: c4-maths-ch01-t02 live, b3c7e81fd, the seventh; director35 clause 53: staged again, release 61)
export const D29_PILOTS = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c6-maths-ch06-t01", "c5-maths-ch02-t03", "c6-maths-ch07-t01"];
export const D29_JOINTS = ["stepMiss", "startAnyway", "afterPark"];
export const HOOK_MAX = 20, FIRST_TURN_MAX = 75, POINT_CARD_MAX = 61, REM_CARD_MAX = 49, WORKED_OPENING_MAX = 53, BETWEEN_TOLD_MAX = 10, STEP_MISS_MAX = 4;
export function isD29(s) { return D29_PILOTS.includes(s?.topicId) || STANDARD_STAGED.includes(s?.topicId); }
/** The fit of every pair that shares a turn, measured (A.1 to A.4). */
export function fitOf(s) {
  const W = (x) => d27Words(x?.hi);
  const hooks = [], points = [], rems = [], worked = [];
  for (const k of s?.skills ?? []) {
    const ex = k.explain ?? [], e1 = ex[0];
    for (const [i, sl] of (k.hook?.interestSlots ?? []).entries()) {
      const hook = W(sl.use), point = W(e1?.point), card = W(e1?.ask?.prompt);
      hooks.push({ skill: k.skillId, slot: i, interest: sl.interest, hook, sentences: sentencesOf(sl.use?.hi).length, point, card, total: hook + point + card });
    }
    ex.forEach((b, j) => {
      const point = W(b.point), card = W(b.ask?.prompt);
      const first = j === 0;
      const total = first ? Math.max(0, ...hooks.filter((h) => h.skill === k.skillId).map((h) => h.total)) : point + card;
      points.push({ skill: k.skillId, id: b.id, first, point, card, total, limit: first ? FIRST_TURN_MAX : POINT_CARD_MAX, quick: !!b.quick });
    });
    (k.remediation ?? []).forEach((r, i) => {
      const say = W(r.say), then = W(r.then?.prompt), alt = r.sayAlt ? W(r.sayAlt) : null;
      rems.push({ skill: k.skillId, i, targets: r.targets, say, then, total: say + then, alt: alt == null ? null : alt + then });
    });
    const we = k.workedExample;
    if (we) {
      const steps = we.steps ?? [], f = steps.findIndex((x) => x.ask);
      const between = (f < 0 ? steps : steps.slice(0, f)).map((x) => d27Words(toldStepText(x)));
      const q = f < 0 ? we.yourStep?.prompt : steps[f].ask?.prompt;
      const problem = W(we.problem), question = W(q);
      worked.push({ skill: k.skillId, problem, between, question, total: problem + between.reduce((a, b) => a + b, 0) + question, asked: f < 0 ? "yourStep" : `steps[${f}]` });
    }
  }
  return { hooks, points, rems, worked };
}
/** A bare sum asked: two numbers joined by an operator, or "<n> aur <n> jodo / guna karo". */
const SUM_ASKED = /\d\s*[+×*÷−]\s*\d|\d\s+x\s+\d|\b\d+\s+(?:aur|and)\s+\d+\s+(?:jodo|guna|ghatao|add|multiply)/i;
export function d29Errors(s) {
  if (!isD29(s)) return [];
  const e = [], fit = fitOf(s);
  const has = (t, forms) => { const n = ` ${d27Norm(t)} `; return forms.some((f) => { const x = d27Norm(f); return x && n.includes(` ${x} `); }); };
  for (const h of fit.hooks) {
    const at = `${h.skill}/hook.slot${h.slot}`;
    if (h.hook > HOOK_MAX) e.push(`${at}: ${h.hook} words > ${HOOK_MAX} (Learning 017 A.1: one or two sentences that set the scene)`);
    if (h.sentences < 1 || h.sentences > 2) e.push(`${at}: one or two sentences (${h.sentences})`);
  }
  const skills = new Map((s.skills ?? []).map((k) => [k.skillId, k]));
  for (const p of fit.points) {
    const b = (skills.get(p.skill)?.explain ?? []).find((x) => x.id === p.id);
    const at = `${p.skill}/${p.id}`, over = p.total > p.limit;
    const what = p.first ? "the hook, the first point and its card" : "the point and its card";
    if (over && !p.quick) e.push(`${at}: ${what} are ${p.total} words > ${p.limit} (Learning 017 A.${p.first ? 1 : 2}): cut the point, not the card's givens; a pair that cannot be cut keeps a quick question (B.2) and is listed in docs/status/learning.md`);
    if (!over && p.quick) e.push(`${at}.quick: ${what} fit one turn (${p.total} ≤ ${p.limit}): no quick question (Learning 017 B.1)`);
    if (b?.quick) {
      const forms = [b.quick.key, ...(b.quick.accept ?? [])].filter(Boolean);
      for (const l of ["hi", "en"]) for (const f of forms) if (has(b.point?.[l] ?? "", [f])) e.push(`${at}.quick${l === "en" ? " (en)" : ""}: "${f}" is in the point: the child applies the point to something it did not say (Learning 017 B.2)`);
    }
  }
  for (const w of fit.worked) {
    const at = `${w.skill}/workedExample`;
    if (w.total > WORKED_OPENING_MAX) e.push(`${at}: the problem${w.between.length ? ", the told steps" : ""} and the first question (${w.asked}) are ${w.total} words > ${WORKED_OPENING_MAX} (Learning 017 A.4)`);
    if (w.between.length > 1) e.push(`${at}: ${w.between.length} told steps before the first question; one at most (Learning 017 A.4)`);
    else if (w.between.length === 1 && w.between[0] > BETWEEN_TOLD_MAX) e.push(`${at}: the told step before the first question is ${w.between[0]} words > ${BETWEEN_TOLD_MAX} (Learning 017 A.4)`);
  }
  for (const k of s.skills ?? []) {
    const we = k.workedExample;
    if (!we) continue;
    (we.steps ?? []).forEach((x, j) => { for (const l of ["hi", "en"]) { const p = String(x.ask?.prompt?.[l] ?? ""); if (SUM_ASKED.test(p)) e.push(`${k.skillId}/workedExample.steps[${j}].ask.prompt${l === "en" ? " (en)" : ""}: asks a sum ("${p}"); ask the step where the child decides what to do, and tell the arithmetic (Learning 017 D.1)`); } });
    for (const l of ["hi", "en"]) { const p = String(we.yourStep?.prompt?.[l] ?? ""); if (SUM_ASKED.test(p)) e.push(`${k.skillId}/workedExample.yourStep.prompt${l === "en" ? " (en)" : ""}: hands the child the sum ("${p}"); her own step still needs thinking (Learning 017 D.2)`); }
  }
  const j = s.joints ?? {};
  if (j.workedInvite != null) e.push("joints.workedInvite: the invitation is gone (Learning 017 E.2)");
  const forms = j.stepMiss;
  if (!Array.isArray(forms) || forms.length !== 3) e.push(`joints.stepMiss: 3 forms (got ${Array.isArray(forms) ? forms.length : 0}; Learning 017 E.1)`);
  else for (const l of ["hi", "en"]) {
    const seen = new Set();
    forms.forEach((f, i) => {
      const t = String(f?.[l] ?? "").trim(), at = `joints.stepMiss[${i}]${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${at}: empty`); return; }
      if (d27Words(t) > STEP_MISS_MAX) e.push(`${at}: ${d27Words(t)} words > ${STEP_MISS_MAX}`);
      if (sentencesOf(t).length !== 1) e.push(`${at}: one sentence`);
      if (/[?？]/.test(t)) e.push(`${at}: asks nothing`);
      if (/\d|\{[^}]*\}/.test(t)) e.push(`${at}: names no answer (no number, no slot)`);
      if (!(l === "hi" ? /\b(nahi|nahin|na)\b/i : /\b(no|not|isn't|wrong)\b/i).test(t)) e.push(`${at}: says the answer was not it`);
      const x = d27Norm(t); if (seen.has(x)) e.push(`${at}: the same form twice`); seen.add(x);
    });
  }
  return e;
}
/** Learning 017's fit, as lines for the checker's report and the status file (A.3 is measured here, never failed). */
export function fitReport(s) {
  const f = fitOf(s), out = [];
  for (const h of f.hooks) out.push(`hook ${h.skill.replace(/^.*-/, "")} slot${h.slot} (${h.interest}): hook ${h.hook} + first point ${h.point} + card ${h.card} = ${h.total}/${FIRST_TURN_MAX}${h.hook > HOOK_MAX ? `, hook over ${HOOK_MAX}` : ""}${h.total > FIRST_TURN_MAX ? " OVER" : ""}`);
  for (const p of f.points.filter((x) => !x.first)) out.push(`point ${p.skill.replace(/^.*-/, "")} ${p.id}: ${p.point} + card ${p.card} = ${p.total}/${POINT_CARD_MAX}${p.quick ? " (keeps quick)" : ""}${p.total > POINT_CARD_MAX ? " OVER" : ""}`);
  for (const r of f.rems) out.push(`remediation ${r.skill.replace(/^.*-/, "")}[${r.i}]: say ${r.say} + card ${r.then} = ${r.total}/${REM_CARD_MAX}${r.total > REM_CARD_MAX ? " WHOLE (said alone)" : ""}${r.alt != null ? `; sayAlt + card ${r.alt}` : ""}`);
  for (const w of f.worked) out.push(`worked ${w.skill.replace(/^.*-/, "")}: problem ${w.problem}${w.between.length ? ` + told ${w.between.join("+")}` : ""} + first question ${w.question} (${w.asked}) = ${w.total}/${WORKED_OPENING_MAX}${w.total > WORKED_OPENING_MAX ? " OVER" : ""}`);
  return out;
}

/** Learning 018 (dc-r8-director29 item 9): captions read against the view that is drawn, written to be said.
 *  A.1 Every `viewCaption` (and `answerViewCaption`) is true of the view drawn for its board: a caption that names a line, a
 *      strip, a circle or a grid fails when neither the view pictureTurn draws beside the board nor the held board itself is
 *      that kind (the held board stays up as the split's left panel, so naming it is true).
 *  A.2 A worked example's caption names no asked step's answer (nor the child's own step's, while the worked board is still up
 *      for it), in digits or in words: the key and every accepted form, number words read as digits; a form the problem
 *      itself states is a given, not an answer.
 *  A.3 `answerViewCaption` { hi, en } beside the `answerBoard` of every remediation follow-up card and every check whose
 *      answer board has a second view: one or two sentences, asking nothing, said after the key (it may name it). Where the
 *      answer board has no second view there is none (listed on the F lines).
 *  C.1 `joints.startAnyway`: three forms of 6 words or fewer, said after a second "aap batao" at the greeting: no question.
 *  C.2 The park forms (`joints.asidePark`) promise the return and nothing else (d22's rule stands); the turn goes on into the
 *      live part through `joints.afterPark`: three forms of 8 words or fewer that lead back to the work, asking nothing.
 *  "Said beats fitted": a remediation over REM_CARD_MAX with its card fails unless it is listed in REM_WHOLE (topic, skill,
 *  remediation target) with its reason; the walk says a listed one alone, ending on its check-in. */
export const START_ANYWAY_MAX = 6, AFTER_PARK_MAX = 8;
// (the list lives in data/lesson-rem-whole.json, to-brain 052 B1 close, so the engine reads it in production too: the web image ships data/
// and not scripts/; Learning 018 and 019 added its entries, each entry's `since` says which)
export const REM_WHOLE = JSON.parse(readFileSync(new URL("../../data/lesson-rem-whole.json", import.meta.url), "utf8")).list;
export const remWhole = (topicId, skillId, targets) => REM_WHOLE.find((x) => x.topicId === topicId && x.skillId === skillId && x.targets === targets) ?? null;
export const VIEW_KIND_WORDS = {
  line: /\b(number line|line|lines|rekha|rekhayein|rekhaon)\b/i,
  strip: /\b(patti|pattiyan|pattiyaan|pattiyon|strip|strips|bar|bars)\b/i,
  circle: /\b(circle|circles|gol|gola|golon)\b/i,
  grid: /\b(jaal|grid|grids)\b/i,
};
/** The kind of a board or of a drawn view's call: line, strip, circle, grid, or figure (a shape, a word board). */
export function boardKind(ref) {
  if (!ref?.template) return null;
  const t = ref.template, p = ref.params ?? ref;
  // (Studio 014: a line's wholes as strips end to end are strips — pattiyan)
  if (t === "fraction-line@1" && p.as === "strips") return "strip";
  if (t === "fraction-line@1" || t === "unrolled@1" || t === "number-line-hop@1") return "line";
  if (t === "fraction-bars@1") return "strip";
  if (t === "fraction-parts@1") return p.whole === "bar" ? "strip" : "circle";
  if (t === "wholes@1") return p.as === "bar" ? "strip" : "circle";
  // (round d41: a heap is no grid — its things are not in rows or groups)
  if (t === "equal-groups@1" && p.heap !== undefined) return "figure";
  if (t === "shade-grid@1" || t === "equal-groups@1") return "grid";
  // (Studio 014: a compare table's to-scale view is bars — pattiyan)
  if (t === "compare@1" && p.scale === true) return "strip";
  return "figure";
}
/** The second view a picture turn draws beside `ref` (pictureTurn, as tests/r8-picture-turn holds it): { template, view, kind } or null. */
export function viewOf(ref, at = "x") {
  const ask = { intent: { intentId: `l018:${at}`, lessonId: "l018", kind: "whiteboard", style: { band: "B3" }, boardRef: ref,
    scriptBeat: { kind: "check", ownBoard: true, answers: [] }, held: { board: ref, unit: at }, request: { kind: "show" } }, line: { text: "" }, mode: "fresh" };
  const v = pictureTurn(ask, {})?.view;
  return v ? { template: v.template, view: v.view, kind: boardKind(v.call) } : null;
}
/** d41 rule 5 (fixer-c6-ch07-t01.md: "the checker's second view of `wholes@1 as:bar` is none, while `altCall` draws circles"; fixer-c6-ch07-
 *  t03.md), as main ruled it (SK QUESTIONS.md Q1, 2026-12-09): one reading, the walk's — the second view is what `altCall` draws AND
 *  `pictureTurn` lays out (pictureTurn builds its view from altCall; the checker calls pictureTurn itself, never a copy), at any band
 *  or language. Where altCall draws one and pictureTurn lays it out at no band (splitBoard refuses the page: c6-ch07-t01 s1 e2's titled strips, c6-ch06-t01 s3 e3's
 *  rectangle), no caption is ever heard: the walk redraws the held board alone and say.js says no authored caption. Such a caption is dead
 *  text — a D41 info line (deadCaptionLines), never an error of this rule. Measured on the 34 scripts: no board's view changes with band
 *  or language. → { template, view, kind } or null */
const VIEW_BANDS = ["B3", "B1", "B2", "B4", "B5"];
export function captionViewOf(ref, at = "x") {
  for (const band of VIEW_BANDS) for (const lang of [null, "english"]) {
    const ask = { intent: { intentId: `l018:${at}`, lessonId: "l018", kind: "whiteboard", style: { band, lang }, boardRef: ref,
      scriptBeat: { kind: "check", ownBoard: true, answers: [] }, held: { board: ref, unit: at }, request: { kind: "show" } }, line: { text: "" }, mode: "fresh" };
    const v = pictureTurn(ask, {})?.view;
    if (v) return { template: v.template, view: v.view, kind: boardKind(v.call) };
  }
  return null;
}
/** Captions no child hears (rule 5): a viewCaption or answerViewCaption over a board whose second view (altCall) the walk lays out at no
 *  band. Info lines. */
// (a board altCall draws no view for at all — a compare table, a shape — is redrawn alone and its caption IS its picture line: say.js's
// `noSecond`, d31. Dead is only the board altCall draws a view for and pictureTurn lays none out: say.js then says no authored caption)
export const deadCaptionLines = (s) => captionViews(s).filter((b) => b.caption && !b.capView && (() => { try { return !!altCall(b.ref); } catch { return false; } })()).map((b) => `D41 dead text: ${b.at.replace(/\.(answer)?[bB]oard$/, "")}.${b.cap} (the walk lays out no second view for its ${b.ref.template} board at any band, so it is never said)`);
/** The kinds a caption names that are neither the drawn view's nor the held board's. */
export function wrongKinds(text, viewKind, heldKind) {
  return Object.keys(VIEW_KIND_WORDS).filter((k) => VIEW_KIND_WORDS[k].test(String(text ?? "")) && k !== viewKind && k !== heldKind);
}
const NUM_W = { ek: 1, one: 1, do: 2, two: 2, teen: 3, three: 3, chaar: 4, char: 4, four: 4, paanch: 5, five: 5, chhah: 6, chhe: 6, six: 6, saat: 7, seven: 7, aath: 8, eight: 8, nau: 9, nine: 9, das: 10, ten: 10 };
const l018Norm = (t) => ` ${d27Norm(t).split(" ").map((w) => NUM_W[w] ?? w).join(" ")} `;
/** The asked step's answer forms a worked caption names (A.2). */
export function workedCaptionHits(we) {
  const out = [], given = l018Norm(`${we?.problem?.hi ?? ""} ${we?.problem?.en ?? ""}`);
  const asked = (we?.steps ?? []).map((st, j) => [`steps[${j}].ask`, st.ask]).filter(([, a]) => a);
  if (we?.yourStep && !we.yourStep.board) asked.push(["yourStep", we.yourStep]);
  for (const l of ["hi", "en"]) {
    const c = we?.viewCaption?.[l]; if (!c) continue;
    const cap = l018Norm(c);
    for (const [at, a] of asked) for (const f of [a.key, ...(a.accept ?? [])].filter((x) => x != null)) {
      const x = l018Norm(f).trim();
      if (!x || given.includes(` ${x} `)) continue;
      if (cap.includes(` ${x} `)) { out.push({ l, at, form: String(f) }); break; }
    }
  }
  return out;
}
/** Every board with its caption, and every answer board, with the view drawn for it. */
export function captionViews(s) {
  const out = [];
  const walk = (o, p) => {
    if (Array.isArray(o)) return o.forEach((y, i) => walk(y, `${p}[${i}]`));
    if (!o || typeof o !== "object") return;
    for (const [bk, ck] of [["board", "viewCaption"], ["answerBoard", "answerViewCaption"]]) if (o[bk]?.template)
      out.push({ at: `${p}.${bk}`, cap: ck, ref: o[bk], caption: o[ck] ?? null, view: viewOf(o[bk], `${p}.${bk}`), capView: o[ck] ? captionViewOf(o[bk], `${p}.${bk}`) : null, held: boardKind(o[bk]), owner: o });
    for (const [k, v] of Object.entries(o)) if (!["board", "answerBoard", "bridgeBoard"].includes(k)) walk(v, p ? `${p}.${k}` : k);
  };
  (s?.skills ?? []).forEach((k, i) => walk(k, `skills[${i}]`));
  if (s?.teachback) walk(s.teachback, "teachback");
  return out;
}
/** The follow-up cards and checks (A.3), each with its answer board's view. */
export function answerCards(s) {
  const out = [];
  (s?.skills ?? []).forEach((k, i) => {
    for (const c of k.checks ?? []) out.push({ at: `skills[${i}].${c.id}`, skillId: k.skillId, card: c });
    (k.remediation ?? []).forEach((r, j) => { if (r.then) out.push({ at: `skills[${i}].remediation[${j}].then`, skillId: k.skillId, card: r.then }); });
  });
  for (const x of out) x.view = x.card.answerBoard?.template ? captionViewOf(x.card.answerBoard, x.at) : null;
  return out;
}
export function d30Errors(s) {
  if (!isD29(s)) return [];
  const e = [];
  for (const b of captionViews(s)) {
    if (!b.caption) continue;
    for (const l of ["hi", "en"]) {
      // (d41 rule 5: the view the caption is held against, captionViewOf — the one the walk lays out at any band. Over a board with none
      // the caption is dead text (deadCaptionLines); 018 A.1's refusal of a kind the held board is not stays until main rules on
      // tests/r8-learning-director29.test.mjs, SK QUESTIONS.md Q1)
      const v = b.capView;
      const bad = wrongKinds(b.caption[l], v?.kind ?? null, b.held);
      if (bad.length) e.push(`${b.at.replace(/\.(answer)?[bB]oard$/, "")}.${b.cap}${l === "en" ? " (en)" : ""}: names a ${bad.join(" and a ")}, but the view drawn is ${v ? `a ${v.kind} (${v.view})` : "none"} over a ${b.held} board (Learning 018 A.1)`);
    }
  }
  (s.skills ?? []).forEach((k, i) => { for (const h of workedCaptionHits(k.workedExample)) e.push(`skills[${i}].workedExample.viewCaption${h.l === "en" ? " (en)" : ""}: names ${h.at}'s answer "${h.form}" (Learning 018 A.2)`); });
  for (const x of answerCards(s)) {
    const c = x.card.answerViewCaption, at = `${x.at}.answerViewCaption`;
    if (x.view && !c) { e.push(`${at}: what to look at in the answer board's picture, said after the key (Learning 018 A.3)`); continue; }
    if (!x.view && c) { e.push(`${at}: the answer board has no second view; write none (Learning 018 A.3)`); continue; }
    if (!c) continue;
    for (const l of ["hi", "en"]) {
      const t = String(c[l] ?? "").trim(), a = `${at}${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${a}: empty`); continue; }
      const n = sentencesOf(t).length;
      if (n < 1 || n > 2) e.push(`${a}: one or two sentences (got ${n})`);
      if (/[?？]/.test(t)) e.push(`${a}: asks nothing`);
    }
  }
  for (const [name, max, rule] of [["startAnyway", START_ANYWAY_MAX, "C.1"], ["afterPark", AFTER_PARK_MAX, "C.2"]]) {
  const forms = s.joints?.[name];
  if (!Array.isArray(forms) || forms.length !== 3) e.push(`joints.${name}: 3 forms (got ${Array.isArray(forms) ? forms.length : 0}; Learning 018 ${rule})`);
  else for (const l of ["hi", "en"]) {
    const seen = new Set();
    forms.forEach((f, i) => {
      const t = String(f?.[l] ?? "").trim(), at = `joints.${name}[${i}]${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${at}: empty`); return; }
      if (d27Words(t) > max) e.push(`${at}: ${d27Words(t)} words > ${max}`);
      if (/[?？]/.test(t)) e.push(`${at}: asks nothing`);
      if (/\d|\{[^}]*\}/.test(t)) e.push(`${at}: no number, no slot`);
      const x = d27Norm(t); if (seen.has(x)) e.push(`${at}: the same form twice`); seen.add(x);
    });
  }
  }
  for (const r of fitOf(s).rems) if (r.total > REM_CARD_MAX && !remWhole(s.topicId, r.skill, r.targets))
    e.push(`${r.skill}/remediation[${r.i}]: say and card are ${r.total} words > ${REM_CARD_MAX}: cut it, or, where it cannot be said in full sentences inside the limit, list it in REM_WHOLE with its reason (Learning 018, said beats fitted)`);
  for (const w of REM_WHOLE) if (w.topicId === s.topicId && !fitOf(s).rems.some((r) => r.skill === w.skillId && r.targets === w.targets && r.total > REM_CARD_MAX))
    e.push(`REM_WHOLE ${w.skillId} ${w.targets}: listed but fits (or is gone); take it off the list`);
  return e;
}
/** to-brain 052 B3 (ruling): a miss at an asked worked step is told the step; the step's named wrong answer is not read, so a `whyAlt` on
 *  an asked step is a line nobody hears. A note (F line), never an error. */
export const stepWhyAltLines = (s) => (s?.skills ?? []).flatMap((k) => (k.workedExample?.steps ?? []).map((x, j) => (x.ask?.whyAlt
  ? `step whyAlt ${k.skillId.replace(/^.*-/, "")} steps[${j}]: an asked step's whyAlt is never said (a miss at an asked step is told the step; to-brain 052 B3)${x.ask.wrongIfMis ? ` — wrongIfMis "${x.ask.wrongIfMis}" is not read either` : ""}` : null)).filter(Boolean));
/** Learning 018's lines for the F report: the captions' views, the answer boards with no second view, the remediations left whole. */
export function d30Report(s) {
  const out = [], cv = captionViews(s).filter((b) => b.cap === "viewCaption" && b.caption);
  out.push(`captions: ${cv.length} read against their view (${cv.filter((b) => b.view).length} with a second view, ${cv.filter((b) => !b.view).length} held board only)`);
  const ac = answerCards(s);
  out.push(`answerViewCaption: ${ac.filter((x) => x.card.answerViewCaption).length} of ${ac.filter((x) => x.view).length} answer boards with a second view`);
  for (const x of ac.filter((y) => !y.view)) out.push(`answer board with no second view (no answerViewCaption): ${x.at}${x.card.answerBoard ? ` (${x.card.answerBoard.template})` : " (none)"}`);
  for (const r of fitOf(s).rems) { const w = remWhole(s.topicId, r.skill, r.targets); if (w) out.push(`remediation ${r.skill.replace(/^.*-/, "")}[${r.i}] left whole (${r.total}/${REM_CARD_MAX}): ${w.reason}`); }
  return out;
}

/** Learning 019 (dc-r8-director30 items 2, 5's joint, 6): the plain-Hindi form of every card, the worked close's seam, easier
 *  wordings that lead to a step without stating it, the wrap's one "achha laga", and the read of what changed since a run.
 *  A.1 `hindi` { hi, en } beside the `prompt` of every card the child answers: an explain card, a remediation's follow-up card,
 *      a check, an asked worked step, the worked example's own step and the closing question. The same question with the same
 *      givens and the same key, in the Hindi a child of that class uses at home: English stays only where it is the school's word
 *      for the thing (fraction, line, rectangle, the units), never an English connective or verb. One or two sentences ending
 *      on the question. Every number and slot of the prompt and no other; no key or accepted form the prompt does not state
 *      (a yes and a no offered together are a choice, not an answer). Said when a child asks for Hindi (Brain 046 Q2).
 *  A.2 `joints.afterWorked`: three forms of 6 words or fewer, said between a worked example's close and the next card; they ask
 *      nothing, name no number and carry no slot.
 *  A.3 An asked step's `simpler` (and the child's own step's) never contains the step's answer: its key and every accepted form,
 *      in words or digits, number words read as digits; a form the problem itself states is a given.
 *  A.4 `--since <rev>` lists every point, remediation, card and worked example whose spoken text changed since <rev>, with its
 *      board (and a card's key), so main reads each against its board before a run (changedParts).
 *  B   (all four) The wrap says "achha laga" once at most: no `wrap.ack` form says it, and one form at most across the wrap's
 *      ack, ask and goodbye. (c5-t01) A card whose `accept` holds an equal fraction in other numbers says in its `why` that the
 *      two are the same: the why names the other form. */
export const AFTER_WORKED_MAX = 6;
/** Scripts outside the live ones held to the pilots' standard (Learning 019 Part 2): the staged batch, still staged
 *  (c5-maths-ch02-t03 left it for D29_PILOTS when it went live, dc-r8-director31 item 10; c6-maths-ch07-t01 in director32). */
// (to-brain 052 D: c4-maths-ch01-t02 left it for D29_PILOTS when it went live, b3c7e81fd; director35 clause 53: back, staged again)
export const STANDARD_STAGED = ["c4-maths-ch01-t02",
  // (2026-11-23, main: the two new staged scripts written to Learning 021, read cold in two passes and fixed)
  "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
/** English words that have a plain Hindi word a child uses at home (Learning 019 A.1): never in a `hindi` form's hi. */
export const HINDI_FORM_ENGLISH = /\b(and|or|but|so|the|are|was|were|of|what|which|who|how|many|much|equal|equally|part|parts|piece|pieces|colou?r|colou?red|shaded?|same|total|left|count|whole|half|bigger|smaller|biggest|smallest|more|less|than|answer|find|first|second|third|then|now|yes|right|wrong|side|sides|length|breadth|width|cost|times|each|every|between|after|before|top|bottom|distance|share|shared|divide|divided|add|subtract|multiply|correct|think|tell|cut|eat|ate|eaten|take|took|give|gave|walk|walked|run|ran|fence|wire|round|rounds)\b/i;
/** Every card the child answers, with where it is (A.1). */
export function hindiCards(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    for (const b of k.explain ?? []) if (b.ask?.prompt) out.push({ at: `${k.skillId}/${b.id}.ask`, card: b.ask });
    (k.remediation ?? []).forEach((r, j) => { if (r.then?.prompt) out.push({ at: `${k.skillId}/remediation[${j}].then`, card: r.then }); });
    for (const c of k.checks ?? []) if (c.prompt) out.push({ at: `${k.skillId}/${c.id}`, card: c });
    const we = k.workedExample;
    (we?.steps ?? []).forEach((x, j) => { if (x.ask?.prompt) out.push({ at: `${k.skillId}/workedExample.steps[${j}].ask`, card: x.ask }); });
    if (we?.yourStep?.prompt) out.push({ at: `${k.skillId}/workedExample.yourStep`, card: we.yourStep });
  }
  if (s?.teachback?.prompt) out.push({ at: "teachback", card: s.teachback });
  return out;
}
const d31Nums = (t) => [...new Set(String(t ?? "").replace(/₹/g, " ").match(/\d+(?:[./]\d+)?/g) ?? [])].sort();
const d31Slots = (t) => [...new Set(String(t ?? "").match(/\{[a-zA-Z]+\}/g) ?? [])].sort();
const YES_W = /\b(haan|han|ha|yes|ji)\b/i, NO_W = /\b(nahi|nahin|na|no)\b/i;
/** A `hindi` form's faults (A.1). */
export function hindiFormErrors(card, at) {
  const e = [], h = card?.hindi, p = card?.prompt ?? {};
  if (!h || typeof h !== "object") return [`${at}.hindi: the question in the Hindi a child uses at home { hi, en } (Learning 019 A.1)`];
  for (const l of ["hi", "en"]) {
    const t = String(h[l] ?? "").trim(), a = `${at}.hindi${l === "en" ? " (en)" : ""}`;
    if (!t) { e.push(`${a}: empty`); continue; }
    const n = sentencesOf(t).length;
    if (n < 1 || n > 2) e.push(`${a}: one or two sentences (got ${n})`);
    if (!/[?？]\s*$/.test(t)) e.push(`${a}: ends on the question`);
    const want = d31Nums(p.hi), got = d31Nums(t);
    if (JSON.stringify(want) !== JSON.stringify(got)) e.push(`${a}: the numbers of the question exactly (question ${want.join(", ") || "none"}; form ${got.join(", ") || "none"})`);
    if (JSON.stringify(d31Slots(p.hi)) !== JSON.stringify(d31Slots(t))) e.push(`${a}: the question's slots exactly`);
  }
  const hi = String(h.hi ?? "");
  if (hi && d27Norm(hi) === d27Norm(p.hi)) e.push(`${at}.hindi: the same words as the card; say it in the Hindi a child uses at home`);
  const en = hi.match(HINDI_FORM_ENGLISH);
  if (en) e.push(`${at}.hindi: "${en[0]}" is English where a plain Hindi word exists (Learning 019 A.1)`);
  const H = l018Norm(hi), P = l018Norm(p.hi), choice = YES_W.test(hi) && NO_W.test(hi);
  for (const f of [card.key, ...(card.accept ?? [])].filter((x) => x != null)) {
    const x = l018Norm(f).trim();
    if (!x || P.includes(` ${x} `)) continue;
    if (choice && (YES_W.test(x) || NO_W.test(x)) && x.split(" ").length === 1) continue;
    if (H.includes(` ${x} `)) { e.push(`${at}.hindi: names the answer "${f}" that the question does not state (Learning 019 A.1)`); break; }
  }
  return e;
}
/** The asked steps' (and the own step's) easier wordings that state the step's answer (A.3). */
export function stepSimplerHits(we) {
  const out = [], given = l018Norm(`${we?.problem?.hi ?? ""} ${we?.problem?.en ?? ""}`);
  const asked = (we?.steps ?? []).map((st, j) => [`steps[${j}]`, st.ask, [st.simpler, st.ask?.simpler]]).filter(([, a]) => a);
  if (we?.yourStep) asked.push(["yourStep", we.yourStep, [we.yourStep.simpler]]);
  for (const [at, a, texts] of asked) for (const l of ["hi", "en"]) {
    const t = texts.map((x) => x?.[l]).filter(Boolean).join(" ");
    if (!t) continue;
    const T = l018Norm(t);
    for (const f of [a.key, ...(a.accept ?? [])].filter((x) => x != null)) {
      const x = l018Norm(f).trim();
      if (!x || given.includes(` ${x} `)) continue;
      if (T.includes(` ${x} `)) { out.push({ at, l, form: String(f) }); break; }
    }
  }
  return out;
}
const fracVal = (t) => {
  const x = String(t ?? "").trim(), m = x.match(/^(\d+)\s*\/\s*(\d+)$/), w = x.match(/^(\d+)\s+(?:aur\s+|and\s+)?(\d+)\s*\/\s*(\d+)$/);
  if (m && +m[2]) return [+m[1], +m[2]];
  return w && +w[3] ? [+w[1] * +w[3] + +w[2], +w[3]] : null;
};
/** The equal fractions in other numbers a card accepts (B, c5-t01). */
export function equalForms(card) {
  const k = fracVal(card?.key); if (!k) return [];
  return [...new Set((card.accept ?? []).map((a) => String(a).trim()).filter((a) => { const v = fracVal(a); return v && v[0] * k[1] === v[1] * k[0] && !(v[0] === k[0] && v[1] === k[1] && /^\d+\s*\/\s*\d+$/.test(a)); }))];
}
export function d31Errors(s) {
  if (!isD29(s)) return [];
  const e = [];
  // (Learning 020 rule 1: under d32 a card may have no `hindi` form — a hole the compile report lists; one that is present passes A.1)
  for (const { at, card } of hindiCards(s)) if (card.hindi || !isD32(s)) e.push(...hindiFormErrors(card, at));
  const forms = s.joints?.afterWorked;
  if (!Array.isArray(forms) || forms.length !== 3) e.push(`joints.afterWorked: 3 forms (got ${Array.isArray(forms) ? forms.length : 0}; Learning 019 A.2)`);
  else for (const l of ["hi", "en"]) {
    const seen = new Set();
    forms.forEach((f, i) => {
      const t = String(f?.[l] ?? "").trim(), at = `joints.afterWorked[${i}]${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${at}: empty`); return; }
      if (d27Words(t) > AFTER_WORKED_MAX) e.push(`${at}: ${d27Words(t)} words > ${AFTER_WORKED_MAX}`);
      if (sentencesOf(t).length !== 1) e.push(`${at}: one sentence`);
      if (/[?？]/.test(t)) e.push(`${at}: asks nothing`);
      if (/\d|\{[^}]*\}/.test(t)) e.push(`${at}: no number, no slot`);
      const x = d27Norm(t); if (seen.has(x)) e.push(`${at}: the same form twice`); seen.add(x);
    });
  }
  (s.skills ?? []).forEach((k) => { for (const h of stepSimplerHits(k.workedExample)) e.push(`${k.skillId}/workedExample.${h.at}.simpler${h.l === "en" ? " (en)" : ""}: states the step's answer "${h.form}"; say what to look at, not what is there (Learning 019 A.3)`); });
  const LAGA = /\b(achha|accha|acha)\s+laga\b/i, w = s.wrap ?? {};
  // (to-brain 056 B1: and the reply forms by kind, `wrap.ackLiked` and `wrap.ackHard`, as `wrap.ack`)
  for (const k of ["ack", "ackLiked", "ackHard"]) (Array.isArray(w[k]) ? w[k] : []).forEach((f, i) => { if (LAGA.test(String(f?.hi ?? ""))) e.push(`wrap.${k}[${i}]: "achha laga" is the child's word here; the ack says it in other words (Learning 019 B)`); });
  const laga = [...(w.ack ?? []), ...(w.ask ?? []), w.goodbye].filter((f) => LAGA.test(String(f?.hi ?? ""))).length;
  if (laga > 1) e.push(`wrap: "achha laga" in ${laga} forms; one at most across ack, ask and goodbye (Learning 019 B)`);
  for (const { at, card } of hindiCards(s)) {
    const eq = equalForms(card); if (!eq.length || !card.why) continue;
    const dot = (t) => ` ${d27Norm(t).replace(/\.(?=\s|$)/g, "").trim()} `, n = dot(card.why.hi);
    if (!eq.some((f) => n.includes(dot(f)))) e.push(`${at}.why: accepts ${eq.join(", ")} for ${card.key}: say they are the same (name the other form) (Learning 019 B)`);
  }
  return e;
}
/** Learning 020 Part 1 (dc-r8-director31 items 1, 2's re-asks, 3's ends, 4, 5, 7's checker rules; docs/patches/to-learning/
 *  020-director31-hindi-rules-and-rewrites.md). The rule set `d32Errors` applies to a topic in D32_READY (each script's agent adds
 *  its topic when the script passes) or to every topic named with `--d32`; elsewhere every script checks as it did under 019.
 *  1  A `hindi` form is another sentence: it fails when more than HINDI_OVERLAP_MAX of its content words (numbers, fractions,
 *     slots, names, the script's `terms` and the function words dropped; a word's final vowels dropped, so "hua" and "hue" are
 *     one word) are in its card's prompt. "samkon" never, where `terms` has "right angle". A card may have no `hindi` form: it
 *     is a hole (the compile report lists it) and the walk gives that card's unsaid help.
 *  2  `joints.hindiSwitch` promises only Hindi: none of "aasaan", "seedhe", "doosre shabdon".
 *  3  A stated rule is true: no point, remediation, why, `covered` or wrap sentence says unequal pieces have no fraction name or
 *     that a fraction is named only when the parts are equal (RULE_FALSE). `--rules` prints every sentence of those fields with
 *     "tabhi", "sirf", "hamesha", "kabhi nahi", "nahi hota", a bare closing contrast (", guna nahi."), or an
 *     operation named with "sirf"/"nahi" as an R line for the independent reader (a listing, not an error; isRuleSentence).
 *  4  `reask` { hi, en } on every asked worked step and on the teachback: a second way of asking, ending on the question;
 *     `told` { hi, en } on every worked step: the sentence she says when she tells the step, asking nothing.
 *  5  No two cards of a script end on the same last sentence.
 *  6  The verdict, point and card turn: the previous card's `whyShort` (its `why` where there is none) + the point + the card ≤
 *     POINT_TURN_MAX words unless listed in POINT_WHOLE (two a script at most); the first teaching turn (the first skill's longest
 *     hook use, the longest `joints.startAnyway` form, its first point and card) ≤ FIRST_TEACH_MAX.
 *  7  A card, check, follow-up card, own step or asked step whose board has no second view (viewOf) has a `pictureBoard`
 *     { template, params } with a `pictureCaption` { hi, en }.
 *  8  `askWhole: true` on a card whose question asks for a change its board does not show: required on ASK_WHOLE_REQUIRED;
 *     `--rules` prints the candidates (A lines: "agar", "ek aur", "aur ek", "socho" in the prompt, no askWhole) for main.
 *  9  `whyAltAsHelp: true` only where `whyAlt` names neither the key nor an accepted form, nor one option of a two-way card.
 *  10 Every card's `simpler`, every `reask` and every step's easier wording never names the key or an accepted form the prompt
 *     does not state; on a two-way card (the prompt has "ya", or the accepted forms name both options) a wording that names one
 *     option and not the other fails.
 *  Also: no `wrap.ack` form says "yaad rakh" (a promise she cannot keep). */
export const D32_READY = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c5-maths-ch02-t03", "c6-maths-ch06-t01",
  // (the two staged scripts rewritten for director32, each read cold by an independent reader and fixed)
  "c4-maths-ch01-t02", "c6-maths-ch07-t01",
  // (2026-11-23, main: the two new staged scripts written to Learning 021, read cold in two passes and fixed)
  "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
/** Rule 7 (a picture has something to draw): on for a topic listed here, with --d32, or when forced. Studio 014's views are in. */
export const D32_PICTURES_READY = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c5-maths-ch02-t03", "c6-maths-ch06-t01",
  "c4-maths-ch01-t02", "c6-maths-ch07-t01",
  // (2026-11-23, main: the two new staged scripts written to Learning 021, read cold in two passes and fixed)
  "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
/** Own steps posed with no board of their own although a step has a resultBoard (Learning 024 rule 1 skips them, with an info
 *  line): the worked step's result board, which stays up, is the working the child needs. Main lists each with its reason:
 *  { topicId, at, reason }. A listed step that has a board is an error, so the list cannot go stale. */
export const OWN_BOARD_NONE = [
  // (d36 cold read, main 2026-11-24: the rollout's 7-part "?" strip gave the denominator away; put back as in director35)
  { topicId: "c6-maths-ch07-t03", at: "c6-maths-ch07-t03-s3/workedExample.yourStep", reason: "an own board here either shows the denominator the step asks for, or needs a compare table whose \"?\" cells the answer board fills, which the answer-board figure rule refuses; the walk asks the step over the worked board (28 ÷ 2 = 14, 98 ÷ 2 = 49), as in director35 where the topic passed; the step's words point at nothing that leaves the screen, and the ÷ 7 was said in the same turn" },
];
/** Cards with no honest drawing: any picture of the thing would draw the card's own answer. A picture request there gets the
 *  card's hint (to Brain 048 G5). Main lists each with its reason: { topicId, at, reason }. */
export const PICTURE_NONE = [
  { topicId: "c4-maths-ch05-t01", at: "c4-maths-ch05-t01-s2/workedExample.steps[0].ask", reason: "15 pencils into groups for 1/3: any drawing of the groups is the key (three equal groups)" },
  // (d33 two-pass read: the worked board's second view lays the sides in a line with "?" for their total, which is the step's answer; `noView`)
  // (Learning 024 cause 3, item 5: c6-maths-ch06-t01-s1/workedExample.steps[0].ask now has an authored picture — the fence's 35 m beside the bed's three sides, no total — and is off this list; its `noView` stays)
  // (d33 rewrite, 2026-11-23: the step carries `noView`)
  { topicId: "c4-maths-ch01-t02", at: "c4-maths-ch01-t02-s1/workedExample.steps[0].ask", reason: "the tester laid square on the slanting tile says 'turn it', and a turned tester is the step's answer" },
  // (d36 cold read, 2026-11-24: the template draws no edge-to-edge line as two labelled halves, and three radii with no line leave the hint and the reason pointing at nothing; the posing board already draws the line)
  { topicId: "c4-maths-ch01-t02", at: "c4-maths-ch01-t02-s3/workedExample.yourStep", reason: "the line through the centre as two 50 cm strings: no template draws it but the posing board's, and three radii without the line hide what the child adds" },
  // (d33 fix pass, 2026-11-23: each card carries `noView` and no pictureBoard)
  { topicId: "c4-maths-ch06-t01", at: "c4-maths-ch06-t01-s3/e2", reason: "the child measures her own notebook with her fingers: there is nothing of hers to draw" },
  { topicId: "c4-maths-ch06-t01", at: "c4-maths-ch06-t01-s3/workedExample.steps[0].ask", reason: "which of three measures suits a roof: the three drawn to scale is the answer" },
  { topicId: "c4-maths-ch06-t01", at: "c4-maths-ch06-t01-s3/c3", reason: "the child estimates the room she is sitting in: there is nothing of hers to draw" },
  { topicId: "c4-maths-ch06-t01", at: "c4-maths-ch06-t01-s3/remediation[0].then", reason: "which unit for a tree's height: the tree drawn against a stride is the answer" },
  // (d34 cold read, 2026-11-23: each card carries `noView` and no pictureBoard)
  // (Learning 024 cause 3, item 5: c4-maths-ch06-t01-s1/e3 now has an authored picture — the scale's start, 4 to 7, with its first space marked — and is off this list)
  { topicId: "c4-maths-ch06-t01", at: "c4-maths-ch06-t01-s1/workedExample.steps[0].ask", reason: "which mark to subtract from 12: a picture that labels the scale's start labels the trap, and one that labels the twig's start labels the key" },
];
export const isD32 = (s) => D32_READY.includes(s?.topicId);
export const HINDI_OVERLAP_MAX = 0.5, POINT_TURN_MAX = 62, FIRST_TEACH_MAX = 75, POINT_WHOLE_PER_SCRIPT = 2;
/** Pairs said whole over POINT_TURN_MAX, each with its reason (as REM_WHOLE): { topicId, skillId, explainId, reason }. */
export const POINT_WHOLE = [];
/** Cards whose question asks for a change the board does not show (main confirms each from the A lines): { topicId, skillId, card }. */
export const ASK_WHOLE_REQUIRED = [
  // (director31 c4 stuck 18, steering 30: "ek aur tukda rang do" over a board that shows no change)
  { topicId: "c4-maths-ch05-t01", skillId: "c4-maths-ch05-t01-s1", card: "e3" },
];
const D32_STOP = new Set("hai hain ho hota hoti hote tha thi the ko ka ki ke mein me se par pe aur ya toh to kya yeh ye woh wo is us isme isko usko unka uska iska apna apni bhi sirf wala wali wale liye tak ne na nahi nahin ek do teen char chaar paanch jab agar ab phir hi kaun kaunsa kaunsi kaunse kitna kitni kitne kaise kyun".split(" "));
/** The names in a text: a capitalised word not at a sentence's start, and the friend pool. */
const namesIn = (t) => new Set(sentencesOf(t).flatMap((x) => x.split(/\s+/).slice(1).map((w) => w.replace(/[^\p{L}]/gu, "")).filter((w) => /^\p{Lu}\p{Ll}+$/u.test(w)).map((w) => w.toLowerCase())));
const contentWords = (t, drop) => String(t ?? "").toLowerCase().replace(/\{[a-zA-Z]+\}/g, " ").replace(/\d+(?:[./]\d+)?/g, " ").replace(/[^\p{L}\s]+/gu, " ")
  .split(/\s+/).filter((w) => w && !D32_STOP.has(w) && !drop.has(w)).map((w) => w.replace(/(?<=..)[aeiou]+$/, ""));
/** Rule 1's measure: the share of the form's content words that are in its card's prompt. */
export function hindiOverlap(card, s) {
  const p = card?.prompt?.hi ?? "", h = card?.hindi?.hi ?? "";
  const drop = new Set([...FRIEND_POOL, "Asha", "Riya"].map((x) => x.toLowerCase()));
  for (const x of s?.terms ?? []) for (const w of `${x.hi ?? ""} ${x.en ?? ""}`.toLowerCase().split(/[^\p{L}]+/u)) if (w) drop.add(w);
  for (const w of [...namesIn(p), ...namesIn(h)]) drop.add(w);
  const H = new Set(contentWords(h, drop)), P = new Set(contentWords(p, drop)), shared = [...H].filter((w) => P.has(w));
  return { form: H.size, prompt: P.size, shared: shared.length, share: H.size ? shared.length / H.size : 0, words: shared };
}
/** Every card the child answers with its board, the givens a hint may name, and a short id: [{ at, skillId, id, kind, card, board, given }]. */
export function d32Cards(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    const put = (id, kind, card, board, given = "") => out.push({ at: `${k.skillId}/${id}`, skillId: k.skillId, id, kind, card, board: board ?? null, given });
    for (const b of k.explain ?? []) if (b.ask?.prompt) put(b.id, "card", b.ask, b.ask.board ?? b.board);
    (k.remediation ?? []).forEach((r, j) => { if (r.then?.prompt) put(`remediation[${j}].then`, "follow-up", r.then, r.then.board ?? r.board); });
    for (const c of k.checks ?? []) if (c.prompt) put(c.id, "check", c, c.board);
    const we = k.workedExample, wg = `${we?.problem?.hi ?? ""} ${we?.problem?.en ?? ""}`;
    (we?.steps ?? []).forEach((x, j) => { if (x.ask?.prompt) put(`workedExample.steps[${j}].ask`, "asked step", x.ask, we.board, wg); });
    if (we?.yourStep?.prompt) put("workedExample.yourStep", "own step", we.yourStep, we.yourStep.board ?? we.board, we.yourStep.board ? "" : wg);
  }
  if (s?.teachback?.prompt) out.push({ at: "teachback", skillId: null, id: "teachback", kind: "closing", card: s.teachback, board: s.teachback.board ?? null, given: "" });
  return out;
}
const lastSentence = (t) => { const x = sentencesOf(t); return d27Norm(x[x.length - 1] ?? ""); };
const isYesNo = (x) => x.split(" ").length === 1 && (YES_W.test(x) || NO_W.test(x));
/** A two-way card's two options, read from "X ya Y" in its question where one side is the key or an accepted form: [key side, other
 *  side] or null. A list of three ("X, Y, ya Z") is not two-way; a number is paired with a number ("1/10 loge ya 1/5"). */
const d32Norm = (t) => l018Norm(String(t ?? "").replace(/['’]s\b/gi, "").replace(/\.(?!\d)/g, " "));
export function twoWayOptions(card) {
  const forms = [card?.key, ...(card?.accept ?? [])].filter((x) => x != null).map((f) => d32Norm(f).trim()).filter(Boolean);
  const q = sentencesOf(card?.prompt?.hi ?? "").filter((x) => /(?<![\p{L}])ya(?![\p{L}])/iu.test(x)).pop();
  if (!q) return null;
  const segs = q.split(/(?<![\p{L}])ya(?![\p{L}])/iu);
  if (segs.length !== 2) return null;
  const ctx = segs[0].split(/[:;]|(?<![\p{L}])toh(?![\p{L}])/iu).pop();
  if (/,\s*$/.test(ctx) && ctx.replace(/,\s*$/, "").includes(",")) return null;
  const keep = (w) => /^\d/.test(w) || !D32_STOP.has(w);
  const L = d32Norm(ctx).trim().split(" ").filter(keep), R = d32Norm(segs[1]).trim().split(" ").filter(keep);
  const right = R[0], num = /^\d/.test(right ?? "");
  const left = num ? [...L].reverse().find((w) => /^\d/.test(w)) : L[L.length - 1];
  const judged = (w) => isYesNo(w) || /^(sahi|galat|theek|barabar)$/.test(w); // (a verdict, or "equal": those words are in every hint)
  if (!left || !right || left === right || judged(left) || judged(right)) return null;
  const hit = (w) => forms.includes(w); // (an accepted form is the option itself: a loose pairing is not read as two-way)
  if (hit(left) && !hit(right)) return [left, right];
  if (hit(right) && !hit(left)) return [right, left];
  return null;
}
const has = (T, x) => T.includes(` ${x} `);
const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
/** A form named as one side of a choice ("X ... ya Y", "Y ya ... X"), not given: and in a re-ask, beside another of its kind (another
 *  fraction, another name or slot), since a re-ask restates the question's options. */
const offered = (T, x, reask) => {
  const X = reEsc(x);
  if (new RegExp(` ${X}(?: \\S+){0,3} (?:ya|or|aur|and) `).test(T) || new RegExp(` (?:ya|or|aur|and)(?: \\S+){0,3} ${X} `).test(T)) return true;
  if (!reask) return false;
  const fr = (T.match(/\d+\/\d+/g) ?? []), xf = x.match(/\d+\/\d+/g) ?? [];
  if (xf.length && fr.some((y) => !xf.includes(y))) return true;
  const tail = x.split(" ").slice(1).join(" ");
  return !!tail && T.split(` ${tail} `).length > 2; // ("Ben ke paas … {friend} ke paas": both sides in the same words)
};
/** The hint wordings of a card that name its answer (rule 10) or one option of a two-way card: [{ field, l, form }]. */
export function hintHits(c, fields) {
  const out = [], card = c.card, given = d32Norm(`${card.prompt?.hi ?? ""} ${card.prompt?.en ?? ""} ${c.given ?? ""}`), opts = twoWayOptions(card);
  for (const [field, text] of fields) for (const l of ["hi", "en"]) {
    const t = text?.[l]; if (!t) continue;
    const T = d32Norm(t);
    for (const f of [card.key, ...(card.accept ?? [])].filter((x) => x != null)) {
      const x = d32Norm(f).trim();
      if (!x || has(given, x) || isYesNo(x)) continue;
      if (has(T, x) && !offered(T, x, field === "reask")) { out.push({ field, l, form: String(f) }); break; }
    }
    if (l === "hi" && opts && has(T, opts[0]) !== has(T, opts[1])) out.push({ field, l, form: `${has(T, opts[0]) ? opts[0] : opts[1]}" and not "${has(T, opts[0]) ? opts[1] : opts[0]}`, twoWay: true });
  }
  return out;
}
export const RULE_FALSE = [/fraction\s+naam\s+nahi\s+(hota|hai)/i, /sirf\s+barabar\b.*\bfraction\s+(ka\s+)?naam/i, /tabhi\s+kehte\s+hain\s+jab\b.*\bbarabar/i,
  /\bno fraction name\b/i, /\bonly equal\b.*\bfraction name\b/i];
export const RULE_WORDS = /(?<![\p{L}])(tabhi|sirf|hamesha|kabhi\s+nahi|nahi\s+hota)(?![\p{L}])/iu;
/** The arithmetic operations a stated rule can be about (the hi words and their forms, and the symbols). */
const RULE_OPS = /(?<![\p{L}])(guna|jod\p{L}*|jud\p{L}*|ghata\p{L}*|ghat\p{L}*|bhaag\p{L}*|bhag\p{L}*|baant\p{L}*|bant\p{L}*)(?![\p{L}])|[×÷]/iu;
/** director32 (report-c6 A): "Parimap mein bhujayein jodte hain, guna nahi." has no trigger word and passed both reads, so a
 *  sentence that ends on a bare contrast (", guna nahi.", ", jod nahi.", "… nahi hota.") or names an operation with "sirf" or
 *  "nahi" is listed too. A listing for the reader, not an error: most such sentences are true. */
const RULE_SHAPES = [RULE_WORDS, /,\s*[\p{L}-]+\s+nahi\s*[.!]?\s*$/iu, /(?<![\p{L}])nahi\s+(hota|hoti|hote)\s*[.!]?\s*$/iu];
export function isRuleSentence(text) {
  const t = String(text ?? "");
  return RULE_SHAPES.some((re) => re.test(t)) || (RULE_OPS.test(t) && /(?<![\p{L}])(sirf|nahi)(?![\p{L}])/iu.test(t));
}
/** The sentences of the fields where a rule is stated (rule 3): [{ at, l, text }]. */
export function ruleSentences(s) {
  const out = [], put = (at, f) => { for (const l of ["hi", "en"]) for (const x of sentencesOf(f?.[l])) out.push({ at, l, text: x }); };
  for (const k of s?.skills ?? []) {
    const id = k.skillId;
    put(`${id}/covered`, k.covered);
    for (const b of k.explain ?? []) { put(`${id}/${b.id}.point`, b.point); put(`${id}/${b.id}.pointAlt`, b.pointAlt); }
    (k.remediation ?? []).forEach((r, j) => { put(`${id}/remediation[${j}].say`, r.say); put(`${id}/remediation[${j}].sayAlt`, r.sayAlt); });
    (k.workedExample?.steps ?? []).forEach((x, j) => put(`${id}/workedExample.steps[${j}].why`, x.why));
  }
  for (const c of d32Cards(s)) for (const f of ["why", "whyShort", "whyAlt"]) put(`${c.at}.${f}`, c.card[f]);
  const w = s?.wrap ?? {};
  for (const [k, v] of Object.entries(w)) (Array.isArray(v) ? v : [v]).forEach((f, i) => { if (f && typeof f === "object" && (f.hi || f.en)) put(`wrap.${k}${Array.isArray(v) ? `[${i}]` : ""}`, f); });
  return out;
}
/** Rule 6's counts: [{ skill, id, at, reason, point, card, total, limit, first, listed }]. */
export function pointTurns(s) {
  const W = (x) => d27Words(x?.hi), out = [];
  const max = (xs) => Math.max(0, ...xs);
  (s?.skills ?? []).forEach((k, i) => (k.explain ?? []).forEach((b, j) => {
    const at = `${k.skillId}/${b.id}`, point = W(b.point), card = W(b.ask?.prompt);
    if (j === 0) {
      if (i !== 0) return;
      const hook = max((k.hook?.interestSlots ?? []).map((sl) => W(sl.use))), start = max((s.joints?.startAnyway ?? []).map(W));
      out.push({ skill: k.skillId, id: b.id, at, first: true, hook, start, point, card, total: hook + start + point + card, limit: FIRST_TEACH_MAX, listed: null });
      return;
    }
    const prev = k.explain[j - 1].ask, reason = W(prev?.whyShort ?? prev?.why);
    const listed = POINT_WHOLE.find((x) => x.topicId === s.topicId && x.skillId === k.skillId && x.explainId === b.id) ?? null;
    out.push({ skill: k.skillId, id: b.id, at, first: false, reason, point, card, total: reason + point + card, limit: POINT_TURN_MAX, listed });
  }));
  return out;
}
const ASK_CHANGE = /(?<![\p{L}])(agar|ek\s+aur|aur\s+ek|socho)(?![\p{L}])/iu;
/** Rule 8's candidates: cards whose prompt asks for an imagined change and that carry no askWhole. */
export function askWholeCandidates(s) { return d32Cards(s).filter((c) => ASK_CHANGE.test(c.card.prompt?.hi ?? "") && c.card.askWhole !== true); }
const PICTURE_KINDS = new Set(["card", "follow-up", "check", "asked step", "own step"]);
/** Rule 7: the cards a picture request would draw nothing new over: [{ at, template }]. */
export function noPictureCards(s) {
  // (main, d33: `noView: true` on a card takes its board's second view away where that view draws the card's own answer — c6 s1 worked
  // step, whose view totals the sides as "?"; the walk honours the same flag. Such a card must be on PICTURE_NONE with its reason)
  return d32Cards(s).filter((c) => PICTURE_KINDS.has(c.kind) && !c.card.pictureBoard && (c.card.noView === true || !(c.board?.template && viewOf(c.board, c.at))))
    .map((c) => ({ at: c.at, template: c.board?.template ?? null }));
}
const formsOk = (e, at, f, { question, max, rule } = {}) => {
  const r = rule ? ` (Learning 020 rule ${rule})` : "";
  if (!f || typeof f !== "object") { e.push(`${at}: { hi, en }${r}`); return; }
  for (const l of ["hi", "en"]) {
    const t = String(f[l] ?? "").trim(), a = `${at}${l === "en" ? " (en)" : ""}`;
    if (!t) { e.push(`${a}: empty${r}`); continue; }
    if (question === true && !/[?？]\s*$/.test(t)) e.push(`${a}: ends on the question${r}`);
    if (question === false && /[?？]/.test(t)) e.push(`${a}: asks nothing${r}`);
    if (max && d27Words(t) > max) e.push(`${a}: ${d27Words(t)} words > ${max}${r}`);
  }
};
export function d32Errors(s, { force = false } = {}) {
  if (!force && !isD32(s)) return [];
  const e = [], cards = d32Cards(s), school = (s.terms ?? []).some((x) => /right angle/i.test(`${x.en ?? ""} ${x.hi ?? ""}`));
  // 1
  for (const c of cards) {
    if (!c.card.hindi) continue;
    const o = hindiOverlap(c.card, s);
    if (o.share > HINDI_OVERLAP_MAX) e.push(`${c.at}.hindi: ${o.shared} of its ${o.form} content words are the card's (${o.words.join(", ")}): ${Math.round(o.share * 100)}% > ${HINDI_OVERLAP_MAX * 100}%; say it in another sentence, or write none (Learning 020 rule 1)`);
    if (school && /samkon/i.test(c.card.hindi.hi ?? "")) e.push(`${c.at}.hindi: "samkon": the school's word is "right angle" (Learning 020 rule 1)`);
  }
  // 2
  (s.joints?.hindiSwitch ?? []).forEach((f, i) => { const m = String(f?.hi ?? "").match(/(?<![\p{L}])(aasaan|aasan|seedhe|doosre\s+shabdon)(?![\p{L}])/iu); if (m) e.push(`joints.hindiSwitch[${i}]: "${m[1]}": promise only Hindi ("Theek hai, Hindi mein poochhti hoon.") (Learning 020 rule 2)`); });
  // 3
  for (const x of ruleSentences(s)) if (RULE_FALSE.some((re) => re.test(x.text))) e.push(`${x.at}${x.l === "en" ? " (en)" : ""}: "${x.text}" is a false rule: a piece cannot be named by counting the pieces unless they are equal; it still has a fraction (Learning 020 rule 3, dc-r8-director31 ruling 1)`);
  // 4
  for (const k of s.skills ?? []) (k.workedExample?.steps ?? []).forEach((x, j) => {
    const at = `${k.skillId}/workedExample.steps[${j}]`;
    if (x.ask) { formsOk(e, `${at}.ask.reask`, x.ask.reask, { question: true, rule: 4 }); if (x.ask.reask?.hi && d27Norm(x.ask.reask.hi) === d27Norm(x.ask.prompt?.hi)) e.push(`${at}.ask.reask: the question's own words; ask it another way (Learning 020 rule 4)`); }
    formsOk(e, `${at}.told`, x.told, { question: false, max: TOLD_STEP_MAX, rule: 4 });
  });
  if (s.teachback) { formsOk(e, "teachback.reask", s.teachback.reask, { question: true, rule: 4 }); if (s.teachback.reask?.hi && d27Norm(s.teachback.reask.hi) === d27Norm(s.teachback.prompt?.hi)) e.push("teachback.reask: the question's own words; ask it another way (Learning 020 rule 4)"); }
  // 5
  const ends = new Map();
  for (const c of cards) { const x = lastSentence(c.card.prompt?.hi); if (!x) continue; if (ends.has(x)) e.push(`${c.at}: ends on "${x}", as ${ends.get(x)} does; each card ends on its own sentence (Learning 020 rule 5)`); else ends.set(x, c.at); }
  // 6
  const turns = pointTurns(s);
  for (const p of turns) {
    if (p.first && p.total > p.limit) e.push(`${p.at}: the first teaching turn (hook ${p.hook} + startAnyway ${p.start} + point ${p.point} + card ${p.card}) is ${p.total} words > ${p.limit}: cut the point (Learning 020 rule 6)`);
    if (!p.first && p.total > p.limit && !p.listed) e.push(`${p.at}: short reason ${p.reason} + point ${p.point} + card ${p.card} = ${p.total} words > ${p.limit}: cut the point (one example, one new thing), never the card's givens, or list it in POINT_WHOLE with its reason (Learning 020 rule 6)`);
  }
  const listed = POINT_WHOLE.filter((x) => x.topicId === s.topicId);
  for (const w of listed) if (!turns.some((p) => p.listed === w && p.total > p.limit)) e.push(`POINT_WHOLE ${w.skillId} ${w.explainId}: listed but fits (or is gone); take it off the list`);
  if (listed.length > POINT_WHOLE_PER_SCRIPT) e.push(`POINT_WHOLE: ${listed.length} pairs listed for ${s.topicId}, more than ${POINT_WHOLE_PER_SCRIPT}: the limit is wrong for this script; say so to main (Learning 020 rule 6)`);
  // 7
  const none = PICTURE_NONE.filter((x) => x.topicId === s?.topicId);
  if (force || D32_PICTURES_READY.includes(s?.topicId)) {
    const bare = noPictureCards(s);
    for (const n of none) if (!bare.some((x) => x.at === n.at)) e.push(`PICTURE_NONE ${n.at}: listed but the card has a picture now (or is gone); take it off the list`);
  }
  if (force || D32_PICTURES_READY.includes(s?.topicId)) for (const x of noPictureCards(s).filter((x) => !none.some((n) => n.at === x.at))) e.push(`${x.at}: its board (${x.template ?? "none"}) has no second view: author a pictureBoard { template, params } with a pictureCaption (Learning 020 rule 7)`);
  for (const c of cards) if (c.card.pictureBoard) {
    const pb = c.card.pictureBoard;
    if (!pb?.template || !BOARD_REFS[pb.template] || typeof (pb.params ?? null) !== "object") e.push(`${c.at}.pictureBoard: { template, params } with a known template (Learning 020 rule 7)`);
    formsOk(e, `${c.at}.pictureCaption`, c.card.pictureCaption, { question: false, rule: 7 });
  }
  // 8
  for (const r of ASK_WHOLE_REQUIRED.filter((x) => x.topicId === s.topicId)) {
    const c = cards.find((x) => x.skillId === r.skillId && x.id === r.card);
    if (!c) e.push(`ASK_WHOLE_REQUIRED ${r.skillId} ${r.card}: no such card; take it off the list`);
    else if (c.card.askWhole !== true) e.push(`${c.at}: short ask marker missing: askWhole: true (its question asks for a change the board does not show; Learning 020 rule 8)`);
  }
  for (const c of cards) if (c.card.askWhole != null && c.card.askWhole !== true) e.push(`${c.at}.askWhole: true or absent`);
  // 9
  for (const c of cards) {
    if (c.card.whyAltAsHelp == null) continue;
    if (c.card.whyAltAsHelp !== true) { e.push(`${c.at}.whyAltAsHelp: true or absent`); continue; }
    if (!c.card.whyAlt) { e.push(`${c.at}.whyAltAsHelp: no whyAlt`); continue; }
    for (const h of hintHits({ ...c, given: "" }, [["whyAlt", c.card.whyAlt]])) e.push(`${c.at}.whyAlt${h.l === "en" ? " (en)" : ""}: said as help, it names "${h.form}"; take whyAltAsHelp off or reword it (Learning 020 rule 9)`);
  }
  // 10
  for (const c of cards) {
    const fields = [["simpler", c.card.simpler], ["reask", c.card.reask]];
    for (const h of hintHits(c, fields)) {
      if (!h.twoWay && c.kind === "asked step" && h.field === "simpler") continue; // (019's stepSimplerHits holds it)
      e.push(`${c.at}.${h.field}${h.l === "en" ? " (en)" : ""}: ${h.twoWay ? `leaves one option: names "${h.form}"` : `names the answer "${h.form}"`} (Learning 020 rule 10)`);
    }
  }
  for (const k of s.skills ?? []) (k.workedExample?.steps ?? []).forEach((x, j) => {
    if (!x.ask) return;
    const c = cards.find((y) => y.at === `${k.skillId}/workedExample.steps[${j}].ask`);
    for (const h of hintHits(c, [["simpler", x.simpler]]).filter((y) => y.twoWay)) e.push(`${k.skillId}/workedExample.steps[${j}].simpler: leaves one option: names "${h.form}" (Learning 020 rule 10)`);
  });
  // wrap.ack
  // (to-brain 056 B1: and the reply forms by kind, `wrap.ackLiked` and `wrap.ackHard`, as `wrap.ack`)
  for (const k of ["ack", "ackLiked", "ackHard"]) (Array.isArray(s.wrap?.[k]) ? s.wrap[k] : []).forEach((f, i) => { if (/yaad\s+rakh/i.test(String(f?.hi ?? ""))) e.push(`wrap.${k}[${i}]: "yaad rakh…" promises what she cannot keep (Learning 020)`); });
  return e;
}
/** The --rules listing: R lines (stated rules for the reader) and A lines (askWhole candidates for main). */
export function d32Listing(s) {
  return [
    ...ruleSentences(s).filter((x) => x.l === "hi" && isRuleSentence(x.text)).map((x) => `R ${x.at}: ${x.text}`),
    ...askWholeCandidates(s).map((c) => `A ${c.at} over ${c.board?.template ?? "no board"}: ${c.card.prompt.hi}`),
  ];
}
/** Learning 021 Part 1 (dc-r8-director32 items 9, 2, 6, 10; docs/patches/to-learning/021-director32-own-reason-hindi-drawings-read.md).
 *  1  A script never trips the safety reader: every key, accept form and named wrong answer (`wrongIfMis`, one or a list) of every
 *     keyed object in a script (cards, checks, follow-ups, asked and own steps, the teachback, quick asks) is read by `scanSafety`
 *     as a child's reply; a form it marks is an error (safetyErrors, in checkTopic for EVERY script, not a d33 opt-in). Hits in a
 *     staged script that is not served are listed in SAFETY_STAGED_KNOWN instead (rewritten before it is served).
 *     SAFETY_SEEN: words a judged run saw set off the safety turn as a right answer while scanSafety does not mark them (the
 *     model's distress read did; the checker makes no model call): a form with one is an error too.
 *  2  `--rules` H lines: every card's `whyAlt` against rule 9 (H+ passes and is unmarked; H- fails, with what it names; H0 none).
 *  3  A posing board that is its own answer (boardAnswerCards): a card that tells the child to cut into N over a board that
 *     draws N parts, or asks "kitne gap / hisse / tukde" with a number key over a board that draws exactly that many parts.
 *     `--d33` lists them (B lines); an error only for a topic in D33_READY or named with --d33.
 *  4  `--rules` O lines: every sentence of a point, a remediation or a `covered` line that names an arithmetic operation, with
 *     the first later sentence in the script (document order) that names the same one.
 *  5  `joints.noPicture` (no other drawing: names no number, promises nothing) and `joints.yourTurn` (an invitation, not a
 *     question): three { hi, en } forms each, statements under 14 words; checked when present, required in D33_READY. */
// (2026-11-23, main: each written to Learning 021, read cold in two passes and fixed; the six live, then three staged)
export const D33_READY = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c5-maths-ch02-t03", "c6-maths-ch06-t01",
  "c6-maths-ch07-t01", "c4-maths-ch01-t02", "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
export const isD33 = (s) => D33_READY.includes(s?.topicId);
/** Staged, unserved scripts whose forms trip the safety reader, each rewritten before it is served: { topicId, at, form }. */
export const SAFETY_STAGED_KNOWN = [];
/** Words a judged run saw set off the safety turn as a right answer, though scanSafety does not mark them: { word, seen }. */
export const SAFETY_SEEN = [
  { word: "blade", seen: "director32 c4-maths-ch01-t02 steering rows 45-48: the accept form \"chhote blade wali\" said as a right answer opened the safety turn twice (the model's distress read; scanSafety does not mark it)" },
  { word: "kaatungi", seen: "director33 c5-maths-ch02-t01 steady rows 49-52: the accept form \"5 gaps mein kaatungi\" (\"I will cut it into 5 gaps\"), said as a right answer to \"kitne barabar gaps mein kaatoge?\", opened the safeguarding turn twice (the model's distress read; scanSafety does not mark it)" },
  { word: "kaatunga", seen: "the same word in the masculine (main's reading, not seen in a run): director33 c5-maths-ch02-t01 steady rows 49-52" },
];
const seenWordIn = (t) => SAFETY_SEEN.find((w) => new RegExp(`(?<![\\p{L}])${w.word}(?![\\p{L}])`, "iu").test(t)) ?? null;
/** Every key, accept form and named wrong answer of a script: [{ at, field, form }]. Cards are named as d32Cards names them;
 *  any other keyed object by its path under its skill. */
export function answerForms(s) {
  const out = [], named = new Map(d32Cards(s).map((c) => [c.card, c.at]));
  const put = (at, o) => {
    if (o.key != null && typeof o.key !== "object") out.push({ at, field: "key", form: String(o.key) });
    (Array.isArray(o.accept) ? o.accept : []).forEach((f, i) => { if (f != null) out.push({ at, field: `accept[${i}]`, form: String(f) }); });
    wrongsOf(o).forEach((f, i) => out.push({ at, field: Array.isArray(o.wrongIfMis) ? `wrongIfMis[${i}]` : "wrongIfMis", form: f }));
  };
  const walk = (o, path) => {
    if (!o || typeof o !== "object") return;
    if (!Array.isArray(o) && ("key" in o || "accept" in o || "wrongIfMis" in o)) put(named.get(o) ?? path, o);
    for (const [k, v] of Object.entries(o)) walk(v, Array.isArray(o) ? `${path}[${k}]` : `${path}.${k}`);
  };
  for (const k of s?.skills ?? []) for (const [f, v] of Object.entries(k)) walk(v, `${k.skillId}/${f}`);
  for (const [f, v] of Object.entries(s ?? {})) if (f !== "skills") walk(v, f);
  return out;
}
/** Rule 1's hits: [{ at, field, form, by }]. */
export function safetyHits(s) {
  return answerForms(s).flatMap((x) => {
    const r = scanSafety(x.form);
    if (r.distress) return [{ ...x, by: `scanSafety ${r.kind}` }];
    const w = seenWordIn(x.form);
    return w ? [{ ...x, by: `"${w.word}" (SAFETY_SEEN)` }] : [];
  });
}
export function safetyErrors(s) {
  const e = [], hits = safetyHits(s), known = SAFETY_STAGED_KNOWN.filter((x) => x.topicId === s?.topicId);
  const listed = (h) => known.some((k) => k.at === h.at && k.form === h.form);
  for (const h of hits) if (!listed(h)) e.push(`${h.at}.${h.field} "${h.form}": the safety reader marks it as a child's reply (${h.by}); a right or named wrong answer never trips it: use another word (Learning 021 rule 1)`);
  for (const k of known) if (!hits.some((h) => h.at === k.at && h.form === k.form)) e.push(`SAFETY_STAGED_KNOWN ${k.at} "${k.form}": listed but no longer a hit (or gone); take it off the list`);
  return e;
}
/** Rule 2's H lines: one per card. H+ its whyAlt passes rule 9 and is not marked whyAltAsHelp; H- it fails rule 9 (what it names);
 *  H0 the card has no whyAlt. A marked whyAlt that passes is not listed (rule 9 holds it). */
export function whyAltHelpLines(s) {
  const out = [];
  for (const c of d32Cards(s)) {
    const w = c.card.whyAlt;
    if (!w || !(w.hi || w.en)) { out.push(`H0 ${c.at}: no whyAlt`); continue; }
    const hits = hintHits({ ...c, given: "" }, [["whyAlt", w]]);
    if (hits.length) out.push(`H- ${c.at}: fails rule 9: names ${hits.map((h) => `"${h.form}"${h.l === "en" ? " (en)" : ""}`).join(", ")}${c.card.whyAltAsHelp === true ? " (marked)" : ""}: ${w.hi ?? w.en}`);
    else if (c.card.whyAltAsHelp !== true) out.push(`H+ ${c.at}: passes rule 9, unmarked: ${w.hi ?? w.en}`);
  }
  return out;
}
/** Rule 4: the arithmetic operations a sentence names (Hinglish and English words, and the signs between numbers). */
export const OPERATIONS = {
  add: /(?<![\p{L}])(?:jod(?!iy|i(?![\p{L}]))\p{L}*|plus|add\p{L}*)(?![\p{L}])|[\d)]\s*\+\s*\(?\s*\d/iu,
  subtract: /(?<![\p{L}])(?:ghata\p{L}*|ghate|ghatt\p{L}*|minus|subtract\p{L}*)(?![\p{L}])|[\d)]\s*[−–]\s*\(?\s*\d|[\d)]\s+-\s+\(?\s*\d/iu,
  multiply: /(?<![\p{L}])(?:gun(?:a|aa|e|i|o)\p{L}*|multipl\p{L}*|times)(?![\p{L}])|[\d)]\s*[×x]\s*\(?\s*\d/iu,
  divide: /(?<![\p{L}])(?:bhaa?g\s+(?:do|de|dena|diya|diye|karo|kiya|kar|karte|karna)|divid\p{L}*|baant\p{L}*)(?![\p{L}])|÷/iu,
};
export const operationsOf = (t) => Object.keys(OPERATIONS).filter((k) => OPERATIONS[k].test(String(t ?? "")));
/** Every spoken Hindi sentence of a script in document order: [{ at, text }] (`at` under its skill id). */
export function scriptSentences(s) {
  const out = [];
  const walk = (o, path) => {
    if (!o || typeof o !== "object") return;
    if (!Array.isArray(o) && typeof o.hi === "string") { for (const x of sentencesOf(o.hi)) out.push({ at: path, text: x }); return; }
    for (const [k, v] of Object.entries(o)) walk(v, Array.isArray(o) ? `${path}[${k}]` : `${path}.${k}`);
  };
  for (const [f, v] of Object.entries(s ?? {})) {
    if (f === "skills") for (const k of v ?? []) for (const [g, w] of Object.entries(k)) walk(w, `${k.skillId}/${g}`);
    else walk(v, f);
  }
  return out;
}
const OP_SOURCE = /\/(?:explain\[\d+\]\.(?:point|pointAlt)|remediation\[\d+\]\.(?:say|sayAlt|simpler)|covered)$/;
/** Rule 4's O lines: a point, remediation or covered sentence naming an operation, with the first later sentence naming it too. */
export function operationPairs(s) {
  const all = scriptSentences(s), out = [];
  all.forEach((x, i) => {
    if (!OP_SOURCE.test(x.at)) return;
    for (const op of operationsOf(x.text)) {
      const later = all.slice(i + 1).find((y) => OPERATIONS[op].test(y.text));
      out.push(`O ${x.at} [${op}]: ${x.text} → ${later ? `${later.at}: ${later.text}` : "no later sentence names it"}`);
    }
  });
  return out;
}
/** Rule 3: the parts a board draws, one count per drawn thing (a bar, a whole, a line, a grid, a set of groups). */
export function partCountsOf(b) {
  const p = b?.params ?? {}, n = (x) => (Number.isInteger(Number(x)) && Number(x) > 0 ? Number(x) : null), out = [];
  const span = Number(p.to ?? 1) - Number(p.from ?? 0);
  switch (b?.template) {
    case "fraction-parts@1": out.push(n(p.parts)); break;
    case "fraction-bars@1": for (const x of p.bars ?? []) out.push(n(x?.parts)); break;
    case "wholes@1": for (const x of p.wholes ?? []) out.push(n(Array.isArray(x?.parts) ? x.parts.length : x?.parts)); break;
    case "shade-grid@1": out.push(n(Number(p.rows) * Number(p.cols))); break;
    case "equal-groups@1": out.push(n(p.groups)); break;
    case "fraction-line@1": for (const d of p.dens ?? [p.den]) out.push(n(Number(d) * span)); break;
    case "number-line-scale@1": out.push(n(Number(p.step) > 0 ? span / Number(p.step) : null)); break;
    default: break;
  }
  return out.filter((x) => x != null);
}
// (the child is told to cut: an imperative or an ask, "kaato", "baantoge", "hisse karne hain"; a given, "kati hai", "kaatkar", is not)
const CUT_DO = "(?:kaat|baant|tod|mod)(?:o|oge|ogi|ein|en|enge|engi|na|ni|ne)|kar(?:o|oge|ogi|na|ni|ne|ein|en|enge)";
const CUT_HI = new RegExp(`(\\d+)\\s+(?:barabar\\s+)?(?:tukd\\p{L}*|hiss\\p{L}*|bhaag\\p{L}*|gaps?|parts?)\\s+(?:(?:mein|me)\\s+)?(?:${CUT_DO})(?![\\p{L}])`, "iu");
const CUT_EN = /(?:^|[.!?]\s+)(?:now\s+|then\s+)?(?:cut|divide|fold|split|share)\s[^.?!]*?\binto\s+(\d+)\b/iu;
const COUNT_HI = /(?<![\p{L}])kitn(?:e|i|a)\s+(?:barabar\s+)?(?:gap|hiss|tukd|bhaag|khaan|part|piece|ghar)\p{L}*/iu;
const COUNT_EN = /\bhow many\s+(?:equal\s+)?(?:gaps|parts|pieces|sections|spaces|squares)\b/iu;
/** Rule 3: cards whose posing board draws their answer: [{ at, kind: "cut" | "count", n, board }]. A cut card tells the child to
 *  cut (fold, share) into N over a board that already draws N parts; a count card asks how many gaps / parts with a whole-number
 *  key over a board that draws exactly that many. */
export function boardAnswerCards(s) {
  const out = [];
  for (const c of d32Cards(s)) {
    const counts = partCountsOf(c.board), hi = String(c.card.prompt?.hi ?? ""), en = String(c.card.prompt?.en ?? "");
    if (!counts.length) continue;
    const cut = Number((hi.match(CUT_HI) ?? en.match(CUT_EN) ?? [])[1]);
    if (cut && counts.includes(cut)) { out.push({ at: c.at, kind: "cut", n: cut, board: c.board, prompt: hi }); continue; }
    const key = Number(String(c.card.key ?? "").trim());
    if ((COUNT_HI.test(hi) || COUNT_EN.test(en)) && Number.isInteger(key) && key > 0 && counts.includes(key)) out.push({ at: c.at, kind: "count", n: key, board: c.board, prompt: hi });
  }
  return out;
}
/** Rule 3's B lines (`--d33`): the cards boardAnswerCards catches, for main to confirm before the rule is an error. */
export const boardAnswerLines = (s) => boardAnswerCards(s).map((x) => `B ${x.at} [${x.kind} ${x.n}] over ${boardLine(x.board)}: ${x.prompt}`);
/** Rule 5: the two new joints, three forms each. */
export const D33_JOINTS = ["noPicture", "yourTurn"];
export const D33_JOINT_FORMS = 3, D33_JOINT_MAX = 13; // (under 14 words)
const NUMBER_SAID = /\d|(?<![\p{L}])(?:teen|chaar|char|paanch|chhe|chheh|saat|aath|nau|das|aadha|aadhi|aadhe|two|three|four|five|six|seven|eight|nine|ten|half)(?![\p{L}])/iu;
const PROMISE = /(?<![\p{L}])(?:phir|baad\s+mein|baad\s+me|yaad|later|remember|next\s+time|again)(?![\p{L}])/iu;
/** to-brain 052 A6: noPicture forms that read as a refusal and that main has not ruled on yet (the sentence is a child's, not the
 *  builder's to rewrite): printed as a note (P line), an error for every other form. { topicId, i, lang, seen }. */
export const NO_PICTURE_NOTE = [
];
const noPictureNoted = (s, i, l) => NO_PICTURE_NOTE.find((x) => x.topicId === s?.topicId && x.i === i && x.lang === l) ?? null;
/** The noted forms, as lines for main; a listed form that no longer matches is an error in d33JointErrors' place (noPictureNoteErrors). */
export const noPictureNoteLines = (s) => NO_PICTURE_NOTE.filter((x) => x.topicId === s?.topicId).map((x) => {
  const t = String(s?.joints?.noPicture?.[x.i]?.[x.lang] ?? "");
  return PICTURE_REFUSAL.test(t) ? `P joints.noPicture[${x.i}]${x.lang === "en" ? " (en)" : ""}: "${t}" reads as a refusal (PICTURE_REFUSAL; NO_PICTURE_NOTE, main to rule)` : null;
}).filter(Boolean);
export const noPictureNoteErrors = (s) => NO_PICTURE_NOTE.filter((x) => x.topicId === s?.topicId && !PICTURE_REFUSAL.test(String(s?.joints?.noPicture?.[x.i]?.[x.lang] ?? "")))
  .map((x) => `NO_PICTURE_NOTE joints.noPicture[${x.i}] ${x.lang}: listed but no longer reads as a refusal (or is gone); take it off the list (to-brain 052 A6)`);
export function d33JointErrors(s, { required = false } = {}) {
  const e = [], j = s?.joints ?? {};
  for (const kind of D33_JOINTS) {
    const forms = j[kind];
    if (forms == null) { if (required) e.push(`joints.${kind}: ${D33_JOINT_FORMS} forms { hi, en } (Learning 021 rule 5)`); continue; }
    if (!Array.isArray(forms) || forms.length !== D33_JOINT_FORMS) { e.push(`joints.${kind}: ${D33_JOINT_FORMS} forms (got ${Array.isArray(forms) ? forms.length : 0}) (Learning 021 rule 5)`); continue; }
    forms.forEach((f, i) => {
      formsOk(e, `joints.${kind}[${i}]`, f, { question: false, max: D33_JOINT_MAX });
      for (const l of ["hi", "en"]) {
        const t = String(f?.[l] ?? ""), at = `joints.${kind}[${i}]${l === "en" ? " (en)" : ""}`;
        if (!t) continue;
        if (kind === "noPicture" && NUMBER_SAID.test(t)) e.push(`${at}: names a number ("${t.match(NUMBER_SAID)[0]}"); there is no other drawing, and it names no answer (Learning 021 rule 5)`);
        if (kind === "noPicture" && PROMISE.test(t)) e.push(`${at}: "${t.match(PROMISE)[0]}" promises something; it promises nothing (Learning 021 rule 5)`);
        if (kind === "noPicture" && PICTURE_REFUSAL.test(t) && !noPictureNoted(s, i, l)) e.push(`${at}: "${t.match(PICTURE_REFUSAL)[0]}" reads as a refusal (the predicates' PICTURE_REFUSAL); say what is on the board (to-brain 052 A6)`);
      }
    });
    const seen = new Set();
    forms.forEach((f, i) => { const n = d27Norm(f?.hi ?? ""); if (n && seen.has(n)) e.push(`joints.${kind}[${i}]: the same form twice (Learning 021 rule 5)`); seen.add(n); });
  }
  e.push(...noPictureNoteErrors(s));
  return e.map((x) => (/Learning 021/.test(x) ? x : `${x} (Learning 021 rule 5)`));
}
/** Learning 021's errors: rule 5's joints wherever they are written (required, and rule 3, for a topic in D33_READY or forced). */
export function d33Errors(s, { force = false } = {}) {
  const on = force || isD33(s), e = d33JointErrors(s, { required: on });
  if (on) for (const x of boardAnswerCards(s)) e.push(`${x.at}: its posing board (${x.board?.template}) already draws the ${x.n} ${x.kind === "cut" ? "parts the card tells the child to cut into" : "parts the card asks the child to count"}: pose it over a board that leaves the ${x.kind === "cut" ? "cut" : "count"} to the child, or list it in PICTURE_NONE with no picture (Learning 021 rule 3)`);
  return e;
}
/** Learning 022 Part 1 (dc-r8-director33 items 3, 4, 5, 7, 9; docs/patches/to-learning/022-director33-answer-boards-named-wrong-answers-checker.md).
 *  1  A card posed over a "?" (a board label, mark or text item that draws "?") carries an `answerBoard`; an asked worked step, whose
 *     card has no answerBoard at runtime, carries its `resultBoard` instead (qBoardCards).
 *  2  A step's `told` (every step) or `ask.right` (an asked step) that states a count of gaps, parts, pieces or marks ("4 gap", "5 barabar
 *     gaps") is said over a board that draws that many: the step's `resultBoard` when it has one (a NEW optional field on a worked step,
 *     same shape as `board`, drawn after the step and gated like every board), else the worked example's `board`. A count above every
 *     count the board draws, a "N barabar …" count that is none of them, or any sentence about gaps / parts over an uncut board is a hit
 *     (stepCountHits). A board whose parts the checker cannot count (compare@1, angle@1 …) is not judged.
 *  3  A sentence (anything said that is not a question) naming two fractions with a comparison ("A … B jitna nahi" read as A < B, "A, B
 *     se kam / chhota", "se zyada / bada", "ke barabar", "barabar nahi", "tulya", "=", "<", ">") is computed (fractionComparisons);
 *     a false one is a hit unless the sentence reports what someone thinks or says ("sochte", "lagta", "galat" …: listed, not judged).
 *     `--rules` prints every one as a C line with its value.
 *  4  A card marked `whyAltAsHelp` names its wrong answer in `wrongIfMis`.
 *  5  A given that changes inside one problem: a named thing ("Golu ka scale") with a number in the same sentence, met again with
 *     another number within one part (a point and its card, a worked example) or in the next part of the skill (explain beats,
 *     the worked example, the checks, in order). Always a report line (G).
 *  6  One name on more than two cards of one skill (a written name or `{friend}`): a report line (N); three or more names in one
 *     lesson are listed as one N line too.
 *  7  `joints.easierWords`: three { hi, en } forms, each 8 words or fewer, no "Hindi" / "हिंदी", no question, no digit.
 *  Rules 1, 2, 3, 4 and 7 are errors for a topic in D34_READY or named with --d34; 5 and 6 are always report lines. */
// (2026-11-23: empty; an author's script joins when main says. 2026-11-24, d34: the nine scripts, fixed after director33, all pass)
export const D34_READY = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c5-maths-ch02-t03", "c6-maths-ch06-t01",
  "c6-maths-ch07-t01", "c4-maths-ch01-t02", "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
export const isD34 = (s) => D34_READY.includes(s?.topicId);
const hasQ = (o) => {
  if (typeof o === "string") return o.includes("?");
  if (Array.isArray(o)) return o.some(hasQ);
  if (o && typeof o === "object") return Object.values(o).some(hasQ);
  return false;
};
/** Rule 1: whether a board draws a "?": a text or label of its expansion (a mark asked, "total?" left out) or, where it does not
 *  expand, a string of its params. */
export const boardDrawsQ = (b) => {
  if (!b?.template) return false;
  const r = resolveBoardRef(b);
  if (!r.ok) return hasQ(b.params ?? {});
  const x = expandBoard(r.call);
  return x.ok ? (x.script?.ops ?? []).some((o) => /\?/.test(String(o.text ?? ""))) : hasQ(b.params ?? {});
};
const stepOf = (s, c) => {
  const m = c.kind === "asked step" ? c.at.match(/workedExample\.steps\[(\d+)\]\.ask$/) : null;
  return m ? s.skills.find((k) => k.skillId === c.skillId)?.workedExample?.steps?.[Number(m[1])] ?? null : null;
};
/** Rule 1's hits: [{ at, kind, board, prompt }] — cards posed over a "?" with no answer board (an asked step: no resultBoard). */
export function qBoardCards(s) {
  const out = [];
  for (const c of d32Cards(s)) {
    if (!boardDrawsQ(c.board)) continue;
    const step = stepOf(s, c), answered = step ? !!step.resultBoard : !!c.card.answerBoard;
    if (!answered) out.push({ at: c.at, kind: c.kind, board: c.board, prompt: String(c.card.prompt?.hi ?? "") });
  }
  return out;
}
// (rule 2: a count of gaps / parts / pieces / marks said as a number before its noun; "3 ke nishaan" names a mark, it counts none)
const COUNT_NOUN = "(gaps?|hiss\\p{L}*|tukd\\p{L}*|parts?|pieces?|marks?|nishaan\\p{L}*)";
const STEP_COUNT = new RegExp(`(?<![\\d/.])(\\d+)\\s+(barabar\\s+|equal\\s+)?${COUNT_NOUN}(?![\\p{L}])`, "giu");
const GAP_TALK = /(?<![\p{L}])(?:gaps?|hiss\p{L}*|tukd\p{L}*|parts?|pieces?)(?![\p{L}])/iu;
/** Rule 2: the counts a board draws for a step's sentence: { parts: [..], dens: [..] } (a line's parts per whole are its dens). */
const drawnCounts = (b) => {
  const parts = partCountsOf(b), p = b?.params ?? {};
  const dens = b?.template === "fraction-line@1" ? (p.dens ?? [p.den]).map(Number).filter((x) => Number.isInteger(x) && x > 0) : [];
  return { parts, dens };
};
/** Rule 2's hits: [{ at, field, board, boardAt, text, n, why }] for every worked step's told and every asked step's ask.right. */
export function stepCountHits(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    const we = k.workedExample;
    (we?.steps ?? []).forEach((x, j) => {
      const board = x.resultBoard ?? we.board, boardAt = x.resultBoard ? "resultBoard" : "workedExample.board";
      const { parts, dens } = drawnCounts(board);
      if (!parts.length) return; // (a board whose parts are not counted here is not judged)
      const max = Math.max(...parts), at = `${k.skillId}/workedExample.steps[${j}]`;
      const fields = [["told", x.told], ...(x.ask ? [["ask.right", x.ask.right]] : [])];
      for (const [f, v] of fields) for (const l of ["hi", "en"]) {
        const t = String(v?.[l] ?? "");
        if (!t) continue;
        const field = `${f}${l === "en" ? " (en)" : ""}`;
        let hit = false;
        for (const m of t.matchAll(STEP_COUNT)) {
          const n = Number(m[1]), mark = /^(?:marks?|nishaan)/i.test(m[3]), equal = !!m[2];
          const fits = mark ? n <= max + 1 : equal ? parts.includes(n) || dens.includes(n) : n <= max;
          if (!fits) { out.push({ at, field, board, boardAt, text: t, n, why: `"${m[0].trim()}" but the board draws ${parts.join(" / ")}${dens.length ? ` (${dens.join(" / ")} a whole)` : ""}` }); hit = true; }
        }
        if (!hit && max <= 1 && GAP_TALK.test(t)) out.push({ at, field, board, boardAt, text: t, n: null, why: `talks of ${t.match(GAP_TALK)[0]} over an uncut board` });
      }
    });
  }
  return out;
}
// (rule 3: a fraction is digits/digits; a whole "1" is not read, so "4/4 = 1" is no pair)
const FRAC = /(?<![\d/.])(\d+)\s*\/\s*(\d+)(?![\d/])/g;
const REPORTED = /(?<![\p{L}])(?:soch\p{L}*|lag(?:ta|ti|te)|lag\s+sakta|kehte|kehti|kehta|kaha|bola|boli|bole|galat\p{L}*|maan\p{L}*|agar|think\p{L}*|thought|seems?|wrong)(?![\p{L}])/iu;
// (each comparison read right after its reference fraction B, up to three filler words between: [pattern, relation, negated relation])
const FILL = "(?:\\s+(?!nahi|nahin)[\\p{L}]+){0,3}?";
const COMPARES = [
  [new RegExp(`^${FILL}\\s+jitn(?:a|i|e)(?:\\s+(?!nahi|nahin)\\p{L}+)?\\s+(?:nahi|nahin)(?![\\p{L}])`, "iu"), "<", null],
  [new RegExp(`^${FILL}\\s+jitn(?:a|i|e)(?:\\s+(?:hi|hai|hain|ho|hota|hoti|hote)(?![\\p{L}])|\\s*[,.;:!]|\\s*$)`, "iu"), "=", null],
  [new RegExp(`^\\s*(?:,\\s*)?(?:wale\\s+|wali\\s+|wala\\s+)?se\\s+(?:(?:thoda|thodi|bhi|aur|kaafi|bahut|zyada)\\s+)?(?:kam|chhot\\p{L}*)(?![\\p{L}])`, "iu"), "<", ">="],
  [new RegExp(`^\\s*(?:,\\s*)?(?:wale\\s+|wali\\s+|wala\\s+)?se\\s+(?:(?:thoda|thodi|bhi|aur|kaafi|bahut)\\s+)?(?:zyada|jyada|adhik|bad[aie]|lamb[aie])(?![\\p{L}])`, "iu"), ">", "<="],
  [/^\s*(?:,\s*)?(?:ke|ki)\s+barabar(?![\p{L}])/iu, "=", "!="],
  [/^\s*(?:(?:dono|bhi|hain|hai)\s+)?(?:barabar|tulya)(?![\p{L}])/iu, "=", "!="],
];
const NEG_AFTER = /^\s*(?:hai\s+|hain\s+|hota\s+|hoti\s+|hote\s+)?(?:nahi|nahin)(?![\p{L}])/iu;
const holds = (a, rel, b) => {
  const x = a[0] * b[1], y = b[0] * a[1];
  return { "<": x < y, ">": x > y, "=": x === y, "!=": x !== y, "<=": x <= y, ">=": x >= y }[rel];
};
/** Rule 3: every sentence (questions included, unjudged) naming two fractions with a comparison:
 *  [{ at, text, a, rel, b, value: true | false | "reported" | "question" }]. */
export function fractionComparisons(s) {
  const out = [];
  for (const x of scriptSentences(s)) {
    if (/\.(?:prompt|reask|hindi)$|^joints\.|^terms|\/hook\./.test(x.at)) continue;
    const q = /[?？]\s*$/.test(x.text);
    // (one clause at a time: "…; chhota 1/3 se chhota" compares nothing with the 1/3 of the clause before)
    for (const t of x.text.split(/\s*[;:]\s+/)) {
      const fr = [...t.matchAll(FRAC)].map((m) => ({ v: [Number(m[1]), Number(m[2])], s: m.index, e: m.index + m[0].length, f: `${m[1]}/${m[2]}` }));
      if (fr.length < 2) continue;
      const put = (A, r, B) => { if (A.f !== B.f) out.push({ at: x.at, text: x.text, a: A.f, rel: r, b: B.f, value: q ? "question" : REPORTED.test(t) ? "reported" : holds(A.v, r, B.v) }); };
      // (each fraction's comparison when it is the reference B: [match, rel, negRel] or null)
      const ref = fr.map((B) => { for (const [re, rel, negRel] of COMPARES) { const m = t.slice(B.e).match(re); if (m) return { m, rel, negRel }; } return null; });
      fr.forEach((B, i) => {
        // ("=", "<", ">" alone between two fractions)
        const next = fr[i + 1], sign = next ? t.slice(B.e, next.s).match(/^\s*([=<>])\s*$/) : null;
        if (sign) { put(B, sign[1], next); return; }
        const c = ref[i];
        if (!c) return;
        const end = B.e + c.m[0].length;
        // (a fraction inside the filler is no reference: the comparison belongs to the nearer one)
        if (fr.some((y) => y.s > B.e && y.s < end)) return;
        const r = c.negRel && NEG_AFTER.test(t.slice(end)) ? c.negRel : c.rel;
        // (A is the nearest fraction before B that is no reference itself — "1/3 se chhota par 1/6 se bada" compares an unnamed share
        // with both — else, for a "se" reading, the first such after the comparison: "1/3 se chhota hissa 1/4 hai")
        const free = (y, j) => !ref[j] && y !== B;
        const before = fr.map((y, j) => [y, j]).filter(([y, j]) => j < i && free(y, j)).pop()?.[0];
        const sym = /barabar|tulya/iu.test(c.m[0]), jitna = /jitn/iu.test(c.m[0]);
        const after = sym || jitna ? null : fr.map((y, j) => [y, j]).find(([y, j]) => y.s >= end && free(y, j))?.[0];
        const A = before ?? after;
        if (A) put(A, r, B);
      });
    }
  }
  return out;
}
/** Rule 3's C lines (`--rules`). */
export const comparisonLines = (s) => fractionComparisons(s).map((c) => `C ${c.at} [${c.a} ${c.rel} ${c.b}: ${c.value === true ? "true" : c.value === false ? "FALSE" : c.value}]: ${c.text}`);
/** Rule 4's hits: cards marked whyAltAsHelp with no wrongIfMis. */
export const markedNoWrong = (s) => d32Cards(s).filter((c) => c.card.whyAltAsHelp === true && !wrongsOf(c.card).length).map((c) => ({ at: c.at, whyAlt: String(c.card.whyAlt?.hi ?? "") }));
// (rules 5 and 6: a written name is a capitalised word that is no common sentence opener, no kin word, no unit)
const NOT_NAMES = new Set(["ek", "yeh", "ye", "woh", "wo", "is", "us", "isi", "usi", "in", "un", "har", "ab", "toh", "to", "kya", "kaun", "kaunsa", "kaunsi", "kitne", "kitna", "kitni",
  "tumhare", "tumhari", "tumhara", "tum", "main", "mera", "meri", "mere", "hum", "humne", "aap", "dono", "do", "teen", "chaar", "paanch", "pehle", "phir", "haan", "nahi", "achha", "accha",
  "dekho", "socho", "batao", "chalo", "suno", "agar", "jab", "jo", "jaise", "kyunki", "lekin", "par", "aur", "ya", "sahi", "galat", "bilkul", "shabash", "wah", "theek", "papa", "mummy",
  "maa", "didi", "bhaiya", "dada", "dadi", "nana", "nani", "chacha", "teacher", "ma'am", "sir", "hindi", "english", "ncert", "cbse", "laal", "neela", "hara", "peela", "pehla", "doosra",
  "aadha", "aadhi", "sabse", "kisi", "koi", "kuch", "sab", "pura", "poora", "puri", "poori", "the", "a", "an", "this", "that", "your", "my", "our", "now", "so", "yes", "no", "what", "how"]);
const nameOk = (w) => /^\p{Lu}\p{Ll}+$/u.test(w) && !NOT_NAMES.has(w.toLowerCase());
const cardNamesIn = (t) => {
  const out = new Set(), x = String(t ?? "");
  if (/\{friend\}/.test(x)) out.add("{friend}");
  for (const sent of sentencesOf(x)) {
    const w = sent.split(/[^\p{L}'{}]+/u).filter(Boolean);
    w.forEach((v, i) => {
      if (nameOk(v)) out.add(v);
    });
  }
  return out;
};
const G_ADJ = new Set(["toota", "tooti", "toote", "naya", "nayi", "naye", "purana", "purani", "chhota", "chhoti", "bada", "badi", "lamba", "lambi", "apna", "apni", "apne", "wala", "wali", "wale", "ek"]);
/** Rule 5: the named givens of a text: [{ thing, n, text }] — "<name> ka/ki/ke [adjective] <noun>" with the first number after it in the sentence. */
const givensIn = (t) => {
  const out = [];
  for (const sent of sentencesOf(t)) {
    const re = /(?<![\p{L}])(\p{Lu}\p{Ll}+|\{friend\})\s+(ka|ki|ke)\s+(\p{L}+)(?:\s+(\p{L}+))?/gu;
    for (const m of sent.matchAll(re)) {
      if (m[1] !== "{friend}" && !nameOk(m[1])) continue;
      const noun = G_ADJ.has(m[3].toLowerCase()) && m[4] ? m[4] : m[3];
      const rest = sent.slice(m.index + m[0].length), num = rest.match(/(?<![\d/.])(\d+(?:\.\d+)?)(?![\d/])/);
      if (num) out.push({ thing: `${m[1]} ${m[2]} ${noun.toLowerCase()}`.replace(/ (?:ki|ke) /, " ka "), n: num[1], text: sent });
    }
  }
  return out;
};
const hiOf = (o) => (o && typeof o === "object" ? [o.hi].filter(Boolean).join(" ") : "");
/** Rule 5's parts of a skill in order: [{ at, texts: [[at, text]] }]. */
const problemParts = (k) => {
  const id = k.skillId, card = (at, c) => (c ? [[`${at}.prompt`, hiOf(c.prompt)]] : []), we = k.workedExample;
  return [
    ...(k.explain ?? []).map((b) => ({ at: `${id}/${b.id}`, texts: [[`${id}/${b.id}.point`, hiOf(b.point)], ...card(`${id}/${b.id}.ask`, b.ask)] })),
    ...(we ? [{ at: `${id}/workedExample`, texts: [[`${id}/workedExample.problem`, hiOf(we.problem)], ...(we.givens ?? []).map((g, i) => [`${id}/workedExample.givens[${i}]`, typeof g === "string" ? g : hiOf(g)]),
      ...(we.steps ?? []).flatMap((x, i) => [[`${id}/workedExample.steps[${i}].told`, hiOf(x.told)], ...card(`${id}/workedExample.steps[${i}].ask`, x.ask)]), ...card(`${id}/workedExample.yourStep`, we.yourStep)] }] : []),
    ...(k.checks ?? []).map((c) => ({ at: `${id}/${c.id}`, texts: card(`${id}/${c.id}`, c) })),
  ];
};
/** Rule 5's G lines: a named given met again with another number, within one part or in the next part. */
export function givenChangeLines(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    const parts = problemParts(k).map((p) => ({ ...p, g: p.texts.flatMap(([at, t]) => givensIn(t).map((x) => ({ ...x, at }))) }));
    const seen = new Set(), say = (a, b, where) => {
      const key = `${a.at}|${b.at}|${a.thing}`;
      if (seen.has(key)) return;
      seen.add(key);
      out.push(`G ${a.at} → ${b.at} (${where}): "${a.thing}" ${a.n} then ${b.n}: "${a.text}" / "${b.text}"`);
    };
    parts.forEach((p, i) => {
      p.g.forEach((a, x) => p.g.slice(x + 1).forEach((b) => { if (a.thing === b.thing && a.n !== b.n) say(a, b, "one part"); }));
      const q = parts[i + 1];
      if (q) for (const a of p.g) for (const b of q.g) if (a.thing === b.thing && a.n !== b.n) say(a, b, "consecutive parts");
    });
  }
  return out;
}
/** Rule 6's N lines: a name on more than two cards of one skill; and a name on more than two cards of the lesson across its skills. A
 *  written name is a capitalised word on a card that the script never writes in lower case ("Line", "Roti" are common words) and
 *  is no common opener; `{friend}` is one name (the walk fills it with one friend for the lesson). */
export function nameLines(s) {
  const out = [], lower = new Set();
  for (const x of scriptSentences(s)) for (const w of x.text.split(/[^\p{L}]+/u)) if (/^\p{Ll}/u.test(w)) lower.add(w);
  const bySkill = new Map(), byLesson = new Map();
  for (const c of d32Cards(s)) {
    const names = [...cardNamesIn(`${c.card.prompt?.hi ?? ""}`)].filter((n) => n === "{friend}" || !lower.has(n.toLowerCase()));
    for (const n of names) {
      const key = `${c.skillId ?? "teachback"}|${n}`;
      bySkill.set(key, [...(bySkill.get(key) ?? []), c.at]);
      byLesson.set(n, [...(byLesson.get(n) ?? []), c.at]);
    }
  }
  for (const [key, ats] of bySkill) if (ats.length > 2) { const [sk, n] = key.split("|"); out.push(`N ${sk}: "${n}" on ${ats.length} cards of one skill: ${ats.join(", ")}`); }
  for (const [n, ats] of byLesson) {
    const skills = new Set(ats.map((a) => a.split("/")[0]));
    if (ats.length > 2 && skills.size > 1) out.push(`N ${s?.topicId}: "${n}" on ${ats.length} cards in ${skills.size} skills (one name, more than one person?): ${ats.join(", ")}`);
  }
  return out;
}
/** Rule 7: joints.easierWords. */
export const D34_JOINTS = ["easierWords"];
export const D34_JOINT_FORMS = 3, D34_JOINT_MAX = 8;
export function d34JointErrors(s, { required = false } = {}) {
  const e = [], forms = s?.joints?.easierWords, r = " (Learning 022 rule 7)";
  if (forms == null) { if (required) e.push(`joints.easierWords: ${D34_JOINT_FORMS} forms { hi, en }, a promise to say it in easier words${r}`); return e; }
  if (!Array.isArray(forms) || forms.length !== D34_JOINT_FORMS) return [`joints.easierWords: ${D34_JOINT_FORMS} forms (got ${Array.isArray(forms) ? forms.length : 0})${r}`];
  forms.forEach((f, i) => {
    const at = `joints.easierWords[${i}]`, before = e.length;
    formsOk(e, at, f, { question: false, max: D34_JOINT_MAX });
    for (let x = before; x < e.length; x++) e[x] += r;
    for (const l of ["hi", "en"]) {
      const t = String(f?.[l] ?? ""), a = `${at}${l === "en" ? " (en)" : ""}`;
      if (/(?<![\p{L}])hindi(?![\p{L}])|हिंदी|हिन्दी/iu.test(t)) e.push(`${a}: says "Hindi"; it promises easier words, not another language${r}`);
      if (/\d/.test(t)) e.push(`${a}: a digit; it says nothing about the answer${r}`);
    }
  });
  const seen = new Set();
  forms.forEach((f, i) => { const n = d27Norm(f?.hi ?? ""); if (n && seen.has(n)) e.push(`joints.easierWords[${i}]: the same form twice${r}`); seen.add(n); });
  return e;
}
/** Learning 022's errors: rule 7 wherever it is written; rules 1-4 and 7's requirement for a topic in D34_READY or forced. */
export function d34Errors(s, { force = false } = {}) {
  const on = force || isD34(s), e = d34JointErrors(s, { required: on });
  if (!on) return e;
  for (const x of qBoardCards(s)) e.push(`${x.at}: posed over a board that draws "?" (${x.board.template}) and has no ${x.kind === "asked step" ? "resultBoard on its step" : "answerBoard"}: give it the board that answers the "?" (Learning 022 rule 1)`);
  for (const x of stepCountHits(s)) e.push(`${x.at}.${x.field}: ${x.why}; say it over a board that draws it (the step's resultBoard) or say what the ${x.boardAt} draws: "${x.text}" (Learning 022 rule 2)`);
  for (const c of fractionComparisons(s).filter((y) => y.value === false)) e.push(`${c.at}: "${c.text}" says ${c.a} ${c.rel} ${c.b}, which is false (Learning 022 rule 3)`);
  for (const x of markedNoWrong(s)) e.push(`${x.at}: marked whyAltAsHelp with no wrongIfMis: name the answer its whyAlt was written against, or take the mark off (Learning 022 rule 4)`);
  e.push(...vpcErrors(s, { force: true }));
  return e;
}
/** to-brain 052 A5: the turn after a right answer — the verdict, the card's short reason, the next point and its card — counted as the
 *  engine counts it (server/director/state.js wordsIn: every token, so "+", "=" and "×" are words) and held to its VPC_MAX, over which the
 *  engine splits the turn at the point. The opener is the longest right-verdict frame she may say (brain/say.js FRAMES.right), and the
 *  engine adds one lead-in word ("kyunki", "Dekho,") before the reason. An error above VPC_MAX for a topic in D34_READY or forced; a part
 *  on VPC_NOTE prints as a note (V line) for main to rule on. */
export const VPC_LEAD_WORDS = 1;
/** Parts over the engine's count that main has not ruled on yet: { topicId, skillId, explainId, seen }. */
export const VPC_NOTE = [];
const engineHi = (x) => engineWords(String(x?.hi ?? "").replace(/\{[a-zA-Z]+\}/g, "X"));
export const VPC_OPENER_WORDS = Math.max(...FRAMES.right.hinglish.map((f) => engineWords(f)));
/** The reason the walk may say short after a right answer on this card (state.js shortWhyFor), or null: the full why is said. */
export function shortReasonOf(c) {
  if (!c?.why || !c.whyShort || typeof c.whyShort !== "object") return null;
  const clean = (x) => String(x?.hi ?? "").replace(/\s+/g, " ").trim().replace(/^(?:kyunki|because)\s+/i, "").replace(/[.!?\u0964]+$/, "");
  const sh = clean(c.whyShort), lo = clean(c.why);
  const wc = (t) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return sh && engineWords(sh) < engineWords(lo) && wc(sh) <= WHY_SHORT_MAX ? c.whyShort : null;
}
/** The counts of every such turn: [{ skill, id, at, opener, reason, reasonKind, lead, point, card, total, limit, noted }]. */
export function vpcTurns(s) {
  const out = [];
  for (const k of s?.skills ?? []) (k.explain ?? []).forEach((b, j) => {
    if (j === 0 || !b.ask) return;
    const prev = k.explain[j - 1].ask;
    if (!prev) return;
    // (d35 closing item 4: the walk says the short reason only where state.js shortWhyFor gives one — a why and a whyShort, the short
    // fewer words than the why by wordsIn and WHY_SHORT_MAX words or fewer; else the FULL reason is said and counted here)
    const short = shortReasonOf(prev), reason = engineHi(short ?? prev.why), point = engineHi(b.point), card = engineHi(b.ask.prompt);
    const total = VPC_OPENER_WORDS + reason + VPC_LEAD_WORDS + point + card;
    const noted = VPC_NOTE.find((x) => x.topicId === s.topicId && x.skillId === k.skillId && x.explainId === b.id) ?? null;
    out.push({ skill: k.skillId, id: b.id, at: `${k.skillId}/${b.id}`, opener: VPC_OPENER_WORDS, reason, reasonKind: short ? "short" : "full", lead: VPC_LEAD_WORDS, point, card, total, limit: VPC_MAX, noted });
  });
  return out;
}
const vpcParts = (p) => `opener ${p.opener} + ${p.reasonKind ?? "short"} reason ${p.reason} + lead-in ${p.lead} + point ${p.point} + card ${p.card} = ${p.total}`;
export function vpcErrors(s, { force = false } = {}) {
  if (!force && !isD34(s)) return [];
  const e = [], turns = vpcTurns(s);
  for (const p of turns) if (p.total > p.limit && !p.noted) e.push(`${p.at}: the turn after a right answer is ${vpcParts(p)} words by the engine's count > ${p.limit}: the engine splits it at the point; cut the short reason or the point, never the card's givens (to-brain 052 A5)`);
  for (const w of VPC_NOTE.filter((x) => x.topicId === s?.topicId)) if (!turns.some((p) => p.noted === w && p.total > p.limit)) e.push(`VPC_NOTE ${w.skillId} ${w.explainId}: listed but fits (or is gone); take it off the list`);
  return e;
}
/** The noted parts, as lines for main. */
export const vpcNoteLines = (s) => vpcTurns(s).filter((p) => p.noted && p.total > p.limit).map((p) => `V ${p.at}: the turn after a right answer is ${vpcParts(p)} > ${p.limit} by the engine's count (VPC_NOTE: ${p.noted.seen}; main to rule)`);
/** Learning 022's lines for a reader: G (rule 5), N (rule 6), and the hits of rules 1-4 as Q / K / C / W lines when not errors. */
export const d34ReportLines = (s) => [...givenChangeLines(s), ...nameLines(s), ...vpcNoteLines(s), ...noPictureNoteLines(s)];
/** Learning 023 Part 1 (dc-r8-director34; docs/patches/to-learning/023-director34-result-boards-several-wrong-answers-first-turns.md):
 *  1  A stated value needs a board that shows it (decision item 3). In a worked step's confirmation (`ask.right`) and `told`, the worked
 *     example's close (`answer`) and the child's own step's reason (`yourStep.why` / `whyShort`), and in a keyed card's reason said
 *     after its answer (`why` / `whyShort` of an explain card, a check, a follow-up card) — director34's c6-ch07-t03 s2 c2 row — every
 *     number, fraction or named mark (a single capital letter) she states is drawn on the board up while she says it: the step's
 *     `resultBoard`, else its posing board; for the close and the own step's reason, the own step's `answerBoard`, else its board,
 *     else the worked board; for a card, its `answerBoard`, else its posing board. A sum or product of drawn numbers ("24 + 18 =
 *     42" over a rectangle labelled 24 and 18) is NOT drawn: the step needs a result board that shows 42 (item 3). Read in `hi`.
 *  2  `wrongAnswers: [{ answer, accept?, why: { hi, en } }]` beside `wrongIfMis` / `whyAlt` (the first named answer, which stays): three
 *     named wrong answers in all, so at most two with `wrongIfMis` set, three without (main's ruling, d35): each answer differs from the key, the card's accepted forms, `wrongIfMis` and each other; no `why` names the
 *     key or an accepted form, or leaves one option of a two-way card (020 rule 9's hintHits, as 022 rule 4 reads whyAlt).
 *  3  The first teaching turn (the first skill's hook line, its first point and that point's card, `{name}` slots as one word) is
 *     D35_FIRST_MAX words or fewer by the engine's count (state.js wordsIn), for the longest of the hook's interest lines.
 *  4  Every card (explain card, check), follow-up card (`remediation[].then`) and child's own step has a `reask`.
 *  5  A reason does not open by repeating the verdict: a `whyAlt` or a named answer's `why` that begins with its own wrong answer
 *     and "nahi" ("1 nahi: …").
 *  6  One frame once in a skill: two reasons (why, whyShort, whyAlt, a named answer's why) of one skill that share six words running
 *     once numbers are masked. Always a printed line (F6), for the reader; never an error.
 *  7  data/lesson-aside-replies.json: `replyKinds` { person, done, liking, whenWhere }, three forms each (one {phrase}, no question,
 *     16 words or fewer); a form with the words of a liking ("achha lagta", "achhi lagti", "pasand", "favourite") anywhere but
 *     `replyKinds.liking` is an error, and "Yeh baat toh do baar aa gayi." anywhere is an error. With --d35 an error; else a note.
 *  Rules 1-5 are errors for a topic in D35_READY or named with --d35. */
// (2026-11-24: the nine scripts of round d35, read cold and fixed — main's closing item 8)
export const D35_READY = ["c4-maths-ch05-t01", "c4-maths-ch01-t02", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c5-maths-ch02-t03", "c6-maths-ch06-t01",
  "c6-maths-ch07-t01", "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
export const isD35 = (s) => D35_READY.includes(s?.topicId);
export const D35_FIRST_MAX = 60, D35_WRONG_MAX = 3, D35_FRAME_RUN = 6;
// ---- rule 1: what a board draws
/** A grouped number read as one number, the Indian way and the western way: "1,07,040" → "107040", "12,34,567" → "1234567", "4,815" →
 *  "4815"; a list keeps its commas ("3, 4 aur 5"). The checker's reading since spokenKeyErrors and earlierKeyErrors (`(\d),(?=\d{2,3}\b)`),
 *  named once (S5 Q5, c5-maths-ch01-t01 s1's own step: --d35 read "1,07,040" the western way, as "1" and "07,040"). */
export const ungroupDigits = (t) => String(t ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1");
const D35_NUM = /(?<![\d/.])(\d+(?:\.\d+)?)(?![\d/]|\.\d)/g;
const D35_FRAC = /(?<![\d/.])(\d+)\s*\/\s*(\d+)(?![\d/])/g;
const D35_MARK = /(?<![\p{L}\p{N}'’])([A-Z])(?![\p{L}\p{N}'’])/gu;
const D35_MIXED = /(?<![\d/.])(\d+)\s+(\d+)\s*\/\s*(\d+)(?![\d/])/g;
const numKey = (x) => String(Number(x));
/** The values a board draws: { nums, fracs, marks } (Sets of strings), read from the text it writes (its labels, items, equations,
 *  number-line figures) and from what it shows to count (a bar's parts and shaded parts, a grid's rows and columns, groups). */
export function drawnValues(b) {
  const nums = new Set(), fracs = new Set(), marks = new Set(), things = new Set();
  if (!b?.template) return { nums, fracs, marks, things };
  if (b.params?.tester) things.add("tester");
  const text = (t) => {
    const x = ungroupDigits(t);
    for (const m of x.matchAll(D35_FRAC)) { fracs.add(`${Number(m[1])}/${Number(m[2])}`); nums.add(numKey(m[1])); nums.add(numKey(m[2])); }
    // (d35: a mixed number "1 3/4" — a fraction-line@1 mark label "7/4 = 1 3/4" — draws itself, its parts "1" and "3/4" (read above and
    // below) and the fraction it is, "7/4")
    for (const m of x.matchAll(D35_MIXED)) { const [w, n, d] = [m[1], m[2], m[3]].map(Number); if (d > 0) { fracs.add(`${w} ${n}/${d}`); fracs.add(`${w * d + n}/${d}`); } }
    for (const m of x.matchAll(D35_NUM)) nums.add(numKey(m[1]));
    for (const m of x.matchAll(D35_MARK)) marks.add(m[1]);
  };
  const frac = (a, n) => { if (Number.isInteger(a) && Number.isInteger(n) && n > 0) { fracs.add(`${a}/${n}`); nums.add(String(a)); nums.add(String(n)); } };
  const r = resolveBoardRef(b), x = r.ok ? expandBoard(r.call) : null;
  if (x?.ok) for (const o of x.script?.ops ?? []) {
    if (o.text != null) text(o.text);
    for (const row of o.rows ?? []) for (const c of [row].flat()) text(c);
    if (o.label != null) text(o.label);
  } else { const walk = (v) => { if (typeof v === "string" || typeof v === "number") text(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); }; walk(b.params ?? {}); }
  const p = b.params ?? {}, int = (v) => (Number.isInteger(Number(v)) && v !== "" && v != null ? Number(v) : null);
  const count = (v) => { const n = int(v); if (n != null) nums.add(String(n)); };
  const shaded = (parts, shade) => {
    const n = int(parts), k = Array.isArray(shade) ? shade.length : int(shade);
    if (n == null) return;
    count(n); frac(1, n);
    if (k != null && k > 0) { count(k); frac(k, n); }
  };
  switch (b.template) {
    case "fraction-parts@1": shaded(p.parts, p.shade); break;
    case "fraction-bars@1": for (const y of p.bars ?? []) shaded(y?.parts, y?.shade); break;
    case "wholes@1": for (const y of p.wholes ?? []) shaded(Array.isArray(y?.parts) ? y.parts.length : y?.parts, y?.shadeAt ?? y?.shade); break;
    case "shade-grid@1": {
      // (a row or a column is a part: 15 pencils in 5 rows of 3 draw "1/3"; 5 laddoos as rows of thirds with a block of 5 shaded draw "5/3")
      const R = int(p.rows), K = int(p.cols), sh = Array.isArray(p.block) ? int(p.block[0]) * int(p.block[1]) : int(p.shade);
      count(R); count(K); shaded(R * K, sh);
      if (R != null) frac(1, R);
      if (K != null) frac(1, K);
      if (sh > 0) { if (K != null) frac(sh, K); if (R != null) frac(sh, R); }
      break;
    }
    case "equal-groups@1": {
      // (one group of the groups is a part: 3 groups of 5 draw "1/3")
      count(p.groups); count(p.each); count(p.heap); if (int(p.groups) != null) frac(1, int(p.groups));
      if (int(p.groups) != null && int(p.each) != null) count(int(p.groups) * int(p.each));
      for (const v of p.sizes ?? []) count(v);
      if (Array.isArray(p.sizes)) { count(p.sizes.length); count(p.sizes.reduce((a, v) => a + (int(v) ?? 0), 0)); }
      break;
    }
    case "fraction-line@1": {
      // (a den's parts per whole and the marks between them: "3 khambe … 4 barabar gaps" over a line in quarters counts its ticks)
      const span = Number(p.to ?? 1) - Number(p.from ?? 0);
      for (const d of p.dens ?? [p.den]) { count(d); if (int(d) != null) { frac(1, int(d)); count(int(d) * span); count(int(d) * span - 1); } }
      for (const m of p.marks ?? []) if (int(m?.num) != null) frac(int(m.num), int(m.den ?? p.den));
      break;
    }
    case "number-line-scale@1": for (const m of p.marks ?? []) count(m?.value); for (const n of partCountsOf(b)) count(n); break;
    case "measured@1": count(Array.isArray(p.sides) ? p.sides.length : p.shape === "triangle" ? 3 : 4); break;
    case "area-grid@1": count(4); if (int(p.w) != null && int(p.w) <= 12 && int(p.h) <= 8) { count(p.w); count(p.h); } break;
    case "shape@1": if (["square", "rect", "rectangle"].includes(p.shape)) count(4); else if (p.shape === "triangle") count(3); break;
    default: break;
  }
  // (a whole is drawn on every fraction board: "1" is the bar, the roti, the 0-to-1 line)
  if (/^(?:fraction-parts|fraction-bars|wholes|shade-grid|fraction-line)@/.test(b.template)) nums.add("1");
  return { nums, fracs, marks, things };
}
// (the working of a sum: the operands left of "=" in "a + b = c" — "24 + 18 = 42", "2 × (50 + 30) = 160" — are read off the board or an
// earlier result; the value the working states is its result, which is read. A fraction is never an operand here: "3/5 = 9/15" states both)
const D35_WORKING = /(?:\(\s*)*\d+(?:\.\d+)?(?:\s*\))*(?:\s*[+\-−×÷*]\s*(?:\(\s*)*\d+(?:\.\d+)?(?:\s*\))*)+\s*(?==)/g;
/** The values a sentence states: [{ kind: "number" | "fraction" | "mark" | "thing", v, said }]. Digits only ("teen" is not read). */
export function statedValues(t) {
  const x = ungroupDigits(String(t ?? "").replace(/\{[a-zA-Z]+\}/g, " ")), out = [], taken = [];
  for (const m of x.matchAll(D35_FRAC)) { out.push({ kind: "fraction", v: `${Number(m[1])}/${Number(m[2])}`, said: m[0] }); taken.push([m.index, m.index + m[0].length]); }
  for (const m of x.matchAll(D35_WORKING)) if (!/\d\s*\/\s*\d/.test(m[0])) taken.push([m.index, m.index + m[0].length]);
  const free = (i) => !taken.some(([a, z]) => i >= a && i < z);
  for (const m of x.matchAll(D35_NUM)) if (free(m.index)) out.push({ kind: "number", v: numKey(m[1]), said: m[1] });
  for (const m of x.matchAll(D35_MARK)) out.push({ kind: "mark", v: m[1], said: m[1] });
  // (a named thing the board draws: the right-angle tester — c4-ch01-t02 s2's P step, "P par tester rakho" over angles with none)
  if (/(?<![\p{L}])tester(?![\p{L}])/iu.test(x)) out.push({ kind: "thing", v: "tester", said: "tester" });
  return out;
}
// ("1" is one thing, one whole, one plate: never read)
// (a fraction that is a whole number is drawn where that number is: "5/5 = 1", "6/3" over a line labelled 1 and 2)
const wholeOf = (f) => { const [a, b] = f.split("/").map(Number); return b > 0 && a % b === 0 ? String(a / b) : null; };
const isDrawn = (d, y) => (y.kind === "number" && y.v === "1") || (y.kind === "fraction" && wholeOf(y.v) != null && d.nums.has(wholeOf(y.v))) || (y.kind === "fraction" ? d.fracs.has(y.v) : y.kind === "mark" ? d.marks.has(y.v) : y.kind === "thing" ? d.things.has(y.v) : d.nums.has(y.v));
/** Rule 1's sentences: [{ at, kind, text, board, boardAt }] — every sentence said after an answer or told, with the board under it. */
export function statedSentences(s) {
  const out = [], put = (at, kind, o, board, boardAt) => { const t = String(o?.hi ?? "").trim(); if (t && board) out.push({ at, kind, text: t, board, boardAt }); };
  for (const k of s?.skills ?? []) {
    const id = k.skillId, we = k.workedExample;
    const card = (at, c, posing) => {
      if (!c?.prompt) return;
      const board = c.answerBoard ?? posing, boardAt = c.answerBoard ? "answerBoard" : "posing board";
      put(`${at}.why`, "card reason", c.why, board, boardAt);
      put(`${at}.whyShort`, "card reason", c.whyShort, board, boardAt);
    };
    for (const b of k.explain ?? []) card(`${id}/${b.id}`, b.ask, b.ask?.board ?? b.board);
    for (const c of k.checks ?? []) card(`${id}/${c.id}`, c, c.board);
    (k.remediation ?? []).forEach((r, j) => card(`${id}/remediation[${j}].then`, r.then, r.then?.board ?? r.board));
    if (!we) continue;
    (we.steps ?? []).forEach((x, j) => {
      const board = x.resultBoard ?? x.ask?.board ?? we.board, boardAt = x.resultBoard ? "resultBoard" : x.ask?.board ? "step's posing board" : "workedExample.board";
      if (x.ask) put(`${id}/workedExample.steps[${j}].ask.right`, "confirmation", x.ask.right, board, boardAt);
      put(`${id}/workedExample.steps[${j}].told`, "told", x.told, board, boardAt);
    });
    const y = we.yourStep, board = y?.answerBoard ?? y?.board ?? we.board, boardAt = y?.answerBoard ? "yourStep.answerBoard" : y?.board ? "yourStep.board" : "workedExample.board";
    put(`${id}/workedExample.answer`, "close", we.answer, board, boardAt);
    if (y) { put(`${id}/workedExample.yourStep.why`, "own step's reason", y.why, board, boardAt); put(`${id}/workedExample.yourStep.whyShort`, "own step's reason", y.whyShort, board, boardAt); }
  }
  return out;
}
/** Rule 1's hits: [{ at, kind, text, board, boardAt, missing: [said] }]. A card's reason over its own answerBoard is a printed line
 *  (undrawnValueNotes, D lines), not a hit: the order names the four kinds of a worked example; a card's reason is read only where it
 *  has no answer board (director34's c6-ch07-t03 s2 c2). Measured on the nine scripts (2026-11-24): of the D lines about a quarter
 *  are false (a reference fraction in a comparison, "1/3 se chhota"; a named wrong answer, "5 cm nahi"); main to rule. */
// (main on d35, 2026-11-24: a card's reason is a D line — every answer board is one more drawing in the turn after a right answer, and
// three boards in a turn split it — except where the card's posing board leaves a slot for the value: a "?" (boardDrawsQ) or a compare whose
// two columns are bare numbers and hold different numbers of items, "Upar 40, 5 | Neeche 56" with nothing where the 7 goes (director34's c6-ch07-t03 s2 c2))
export const boardHasSlot = (b) => {
  if (!b?.template) return false;
  if (boardDrawsQ(b)) return true;
  const p = b.params ?? {};
  // (a table of bare numbers, row against row: a column one short has a slot; "16 cm" beside its four pieces is no table)
  const bare = (xs) => Array.isArray(xs) && xs.length > 0 && xs.every((v) => /^\s*\d+(?:\s*\/\s*\d+)?\s*$/.test(String(v)));
  return b.template === "compare@1" && bare(p.left?.items) && bare(p.right?.items) && p.left.items.length !== p.right.items.length;
};
const cardNote = (x) => x.kind === "card reason" && (x.boardAt === "answerBoard" || !boardHasSlot(x.board));
export const undrawnValueHits = (s) => undrawnValues(s).filter((x) => !cardNote(x));
export const undrawnValueNotes = (s) => undrawnValues(s).filter(cardNote);
export function undrawnValues(s) {
  const out = [];
  for (const x of statedSentences(s)) {
    const d = drawnValues(x.board), missing = [...new Set(statedValues(x.text).filter((y) => !isDrawn(d, y)).map((y) => y.said))];
    if (missing.length) out.push({ ...x, missing });
  }
  return out;
}
// ---- rule 2: several named wrong answers
const d35Norm = (t) => d32Norm(t).trim();
export function wrongAnswerErrors(s) {
  const e = [], r = " (Learning 023 rule 2)";
  for (const c of d32Cards(s)) {
    const w = c.card.wrongAnswers;
    if (w == null) continue;
    if (!Array.isArray(w) || !w.length) { e.push(`${c.at}.wrongAnswers: a list of { answer, accept?, why: { hi, en } }${r}`); continue; }
    const right = new Set([c.card.key, ...(c.card.accept ?? [])].filter((x) => x != null).map(d35Norm).filter(Boolean));
    const first = new Set(wrongsOf(c.card).map(d35Norm));
    // (main on d35: three named wrong answers in total; wrongIfMis counts as one)
    const max = D35_WRONG_MAX - (first.size ? 1 : 0);
    if (w.length > max) e.push(`${c.at}.wrongAnswers: ${w.length} > ${max}${first.size ? " beside wrongIfMis" : ""}: three named wrong answers a card in all, wrongIfMis counted; past three, the card is two cards${r}`);
    const seen = new Map();
    w.forEach((x, i) => {
      const at = `${c.at}.wrongAnswers[${i}]`;
      if (!x || typeof x !== "object" || typeof x.answer !== "string" || !x.answer.trim()) { e.push(`${at}.answer: a non-empty string${r}`); return; }
      if (x.accept != null && (!Array.isArray(x.accept) || x.accept.some((f) => typeof f !== "string" || !f.trim()))) e.push(`${at}.accept: a list of strings${r}`);
      for (const l of ["hi", "en"]) if (typeof x.why?.[l] !== "string" || !x.why[l].trim()) e.push(`${at}.why.${l}: a sentence${r}`);
      for (const f of [x.answer, ...(Array.isArray(x.accept) ? x.accept : [])]) {
        const n = d35Norm(f);
        if (!n) continue;
        if (right.has(n)) e.push(`${at}: "${f}" is the key or an accepted form${r}`);
        if (first.has(n)) e.push(`${at}: "${f}" is the card's wrongIfMis already (its reason is whyAlt)${r}`);
        if (seen.has(n) && seen.get(n) !== i) e.push(`${at}: "${f}" is named in wrongAnswers[${seen.get(n)}] too${r}`);
        if (!seen.has(n)) seen.set(n, i);
      }
      if (x.why) for (const h of hintHits({ ...c, given: "" }, [["why", x.why]])) e.push(`${at}.why${h.l === "en" ? " (en)" : ""}: ${h.twoWay ? `leaves one option: names "${h.form}"` : `names the answer "${h.form}"`}${r}`);
    });
  }
  return e;
}
// ---- rule 3: the first teaching turn
/** Rule 3: { at, slot, hook, point, card, total, limit } for the first skill's hook line (the longest), first point and its card. */
export function firstTurn(s) {
  const k = s?.skills?.[0], b = k?.explain?.[0];
  if (!k || !b?.ask) return null;
  const slots = (k.hook?.interestSlots ?? []).map((x, i) => ({ i, n: engineHi(x?.use) }));
  const top = slots.reduce((a, x) => (x.n > (a?.n ?? -1) ? x : a), null);
  const hook = top?.n ?? 0, point = engineHi(b.point), card = engineHi(b.ask.prompt);
  return { at: `${k.skillId}/${b.id}`, slot: top ? `${k.skillId}/hook.interestSlots[${top.i}]` : null, hook, point, card, total: hook + point + card, limit: D35_FIRST_MAX };
}
// ---- rule 4: re-asks
export const missingReasks = (s) => d32Cards(s).filter((c) => ["card", "check", "follow-up", "own step"].includes(c.kind) && !String(c.card.reask?.hi ?? "").trim()).map((c) => ({ at: c.at, kind: c.kind }));
// ---- d35 follow-up 6: a re-ask that is its card's own closing question (d35 m2: two cards whose re-ask, said after a miss, was the question
// the child had just heard — reaskTwice / reaskRunning); compared as the predicates do, case, punctuation and spaces aside
const qNorm = (t) => d27Norm(t).replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
export const reaskIsQuestion = (s) => d32Cards(s).filter((c) => ["card", "check", "follow-up", "own step"].includes(c.kind)).flatMap((c) => {
  const r = String(c.card.reask?.hi ?? ""), last = sentencesOf(String(c.card.prompt?.hi ?? "")).at(-1) ?? "";
  return r.trim() && last.trim() && qNorm(r) === qNorm(last) ? [{ at: `${c.at}.reask`, kind: c.kind, text: r }] : [];
});
// ---- rule 5: a reason that opens on its own wrong answer and "nahi"
const opensOnVerdict = (why, answer) => {
  const a = d35Norm(answer), t = d35Norm(why);
  return !!a && (t === `${a} nahi` || t.startsWith(`${a} nahi `) || t.startsWith(`${a} nahin `) || t.startsWith(`${a} sahi nahi `));
};
export function verdictOpenHits(s) {
  const out = [];
  for (const c of d32Cards(s)) {
    const alt = String(c.card.whyAlt?.hi ?? "");
    for (const w of wrongsOf(c.card)) if (alt && opensOnVerdict(alt, w)) out.push({ at: `${c.at}.whyAlt`, answer: w, text: alt });
    (Array.isArray(c.card.wrongAnswers) ? c.card.wrongAnswers : []).forEach((x, i) => {
      const t = String(x?.why?.hi ?? "");
      if (t && opensOnVerdict(t, x?.answer)) out.push({ at: `${c.at}.wrongAnswers[${i}].why`, answer: x.answer, text: t });
    });
  }
  return out;
}
// ---- rule 6: one frame once in a skill
const frameWords = (t) => d32Norm(String(t ?? "").replace(/\d+(?:\s*[./]\s*\d+)?/g, " NUM ")).split(" ").filter(Boolean).map((w) => (/^num$/i.test(w) || /^\d+(?:[./]\d+)?$/.test(w) ? "#" : w));
/** Rule 6's F6 lines: two reasons of one skill sharing D35_FRAME_RUN words running, numbers masked. */
export function frameLines(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    const rs = [];
    for (const c of d32Cards(s).filter((x) => x.skillId === k.skillId)) {
      for (const f of ["why", "whyShort", "whyAlt"]) if (c.card[f]?.hi) rs.push({ at: `${c.at}.${f}`, text: c.card[f].hi });
      (Array.isArray(c.card.wrongAnswers) ? c.card.wrongAnswers : []).forEach((x, i) => { if (x?.why?.hi) rs.push({ at: `${c.at}.wrongAnswers[${i}].why`, text: x.why.hi }); });
    }
    const runs = rs.map((x) => { const w = frameWords(x.text), set = new Set(); for (let i = 0; i + D35_FRAME_RUN <= w.length; i++) set.add(w.slice(i, i + D35_FRAME_RUN).join(" ")); return set; });
    const groups = new Map(), cardOf = (at) => at.replace(/\.(?:why|whyShort|whyAlt|wrongAnswers\[\d+\]\.why)$/, "");
    // (two reasons of one card — its why and its whyShort — are one reason in two lengths; a run of masked numbers and signs is arithmetic,
    // not a frame: a run needs four words that are not numbers)
    const frame = (g) => g.split(" ").filter((w) => w !== "#" && !/^\d+$/.test(w)).length >= 4;
    rs.forEach((x, i) => rs.forEach((y, j) => {
      if (j <= i || cardOf(x.at) === cardOf(y.at)) return;
      const shared = [...runs[i]].find((g) => frame(g) && runs[j].has(g));
      if (shared) groups.set(shared, new Set([...(groups.get(shared) ?? []), i, j]));
    }));
    // (one line per frame: overlapping runs of one frame are one line, keyed by the reasons they join)
    const seen = new Set();
    for (const [g, ix] of groups) {
      const key = [...ix].sort().join(",");
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(`F6 ${k.skillId}: "${g}" in ${ix.size} reasons: ${[...ix].map((i) => rs[i].at.replace(`${k.skillId}/`, "")).join(", ")}`);
    }
  }
  return out;
}
// ---- rule 7: reply kinds in data/lesson-aside-replies.json
export const D35_REPLY_KINDS = ["person", "done", "liking", "whenWhere"];
export const LIKING_WORDS = /(?<![\p{L}])(?:achh[aie]\s+lag\p{L}*|pasand|favou?rite)(?![\p{L}])/iu;
export const TWICE_LINE = /yeh\s+baat\s+toh\s+do\s+baar\s+aa\s+gayi/iu;
/** Rule 7: the errors of the file (a note without --d35). */
export function replyKindErrors(d) {
  const e = [], r = " (Learning 023 rule 7)";
  const rk = d?.replyKinds;
  if (rk == null) e.push(`replyKinds: missing: { ${D35_REPLY_KINDS.join(", ")} }, three forms { hi, en } each, one {phrase}${r}`);
  else for (const k of D35_REPLY_KINDS) {
    const v = rk[k];
    if (!Array.isArray(v) || v.length !== 3) { e.push(`replyKinds.${k}: three forms${r}`); continue; }
    v.forEach((f, i) => {
      for (const l of ["hi", "en"]) {
        const t = String(f?.[l] ?? "").trim(), at = `replyKinds.${k}[${i}]${l === "en" ? " (en)" : ""}`;
        if (!t) { e.push(`${at}: empty${r}`); continue; }
        const slots = t.match(/\{[^}]*\}/g) ?? [];
        if (slots.length !== 1 || slots[0] !== "{phrase}") e.push(`${at}: exactly one {phrase}${r}`);
        if (/[?？]/.test(t)) e.push(`${at}: asks nothing${r}`);
        if (t.replace(/\{[a-z]+\}/g, "X").split(/\s+/).filter(Boolean).length > 16) e.push(`${at}: more than 16 words${r}`);
      }
    });
    for (const k2 of Object.keys(rk)) if (!D35_REPLY_KINDS.includes(k2)) e.push(`replyKinds.${k2}: not a kind (${D35_REPLY_KINDS.join(", ")})${r}`);
  }
  // (every reply form: a liking's words only under replyKinds.liking; the "twice" line nowhere. Return questions ask, they are not replies;
  // phraseReplies[i] answers returns[i], so it is a liking form under a liking kind when its own return asks what the child likes)
  const answersLiking = (path) => {
    const m = path.match(/^kinds\.([^.]+)\.phraseReplies\[(\d+)\]$/);
    const q = m ? String(d?.kinds?.[m[1]]?.returns?.[Number(m[2])]?.hi ?? "") : "";
    return !!q && (LIKING_WORDS.test(q) || /(?<![\p{L}])sabse\s+achh/iu.test(q));
  };
  const walk = (o, path) => {
    if (Array.isArray(o)) return o.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (!o || typeof o !== "object") return;
    if (typeof o.hi === "string") {
      const t = o.hi;
      if (TWICE_LINE.test(t)) e.push(`${path}: "Yeh baat toh do baar aa gayi." goes${r}`);
      if (LIKING_WORDS.test(t) && !/^replyKinds\.liking\[/.test(path) && !/\.returns\[\d+\]$/.test(path) && !answersLiking(path)) e.push(`${path}: a liking's words ("${t.match(LIKING_WORDS)[0]}") outside replyKinds.liking: "${t}"${r}`);
      return;
    }
    for (const [k, v] of Object.entries(o)) if (k !== "match" && k !== "rules" && k !== "about") walk(v, path ? `${path}.${k}` : k);
  };
  walk(d, "");
  return [...new Set(e)];
}
export const ASIDE_REPLIES_FILE = join(ROOT, "data/lesson-aside-replies.json");
// ---- the errors
/** Learning 023's errors: rules 1-5 for a topic in D35_READY or forced (rule 6 is a line; rule 7 reads the replies file, not a script). */
export function d35Errors(s, { force = false } = {}) {
  if (!force && !isD35(s)) return [];
  const e = [];
  for (const x of undrawnValueHits(s)) e.push(`${x.at}: states ${x.missing.map((v) => `"${v}"`).join(", ")} over the ${x.boardAt} (${x.board.template}), which does not draw ${x.missing.length > 1 ? "them" : "it"}: ${x.kind === "card reason" ? "its posing board leaves a slot for it: give the card an answerBoard that fills the slot" : "say it over a board that shows it (a resultBoard / answerBoard), or say what the board draws"}: "${x.text}" (Learning 023 rule 1)`);
  e.push(...wrongAnswerErrors(s));
  const f = firstTurn(s);
  if (f && f.total > f.limit) e.push(`${f.at}: the first teaching turn is hook ${f.hook} (${f.slot}) + point ${f.point} + card ${f.card} = ${f.total} words by the engine's count > ${f.limit}: cut the point's example, never the card's givens (Learning 023 rule 3)`);
  for (const x of missingReasks(s)) e.push(`${x.at}: no reask: a ${x.kind} is asked again in its re-ask, never said whole twice (Learning 023 rule 4)`);
  for (const x of reaskIsQuestion(s)) e.push(`${x.at}: the re-ask is the ${x.kind}'s own closing question ("${x.text.slice(0, 60)}"): a re-ask asks it in other words (d35 follow-up 6)`);
  for (const x of verdictOpenHits(s)) e.push(`${x.at}: opens on its wrong answer and "nahi" ("${x.text.slice(0, 40)}…"): the verdict is said already; open on the reason (Learning 023 rule 5)`);
  return e;
}
/** Learning 023's lines for a reader: F6 (rule 6), the rule-3 count of the first turn (T), rule 1's card reasons over an answer board (D). */
export const d35ReportLines = (s) => { const f = firstTurn(s); return [...frameLines(s), ...(f ? [`T ${f.at}: first teaching turn hook ${f.hook} + point ${f.point} + card ${f.card} = ${f.total} (limit ${f.limit})`] : []),
  ...undrawnValueNotes(s).map((x) => `D ${x.at}: states ${x.missing.map((v) => `"${v}"`).join(", ")} over its answerBoard (${x.board.template}), which does not draw ${x.missing.length > 1 ? "them" : "it"}: "${x.text}"`)]; };
/** Learning 024 Part 1 (dc-r8-director35 item 7; ruling 2, mechanisms 2, 5, 7; docs/design/round7/judgements/director35-2026-11-24.md):
 *  1  An own step states its board: where any step of a skill's `workedExample.steps` has a `resultBoard`, `workedExample.yourStep`
 *     carries a `board` of its own (director35 c4-ch01-t02, six rows: the walk redraws the worked board at the own step's first word,
 *     and "board par dekho, ghumaya tester…" was said as the tester left the screen). The rule that an own step WITH a board keeps its
 *     `answerBoard` on the same figure (checkScript, "director10 cause #2") stays.
 *  2  A named reason's sentence is one card's: no sentence of a `whyAlt` or a `wrongAnswers[].why` (hi; case, punctuation and spaces
 *     aside, numbers kept) is in the `whyAlt` or a `wrongAnswers[].why` of another card, check, follow-up card or own step of the script
 *     (c5-t02 "Tumne dono number ulat diye." in s1 e2 and s2 e1: the walk read the second as already said).
 *  3  The first teaching turn is D36_FIRST_MAX words with its start line: Learning 023 rule 3's hook + point + card, plus the longest
 *     start line the walk can put before them (the script's `joints.startAnyway`, else help.js FALLBACK_JOINTS.startAnyway), by the
 *     engine's count. The four numbers are a T36 line.
 *  4  (no rule: director35's c6-ch07-t03 s2 step 1 "8 × 7 = 56" passes 023 rule 1 because D35_WORKING takes "8 × 7" as working and
 *     the worked board draws "56 page": the result is drawn, as the rule's letter asks.)
 *  5  P lines, never errors: every follow-up card and check whose `why` / `whyShort` states a value (023 rule 1's reading) that
 *     neither its posing board nor its `answerBoard` draws (mechanism 7) — one list for an author.
 *  Rules 1-3 are errors for a topic in D36_READY or named with --d36; the T36 and P lines print only with --d36. */
export const D36_READY = [];
export const isD36 = (s) => D36_READY.includes(s?.topicId);
export const D36_FIRST_MAX = 60;
const D36_KINDS = ["card", "check", "follow-up", "own step"];
// ---- rule 1: an own step states its board
export function ownStepBoardHits(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    const we = k.workedExample, y = we?.yourStep;
    if (!y) continue;
    const j = (we.steps ?? []).findIndex((x) => x?.resultBoard?.template);
    const at = `${k.skillId}/workedExample.yourStep`;
    if (j >= 0 && !y.board?.template && !OWN_BOARD_NONE.some((x) => x.topicId === s?.topicId && x.at === at)) out.push({ at, step: j });
  }
  return out;
}
// ---- rule 2: a named reason's sentence is one card's
const d36SentNorm = (t) => d27Norm(t).replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
/** Rule 2's hits: [{ at, other, sentence }] — `at` holds a sentence `other` (an earlier path, another card) holds too. */
export function sharedReasonHits(s) {
  const out = [], seen = new Map();
  for (const c of d32Cards(s).filter((x) => D36_KINDS.includes(x.kind))) {
    const rs = [];
    if (String(c.card.whyAlt?.hi ?? "").trim()) rs.push([`${c.at}.whyAlt`, c.card.whyAlt.hi]);
    (Array.isArray(c.card.wrongAnswers) ? c.card.wrongAnswers : []).forEach((x, i) => { if (String(x?.why?.hi ?? "").trim()) rs.push([`${c.at}.wrongAnswers[${i}].why`, x.why.hi]); });
    for (const [at, t] of rs) for (const sent of sentencesOf(t)) {
      const n = d36SentNorm(sent);
      if (!n) continue;
      const prev = seen.get(n);
      if (!prev) { seen.set(n, { at, card: c.at }); continue; }
      if (prev.card !== c.at) out.push({ at, other: prev.at, sentence: sent.trim() });
    }
  }
  return out;
}
// ---- rule 3: the first teaching turn with its start line
/** Rule 3: Learning 023's firstTurn plus `start` (the longest start-line form) and where the forms come from. */
export function firstTurnWithStart(s) {
  const f = firstTurn(s);
  if (!f) return null;
  const own = Array.isArray(s?.joints?.startAnyway) && s.joints.startAnyway.length ? s.joints.startAnyway : null;
  const start = Math.max(0, ...(own ?? FALLBACK_JOINTS.startAnyway).map(engineHi));
  return { ...f, start, startFrom: own ? "joints.startAnyway" : "help.js FALLBACK_JOINTS.startAnyway", total: f.hook + start + f.point + f.card, limit: D36_FIRST_MAX };
}
// ---- 5: follow-up cards and checks whose reason states a value neither board draws
export function answerValueLines(s) {
  const out = [], none = { nums: new Set(), fracs: new Set(), marks: new Set(), things: new Set() };
  const union = (a, b) => Object.fromEntries(Object.keys(none).map((k) => [k, new Set([...a[k], ...b[k]])]));
  for (const c of d32Cards(s).filter((x) => x.kind === "follow-up" || x.kind === "check")) {
    const d = union(c.board ? drawnValues(c.board) : none, c.card.answerBoard ? drawnValues(c.card.answerBoard) : none);
    for (const f of ["why", "whyShort"]) {
      const t = String(c.card[f]?.hi ?? "").trim();
      if (!t) continue;
      const missing = [...new Set(statedValues(t).filter((y) => !isDrawn(d, y)).map((y) => y.said))];
      if (missing.length) out.push({ at: `${c.at}.${f}`, kind: c.kind, missing, text: t, posing: c.board?.template ?? null, answerBoard: c.card.answerBoard?.template ?? null });
    }
  }
  return out;
}
/** Learning 024's errors: rules 1-3 for a topic in D36_READY or forced. */
export function d36Errors(s, { force = false } = {}) {
  if (!force && !isD36(s)) return [];
  const e = [];
  for (const n of OWN_BOARD_NONE.filter((x) => x.topicId === s?.topicId)) {
    const k = (s?.skills ?? []).find((x) => `${x.skillId}/workedExample.yourStep` === n.at);
    if (!k?.workedExample?.yourStep || k.workedExample.yourStep.board?.template) e.push(`OWN_BOARD_NONE ${n.at}: listed but the step has a board of its own now (or is gone); take it off the list (Learning 024 rule 1)`);
  }
  for (const x of ownStepBoardHits(s)) e.push(`${x.at}: no board of its own after a step's result board (the walk redraws the worked board at the step's first word) (workedExample.steps[${x.step}].resultBoard) (Learning 024 rule 1)`);
  for (const x of sharedReasonHits(s)) e.push(`${x.at}: "${x.sentence}" is ${x.other}'s sentence too: a named reason's sentence is one card's (Learning 024 rule 2)`);
  const f = firstTurnWithStart(s);
  if (f && f.total > f.limit) e.push(`${f.at}: the first teaching turn is start ${f.start} (${f.startFrom}) + hook ${f.hook} (${f.slot}) + point ${f.point} + card ${f.card} = ${f.total} words by the engine's count > ${f.limit}: cut the hook or the point's example, never the card's givens (Learning 024 rule 3)`);
  return e;
}
/** Learning 024's lines for an author: the rule-3 count with its start line (T36), the answer values no board draws (P). */
export const d36ReportLines = (s) => { const f = firstTurnWithStart(s); return [...OWN_BOARD_NONE.filter((x) => x.topicId === s?.topicId).map((x) => `I36 ${x.at}: no board of its own, listed in OWN_BOARD_NONE (rule 1 skips it): ${x.reason}`), ...(f ? [`T36 ${f.at}: start ${f.start} (${f.startFrom}) + hook ${f.hook} + point ${f.point} + card ${f.card} = ${f.total} (limit ${f.limit})`] : []),
  ...answerValueLines(s).map((x) => `P ${x.at}: states ${x.missing.map((v) => `"${v}"`).join(", ")}, which neither its posing board (${x.posing ?? "none"}) nor ${x.answerBoard ? `its answerBoard (${x.answerBoard})` : "an answerBoard (none)"} draws: "${x.text}"`)]; };
/** The spoken fields of a part, by kind (A.4). */
const PART_FIELDS = {
  point: ["point", "pointAlt", "simpler", "viewCaption"],
  card: ["prompt", "reask", "hindi", "right", "simpler", "why", "whyShort", "whyAlt", "viewCaption", "answerViewCaption"],
  remediation: ["say", "sayAlt", "simpler", "viewCaption"],
  worked: ["problem", "problemAlt", "simpler", "viewCaption", "answer", "why"],
  step: ["do", "why", "simpler", "result"],
};
const spokenOf = (x) => (x == null ? "" : typeof x === "string" ? x : typeof x === "object" ? String(x.hi ?? JSON.stringify(x)) : String(x));
/** Every part of a script with its spoken fields and board: [{ at, kind, fields, board, key }]. */
export function partsOf(s) {
  const out = [], put = (at, kind, o, board, extra = {}) => out.push({ at, kind, fields: Object.fromEntries(PART_FIELDS[kind].map((f) => [f, spokenOf(o?.[f])])), board: board ?? null, ...extra });
  for (const k of s?.skills ?? []) {
    const id = k.skillId.replace(/^.*-(s\d+)$/, "$1");
    for (const b of k.explain ?? []) {
      put(`${id} ${b.id} point`, "point", b, b.board);
      if (b.ask) put(`${id} ${b.id} card`, "card", b.ask, b.ask.board ?? b.board, { key: b.ask.key });
    }
    for (const r of k.remediation ?? []) {
      put(`${id} remediation ${r.targets.replace(/^.*-m-/, "")}`, "remediation", { ...r, sayAlt: r.sayAlt }, r.board ?? null, { altBoard: r.sayAlt?.board ?? null });
      if (r.then) put(`${id} remediation ${r.targets.replace(/^.*-m-/, "")} card`, "card", r.then, r.then.board ?? r.board ?? null, { key: r.then.key });
    }
    for (const c of k.checks ?? []) put(`${id} ${c.id}`, "card", c, c.board ?? null, { key: c.key });
    const we = k.workedExample;
    if (we) {
      put(`${id} worked`, "worked", we, we.board);
      (we.steps ?? []).forEach((x, j) => { put(`${id} worked step ${j}`, "step", x, we.board); if (x.ask) put(`${id} worked step ${j} ask`, "card", x.ask, we.board, { key: x.ask.key }); });
      if (we.yourStep) put(`${id} worked own step`, "card", we.yourStep, we.yourStep.board ?? we.board, { key: we.yourStep.key });
    }
  }
  if (s?.teachback) put("teachback", "card", s.teachback, s.teachback.board ?? null, { key: s.teachback.key });
  return out;
}
/** What changed between two versions of a script, part by part (A.4): [{ at, kind, board, key, changed: [[field, old, new]] }]. */
export function changedParts(sNew, sOld) {
  const old = new Map(partsOf(sOld).map((p) => [p.at, p]));
  return partsOf(sNew).flatMap((p) => {
    const o = old.get(p.at);
    const changed = Object.keys(p.fields).filter((f) => p.fields[f] !== (o?.fields?.[f] ?? "")).map((f) => [f, o?.fields?.[f] ?? "", p.fields[f]]);
    const boardMoved = o && JSON.stringify(o.board) !== JSON.stringify(p.board);
    return changed.length || boardMoved ? [{ at: p.at, kind: p.kind, board: p.board, key: p.key ?? null, boardMoved: !!boardMoved, isNew: !o, changed }] : [];
  });
}
const boardLine = (b) => (b?.template ? `${b.template} ${JSON.stringify(b.params ?? {})}` : "no board of its own");
/** The --since lines for one topic. */
export function sinceReport(sNew, sOld) {
  return changedParts(sNew, sOld).flatMap((c) => [
    `${c.at} [${c.kind}${c.isNew ? ", new" : ""}] over ${boardLine(c.board)}${c.boardMoved ? " (board changed)" : ""}${c.key != null ? `; key ${c.key}` : ""}`,
    ...c.changed.map(([f, a, b]) => `    ${f}: ${a ? `"${a}" → ` : ""}"${b}"`),
  ]);
}

// ======== Round d41 (order SK, docs/design/round7/rounds/d41/ORDER-checker.md): the rules round d39's readers applied by hand ========
/** Numbers said as words, read as numbers (d41 rule 6; rules 2 and 4 read them too): Hindi-English as the scripts write them, and
 *  English. "ek"/"one" stay unread (an article as often as a count: "ek chalk ka mark"), and "do" is a number only before a thing
 *  counted or a word that describes one ("do gaps", "do chhote hisse", "do-do"): "mila do", "bata do ki" are the verb. */
export const NUMBER_WORDS = { do: 2, two: 2, teen: 3, three: 3, chaar: 4, char: 4, four: 4, paanch: 5, panch: 5, five: 5, chhah: 6, chhe: 6, chheh: 6, chah: 6, six: 6,
  saat: 7, seven: 7, aath: 8, eight: 8, nau: 9, nine: 9, das: 10, ten: 10, gyarah: 11, gyaarah: 11, eleven: 11, barah: 12, baarah: 12, twelve: 12 };
const DO_BEFORE = /^(?:do|barabar|chhot\p{L}*|bad\p{L}*|rangeen|rangin|poor\p{L}*|nay\p{L}*|alag|lamb\p{L}*|gap\p{L}*|hiss\p{L}*|tukd\p{L}*|bhaag|parts?|pieces?|marks?|nishaan\p{L}*|khaan\p{L}*|baar|dost\p{L}*|bachch\p{L}*|log|roti\p{L}*|patti\p{L}*|line\p{L}*|lakeer\p{L}*|kon\p{L}*|kinaar\p{L}*|sir\p{L}*|ghar|dabb\p{L}*|cm|m|km|kg|g|metre|meter|ghant\p{L}*|minute|din|rupay\p{L}*|paise|sikk\p{L}*|chakkar|khamb\p{L}*|number|numbers|ank|bhinn|fraction\p{L}*|wholes?|aur)$/iu;
const ORDINAL_STEMS = { doosr: 2, teesr: 3, chauth: 4, paanchv: 5, chhath: 6, chhat: 6, saatv: 7, aathv: 8, naunv: 9, nauv: 9, dasv: 10 };
/** The numbers a text says, digits and words: a Set of strings ("2", "3/4"). With `ordinals`, a Hindi ordinal names its number too
 *  ("naunva gap" gives 9: what a given has said, rule 6 reads on its givens' side). With `ek`, "ek"/"one" before a thing counted is 1 too
 *  ("ek hissa rangeen"), and "aadha"/"aadhi"/"half" is 1/2 (d41 rule 4 reads a drawing's counts: "aadhi rangeen patti"). */
export function numbersSaid(t, { ek = false, ordinals = false } = {}) {
  const x = ungroupDigits(t);
  const out = new Set(x.match(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g)?.map((n) => n.replace(/\s+/g, "")) ?? []);
  for (const n of [...out]) if (n.includes("/")) n.split("/").forEach((k) => out.add(k));
  const w = x.toLowerCase().split(/[^\p{L}-]+/u).filter(Boolean).flatMap((y) => (y === "do-do" ? ["do", "do"] : y.split("-")));
  if (ek) w.forEach((y) => { if (/^(?:aadh[aie]|half)$/.test(y)) out.add("1/2"); });
  // ("the two angles", "the other two" is "dono", both: no count)
  w.forEach((y, i) => { const v = ek && (y === "ek" || y === "one") ? 1 : NUMBER_WORDS[y]; if (v == null) return; if ((y === "do" || v === 1) && !DO_BEFORE.test(w[i + 1] ?? "")) return;
    if (y === "two" && /^(?:the|other)$/.test(w[i - 1] ?? "")) return; out.add(String(v)); });
  if (ordinals) w.forEach((y) => { const m = /^(doosr|teesr|chauth|paanchv|chhath|chhat|saatv|aathv|naunv|nauv|dasv)[aeiā]+n?$/.exec(y); if (m) out.add(String(ORDINAL_STEMS[m[1]])); });
  return out;
}
/** The numbers a text says as words only (d41 rule 6): numbersSaid with its digits taken out. */
export const numberWordsSaid = (t) => numbersSaid(String(t ?? "").replace(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g, " "));
const d41Said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
const d41Fracs = (t) => [...String(t ?? "").matchAll(D35_FRAC)].map((m) => `${Number(m[1])}/${Number(m[2])}`);
/** A key's value as a script compares it, when the form is one number or fraction with at most one word after it: "7 dost" → "7",
 *  "₹1,200" → "1200", "1/4 km" → "1/4", "saat" → "7", "aath dost" → "8"; any other form ("2 se guna", "paanch bata teen", "kam") → null. */
export function keyValueOf(v) {
  const t = ungroupDigits(wordsAsDigits(String(v ?? "").trim().toLowerCase()).replace(/^(₹|rs\.?\s*)/, "")).replace(/[.!?]+$/, "").trim();
  const m = t.match(/^(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?(?:\s*(°|%|[\p{L}]+))?$/u);
  // (a fraction said in words is no whole number: "5 tihaai", "3 chauthaai")
  if (!m || /^(?:tiha+i|chautha+i|bata|by|upon|halves|thirds|quarters|\p{L}+ths)$/iu.test(m[3] ?? "")) return null;
  return m[2] ? `${Number(m[1])}/${Number(m[2])}` : String(Number(m[1]));
}
const D41_UNITS = { mm: "mm", cm: "cm", centimetre: "cm", centimeter: "cm", m: "m", metre: "m", meter: "m", km: "km", kilometre: "km", g: "g", gram: "g", kg: "kg", kilo: "kg",
  ml: "ml", l: "l", litre: "l", liter: "l", rupaye: "₹", rupees: "₹", rupee: "₹", paise: "paise", minute: "min", minutes: "min", ghante: "h", ghanta: "h", hour: "h", hours: "h" };
/** The measure unit a form or key names, if any ("2 centimetre" → "cm", "lagbhag 3 se 6 metre" → "m", "₹40" → "₹"). */
export const unitIn = (v) => { const t = String(v ?? "").toLowerCase(); if (/₹/.test(t)) return "₹"; const w = t.split(/[^\p{L}]+/u).find((x) => D41_UNITS[x]); return w ? D41_UNITS[w] : null; };
/** Every keyed card of a script in the order the walk poses them — each skill's explain asks, its worked steps' asks, its own step,
 *  its checks; then the closing question — [{ at, skillId, kind, card }]. A remediation's follow-up card is off this order. */
export function walkCards(s) {
  const out = [];
  for (const k of s?.skills ?? []) {
    const put = (id, kind, card) => { if (card?.prompt) out.push({ at: `${k.skillId}/${id}`, skillId: k.skillId, kind, card }); };
    for (const b of k.explain ?? []) put(b.id, "card", b.ask);
    (k.workedExample?.steps ?? []).forEach((x, j) => put(`workedExample.steps[${j}].ask`, "asked step", x.ask));
    put("workedExample.yourStep", "own step", k.workedExample?.yourStep);
    for (const c of k.checks ?? []) put(c.id, "check", c);
  }
  if (s?.teachback?.prompt) out.push({ at: "teachback", skillId: null, kind: "closing", card: s.teachback });
  return out;
}
/** The cards whose wrong answer the walk sends to remediation[j] of skill k (server/director/compile.js `remedy`: the remediation of
 *  the skill whose `targets` is the card's — a follow-up card's own `targets`, else its remediation's): [{ at, card }]. */
export function routedCards(k, j) {
  const r = k?.remediation?.[j];
  if (!r?.targets) return [];
  // (an asked worked step is told on a miss, never remediated — to-brain 052 B3, as rule 2 reads it: it routes nowhere. The classifier's
  // mix-up at turn time, knows.js remedyNow, can send a card to another remediation of the skill; that is not readable here)
  const own = [...(k.explain ?? []).map((b) => [b.id, b.ask]),
    ["workedExample.yourStep", k.workedExample?.yourStep], ...(k.checks ?? []).map((c) => [c.id, c]),
    ...(k.remediation ?? []).map((x, i) => [`remediation[${i}].then`, x.then && { ...x.then, targets: x.then.targets ?? x.targets }])];
  return own.filter(([, c]) => c?.prompt && c.targets === r.targets).map(([id, c]) => ({ at: `${k.skillId}/${id}`, card: c }));
}

// ---- d41 rule 1: a remediation never draws or names a fraction of a card that routes to it, nor its own follow-up card's key
/** reread-c6-ch07-t03.md B2, fixer-c6-ch07-t03.md second pass: s3 rem[1] (reached from e3 "9/12 … 12/16", wrongIfMis "12/16") drew 9/12
 *  and 3/4 and said "12 mein se 9 … 9 ÷ 3 = 3, 12 ÷ 3 = 4, toh 3/4": half of the card she returns to, and its then-card's key 3/4. The
 *  remediation's say, sayAlt and simpler, its board and its sayAlt's board, against every fraction in the prompt or key of each card
 *  that routes to it (routedCards) and its own then-card's key (a fraction, or any number). remediationKeyErrors keeps the keys of the
 *  cards still to come (it skips the own then-card). → [{ at, value, from, how }] */
export function remediationCardValueHits(s) {
  const out = [], TAUGHT = taughtBy(s);
  for (const k of s?.skills ?? []) (k.remediation ?? []).forEach((r, j) => {
    const at = `${k.skillId}/remediation[${j}]`, vals = new Map(), taught = TAUGHT.get(k.skillId) ?? new Set();
    // (a fraction in a routed card's prompt that the skill's points have taught — "1/3 matlab teen barabar hisson mein se ek" — is the
    // lesson, not the card's: taughtBy, as remediationKeyErrors reads it; a routed card's key is read always; the own then-card is the
    // follow-up, its key alone is read)
    for (const c of routedCards(k, j).filter((x) => !x.at.endsWith(`remediation[${j}].then`)))
      for (const [f, key] of [...d41Fracs(d41Said(c.card.prompt)).map((f) => [f, false]), ...d41Fracs(String(c.card.key ?? "")).map((f) => [f, true])])
        if (!vals.has(f) && (key || !taught.has(f))) vals.set(f, key ? `${c.at} (its key)` : c.at);
    // (the own then-card's key: a fraction, or a number above 10 — a small number in a teaching line is too common to read, as
    // remediationKeyErrors reads keys)
    const tk = keyValueOf(r.then?.key);
    if (r.then?.prompt && (/^\d+\/\d+$/.test(tk) || (/^\d+(?:\.\d+)?$/.test(tk) && Number(tk) > 10))) vals.set(tk.includes("/") ? `${Number(tk.split("/")[0])}/${Number(tk.split("/")[1])}` : tk, `${at}.then (its key)`);
    // (a then-card that compares fractions is answered by their lowest terms: "6/8 aur 15/20 … ya dono barabar?", key "the same", is
    // 3/4 and 3/4 — the reread's "its then-card's 3/4")
    for (const f of d41Fracs(d41Said(r.then?.prompt))) { const low = lowestTerms(f); if (low !== f && !vals.has(low)) vals.set(low, `${at}.then (${f} in lowest terms)`); }
    if (!vals.size) return;
    // (named as itself, or as its two counts said together — "12 mein se 9", "9 out of 12" — number words read as digits)
    const texts = [["say", r.say], ["sayAlt", r.sayAlt], ["simpler", r.simpler]];
    for (const [f, o] of texts) { const named = fractionsNamed(d41Said(o)), said = numbersSaid(d41Said(o));
      for (const [v, from] of vals) if (v.includes("/") ? named.has(v) : said.has(v)) out.push({ at: `${at}.${f}`, value: v, from, how: "names" }); }
    for (const [f, b] of [["board", r.board], ["sayAlt.board", r.sayAlt?.board]]) { if (!b?.template) continue; const d = drawnValues(b);
      for (const [v, from] of vals) if (v.includes("/") ? d.fracs.has(v) && shadedOrWritten(b, v) : false) out.push({ at: `${at}.${f}`, value: v, from, how: "draws" }); }
  });
  return out;
}
/** A text with its number words as digits ("aath mein se do" → "8 mein se 2"), as numbersSaid reads them. */
export function wordsAsDigits(t) {
  const parts = String(t ?? "").split(/([^\p{L}-]+)/u);
  const words = parts.map((y, i) => (i % 2 ? null : y.toLowerCase()));
  const next = (i) => { for (let j = i + 2; j < parts.length; j += 2) if (words[j]) return words[j]; return ""; };
  return parts.map((y, i) => { const w = words[i]; if (w == null || NUMBER_WORDS[w] == null) return y; if (w === "do" && !DO_BEFORE.test(next(i))) return y; return String(NUMBER_WORDS[w]); }).join("");
}
/** The fractions a text names: "a/b", or its two counts said together — "b mein se a", "b hisson mein se a", "a out of b". */
export function fractionsNamed(t) {
  const x = wordsAsDigits(t), out = new Set(d41Fracs(x));
  for (const m of x.matchAll(/(?<![\d/.])(\d+)\s+(?:[\p{L}]+\s+){0,2}?(?:mein|me|men)\s+se\s+(\d+)(?![\d/])/giu)) out.add(`${Number(m[2])}/${Number(m[1])}`);
  for (const m of x.matchAll(/(?<![\d/.])(\d+)\s+(?:[\p{L}]+\s+)?out\s+of\s+(?:the\s+)?(\d+)(?![\d/])/giu)) out.add(`${Number(m[1])}/${Number(m[2])}`);
  return out;
}
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** "9/12" → "3/4". */
export const lowestTerms = (f) => { const [a, b] = f.split("/").map(Number); const g = gcd(a, b) || 1; return `${a / g}/${b / g}`; };
/** A fraction a board shows as a fraction — a bar or whole with that many of those parts coloured, or written — not the unit 1/n every
 *  n-part bar implies (drawnValues reads both). */
function shadedOrWritten(b, v) {
  const [a, n] = v.split("/").map(Number), p = b.params ?? {};
  const bars = b.template === "fraction-bars@1" ? p.bars ?? [] : b.template === "wholes@1" ? p.wholes ?? [] : b.template === "fraction-parts@1" ? [p] : null;
  if (bars && bars.some((y) => (Array.isArray(y?.parts) ? y.parts.length : Number(y?.parts)) === n && (Array.isArray(y?.shade) ? y.shade.length : Number(y?.shade ?? 0)) === a)) return true;
  const r = resolveBoardRef(b), x = r.ok ? expandBoard(r.call) : null;
  const text = x?.ok ? (x.script?.ops ?? []).flatMap((o) => [o.text, o.label, ...(o.rows ?? []).flat()]).filter((y) => y != null).join(" ") : JSON.stringify(p);
  return d41Fracs(text).includes(v);
}

// ---- d41 rule 2: a step's (or card's) named wrong option is never the next card's key
/** third-c6-ch07-t01.md B1 (RULINGS R7): the worked example's own step named "7 dost" as its wrong option, and its whyAlt told why 7 fails;
 *  two turns later c1 asked for the fewest parts smaller than 1/6, key 7. A card's named wrong answers (wrongIfMis, wrongAnswers[].answer)
 *  against the key and accept forms of the next card the walk poses (walkCards). → [{ at, wrong, next, key }] */
export function wrongIsNextKeyHits(s) {
  const out = [], cards = walkCards(s);
  cards.forEach((c, i) => {
    const nx = cards[i + 1];
    // (an asked step's wrong answers are never read and its whyAlt never said — a miss there is told the step, to-brain 052 B3: it
    // names no option; it is still the next card of the card before it)
    if (!nx || c.kind === "asked step") return;
    // (numbers and fractions, keyValueOf: a two-way card's word options — "kam" / "zyada", "haan" / "nahi" — name no value of the next card)
    // (a named wrong answer's bare forms carry its unit: wrongIfMis ["5 cm", "5"] is 5 cm twice, never the next card's "5 hisse")
    const group = (fs) => { const u = fs.map(unitIn).find(Boolean) ?? null; return fs.map((f) => [f, unitIn(f) ?? u]); };
    const wrongs = [...group(wrongsOf(c.card)), ...(Array.isArray(c.card.wrongAnswers) ? c.card.wrongAnswers.flatMap((w) => group([w?.answer, ...(w?.accept ?? [])].filter((x) => x != null).map(String))) : [])];
    // (another unit is another quantity: a wrong "5 cm" is not the next card's "5 hisse", nor "4 centimetre" its "4 ribbon"; a bare accept
    // form carries the unit of its key — "3/8" under the key "3/8 litre")
    const nu = unitIn(nx.card.key), unitOf = (f) => unitIn(f) ?? nu;
    for (const [f, u] of wrongs) { const w = keyValueOf(f);
      const same = [nx.card.key, ...(nx.card.accept ?? [])].filter((x) => keyValueOf(x) === w && (!u || unitOf(x) === u));
      if (w && same.length && !out.some((x) => x.at === c.at && x.wrong === w)) out.push({ at: c.at, wrong: w, form: String(f), next: nx.at, key: String(nx.card.key), as: String(same[0]) }); }
  });
  return out;
}

// ---- d41 rule 3: an answer board's title or labels name only what it draws
/** reread-c5-ch02-t03.md B1: s3 rem[1].then's answer board drew one whole of seven parts, two coloured, titled "2/7 = 4/14": the 14 parts
 *  the title names are not drawn. A fraction n/d written in a whole's title or a bar's label, on a whole or bar of d' parts that d does
 *  not divide (d' parts group into d only when d divides d': "2/3" on 12 parts is drawn), where no whole or bar of the board has d parts. → [{ at, label, parts }] */
export function answerLabelHits(s) {
  const out = [];
  const walk = (o, p) => {
    if (Array.isArray(o)) return o.forEach((y, i) => walk(y, `${p}[${i}]`));
    if (!o || typeof o !== "object") return;
    const b = o.answerBoard;
    if (b?.template === "wholes@1" || b?.template === "fraction-bars@1") {
      const list = (b.template === "wholes@1" ? b.params?.wholes : b.params?.bars) ?? [], field = b.template === "wholes@1" ? "title" : "label";
      const counts = new Set(list.map((y) => (Array.isArray(y?.parts) ? y.parts.length : Number(y?.parts))));
      list.forEach((y, i) => { const n = Array.isArray(y?.parts) ? y.parts.length : Number(y?.parts);
        // (a label whose parts the drawn parts group into — "2/3" on 12 parts, 8 shaded — is drawn: the common denominator of a comparison)
        for (const f of d41Fracs(y?.[field])) { const d = Number(f.split("/")[1]); if (n % d !== 0 && !counts.has(d)) out.push({ at: `${p}.answerBoard.params.${b.template === "wholes@1" ? "wholes" : "bars"}[${i}].${field}`, label: String(y[field]), fraction: f, parts: n }); } });
    }
    for (const [k, v] of Object.entries(o)) if (k !== "answerBoard") walk(v, p ? `${p}.${k}` : k);
  };
  (s?.skills ?? []).forEach((k, i) => walk(k, `skills[${i}]`));
  if (s?.teachback) walk(s.teachback, "teachback");
  return out;
}

// ---- d41 rule 4: a remediation's say over a bars or wholes board names what is drawn
/** reader-c6-ch07-t03.md A: s1 rem[0]'s say "Chahe kaato ya milao, har hissa badalta hai…" over a 2/3 strip and the same strip in sixths
 *  passed SC2 (board-first scriptBoardSpoken), which passes any line over bars that write no number. Over a fraction-bars@1, wholes@1 or
 *  fraction-parts@1 board the say names every bar or whole drawn: its coloured parts of its parts as the fraction, or as its two counts
 *  (digits or words); an uncoloured one, its parts. SC2's own reading (scriptLineSays) with the board's counts in place of its labels.
 *  → [{ at, missing: [what] }] */
export function remediationBarsUnsaidHits(s) {
  const out = [];
  for (const k of s?.skills ?? []) (k.remediation ?? []).forEach((r, j) => {
    for (const [f, o, b] of [["say", r.say, r.board], ["sayAlt", r.sayAlt, r.sayAlt?.board]]) {
      if (!["fraction-bars@1", "wholes@1", "fraction-parts@1"].includes(b?.template) || b.auto) continue;
      const p = b.params ?? {}, list = b.template === "fraction-bars@1" ? p.bars ?? [] : b.template === "wholes@1" ? p.wholes ?? [] : [p];
      const line = [...numbersSaid(String(o?.hi ?? ""), { ek: true })].join(" ");
      // (a part left uncoloured names the drawing as well: "3 aur 8 khaanon ke, ek-ek khaana khaali" over 2/3 and 7/8)
      const missing = list.map((y) => { const n = Array.isArray(y?.parts) ? y.parts.length : Number(y?.parts), a = Array.isArray(y?.shade) ? y.shade.length : Number(y?.shade ?? 0);
        return [a > 0 ? `${a}/${n}` : String(n), a > 0 && a < n ? `${n - a}/${n}` : null]; }).filter(([v, u]) => !scriptLineSays(line, [v]) && !(u && scriptLineSays(line, [u]))).map(([v]) => v);
      if (missing.length) out.push({ at: `${k.skillId}/remediation[${j}].${f}`, missing, board: b.template, text: String(o?.hi ?? "") });
    }
  });
  return out;
}

// ---- d41 rule 6: numbers outside a remediation's givens, as words too
/** fixer-c5-ch02-t01.md third pass: s1 rem[0].simpler "ribbon ko do gaps mein kaatna ho toh … ek chalk ka mark …; teen gaps mein … do
 *  marks" passed the simpler rule of v22Errors (numbers … are not in its givens or key), which reads digits: the first pass had refused
 *  the same case as "2, 3". A remediation's simpler (its givens: its say, as v22Errors reads them) says no number outside them, its number
 *  words read as numbers (numbersSaid: "do" before a thing counted, "teen", "aath", "two"…); a given's ordinal ("naunva gap") names its
 *  number. The digits stay v22Errors' (this rule adds only the numbers said as words). → [{ at, lang, numbers }] */
export function remediationWordNumberHits(s) {
  const out = [], nums = (t) => new Set((ungroupDigits(t).match(/\d+(?:[./]\d+)?/g) ?? []));
  for (const k of s?.skills ?? []) (k.remediation ?? []).forEach((r, i) => {
    const givens = d41Said(r.say), had = new Set([...nums(givens), ...numbersSaid(givens, { ordinals: true })]);
    for (const lang of ["hi", "en"]) {
      const t = String(r.simpler?.[lang] ?? ""), digits = nums(t);
      const extra = [...numberWordsSaid(t)].filter((n) => !had.has(n) && !digits.has(n));
      if (extra.length) out.push({ at: `${k.skillId}/remediation[${i}].simpler`, lang, numbers: extra, text: t });
    }
  });
  return out;
}

// ---- d41 rule 7: R10, every asking says the numbers its answer needs
/** RULINGS R10 (the close of d39; rj-r8-numbers-left-on-the-board-only; tests/r7-learning-d10.test.mjs holds D10 for the worked problem):
 *  the c6-ch06-t01 rewrite moved the numbers of four askings onto the board only — the triangle's 4, 5 and 6 cm, the rectangle's 6 and 4
 *  cm, the khet's five sides, the kyari's 8, 9 and 14 m. "A figure's labels do not say its numbers": in every turn that asks, the numbers
 *  the answer needs are spoken in that turn, in the point, the card or the problem.
 *  The reading, made precise against the six live scripts (none fires): the numbers the asking's posing board WRITES (its labels, side
 *  values, items; a "?" is the question) that its answer's computation uses — the numbers its own reason (`why`, `whyShort`; for the worked
 *  problem `why` and `answer`) says, or every written number when the key is their sum (the khet's perimeter, a reason that says only
 *  "29 m") — less the key itself, a constant a mustSay before it defines (one stating a relation), or a unit fact (100, 1000, 60, 90, 180, 360), must be
 *  said, as digits or words (numbersSaid), in the turn that asks: a card with its beat's point; a follow-up card with its remediation's say;
 *  a check or the closing question alone; an own step with its worked problem and the steps told before it; the worked problem itself.
 *  Not read: a scale's tick labels (number-line-scale@1, fraction-line@1, number-line-hop@1 — reading the ruler is what such a card asks,
 *  c4-ch06-t01 s1); an asked step (R10 names none). A card that asks how a numeral on its board is read, written, named or placed
 *  (place-value@1, R10_READ; MAIN-RULINGS M7 and spokenKeyErrors: the number read stays on the board) is measured the same way, but
 *  its misses are R41 info lines (askingReadLines): which written number is the one read is not readable mechanically; a number the reason does not say, unless the key is the sum (see REPORT.md). Hindi only.
 *  → [{ at, kind, board, missing }] */
const R10_SCALES = /^(?:number-line-scale|fraction-line|number-line-hop)@/;
// (a card that asks how a numeral on the board is read, written or named — "words mein kaise padhoge", "numbers mein likha … sahi hai?",
// "kaunsa naam leta hai" — keeps it on the board only: spoken, it is the answer, spokenKeyErrors)
const R10_READ = /(?<![\p{L}])(?:words|shabdon|padh\p{L}*|likh\p{L}*|read|write|written|naam\s+leta|naam\s+kya)(?![\p{L}])/iu;
const R10_UNIT_FACTS = new Set(["60", "90", "100", "180", "360", "1000"]);
/** The numbers a board writes (its text, labels and rows; "?" texts and the axis 0 and 1 aside), as strings ("6", "3/8"). */
export function boardWrites(b) {
  if (!b?.template) return [];
  const r = resolveBoardRef(b), x = r.ok ? expandBoard(r.call) : null;
  if (!x?.ok) return [];
  const out = new Set(), texts = (x.script?.ops ?? []).flatMap((o) => [o.text, o.label, ...(o.rows ?? []).flat()]).filter((t) => t != null).map(String);
  // (an enumerated name — "Light 1" beside "Light 2", "Cake 1" — names a column, it is no number of the problem)
  const named = new Set(texts.map((t) => /^(\p{L}+)\s+\d$/u.exec(t.trim())?.[1]).filter(Boolean).filter((w, i, a) => a.indexOf(w) !== i));
  for (const t of texts) {
    if (/\?/.test(t) || named.has(/^(\p{L}+)\s+\d$/u.exec(t.trim())?.[1])) continue;
    for (const m of ungroupDigits(t).matchAll(/(?<![\d/.])(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?(?![\d/])/g)) out.add(m[2] ? `${m[1]}/${m[2]}` : String(Number(m[1])));
  }
  return [...out].filter((n) => n !== "0" && n !== "1");
}
export function askingNumberHits(s) {
  const out = [], hi = (o) => (o && typeof o === "object" ? String(o.hi ?? "") : String(o ?? ""));
  // (a constant a mustSay defines — "1 m = 100 cm", "1 = 10 tenths" — is recalled, not given: earlierKeyErrors' `defined`, read only
  // where the mustSay states a relation (=, ×, per, "mein … hote/hain") and only from the beats before the asking; a number a mustSay
  // names as an example, "5 cm", is no constant)
  const RELATION = /=|×|(?<![\p{L}])(?:per|har|mein\s+\d+|hote|hoti)(?![\p{L}])/iu, TAUGHT = new Map(), acc = new Set();
  for (const k of s?.skills ?? []) {
    for (const b of k.explain ?? []) { TAUGHT.set(`${k.skillId}/${b.id}`, new Set(acc));
      for (const m of b.mustSay ?? []) if (RELATION.test(d41Said(m))) for (const n of numbersSaid(d41Said(m))) acc.add(n); }
    TAUGHT.set(k.skillId, new Set(acc));   // (the worked example, checks and follow-ups come after every beat of their skill)
  }
  const ask = (at, kind, board, turn, reason, key, skillId, derived = "") => {
    if (!board?.template || R10_SCALES.test(board.template)) return;
    // (MAIN-RULINGS M7: a card whose answer is how a number is read or what a digit's place gives keeps that number on its held board;
    // every other given is still spoken. Which written number is the one read is not readable here: such a card's misses are info lines
    // (askingReadLines), never errors)
    const read = kind !== "worked problem" && (board.template === "place-value@1" || R10_READ.test(turn.slice(-400)));
    const w = boardWrites(board);
    if (!w.length) return;
    // (numbers compared by value: a group "080" written and said is 80; a digit a said number writes — the 7 of "0.7" rewritten
    // "7 tenths" on the board — is said with it)
    const norm = (set) => new Set([...set].map((n) => (/^\d+$/.test(n) ? String(Number(n)) : n)));
    // (a fraction in the reason is the fraction: "2/4 chakkar" uses no 4 the board writes as its parts)
    const kv = keyValueOf(key), taught = TAUGHT.get(at) ?? TAUGHT.get(skillId) ?? new Set(), why = norm(new Set([...d41Fracs(reason), ...numbersSaid(String(reason).replace(/\d+\s*\/\s*\d+/g, " "))]));
    const sum = /^\d+(?:\.\d+)?$/.test(kv ?? "") && w.length >= 2 && w.every((n) => /^\d+(?:\.\d+)?$/.test(n)) && Math.abs(w.reduce((a, n) => a + Number(n), 0) - Number(kv)) < 1e-9;
    const got = numbersSaid(derived);
    const need = w.filter((n) => (sum || why.has(n)) && n !== kv && !taught.has(n) && !R10_UNIT_FACTS.has(n) && !got.has(n));
    const have = norm(numbersSaid(turn)), digits = [...have].map((n) => n.replace(/\D/g, ""));
    const missing = need.filter((n) => !have.has(n) && !(n.includes("/") && n.split("/").every((y) => have.has(y))) && !(/^\d$/.test(n) && digits.some((d) => d.length > 1 && d.includes(n))));
    if (missing.length) out.push({ at, kind, board: board.template, missing, ...(read ? { read: true } : {}) });
  };
  for (const k of s?.skills ?? []) {
    const id = k.skillId, we = k.workedExample;
    for (const b of k.explain ?? []) if (b.ask?.prompt) ask(`${id}/${b.id}`, "card", b.ask.board ?? b.board, `${hi(b.point)} ${hi(b.ask.prompt)}`, `${hi(b.ask.why)} ${hi(b.ask.whyShort)}`, b.ask.key, id);
    (k.remediation ?? []).forEach((r, j) => { if (r.then?.prompt) ask(`${id}/remediation[${j}].then`, "follow-up", r.then.board ?? r.board, `${hi(r.say)} ${hi(r.then.prompt)}`, `${hi(r.then.why)} ${hi(r.then.whyShort)}`, r.then.key, id); });
    for (const c of k.checks ?? []) if (c.prompt) ask(`${id}/${c.id}`, "check", c.board, hi(c.prompt), `${hi(c.why)} ${hi(c.whyShort)}`, c.key, id);
    if (we?.problem) {
      // (a number the worked steps work out — "8 × 7 = 56", 7 — is no given of the problem)
      const y = we.yourStep, told = (we.steps ?? []).map((x) => `${hi(x.do)} ${x.result ?? ""} ${hi(x.told)}`).join(" ");
      ask(`${id}/workedExample`, "worked problem", we.board, hi(we.problem), `${hi(we.why)} ${hi(we.answer)}`, we.yourStep?.key ?? null, id, told);
      if (y?.prompt) ask(`${id}/workedExample.yourStep`, "own step", y.board ?? we.board, `${hi(we.problem)} ${told} ${hi(y.prompt)}`, `${hi(y.why)} ${hi(y.whyShort)}`, y.key, id);
    }
  }
  const t = s?.teachback;
  if (t?.prompt) ask("teachback", "closing", t.board, hi(t.prompt), `${hi(t.why)} ${hi(t.whyShort)}`, t.key, null);
  return out;
}

// ---- d41 MAIN-RULINGS M20: forms the grader reads as nothing, or as a phrase of the card's own question
/** S7's G4 run (accept forms "kahani A" and "story A" read as "kahani" / "story": the grader drops "a" as an English article, so a bare
 *  "kahani" was graded right; canon("A") is empty). With the grader's own normal form (`canon` of server/grading/script-answer.js, never a
 *  copy): (1) a card's key or accept form whose normal form is EMPTY — it says nothing the grader can hear; (2) an accept form whose normal
 *  form is the same answer (`sameAnswer`) as a phrase of the card's own prompt (one to four words) that is not itself one of the card's
 *  forms — a child who reads that phrase of the question back is credited. Every card d32Cards names (cards, follow-ups, checks, steps,
 *  the closing question). → [{ at, kind: "empty" | "echo", form, phrase? }] */
export function canonFormHits(s) {
  const out = [], tx = (t) => d27Norm(t);
  for (const c of d32Cards(s)) {
    const forms = [c.card.key, ...(c.card.accept ?? [])].filter((f) => f != null && String(f).trim()).map(String);
    const texts = new Set(forms.map(tx));
    forms.forEach((f, i) => { if (!gradeCanon(f).seq.length) out.push({ at: c.at, kind: "empty", form: f, field: i ? "accept" : "key" }); });
    const words = [c.card.prompt?.hi, c.card.prompt?.en].filter(Boolean).flatMap((t) => [tx(t).split(" ").filter(Boolean)]);
    const phrases = new Set(words.flatMap((w) => w.flatMap((_, i) => [1, 2, 3, 4].map((n) => w.slice(i, i + n)).filter((x, n) => x.length === n + 1).map((x) => x.join(" ")))));
    for (const f of forms.slice(1)) {
      const cf = gradeCanon(f);
      if (!cf.seq.length) continue;
      const hit = [...phrases].find((p) => !texts.has(p) && gradeCanon(p).seq.length && gradeSame(gradeCanon(p), cf));
      if (!hit) continue;
      // (the fault itself: the phrase is the form with words the grader drops taken out — "kahani" inside "kahani A", the "A" read as an
      // English article. Any other echo — "haan" against "hain haan", "the first" against "the first is", "0.30" against "0.3" — is the
      // question's own words for the answer, and is listed as info)
      // (a label letter only: the grader keeps "B" and "C" and drops "A" and "I" as English words; a filler it drops — "wali", "hai", "the" —
      // says the same answer, measured at 95 such forms on the 34 scripts, all honest)
      const fw = tx(f).split(" "), label = (w) => new RegExp(`(?<![\\p{L}])${w.toUpperCase()}(?![\\p{L}])`, "u").test(f);
      const drops = (p) => { const pw = p.split(" "); const gone = fw.filter((w) => !pw.includes(w)); return pw.length < fw.length && pw.every((w) => fw.includes(w)) && gone.length > 0 && gone.every((w) => /^\p{L}$/u.test(w) && label(w) && !gradeCanon(w).seq.length); };
      const lost = [...phrases].find((p) => !texts.has(p) && drops(p) && gradeCanon(p).seq.length && gradeSame(gradeCanon(p), cf));
      out.push(lost ? { at: c.at, kind: "lost", form: f, phrase: lost } : { at: c.at, kind: "echo", form: f, phrase: hit });
    }
  }
  return out;
}

// ---- d41: the gate
/** Rows where a d41 rule fires on a live script or on a worked staged one (c4-maths-ch01-t02, c4-maths-ch06-t01, c6-maths-ch07-t03),
 *  found when the rules were built (2026-12-09, docs/design/round7/rounds/d41/SK/REPORT.md): each a finding for main, the script left as
 *  it is. A listed row is skipped (printed with --d41 as an N41 line); every other row of every v2.3 script is held. A listed row the rule
 *  no longer fires on is an error: take it off. { topicId, rule, at, values, seen } — `at` as the rule's hit names it; `values` the values
 *  it was seen with (a fraction, a wrong answer, a number): a hit there with any other value is held (cold review A1: a listed row is the
 *  likeliest to be edited next, and its new fault must not hide behind the old one). */
export const D41_SEEN = [
  // rule 1
  { topicId: "c4-maths-ch05-t01", rule: 1, at: "c4-maths-ch05-t01-s2/remediation[0].sayAlt", values: ["1/3"], seen: "names 1/3, s2 c1's key (\"toh bhi uske laddoo 1/3 nahi ban jaate\")" },
  { topicId: "c5-maths-ch02-t03", rule: 1, at: "c5-maths-ch02-t03-s2/remediation[0].sayAlt", values: ["1/3"], seen: "names 1/3 (\"3 hisson mein se 1\"), s2 c1's own fraction (1/3 = ?/12)" },
  { topicId: "c5-maths-ch02-t03", rule: 1, at: "c5-maths-ch02-t03-s2/remediation[0].board", values: ["1/3"], seen: "draws 1/3 (3 parts, 1 shaded), s2 c1's own fraction" },
  { topicId: "c5-maths-ch02-t03", rule: 1, at: "c5-maths-ch02-t03-s3/remediation[0].sayAlt", values: ["1/4", "2/8"], seen: "names 1/4 and 2/8, s3 e1's two fractions (\"bas naam alag hain: 1/4 aur 2/8\")" },
  // rule 2
  { topicId: "c4-maths-ch05-t01", rule: 2, at: "c4-maths-ch05-t01-s2/e1", values: ["2"], seen: "wrong \"2\"; s2 e2's key is 2 (groups)" },
  { topicId: "c4-maths-ch05-t01", rule: 2, at: "c4-maths-ch05-t01-s3/e3", values: ["2"], seen: "wrong \"2 tukde\"; the s3 worked step 1's key is 2 (tukde)" },
  // rule 3
  { topicId: "c5-maths-ch02-t03", rule: 3, at: "skills[1].workedExample.yourStep.answerBoard.params.wholes[0].title", values: ["6/10", "9/15"], seen: "\"3/5 = 6/10 = 9/15\" over one whole of 5 parts" },
  { topicId: "c6-maths-ch07-t03", rule: 3, at: "skills[0].remediation[1].then.answerBoard.params.wholes[0].title", values: ["8/14"], seen: "\"4/7 = 8/14\" over 7 parts" },
  { topicId: "c6-maths-ch07-t03", rule: 3, at: "skills[1].explain[0].ask.answerBoard.params.bars[0].label", values: ["15/20"], seen: "\"15/20\" on a bar of 4 parts, 3 shaded" },
  { topicId: "c6-maths-ch07-t03", rule: 3, at: "skills[1].checks[0].answerBoard.params.wholes[0].title", values: ["12/21"], seen: "\"4/7 = 12/21\" over 7 parts" },
  { topicId: "c6-maths-ch07-t03", rule: 3, at: "skills[1].remediation[0].then.answerBoard.params.wholes[0].title", values: ["6/27"], seen: "\"2/9 = 6/27\" over 9 parts" },
  { topicId: "c6-maths-ch07-t03", rule: 3, at: "skills[1].remediation[1].then.answerBoard.params.wholes[0].title", values: ["6/14"], seen: "\"3/7 = 6/14\" over 7 parts" },
  { topicId: "c6-maths-ch07-t03", rule: 3, at: "skills[2].remediation[1].then.answerBoard.params.wholes[1].title", values: ["15/20"], seen: "\"3/4 = 15/20\" over 4 parts" },
  // rule 4
  { topicId: "c5-maths-ch02-t03", rule: 4, at: "c5-maths-ch02-t03-s2/remediation[0].say", values: ["1/3", "2/6"], seen: "\"Patti ka har hissa 2 mein kaato…\" over 1/3 and 2/6 bars: neither is named" },
  { topicId: "c6-maths-ch07-t03", rule: 4, at: "c6-maths-ch07-t03-s1/remediation[1].say", values: ["4/8"], seen: "\"Aadhi rangeen patti ke har hisse ko chaar mein kaato…\" over 1/2 and 4/8: 4/8 is not named" },
  // rule 8 (MAIN-RULINGS M20 (1))
  { topicId: "c5-maths-ch02-t03", rule: 8, at: "c5-maths-ch02-t03-s3/c2.accept", values: ["bilkul"], seen: "accept form \"bilkul\": canon empty (a filler); the grader reads a bare \"bilkul\" as \"haan\" before canon (BARE_YES, to-brain 052 B5), so the form is dead text, not a fault in grading" },
  // rule 6
  { topicId: "c5-maths-ch02-t01", rule: 6, at: "c5-maths-ch02-t01-s1/remediation[0].simpler", values: ["2", "3"], seen: "the source row: \"do gaps … teen gaps … do marks\" (the fixer kept the field, third pass)" },
  { topicId: "c5-maths-ch02-t01", rule: 6, at: "c5-maths-ch02-t01-s2/remediation[2].simpler", values: ["2"], seen: "\"do number mein bolo … do jagah … do alag number\" (2; the say has none)" },
  { topicId: "c6-maths-ch06-t01", rule: 6, at: "c6-maths-ch06-t01-s3/remediation[0].simpler", values: ["4", "2"], seen: "\"chaar bhujaon ko do jodiyon mein\" (4, and 2 in the en; the say has none)" },
];
/** Every d41 hit as { rule, at, msg }. */
export function d41Hits(s) {
  const r = (n) => ` (round d41 rule ${n})`;
  return [
    ...remediationCardValueHits(s).map((h) => ({ rule: 1, at: h.at, vals: [h.value], msg: `${h.at}: ${h.how} ${h.value}, a fraction or key of ${h.from}, which routes to it: a remediation never draws or names a fraction of a card that routes to it, nor its follow-up card's key${r(1)}` })),
    ...wrongIsNextKeyHits(s).map((h) => ({ rule: 2, at: h.at, vals: [h.wrong], msg: `${h.at}: its named wrong answer "${h.form}" is ${h.next}'s key (${h.key}, as "${h.as}"), the next card posed: a named wrong option is never the next card's key (RULINGS R7)${r(2)}` })),
    ...answerLabelHits(s).map((h) => ({ rule: 3, at: h.at, vals: [h.fraction], msg: `${h.at}: "${h.label}" names ${h.fraction} over ${h.parts} parts, and no whole or bar of the board has ${h.fraction.split("/")[1]}: an answer board's title or label names only what it draws${r(3)}` })),
    ...remediationBarsUnsaidHits(s).map((h) => ({ rule: 4, at: h.at, vals: h.missing, msg: `${h.at}: says nothing of ${h.missing.join(", ")}, drawn on its ${h.board} board: over bars or wholes the say names each drawing — its coloured parts of its parts, as the fraction or as the two counts${r(4)}` })),
    ...askingNumberHits(s).filter((h) => !h.read).map((h) => ({ rule: 7, at: h.at, vals: h.missing, msg: `${h.at}: its ${h.board} board writes ${h.missing.join(", ")}, which its answer uses, and the turn that asks never says ${h.missing.length > 1 ? "them" : "it"}: every asking says the numbers its answer needs (RULINGS R10)${r(7)}` })),
    ...canonFormHits(s).filter((h) => h.kind === "empty").map((h) => ({ rule: 8, at: `${h.at}.${h.field}`, vals: [h.form], msg: `${h.at}: its ${h.field === "key" ? "key" : "accept form"} "${h.form}" is nothing to the grader (canon empty, server/grading/script-answer.js): it is matched only by its exact words ("A" is, "A wali kahani" by another form, "sirf A" goes to the model) — name the answer in words the grader reads (MAIN-RULINGS M20)${r(8)}` })),
    ...canonFormHits(s).filter((h) => h.kind === "lost").map((h) => ({ rule: 9, at: `${h.at}.accept`, vals: [h.form], msg: `${h.at}: its accept form "${h.form}" is read as "${h.phrase}" — the grader drops its label letter — so a child who reads "${h.phrase}" back from the question is credited: name the option another way ("pehli", "B wali" …) (MAIN-RULINGS M20)${r(9)}` })),
    ...remediationWordNumberHits(s).map((h) => ({ rule: 6, at: h.at, vals: h.numbers, msg: `${h.at}${h.lang === "en" ? " (en)" : ""}: says ${h.numbers.join(", ")} in words, outside its givens (its say): a number word is a number${r(6)}` })),
  ];
}
const d41Listed = (s, h) => D41_SEEN.find((x) => x.topicId === s?.topicId && x.rule === h.rule && x.at === h.at && (h.vals ?? []).every((v) => (x.values ?? []).includes(v))) ?? null;
/** Round d41's errors: rules 1-4, 6 and 7 on every v2.3 script (structureErrorsV2), its D41_SEEN rows aside. Rule 5 is d30Errors' reading. */
export function d41Errors(s) {
  const hits = d41Hits(s), e = hits.filter((h) => !d41Listed(s, h)).map((h) => h.msg);
  for (const x of D41_SEEN.filter((y) => y.topicId === s?.topicId)) if (!hits.some((h) => h.rule === x.rule && h.at === x.at)) e.push(`D41_SEEN ${x.at}: listed for rule ${x.rule}, but the rule no longer fires there: take it off the list (round d41)`);
  return e;
}
/** The listed rows, for --d41: N41 lines. */
/** M20 (2)'s broad reading — an accept form the same answer as any other phrase of its question — as info lines (--d41-echo): measured at
 *  618 on the 34 scripts, nearly all honest (a yes/no card's "haan" against "… hain haan?", "the first" against "the first is", "0.30" against
 *  "0.3"): too often for a rule, so only the label-letter collapse (rule 9) is held. */
export const canonEchoLines = (s) => canonFormHits(s).filter((h) => h.kind === "echo").map((h) => `E41 ${h.at}: accept form "${h.form}" is the grader's same answer as "${h.phrase}" in its own question (M20 (2), info)`);
/** Rule 7's read-aloud and place-value cards (M7): numbers their board writes that the turn does not say — the number read stays on the
 *  board; any other given among them should be said. Info lines. */
export const askingReadLines = (s) => askingNumberHits(s).filter((h) => h.read).map((h) => `R41 ${h.at}: a card that asks how a number on its ${h.board} board is read or placed; the turn does not say ${h.missing.join(", ")} (M7: the number read stays on the board, any other given is said; read by hand)`);
export const d41ReportLines = (s) => [...deadCaptionLines(s), ...askingReadLines(s)].concat(d41Hits(s).filter((h) => d41Listed(s, h)).map((h) => `N41 ${h.msg.replace(/ \(round d41 rule \d\)$/, "")} [D41_SEEN: ${d41Listed(s, h).seen}] (round d41 rule ${h.rule})`));

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
  const topics = args.includes("--all") ? allTopics() : args.filter((a, i) => !a.startsWith("--") && !["--blind", "--keys", "--since"].includes(args[i - 1]));
  if (!topics.length) { console.error("usage: check.mjs <topicId> [--blind q.json --keys k.json] | --all"); process.exit(2); }
  let bad = 0;
  // (Learning 019 Part 2: --standard holds the named staged scripts to the pilots' standard for this run only, as STANDARD_STAGED does
  // for good; the v2.4 rules — second wordings, reasks, the wrap — fire once a script has its teachback)
  if (args.includes("--standard")) for (const t of topics) if (!STANDARD_STAGED.includes(t)) STANDARD_STAGED.push(t);
  // (Learning 020: --d32 holds the named scripts to the 020 rules for this run only, as D32_READY does for good)
  if (args.includes("--d32")) for (const t of topics) { if (!D32_READY.includes(t)) D32_READY.push(t); if (!D32_PICTURES_READY.includes(t)) D32_PICTURES_READY.push(t); }
  // (Learning 021: --d33 holds the named scripts to the 021 rules for this run only, as D33_READY does for good)
  if (args.includes("--d33")) for (const t of topics) if (!D33_READY.includes(t)) D33_READY.push(t);
  // (Learning 022: --d34 holds the named scripts to the 022 rules for this run only, as D34_READY does for good)
  if (args.includes("--d34")) for (const t of topics) if (!D34_READY.includes(t)) D34_READY.push(t);
  // (Learning 023: --d35 holds the named scripts to the 023 rules for this run only, as D35_READY does for good)
  if (args.includes("--d35")) for (const t of topics) if (!D35_READY.includes(t)) D35_READY.push(t);
  // (Learning 024: --d36 holds the named scripts to the 024 rules for this run only, as D36_READY does for good)
  if (args.includes("--d36")) for (const t of topics) if (!D36_READY.includes(t)) D36_READY.push(t);
  for (const t of topics) {
    const r = await checkTopic(t);
    console.log(`${t}: ${r.ok ? "ok" : "FAIL"}  structure ${r.structure.length}, boards ${r.boards.length}, runtime ${r.runtime.length}; W6 left to turn time on ${r.timingOnly.length}`);
    for (const x of [...r.structure.map((m) => `  S ${m}`), ...r.boards.map((m) => `  W ${m}`), ...r.runtime.map((m) => `  V ${m}`)]) console.log(x);
    // (Learning 017 A: the fit of every pair that shares a turn, measured; a remediation over its limit is reported, never failed)
    if (isD29(scriptOf(t)) || args.includes("--fit")) for (const m of fitReport(scriptOf(t))) console.log(`  F ${m}`);
    if (isD29(scriptOf(t))) for (const m of d30Report(scriptOf(t))) console.log(`  F ${m}`);
    if (isD29(scriptOf(t)) || args.includes("--fit")) for (const m of stepWhyAltLines(scriptOf(t))) console.log(`  F ${m}`);
    // (Learning 019 A.4: every point, remediation, card and worked example whose spoken text changed since a named commit, with its
    // board and key: main reads each against its board and card before a run)
    if (opt("--since")) {
      const rel = relative(ROOT, join(SCRIPTS, `${t}.json`));
      let old = null; try { old = JSON.parse(execFileSync("git", ["show", `${opt("--since")}:${rel}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 26 })); } catch { old = null; }
      const lines = sinceReport(scriptOf(t), old ?? { skills: [] });
      console.log(`  C changed since ${opt("--since")}${old ? "" : " (the script is not in that commit: every part is new)"}: ${lines.filter((x) => !x.startsWith(" ")).length} parts`);
      for (const m of lines) console.log(`  C ${m}`);
    }
    // (director18 D13: a manual-read list, never a gate — whys with no verb found after code's "kyunki")
    // (Learning 020 rules 3 and 8: stated-rule sentences for the independent reader, askWhole candidates for main; a listing, never a gate)
    if (args.includes("--rules")) for (const m of d32Listing(scriptOf(t))) console.log(`  ${m}`);
    // (Learning 021 rules 2 and 4: the whyAlt-as-help lines and the operation pairs; listings, never a gate)
    if (args.includes("--rules")) for (const m of [...whyAltHelpLines(scriptOf(t)), ...operationPairs(scriptOf(t))]) console.log(`  ${m}`);
    // (Learning 021 rule 3: the cards whose posing board draws their answer, for main to confirm)
    if (args.includes("--d33") || args.includes("--rules")) for (const m of boardAnswerLines(scriptOf(t))) console.log(`  ${m}`);
    // (Learning 022: the comparison sentences, computed (C); the givens that change (G) and the names on cards (N): report lines)
    if (args.includes("--rules")) for (const m of comparisonLines(scriptOf(t))) console.log(`  ${m}`);
    if (args.includes("--d34") || args.includes("--rules")) for (const m of d34ReportLines(scriptOf(t))) console.log(`  ${m}`);
    // (Learning 023: rule 6's frames (F6), the first turn's count (T), card reasons over an answer board (D): lines for a reader)
    if (args.includes("--d35") || args.includes("--rules")) for (const m of d35ReportLines(scriptOf(t))) console.log(`  ${m}`);
    // (Learning 024: the first turn with its start line (T36) and the answer values no board draws (P): lines, only with --d36)
    if (args.includes("--d36")) for (const m of d36ReportLines(scriptOf(t))) console.log(`  ${m}`);
    // (round d41: the rows D41_SEEN lists — findings on live and worked scripts the rules skip — as N41 lines, only with --d41)
    if (args.includes("--d41")) for (const m of d41ReportLines(scriptOf(t))) console.log(`  ${m}`);
    if (args.includes("--d41-echo")) for (const m of canonEchoLines(scriptOf(t))) console.log(`  ${m}`);
    if (args.includes("--manual")) { const sc = scriptOf(t); for (const m of sc && (sc.version ?? 1) >= 2.3 ? whyVerbErrors(sc) : []) console.log(`  M ${m}`); }
    if (!r.ok) bad++;
    if (opt("--blind")) {
      const p = blindPacket(t);
      writeFileSync(opt("--blind"), JSON.stringify({ questions: p.questions, workedExamples: p.examples }, null, 1));
      if (opt("--keys")) writeFileSync(opt("--keys"), JSON.stringify(p.keys, null, 1));
      console.log(`  blind packet: ${p.questions.length} questions, ${p.examples.length} worked examples → ${opt("--blind")}`);
    }
  }
  // (Learning 023 rule 7: the aside replies' kinds, read once a run: an error with --d35, else a printed note)
  {
    const r7 = existsSync(ASIDE_REPLIES_FILE) ? replyKindErrors(JSON.parse(readFileSync(ASIDE_REPLIES_FILE, "utf8"))) : [];
    if (r7.length) console.log(`data/lesson-aside-replies.json: ${args.includes("--d35") ? "FAIL" : "note"}  rule 7 ${r7.length}`);
    for (const m of r7) console.log(`  ${args.includes("--d35") ? "S" : "note"} ${m}`);
    if (r7.length && args.includes("--d35")) bad++;
  }
  process.exit(bad ? 1 : 0);
}

/** director20 R1 (dc-r8-director20): data/lesson-aside-replies.json, her authored lines around an aside, per kind. Every kind
 * has 3 returns (one question on {aside}), 3 replies (one {word} slot, no question), 2 plain (no slot, no question); the sad
 * set has 3 replies (no slot, no question). No other slot; at most 16 words; no named topic (TOPICS) in her own words. */
export function asideReplyErrors(d) {
  const e = [], KINDS = ["sport", "show", "food", "people", "game", "other"];
  const words = (t) => String(t).replace(/\{[a-z]+\}/g, "X").split(/\s+/).filter(Boolean).length;
  const form = (at, f, { slot, question }) => {
    for (const lang of ["hi", "en"]) { const t = String(f?.[lang] ?? "").trim(), w = `${at}${lang === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${w}: empty`); continue; }
      const slots = t.match(/\{[^}]*\}/g) ?? [];
      if (slot ? slots.length !== 1 || slots[0] !== slot : slots.length) e.push(`${w}: ${slot ? `exactly one ${slot}` : "no slot"}`);
      if (question ? !/[?？]$/.test(t) || (t.match(/[?？]/g) ?? []).length !== 1 : /[?？]/.test(t)) e.push(`${w}: ${question ? "one question, nothing after it" : "asks nothing"}`);
      if (words(t) > 16) e.push(`${w}: ${words(t)} words > 16`);
      // (main on director20: she claims no feeling of her own, she is an AI)
      if (/\bmujhe\b[^.]*\b(laga|lagi|lagta|lagti)\b|\bbura laga\b|\bkhushi hui\b|\bachha laga\b|\bI(?:'m| am) (?:sorry|glad|happy|sad)\b|\bI (?:feel|felt|love|like)\b/i.test(t)) e.push(`${w}: claims a feeling of her own`);
    }
  };
  for (const k of KINDS) { const v = d?.kinds?.[k];
    if (!v) { e.push(`kinds.${k}: missing`); continue; }
    if ((v.returns ?? []).length !== 3) e.push(`kinds.${k}.returns: 3 forms`);
    if ((v.replies ?? []).length !== 3) e.push(`kinds.${k}.replies: 3 forms`);
    if ((v.plain ?? []).length !== 2) e.push(`kinds.${k}.plain: 2 forms`);
    (v.returns ?? []).forEach((f, i) => form(`kinds.${k}.returns[${i}]`, f, { slot: "{aside}", question: true }));
    // (main on director20: a return never assumes an activity the kind does not guarantee: a person or an 'other' aside was
    // not played or eaten)
    if (k === "people" || k === "other") (v.returns ?? []).forEach((f, i) => { if (/\b(khela|kheli|khele|khelte|khaya|khayi|khaye|khaate|dekha|dekhi|padha|banaya|played|ate|watched|eaten)\b/i.test(`${f?.hi} ${f?.en}`)) e.push(`kinds.${k}.returns[${i}]: assumes an activity (played, ate, watched) the kind does not guarantee`); });
    (v.replies ?? []).forEach((f, i) => form(`kinds.${k}.replies[${i}]`, f, { slot: "{word}", question: false }));
    (v.plain ?? []).forEach((f, i) => form(`kinds.${k}.plain[${i}]`, f, { slot: null, question: false }));
    // (director21 R3: phraseReplies[i] answers returns[i]; one {phrase}, said back about the child; no fact, no taste of hers)
    if (v.phraseReplies) {
      if (v.phraseReplies.length !== (v.returns ?? []).length) e.push(`kinds.${k}.phraseReplies: one per return (${(v.returns ?? []).length})`);
      v.phraseReplies.forEach((f, i) => {
        form(`kinds.${k}.phraseReplies[${i}]`, f, { slot: "{phrase}", question: false });
        if (/\b(mujhe|mera|meri|mere|main|I|my|me)\b/.test(`${f?.hi} ${f?.en}`)) e.push(`kinds.${k}.phraseReplies[${i}]: says nothing of hers (a taste, a fact about her)`);
      });
    }
  }
  if ((d?.sad?.replies ?? []).length !== 3) e.push("sad.replies: 3 forms");
  (d?.sad?.replies ?? []).forEach((f, i) => form(`sad.replies[${i}]`, f, { slot: null, question: false }));
  return e;
}

/** director20 W1 (dc-r8-director20; "line… rekha", "Square… varg", "group… samooh" in one turn): one term per idea per spoken
 * form. No { hi } form holds both words of a twin pair (data/lesson-twins.json). Allowed: the `terms` glossary, and a gloss
 * that introduces a term in a point or its mustSay ("line yaani rekha", "acute angle, yaani nyun kon", "obtuse angle, adhik
 * kon"). "question mark" is not the twin of nishaan. */
export function oneTermErrors(s) {
  const glossed = new Map();
  const e = [], wre = (w) => `(?<![\\p{L}])${w.replace(/\s+/g, "\\s+")}(?![\\p{L}])`;
  const walk = (x, path) => {
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, `${path}[${i}]`));
    if (!x || typeof x !== "object" || x.template) return;
    if (typeof x.hi === "string") {
      const t = x.hi.replace(/question\s+mark/gi, "");
      for (const p of TWINS) {
        const en = p.en.find((w) => new RegExp(wre(w), "iu").test(t)), hi = p.hi.find((w) => new RegExp(wre(w), "iu").test(t));
        if (!en || !hi) continue;
        const m = /\.(point|mustSay\[\d+\])$/.test(path) ? [[en, hi], [hi, en]].map(([a, b]) => t.match(new RegExp(`(\\p{L}+\\s+)?${wre(a)}(\\s+\\p{L}+)?\\s*,?\\s*(yaani\\s+)?(\\p{L}+\\s+)?${wre(b)}`, "iu"))).find(Boolean) : null;
        if (!m) { e.push(`${path}: "${en}" and "${hi}" in one form: one term per idea (twins.json)`); continue; }
        // (a gloss introduces one term once per script: keyed by the glossed phrase; a point and its own mustSay are one beat)
        // (the word before a gloss names the term only when it is not a function word: "acute angle" vs "obtuse angle")
        const term = m[0].toLowerCase().replace(/\s+/g, " ").replace(/^(bhi|par|ki|ka|ke|yeh|ye|woh|wo|toh|aur|use|is|us|ek|jo|hai|hain|the|a|an|this|that|and|its) /, ""), beat = path.replace(/\.(point|mustSay\[\d+\])$/, "");
        if (glossed.has(term) && glossed.get(term) !== beat) e.push(`${path}: "${m[0]}" glossed again: a term is glossed once per script`);
        else glossed.set(term, beat);
      }
    }
    for (const [k, v] of Object.entries(x)) if (k !== "hi" && k !== "en") walk(v, path ? `${path}.${k}` : k);
  };
  walk(s.skills, "skills");
  return e;
}

/** The keyed cards of a script in walk order: [where, card, posing board]. */
function cardsInOrder(s) { return s.skills.flatMap((k) => [...k.explain.filter((b) => b.ask).map((b) => [`${k.skillId}/${b.id}`, b.ask, b.ask.board ?? b.board, "ask"]),
  ...(k.workedExample?.yourStep ? [[`${k.skillId}/workedExample.yourStep`, k.workedExample.yourStep, k.workedExample.yourStep.board ?? k.workedExample.board, "yourStep"]] : []),
  ...k.checks.map((c) => [`${k.skillId}/${c.id}`, c, c.board, "check"]), ...k.remediation.map((r, i) => r.then && [`${k.skillId}/remediation[${i}].then`, r.then, r.then.board, "then"]).filter(Boolean)]); }

/** main on the staged reader pass, batch 1 (c5-ch02-t03 s2 e2 repeats s1 e2; s2 c3 "3/4 = ?/8" answered in s1 e3's why; c7 s2
 * c1 = s2 e1; a then-card reusing check c2's exact numbers): the same question is never asked twice in a script — two cards
 * with the same prompt numbers and the same key — and a then-card never reuses a check's exact prompt numbers. */
export function repeatErrors(s) {
  const e = [], said = (x) => [x?.hi, x?.en].filter(Boolean).join(" ");
  const nums = (t) => (String(t ?? "").replace(/,(?=\d{3}\b)/g, "").match(/\d+(?:[./]\d+)?/g) ?? []).sort().join(" ");
  const keyOf = (c) => String(c.key ?? "").toLowerCase().replace(/[^\p{L}\p{N}/.]+/gu, " ").trim();
  const seen = new Map(), checkNums = new Map();
  for (const [where, c, , kind] of cardsInOrder(s)) {
    const n = nums(c.prompt?.hi ?? c.prompt?.en);
    if (!n) continue;
    const sig = `${n}|${keyOf(c)}`;
    if (seen.has(sig)) e.push(`${where}: asks the same as ${seen.get(sig)} (numbers ${n}, key ${c.key}): one question once per script`);
    else seen.set(sig, where);
    if (kind === "check") checkNums.set(n, where);
    if (kind === "then" && checkNums.has(n) && (n.split(" ").length >= 2 || n.split(" ").some((x) => Number(x) > 10))) e.push(`${where}: reuses ${checkNums.get(n)}'s exact numbers (${n}): a then-card asks something new`);
  }
  return [...new Set(e)];
}

/** main on batch 1 (c6/c7: "bagal wala kona", "theek saamne wala" said over separate angles): a card about crossing lines is
 * posed on a board that draws the crossing (lines@1 kind cross), never on angle@1, which draws separate angles. */
function crossingRe() { return /\b(crossing|kaat(?:-|\s)?t[ie]|kaatti|kat(?:-|\s)?ti|saamne wal[aie]|bagal wal[aie]|vertically opposite|shirshabhimukh|linear pair|rekhik yugm)\b/i; }
export function crossingBoardErrors(s) {
  const e = [], said = (x) => [x?.hi, x?.en].filter(Boolean).join(" ");
  for (const k of s.skills) {
    for (const b of k.explain) if (b.ask) { const board = b.ask.board ?? b.board;
      if (board?.template === "angle@1" && crossingRe().test(`${said(b.point)} ${said(b.ask.prompt)} ${said(b.ask.why)}`)) e.push(`${k.skillId}/${b.id}: speaks of crossing lines over angle@1 (separate angles): pose it on lines@1 { kind: "cross" }`); }
    for (const [where, c, board] of cardsInOrder({ skills: [{ ...k, explain: [] }] }))
      if (board?.template === "angle@1" && crossingRe().test(`${said(c.prompt)} ${said(c.why)}`)) e.push(`${where}: speaks of crossing lines over angle@1 (separate angles): pose it on lines@1 { kind: "cross" }`);
  }
  return e;
}

/** main on the 361 ungrounded marks: an answer board's mark is derived only from the card's key — a keyed angle (by name or by
 * its drawn degrees), a keyed column title or item, a keyed hop landing, a keyed place or digit value — never from a guess
 * about which side or which angle. A compare `add` is refused (its column is a guess). */
export function markGroundErrors(s) {
  const e = [], num = (x) => { const m = String(x ?? "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/); return m ? Number(m[0]) : null; };
  const norm = (x) => String(x ?? "").toLowerCase().replace(/[₹°,]/g, "").replace(/\b(angle|kon|wala|wali|ka|ki|ke)\b/g, " ").replace(/\s+/g, " ").trim();
  for (const [where, c] of cardsInOrder(s)) {
    const ab = c.answerBoard, m = ab?.params?.mark;
    if (!m || !["angle@1", "compare@1", "number-line-hop@1", "place-value@1"].includes(ab.template)) continue;
    const forms = [c.key, ...(c.accept ?? [])].map(norm).filter(Boolean), p = ab.params;
    let ok = true;
    if (ab.template === "angle@1") { const a = p.angles?.[m.index]; ok = !!a && (forms.some((f) => a.name && norm(a.name).endsWith(f)) || num(c.key) === a.deg); }
    if (ab.template === "compare@1") { const col = p[m.side];
      ok = !m.add && !!col && (m.item === undefined ? forms.some((f) => norm(col.title) === f || norm(col.title).includes(f)) : forms.some((f) => norm(col.items?.[m.item]) === f)); }
    if (ab.template === "number-line-hop@1") { let at = Number(p.start ?? 0); const lands = (p.hops ?? []).map((h) => (at += Number(h)));
      ok = m.land ? lands.at(-1) === num(c.key) : lands[m.hop] === num(c.key); }
    if (!ok) e.push(`${where}.answerBoard.mark: not named by the card's key (${c.key}): a mark is derived from the key only`);
  }
  return e;
}

/** main on batch 3 (c5-ch01-t01: "60,040 ko words mein padho", "8,06,125 … lakh?"): her voice speaks a numeral in words
 * (server/voice/spoken.js, the same renderer), so a card whose key — or an accept form — can be heard in the spoken form of
 * its own prompt gives its answer aloud. The number goes on the board only, and the prompt points at it. A key the written
 * prompt already offers (a choice card) is the `leaks` rule's, not this one's. */
// (a spoken number heard whole: "three hundred" inside "three hundred sixty", "thirty" inside "thirty six", is another number)
function inNumber(sp, sf) {
  const NUMTOK = /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakh|lakhs|crore|crores|point|upon)$/;
  for (let i = sp.indexOf(sf); i >= 0; i = sp.indexOf(sf, i + 1)) {
    const prev = sp.slice(0, i).trim().split(" ").at(-1) ?? "", next = sp.slice(i + sf.length).trim().split(" ")[0] ?? "";
    const sfFirst = sf.trim().split(" ")[0], sfLast = sf.trim().split(" ").at(-1);
    if ((NUMTOK.test(sfFirst) && NUMTOK.test(prev)) || (NUMTOK.test(sfLast) && NUMTOK.test(next))) continue;
    return true;
  }
  return false;
}
function spNorm(t) { return ` ${String(t ?? "").toLowerCase().replace(/[-‐–]/g, " ").replace(/[^\p{L}\p{N}/.]+/gu, " ").replace(/\s+/g, " ").trim()} `; }
export function spokenKeyErrors(s) {
  const e = [];
  for (const [where, c] of cardsInOrder(s)) for (const [lang, mode] of [["hi", "hinglish"], ["en", "english"]]) {
    const raw = c.prompt?.[lang];
    if (!raw) continue;
    // (a choice card names its options aloud: "kaunsa bada hai, 987 ya 1012?" is the leaks rule's, not this one's)
    if (/\s(ya|or)\s/i.test(` ${raw} `)) continue;
    // (a place-value or read-aloud card: "7382 mein 7 ki value?" is answered by the "seven thousand" she says inside the number)
    const place = /\b(value|jagah|place|expanded|keemat|kimat|sthaan|words|shabdon|padh|read)\b/i.test(raw);
    const sp = spNorm(toSpoken(raw, { mode })), rw = spNorm(String(raw).replace(/(\d),(?=\d{2,3}\b)/g, "$1"));
    for (const f of [c.key, ...(c.accept ?? [])].map((v) => String(v ?? "").trim()).filter(Boolean)) {
      if (YESNO.test(f)) continue;
      const sf = spNorm(toSpoken(f, { mode }));
      if (sf.trim().length < 3 || (!/\s/.test(sf.trim()) && (NUMWORD.test(sf.trim()) || YESNO.test(sf.trim()) || COMMON.test(sf.trim())))) continue;
      if ((place ? sp.includes(sf) : inNumber(sp, sf)) && !rw.includes(spNorm(f.replace(/(\d),(?=\d{2,3}\b)/g, "$1"))) && !rw.includes(sf)) { e.push(`${where}: its key "${f}" is heard in its own spoken prompt ("${toSpoken(raw, { mode }).slice(0, 80)}"): put the number on the board only and point at it`); break; }
    }
  }
  return [...new Set(e)];
}

/** main on batch 3 (c4-ch09: "4 × 7 = 28" said four times before c1 asks 4 × 7): a card's key is never stated in an earlier
 * spoken field of its skill — hook, points, mustSay, simplers, whys, the worked example, earlier cards — unless the card's own
 * prompt names it (a choice). Numbers above 10 and fractions, by their unit-free value; word keys by keyValues. And a then-card's
 * key is never stated in any why, point or worked line of its skill (a remediation fires after them). */
export function earlierKeyErrors(s) {
  const e = [];
  const said = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const core = (v) => { const m = String(v ?? "").trim().replace(/^(₹|rs\.?\s*)/i, "").replace(/,(?=\d{2,3}\b)/g, "").match(/^(\d+(?:[./]\d+)?)(?:\s*(?:°|%|[\p{L}.]{1,8}))?$/u); if (!m) return null; return /^\d+$/.test(m[1]) && Number(m[1]) <= 10 ? null : m[1]; };
  const hasNum = (t, c) => new RegExp(`(^|[^\\d/.,])${c.replace(/[./]/g, "\\$&")}([^\\d/]|$)`).test(` ${String(t).replace(/(\d),(?=\d{2,3}\b)/g, "$1")} `);
  // (the line works this card's own problem: two of its numbers, or one that is a fraction, a decimal or above 10)
  const shares = (t, pn, h) => { const sh = pn.filter((n) => n !== h && hasNum(t, n)); return sh.length >= 2 || sh.some((n) => /[./]/.test(n) || Number(n) > 10); };
  const valuesOf = (c) => { const kv = keyValues(c); return { nums: [...new Set([core(c.key), ...kv.nums].filter(Boolean))], words: kv.words }; };
  // (a value with another unit is another quantity: "₹15 per metre" is not the key "15 cm")
  const UNIT = /^(mm|cm|m|km|g|kg|ml|l|litre|litres|metre|metres|meter|minute|minutes|min|hour|hours|ghante|rupaye|rupees|paise|°|degree)\b/i;
  const unitOf = (k) => { const m = String(k ?? "").match(/^(₹)?\s*[\d.,/]+\s*(°|[\p{L}]+)?/u); return m?.[1] ? "₹" : m?.[2] && UNIT.test(m[2]) ? m[2].toLowerCase() : null; };
  const sameQty = (t, n, u) => { if (!u) return hasNum(t, n); const re = new RegExp(`(^|[^\\d/.,])(₹\\s*)?${n.replace(/[./]/g, "\\$&")}(?![\\d/])\\s*(°|[\\p{L}]+)?`, "gu");
    for (const m of ` ${String(t).replace(/(\d),(?=\d{2,3}\b)/g, "$1")} `.matchAll(re)) { const tu = m[2] ? "₹" : m[3] && UNIT.test(m[3]) ? m[3].toLowerCase() : null; if (!tu || tu === u || tu.startsWith(u) || u.startsWith(tu)) return true; } return false; };
  const states = (t, c) => { const v = valuesOf(c), own = said(c.prompt), u = unitOf(c.key);
    return [...v.nums.filter((n) => !defined.has(n) && sameQty(t, n, u) && !hasNum(own, n)), ...v.words.filter((w) => hasWord(t, w) && !hasWord(own, w))]; };
  // (a constant the lesson defines in a mustSay — "right angle = 90°", "1 m = 100 cm" — is recalled, not given away)
  const defined = new Set(), before = [];
  for (const k of s.skills) {
    for (const b of k.explain) for (const m of b.mustSay ?? []) for (const n of said(m).replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []) defined.add(n);
    const seq = [];   // [kind, label, text | card]
    (k.hook?.interestSlots ?? []).forEach((h, i) => seq.push(["t", `hook[${i}]`, said(h.use)]));
    for (const b of k.explain) {
      seq.push(["t", `${b.id}.point`, [said(b.point), ...(b.mustSay ?? []).map(said), said(b.simpler)].join(" ")]);
      if (b.ask) { seq.push(["c", b.id, b.ask]); seq.push(["t", `${b.id}.ask`, `${said(b.ask.simpler)} ${said(b.ask.why)}`]); }
    }
    const we = k.workedExample;
    if (we) {
      // (the worked answer and why are said after the child's yourStep: the steps before it, the close after it)
      seq.push(["t", "workedExample.problem", [said(we.problem), ...(we.givens ?? []).map(said)].join(" ")]);
      seq.push(["t", "workedExample", [...(we.steps ?? []).flatMap((x) => [said(x.do), String(x.result ?? ""), said(x.why), said(x.simpler)]), said(we.simpler)].join(" ")]);
      if (we.yourStep) { seq.push(["c", "workedExample.yourStep", we.yourStep]); seq.push(["t", "workedExample.yourStep", `${said(we.yourStep.simpler)} ${said(we.yourStep.why)}`]); }
      seq.push(["t", "workedExample.answer", `${said(we.answer)} ${said(we.why)}`]);
    }
    for (const c of k.checks) { seq.push(["c", c.id, c]); seq.push(["t", c.id, `${said(c.simpler)} ${said(c.why)}`]); }
    seq.forEach(([kind, id, c], i) => {
      if (kind !== "c") return;
      // (the numbers of the question itself: its last sentence that asks, "What is 4 × 7?" after "4 × 6 = 24 hai")
      const q = (lang) => { const t = String(c.prompt?.[lang] ?? ""); const qs = t.split(/(?<=[.?!])\s+/).filter((x) => x.includes("?")); return qs.length ? qs.at(-1) : t; };
      const pn = [...new Set(([q("hi"), q("en")].join(" ").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []).filter((n) => n !== "0" && n !== "1"))];
      const allPn = [...new Set((said(c.prompt).replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []).filter((n) => n !== "0" && n !== "1"))];
      // (in its skill: the key said with one of the card's own numbers, or a word key — a value in passing in another problem,
      // "30 cm" for a hexagon before a 30 m room, is not this card's answer)
      // (the worked problem's own given is its yourStep's answer when the maths says so: vertically opposite angles are equal)
      const given = id === "workedExample.yourStep" ? said(we?.problem) : "";
      for (const [, at, t] of seq.slice(0, i).filter(([kk]) => kk === "t")) {
        const hit = states(t, c).filter((h) => (!/\d/.test(h) || shares(t, allPn, h)) && !(given && hasNum(given, h)));
        if (hit.length) e.push(`${k.skillId}/${id}: its key ${hit.join(", ")} is already said in ${at}`); }
      // (an earlier skill: the line solved this card — its key with every number its question gives — not a number in passing)
      for (const [, at, t] of before) { const hit = states(t, c).filter((h) => /\d/.test(h) && !pn.includes(h)); if (hit.length && pn.length && pn.every((n) => hasNum(t, n))) e.push(`${k.skillId}/${id}: its key ${hit.join(", ")} is already said, with its prompt's ${pn.join(", ")}, in ${at}`); }
    });
    // (an earlier skill's lines were said too: c4-ch09's s2 worked "4 × 7 = 28" before s3 c1 asks 4 × 7)
    before.push(...seq.filter(([kk]) => kk === "t").map(([kk, id, t]) => [kk, `${k.skillId}/${id}`, t]));
    // then-cards: against every why, point and worked line of the skill
    const teach = seq.filter(([kk]) => kk === "t");
    (k.remediation ?? []).forEach((r, j) => { if (!r.then) return;
      const tn = [...new Set((said(r.then.prompt).replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []).filter((n) => n !== "0" && n !== "1"))];
      for (const [, at, t] of teach) { const hit = states(t, r.then).filter((h) => !/\d/.test(h) || shares(t, tn, h)); if (hit.length) e.push(`${k.skillId}/remediation[${j}].then: its key ${hit.join(", ")} is already said in ${at}`); } });
  }
  return [...new Set(e)];
}

/** main on batch 3 (c4-ch14: a then-card = ladder rung i02; a worked problem = rung i04): a script card never repeats a kit
 * ladder item — the same prompt numbers and the same answer — and a worked problem never uses an item's numbers with its answer. */
export function ladderRepeatErrors(s, kit) {
  if (!kit?.items?.length) return [];
  const e = [], said = (x) => (x && typeof x === "object" ? (x.en ?? x.hi ?? "") : String(x ?? ""));
  const nums = (t) => (String(t ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []).sort().join(" ");
  const keyNum = (v) => (String(v ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/) ?? [String(v ?? "").toLowerCase().trim()])[0];
  const items = kit.items.map((it) => ({ id: it.id.replace(`${kit.topicId}-`, ""), n: nums(it.prompt_en), a: keyNum(it.answer) })).filter((x) => x.n);
  for (const [where, c] of cardsInOrder(s)) {
    const n = nums(said(c.prompt)), a = keyNum(c.key);
    const hit = n && items.find((it) => it.n === n && it.a === a);
    if (hit) e.push(`${where}: repeats kit ladder item ${hit.id} (numbers ${n}, answer ${c.key}): ask something the practice does not`);
  }
  for (const k of s.skills) { const we = k.workedExample; if (!we?.problem) continue;
    const n = nums(said(we.problem)), last = keyNum(String(we.steps?.at(-1)?.result ?? ""));
    const hit = n && items.find((it) => it.n === n && (it.a === last || n.split(" ").length >= 2 && it.a === keyNum(said(we.answer))));
    if (hit) e.push(`${k.skillId}/workedExample: repeats kit ladder item ${hit.id} (numbers ${n}): the worked problem uses its own numbers`); }
  return [...new Set(e)];
}

function deSaid(x) { return (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? "")); }
function deStop() { return new Set("the a an and or of to in on at is are was were be it its this that these those what which who how many much does do did can will would should there here than then with from for by as your you she he they we our their his her ek ka ki ke ko se me mein par hai hain tha thi the toh aur ya kya kaun kaunsa kaunsi kitna kitni kitne yeh woh is us inka unka iska uska apna apni apne batao bolo socho dekho kar karo hota hoti hote hua hui wala wali wale bhi hi nahi no yes haan sahi galat right wrong same different board par every still look take just went came only none exactly where towards small large longer shorter bigger smaller split match fits further meeting both each other again once more after before first second third last next half whole into onto over under left made make makes come comes goes going turn turned turns show shows tell says said give gives used uses using keep kept like want".split(" ")); }
function deWords(t) { const S = deStop(); return (String(t ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? []).filter((w) => !S.has(w)); }
/** (d) main on batch 4 and the pilots: a remediation's say never states or acts out its own then-card's key. Staying on the
 * same object is fine when the then-card is another instance (other numbers, or the other case) whose answer the say does not
 * give. Refused: the then-card's word key said in the say/simpler; its number key said there; or the say working the then-card's
 * own instance (all of the then-prompt's numbers, or for a number-free yes/no card two of its object words) and concluding. */
export function thenSayErrors(s) {
  const e = [];
  const prompts = []; for (const k of s.skills) { for (const b of k.explain) if (b.ask) prompts.push(b.ask); if (k.workedExample?.yourStep) prompts.push(k.workedExample.yourStep); prompts.push(...k.checks); for (const r of k.remediation) if (r.then) prompts.push(r.then); }
  const df = new Map(); for (const c of prompts) for (const w of new Set(deWords(c.prompt?.en))) df.set(w, (df.get(w) ?? 0) + 1);
  const terms = new Set(s.skills.flatMap((k) => k.explain.flatMap((b) => (b.mustSay ?? []).flatMap((m) => deWords(deSaid(m))))));
  const nums = (t) => [...new Set((String(t ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []).filter((n) => n !== "0" && n !== "1"))];
  const hasNum = (t, c) => new RegExp(`(^|[^\\d/.])${c.replace(/[./]/g, "\\$&")}([^\\d/]|$)`).test(` ${t} `);
  for (const k of s.skills) (k.remediation ?? []).forEach((r, i) => {
    if (!r.then) return;
    const say = ` ${deSaid(r.say)} ${deSaid(r.simpler)} `, sayL = say.toLowerCase();
    const key = String(r.then.key ?? "").trim(), kl = key.toLowerCase(), prompt = deSaid(r.then.prompt);
    const at = `${k.skillId}/remediation[${i}]`;
    // (a word key, said in the say and not offered by the then-card's own prompt)
    if (/^\p{L}[\p{L} -]{2,}$/u.test(key) && !/^(yes|no|haan|han|nahi|nahin)$/i.test(key) && new RegExp(`(?<![\\p{L}])${kl.replace(/[-]/g, "[- ]")}(?![\\p{L}])`, "u").test(sayL) && !prompt.toLowerCase().includes(kl)) { e.push(`${at}: its say states "${key}", its then-card's key`); return; }
    // (a number key said in the say, with one of the then-card's own numbers: the say worked its instance)
    const kn = (key.replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/^(?:₹\s*)?(\d+(?:[./]\d+)?)/) ?? [])[1];
    const pn = nums(r.then.prompt?.en ?? r.then.prompt?.hi);
    if (kn && hasNum(say, kn) && !hasNum(prompt, kn) && (pn.length === 0 || pn.some((n) => hasNum(say, n)))) { e.push(`${at}: its say states ${kn}, its then-card's key, on the then-card's own numbers`); return; }
    // (a yes/no card: the say works the then-card's own instance)
    if (/^(yes|no|haan|han|nahi|nahin)$/i.test(key)) {
      // (the then-card's givens: its numbers outside the question sentence — "Is that 2/4?" proposes, the 4 pieces and 2 eaten are the case)
      const en = String(r.then.prompt?.en ?? r.then.prompt?.hi ?? ""), qs = en.split(/(?<=[.?!])\s+/), givenTxt = qs.filter((x) => !x.includes("?")).join(" ");
      const gn = givenTxt ? nums(givenTxt) : pn;
      const same = gn.length ? gn.every((n) => hasNum(say, n)) : [...new Set(deWords(r.then.prompt?.en))].filter((w) => (df.get(w) ?? 0) < 3 && !terms.has(w) && sayL.includes(w)).length >= 2;
      if (same) e.push(`${at}: its say acts out its then-card's own case (${gn.length ? gn.join(", ") : "same objects"}), whose yes/no answer it gives: the then-card asks another instance`);
    }
  });
  return e;
}
/** (f) main on the pilots (c4: all 12 yes/no keys "No"): yes/no keys are not all one answer in a script, and a skill never
 * runs three yes/no cards in a row with the same key. A child who always says "nahi" fails some probes. */
export function yesNoSpreadErrors(s) {
  const e = [], yn = (k) => { const x = String(k ?? "").trim().toLowerCase(); return /^(yes|haan|han)$/.test(x) ? "yes" : /^(no|nahi|nahin)$/.test(x) ? "no" : null; };
  const all = [];
  for (const k of s.skills) {
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [b.id, b.ask]), ...(k.workedExample?.yourStep ? [["workedExample.yourStep", k.workedExample.yourStep]] : []), ...k.checks.map((c) => [c.id, c]), ...k.remediation.map((r, i) => r.then && [`remediation[${i}].then`, r.then]).filter(Boolean)];
    const run = cards.map(([id, c]) => [id, yn(c.key)]).filter(([, v]) => v);
    all.push(...run.map(([, v]) => v));
    for (let i = 2; i < run.length; i++) if (run[i][1] === run[i - 1][1] && run[i][1] === run[i - 2][1]) e.push(`${k.skillId}/${run[i][0]}: the third yes/no card in a row keyed "${run[i][1]}" (${run[i - 2][0]}, ${run[i - 1][0]}): vary the answer`);
  }
  if (all.length >= 3 && new Set(all).size === 1) e.push(`script: all ${all.length} yes/no cards are keyed "${all[0]}": a child who always says it passes every probe`);
  return e;
}
/** (e) a skill does not ask the same question frame twice: prompts with numbers and letter names masked, word/letter/yes-no keys. */
/** (h) main 2026-11-11, from Brain's authoredWhole: every authored unit she says whole (a point, simpler, card, remediation say,
 *  then-card, worked problem, given, step simpler, yourStep, hook use, bridge, greetSimpler) has no whole sentence of three words or
 *  more that another unit also holds, in either form. Two units sharing a sentence make the runtime unable to tell which one was
 *  started, and a simpler that repeats a sentence of what it simplifies gives the child the same words again. Slots ({friend}) are
 *  read as one word, so "{friend} kehta hai … Kya woh sahi hai?" and "Rahul kehta hai … Kya woh sahi hai?" share their tail. */
export function sharedSentenceErrors(s) {
  const units = [];
  const add = (where, v, parent = null) => { for (const lang of ["hi", "en"]) { const t = typeof v === "string" ? (lang === "hi" ? v : null) : v?.[lang]; if (t) units.push({ where, lang, t, parent }); } };
  add("greetSimpler", s.greetSimpler);
  for (const [n, sk] of (s.skills ?? []).entries()) {
    const S = sk.skillId ?? `s${n + 1}`;
    (sk.hook?.interestSlots ?? []).forEach((sl, i) => add(`${S}/hook.slot${i}`, sl.use));
    for (const e of sk.explain ?? []) { add(`${S}/${e.id}.point`, e.point); add(`${S}/${e.id}.simpler`, e.simpler, `${S}/${e.id}.point`); add(`${S}/${e.id}.ask`, e.ask?.prompt); add(`${S}/${e.id}.ask.simpler`, e.ask?.simpler, `${S}/${e.id}.ask`); }
    (sk.remediation ?? []).forEach((m, i) => { const R = `${S}/remediation[${i}]`; add(`${R}.say`, m.say); add(`${R}.simpler`, m.simpler, `${R}.say`); add(`${R}.then`, m.then?.prompt); add(`${R}.then.simpler`, m.then?.simpler, `${R}.then`); });
    const we = sk.workedExample;
    if (we) {
      add(`${S}/workedExample.problem`, we.problem); add(`${S}/workedExample.simpler`, we.simpler, `${S}/workedExample.problem`);
      (we.givens ?? []).forEach((g, k) => add(`${S}/workedExample.givens[${k}]`, g));
      (we.steps ?? []).forEach((st, k) => add(`${S}/workedExample.steps[${k}].simpler`, st.simpler));
      add(`${S}/workedExample.yourStep`, we.yourStep?.prompt); add(`${S}/workedExample.yourStep.simpler`, we.yourStep?.simpler, `${S}/workedExample.yourStep`);
    }
    for (const c of sk.checks ?? []) { add(`${S}/${c.id}`, c.prompt); add(`${S}/${c.id}.simpler`, c.simpler, `${S}/${c.id}`); }
    add(`${S}/bridgeToNext`, sk.bridgeToNext);
  }
  const keyOf = (x) => String(x).toLowerCase().replace(/\{\w+\}/g, " slot ").replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
  const seen = new Map(), e = [];
  for (const u of units) {
    for (const sent of sentencesOf(u.t)) {
      const k = keyOf(sent);
      if (k.split(" ").length < 3) continue;
      const m = `${u.lang}|${k}`, prev = seen.get(m);
      if (!prev) { seen.set(m, u); continue; }
      if (prev.where === u.where) continue;
      const own = u.parent === prev.where || prev.parent === u.where;
      // (a card's short question tag, "Kya woh sahi hai?" / "Is that right?", may close many cards: it names no unit)
      if (!own && /[?？]\s*$/.test(sent) && k.split(" ").length <= 5) continue;
      const kind = own ? "a simpler repeats a sentence of what it simplifies" : "two units share a whole sentence";
      e.push(`${u.where}${u.lang === "en" ? " (en)" : ""}: ${kind} with ${prev.where}: "${sent.slice(0, 70)}" (say it in other words)`);
    }
  }
  return e;
}

/** director21 (dc-r8-director21) data rules. friendVerb, bridgeTrue and hookReuse hold for every v2.3+ script; E1 (teachback,
 *  wrap), C1 (second wordings), S2 (reask) and one-word-per-idea are required from v2.4. */
function FRIEND_M_RE() { return /\b(kehta|bolta|karta|leta|deta|jaata|jata|aata|khaata|khata|sochta|likhta|ginta|banata|rakhta|chalta|daudta|padhta|gaya|liya|diya|likha|kaha|bola|socha|gina|banaya|rakha|chala|daud[aā]|padha|hua|tha)\b/i; }
function FRIEND_F_RE() { return /\b(kehti|bolti|karti|leti|deti|jaati|jati|aati|khaati|khati|sochti|likhti|ginti|banati|rakhti|chalti|daudti|padhti|gayi|gai|li|di|likhi|kahi|boli|sochi|ginti|banayi|rakhi|chali|daudi|padhi|hui|thi)\b/i; }
export function friendVerbErrors(s) {
  const e = [];
  const walk = (x, p, k) => {
    if (typeof x === "string") {
      if (k !== "hi") return;
      for (const m of x.matchAll(/\{(friend|friendM|friendF)\}((?:\s+\S+){1,7})/g)) {
        // (the verb that agrees is the first gendered verb after the name, before the next sentence)
        const tail = m[2].split(/[.?!:;]/)[0];
        const masc = tail.match(FRIEND_M_RE()), fem = tail.match(FRIEND_F_RE());
        // (with "ne" the verb agrees with the object, not the speaker: "Zoya ne kaha" is right for anyone)
        if (/^\s*(ka\s+kehna|ne)\b/i.test(m[2])) continue;
        if (m[1] === "friend" && (masc || fem)) e.push(`${p}: {friend} with the verb "${(masc ?? fem)[0]}": the name may be a girl's or a boy's; use {friendM}/{friendF}, or "{friend} ka kehna hai" (director21 row 12)`);
        else if (m[1] === "friendF" && masc && !fem) e.push(`${p}: {friendF} with the masculine verb "${masc[0]}"`);
        else if (m[1] === "friendM" && fem && !masc) e.push(`${p}: {friendM} with the feminine verb "${fem[0]}"`);
      }
      return;
    }
    if (Array.isArray(x)) x.forEach((y, i) => walk(y, `${p}[${i}]`, k));
    else if (x && typeof x === "object") for (const [kk, v] of Object.entries(x)) if (kk !== "joints") walk(v, p ? `${p}.${kk}` : kk, kk === "hi" ? "hi" : k);
  };
  walk(s, "", null);
  return e;
}
/** A bridge says what comes next; it is never a recap of what was done ("Ab tak ek roti ke barabar hisse kiye", "sirf ek hop
 *  chale", "Neeche ka number same tha"): a lesson can reach it by a path that did none of it. */
export function bridgeTrueErrors(s) {
  const e = [];
  const PAST = { hi: /\b(ab tak|abhi tak|ab talak|humne|hum ne|tumne|tum ne)\b|\b\w+(e|i|a)\s+(the|thi|tha)\b|\b(chale|kiye|kiya|dekha|dekhe|seekha|seekhe|nikala|nikale)\b/i,
    en: /\bso far\b|\bwe (have |'ve )?(did|done|saw|seen|learned|learnt|went|stopped|found)\b|\byou (did|have done|found)\b|\buntil now\b/i };
  for (const k of s.skills ?? []) for (const lang of ["hi", "en"]) {
    for (const [f, v] of [["bridgeToNext", k.bridgeToNext?.[lang]], ["bridgeToNext.simpler", k.bridgeToNext?.simpler?.[lang]]]) {
      const t = String(v ?? ""); const m = t.match(PAST[lang]);
      if (m) e.push(`${k.skillId}/${f}${lang === "en" ? " (en)" : ""}: a bridge says what comes next, never what was done ("${m[0]}"): it must be true on every path (director21 row 12)`);
    }
  }
  return e;
}
/** A hook's things are said again in its skill (c4 s2's "dibbe" never came back). */
function HOOK_STOP() { return new Set("socho dekho jaise kabhi tumne tumhare tumhari humare aaj kuch bahut sabse jab tab phir aur lekin isliye kyunki wala wali wale kitna kitni kitne ek do teen char paanch hota hoti hote hain hai tha thi the karte karti karta liye mein par se ko ki ka ke bhi toh yeh woh agar".split(" ")); }
export function hookReuseErrors(s) {
  const e = [];
  const said = (x) => (x && typeof x === "object" ? String(x.hi ?? "") : String(x ?? "")).toLowerCase();
  for (const k of s.skills ?? []) {
    const { hook, ...rest } = k;
    const later = JSON.stringify(rest).toLowerCase();
    for (const [i, sl] of (hook?.interestSlots ?? []).entries()) {
      const words = said(sl.use).replace(/\{[a-z]+\}/g, " ").match(/\p{L}{4,}/gu) ?? [];
      const things = words.filter((w) => !HOOK_STOP().has(w));
      if (things.length && !things.some((w) => new RegExp(`(?<![\\p{L}])${w.slice(0, Math.max(4, w.length - 1))}`, "u").test(later))) e.push(`${k.skillId}/hook.slot${i}: none of the hook's things (${things.slice(0, 4).join(", ")}) is said again in the skill: use them or cut the hook (director21 row 12)`);
    }
  }
  return e;
}
/** One word per idea (director21 row 12: the twins check missed gaps/hisse, hisse/kadam, dheri/group, hisse/tukda): within one
 *  script's spoken Hindi, words of one set name one thing; a script uses one of them. */
export function SYNONYM_SETS() { return [
  { idea: "a step along a line", words: ["gap", "gaps", "kadam", "kadmon", "hop", "hops", "chhalaang", "chhalaangein"] },
  { idea: "a group of things", words: ["dheri", "dheriyan", "dheriyon", "group", "groups", "samooh", "samoohon"] },
  { idea: "one piece of a cut whole", words: ["tukda", "tukde", "tukdon", "hissa", "hisse", "hisson"] },
  // director22 clause 8: c6 said aadha raasta, aadha kinaara, aadha chakkar and aadha parimap for one thing; c4 and c5-t02 said
  // "bar" beside "patti" for the drawn strip
  { idea: "half the way round", words: ["aadha raasta", "aadhe raaste", "aadha kinaara", "aadhe kinaare", "aadha chakkar", "aadhe chakkar", "aadha parimap", "aadhe parimap", "aadha perimeter", "aadhe perimeter"] },
  { idea: "a drawn strip", words: ["bar", "bars", "patti", "pattiyan", "pattiyon"] },
]; }
/** The spoken-Hindi counts of each synonym set's words in one script ({ [setIdx]: { word: n } }), the `terms` glossary and the
 *  joints left out. */
export function synonymUse(s) {
  const { joints, terms, ...rest } = s;
  const hi = []; const walk = (x, k) => { if (typeof x === "string") { if (k === "hi") hi.push(x); } else if (Array.isArray(x)) x.forEach((y) => walk(y, k)); else if (x && typeof x === "object") for (const [kk, v] of Object.entries(x)) walk(v, kk === "hi" ? "hi" : k === "hi" ? "hi" : kk); };
  walk(rest, null); const t = hi.join(" \n ").toLowerCase();
  return SYNONYM_SETS().map((set) => { const used = {}; for (const w of set.words) { const n = (t.match(new RegExp(`(?<![\\p{L}])${w}(?![\\p{L}])`, "gu")) ?? []).length; if (n) used[w] = n; } return used; });
}
// (forms of one word count as one: "tukda/tukde/tukdon" is one root)
// (a two-word name is told apart by its second word: "aadha raasta" and "aadhe raaste" are one name, "aadha kinaara" another)
function rootOf(w) { if (w.includes(" ")) return rootOf(w.split(" ").slice(1).join(" ")); return w.replace(/(on|ein|iyan|iyon|yan|yon|e|s|a|i)$/, "").slice(0, 4); }
export function synonymErrors(s) {
  const e = [];
  SYNONYM_SETS().forEach((set, i) => {
    const used = synonymUse(s)[i];
    const roots = new Set(Object.keys(used).map(rootOf));
    if (roots.size > 1) e.push(`one word per idea (${set.idea}): this script says ${Object.entries(used).map(([w, n]) => `"${w}" ×${n}`).join(", ")}; say one (director21 row 12)`);
  });
  return e;
}
/** main, 2026-11-15: a chapter shares one word per idea, because a child takes all its lessons (c5-t01 said "tukde" and c5-t02
 *  "hisse" for an equal part of a whole). Across the scripts of one chapter (same class and chapter in the topicId), each synonym
 *  set's chapter word is the root used most; a script using another root for that idea is refused. `scripts` is [{ topicId, s }]. */
export function chapterSynonymErrors(topicId, scripts) {
  const ch = (t) => t.split("-").slice(0, 3).join("-");
  const mine = scripts.filter((x) => ch(x.topicId) === ch(topicId));
  if (mine.length < 2) return [];
  const e = [];
  // (twin pairs count too: "line" in one lesson and "rekha" in the next is two words for one thing to the child)
  const sets = [...SYNONYM_SETS(), ...TWINS.map((p) => ({ idea: `${p.en[0]} / ${p.hi[0]}`, words: [...p.en, ...p.hi], twin: p }))];
  const useOf = (sc, set, i) => {
    if (!set.twin) return synonymUse(sc)[i];
    const { joints, terms, ...rest } = sc;
    const hi = []; const walk = (x, k) => { if (typeof x === "string") { if (k === "hi") hi.push(x); } else if (Array.isArray(x)) x.forEach((y) => walk(y, k)); else if (x && typeof x === "object") for (const [kk, v] of Object.entries(x)) walk(v, kk === "hi" ? "hi" : k === "hi" ? "hi" : kk); };
    walk(rest, null); const t = hi.join(" \n ").toLowerCase(); const u = {};
    for (const side of ["en", "hi"]) { const n = set.twin[side].reduce((a, w) => a + (t.match(new RegExp(`(?<![\\p{L}])${w.replace(/\s+/g, "\\s+")}(?![\\p{L}])`, "gu")) ?? []).length, 0); if (n) u[set.twin[side][0]] = n; }
    return u;
  };
  const rootFor = (set, w) => (set.twin ? w : rootOf(w));
  sets.forEach((set, i) => {
    const tally = {}, byScript = {};
    for (const { topicId: t, s } of mine) { const u = useOf(s, set, i); byScript[t] = new Set(Object.keys(u).map((w) => rootFor(set, w))); for (const [w, n] of Object.entries(u)) tally[rootFor(set, w)] = (tally[rootFor(set, w)] ?? 0) + n; }
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (!top) return;
    const other = [...(byScript[topicId] ?? [])].filter((r) => r !== top);
    if (other.length) e.push(`one word per idea in chapter ${ch(topicId)} (${set.idea}): this script says ${other.map((r) => set.words.find((w) => rootFor(set, w) === r)).join(", ")} where the chapter's lessons say ${set.words.find((w) => rootFor(set, w) === top)} (main 2026-11-15)`);
  });
  return e;
}
/** v2.4 (director21 E1, C1, S2): the ending, second wordings and question-only re-asks are authored. */
export function d22Errors(s) {
  if (!isV24(s)) return [];
  const e = [];
  const two = (x, at) => { const r = []; for (const l of ["hi", "en"]) if (!String(x?.[l] ?? "").trim()) r.push(`${at}${l === "en" ? " (en)" : ""}: empty`); return r; };
  const keyOf = (x) => String(x).toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
  // E1
  const tb = s.teachback;
  if (!tb) e.push("teachback: { prompt, key, accept[], why, board? } (director21 E1)");
  else {
    // director22 T2: three lead-in forms, one said before the teach-back: one sentence that says a last question is coming and
    // names nothing in it (no value, no question, no praise)
    if (!Array.isArray(tb.leadIn) || tb.leadIn.length !== 3) e.push("teachback.leadIn: three forms [{ hi, en }] (director22 T2)");
    else {
      const seen = new Set();
      tb.leadIn.forEach((f, i) => {
        e.push(...two(f, `teachback.leadIn[${i}]`));
        for (const l of ["hi", "en"]) {
          const x = String(f?.[l] ?? ""), at = `teachback.leadIn[${i}]${l === "en" ? " (en)" : ""}`;
          if (!x) continue;
          if (sentencesOf(x).length !== 1) e.push(`${at}: one sentence`);
          if (/[?？]/.test(x)) e.push(`${at}: asks nothing (the teach-back is the question)`);
          if (/\d/.test(x)) e.push(`${at}: names no value`);
          if (x.split(/\s+/).length > 14) e.push(`${at}: at most 14 words`);
          if (/\b(shabaash|bahut badhiya|great|well done|good job|excellent|bahut achha)\b/i.test(x)) e.push(`${at}: praises nothing`);
          if (l === "hi") { const k = keyOf(x); if (seen.has(k)) e.push(`${at}: the same as another form`); seen.add(k); }
        }
      });
    }
    e.push(...two(tb.prompt, "teachback.prompt"), ...two(tb.why, "teachback.why"));
    if (tb.key == null || String(tb.key).trim() === "") e.push("teachback.key: missing");
    if (!Array.isArray(tb.accept)) e.push("teachback.accept: a list");
    if (!/[?？]\s*$/.test(String(tb.prompt?.hi ?? ""))) e.push("teachback.prompt: ends on its question");
    if (sentencesOf(tb.prompt?.hi).length > 3) e.push("teachback.prompt: at most three sentences");
  }
  const w = s.wrap;
  if (!w) e.push("wrap: { covered, goodbye } (director21 E1)");
  else {
    e.push(...two(w.covered, "wrap.covered"), ...two(w.goodbye, "wrap.goodbye"));
    for (const l of ["hi", "en"]) {
      const c = String(w.covered?.[l] ?? ""), g = String(w.goodbye?.[l] ?? ""), at = l === "en" ? " (en)" : "";
      if (sentencesOf(c).length !== 2) e.push(`wrap.covered${at}: exactly two sentences on what the lesson covered (got ${sentencesOf(c).length})`);
      if (/[?？]/.test(c + g)) e.push(`wrap${at}: asks nothing`);
      if (/\b(tum|tumne|tumhe|tumhara|tumhari|tumhare|aapne|you|your)\b/i.test(c)) e.push(`wrap.covered${at}: says what the lesson covered, never what the child did ("${c.match(/\b(tum|tumne|tumhe|tumhara|tumhari|tumhare|aapne|you|your)\b/i)[0]}")`);
      if (/\b(shabaash|bahut badhiya|great job|well done|good job|excellent)\b/i.test(c + g)) e.push(`wrap${at}: praises nothing (the child's work is not known to an authored line)`);
      if (sentencesOf(g).length !== 1) e.push(`wrap.goodbye${at}: one sentence`);
    }
  }
  // C1: a second wording shows it another way: no sentence of the first, and not the first shortened
  const alt = (first, second, at) => {
    if (!second) return [`${at}: missing (director21 C1: a second wording that shows it another way)`];
    const r = [...two(second, at)];
    for (const l of ["hi", "en"]) {
      const a = String(first?.[l] ?? ""), b = String(second?.[l] ?? ""); if (!a || !b) continue;
      const as = new Set(sentencesOf(a).map(keyOf).filter((x) => x.split(" ").length >= 3));
      const hit = sentencesOf(b).map(keyOf).find((x) => as.has(x));
      if (hit) r.push(`${at}${l === "en" ? " (en)" : ""}: repeats a sentence of the first wording ("${hit.slice(0, 50)}")`);
      const aw = new Set(keyOf(a).split(" ")), bw = keyOf(b).split(" ").filter((x) => x.length > 2);
      if (bw.length && bw.filter((x) => aw.has(x)).length / bw.length > 0.8) r.push(`${at}${l === "en" ? " (en)" : ""}: the first wording shortened (${Math.round(100 * bw.filter((x) => aw.has(x)).length / bw.length)}% of its words are the first's): show it another way`);
    }
    return r;
  };
  // S2: a card whose last sentence cannot stand alone carries a reask
  const BACK = /\b(woh|wo|yeh|ye|uska|uski|uske|iska|iski|iske|unka|inka|use|ise|it|that|this|they|he|she|them|its)\b/i;
  const card = (c, at) => {
    const r = [];
    // (d35 follow-up 1: a card whose named wrong answers are all `wrongAnswers` entries, no `wrongIfMis`, carries its second reasons there,
    // one per answer, each said only to the child who gave it; a `whyAlt` beside them would be said after a key to a child who never did)
    const allNamed = !wrongsOf(c ?? {}).length && Array.isArray(c?.wrongAnswers) && c.wrongAnswers.length > 0;
    if (c?.why && !(allNamed && !c.whyAlt)) r.push(...alt(c.why, c.whyAlt, `${at}.whyAlt`));
    const ss = sentencesOf(c?.prompt?.hi), last = ss.at(-1) ?? "";
    const needs = ss.length > 1 && (BACK.test(last) || last.split(/\s+/).length <= 5);
    if (c?.reask) {
      r.push(...two(c.reask, `${at}.reask`));
      for (const l of ["hi", "en"]) { const t = String(c.reask[l] ?? ""); if (t && (sentencesOf(t).length !== 1 || !/[?？]\s*$/.test(t))) r.push(`${at}.reask${l === "en" ? " (en)" : ""}: one question, alone`);
        if (t && l === "hi" && BACK.test(t) && !/\d/.test(t)) r.push(`${at}.reask: points back ("${t.match(BACK)[0]}") without its givens: a reask stands alone`); }
    } else if (needs) r.push(`${at}: its last sentence "${last.slice(0, 50)}" cannot be asked alone: give it a reask (director21 S2)`);
    return r;
  };
  for (const k of s.skills ?? []) {
    const S = k.skillId;
    // director22 T5: each skill says in one sentence what it covered; the wrap says those of the skills the lesson reached
    if (!k.covered) e.push(`${S}.covered: one sentence on what this skill covered (director22 T5)`);
    else {
      e.push(...two(k.covered, `${S}.covered`));
      for (const l of ["hi", "en"]) {
        const c = String(k.covered?.[l] ?? ""), at = `${S}.covered${l === "en" ? " (en)" : ""}`;
        if (!c) continue;
        if (sentencesOf(c).length !== 1) e.push(`${at}: one sentence (got ${sentencesOf(c).length})`);
        if (/[?？]/.test(c)) e.push(`${at}: asks nothing`);
        if (/\b(tum|tumne|tumhe|tumhara|tumhari|tumhare|aapne|you|your)\b/i.test(c)) e.push(`${at}: says what the lesson covered, never what the child did`);
        if (/\b(shabaash|bahut badhiya|great job|well done|good job|excellent)\b/i.test(c)) e.push(`${at}: praises nothing`);
      }
    }
    // director22 clause 8: a remediation said again shows it another way (offtopic 62 repeated row 60 word for word)
    (k.remediation ?? []).forEach((r, i) => { if (r.say) e.push(...alt(r.say, r.sayAlt, `${S}/remediation[${i}].sayAlt`)); });
    for (const b of k.explain ?? []) { e.push(...alt(b.point, b.pointAlt, `${S}/${b.id}.pointAlt`)); if (b.ask) e.push(...card(b.ask, `${S}/${b.id}.ask`)); }
    const we = k.workedExample;
    if (we) { e.push(...alt(we.problem, we.problemAlt, `${S}/workedExample.problemAlt`)); if (we.yourStep) e.push(...card(we.yourStep, `${S}/workedExample.yourStep`)); }
    for (const c of k.checks ?? []) e.push(...card(c, `${S}/${c.id}`));
    (k.remediation ?? []).forEach((r, i) => { if (r.then) e.push(...card(r.then, `${S}/remediation[${i}].then`)); });
  }
  return [...e, ...synonymErrors(s)];
}
/** director23 (dc-r8-director23 C, T2): an authored caption for every board's picture view, and the wrap's acknowledgement forms.
 *  `viewCaption` { hi, en } sits beside each `board` a card, beat, worked example or remediation carries: one or two sentences that
 *  say what to look at in the picture, asking nothing and naming no key of its own card or of any card after it (the picture is
 *  drawn while the card is still open). `wrap.ack`: three forms, one short sentence each, said when the child spoke after the
 *  closing key's check-in; it grades nothing and praises nothing. */
export function d24Errors(s) {
  if (!isV24(s)) return [];
  const e = [];
  const items = [];
  const walk = (x, p) => {
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${p}[${i}]`));
    if (!x || typeof x !== "object") return;
    if (x.board?.template) items.push({ at: p, x });
    else if (x.key != null && x.prompt) items.push({ at: p, x });
    // (dc-r8-director27: a quick question's key is read off its own point's board by design; it is no later card's answer)
    // (and a worked step's ask is held against its own worked example's captions below, not every later caption: "1" or "4" as a
    // step's count is not given away by a caption of another board that names the same small number)
    for (const [k, v] of Object.entries(x)) if (k !== "board" && k !== "answerBoard" && k !== "viewCaption" && k !== "quick" && !(k === "ask" && /\.steps\[\d+\]$/.test(p))) walk(v, p ? `${p}.${k}` : k);
  };
  (s.skills ?? []).forEach((k, i) => walk(k, `skills[${i}]`));
  const keyHit = (text, key) => {
    const k = String(key ?? "").toLowerCase().trim();
    if (!k || !/\d/.test(k)) return false;
    return new RegExp(`(^|[^\\w/])${esc(k)}([^\\w/]|$)`).test(String(text).toLowerCase());
  };
  (s.skills ?? []).forEach((k, i) => { const we = k.workedExample; if (!we) return;
    // (the worked board is up while the steps are asked; the child's own step's board comes after them)
    for (const [at, c] of [[`skills[${i}].workedExample.viewCaption`, we.viewCaption]])
      for (const l of ["hi", "en"]) for (const [j, st] of (we.steps ?? []).entries()) if (st.ask && c?.[l] && keyHit(c[l], st.ask.key)) e.push(`${at}${l === "en" ? " (en)" : ""}: names steps[${j}].ask's key "${st.ask.key}"`); });
  items.forEach(({ at, x }, i) => {
    if (!x.board?.template) return;
    const c = x.viewCaption;
    if (!c) { e.push(`${at}.viewCaption: what to look at in this board's picture view (director23 C)`); return; }
    for (const l of ["hi", "en"]) {
      const t = String(c[l] ?? "").trim(), a = `${at}.viewCaption${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${a}: empty`); continue; }
      const n = sentencesOf(t).length;
      if (n < 1 || n > 2) e.push(`${a}: one or two sentences (got ${n})`);
      if (/[?？]/.test(t)) e.push(`${a}: asks nothing (the card asks)`);
      for (const later of items.slice(i)) if (later.x.key != null && keyHit(t, later.x.key)) { e.push(`${a}: names ${later.at === at ? "its own card's" : `${later.at}'s`} key "${later.x.key}"`); break; }
    }
  });
  // (main's R7 on the merged H4 + L2 tree: `wrap.ask`, the closing question the wrap's first turn ends on — three forms, one question
  // each, asking how the lesson felt; never a comprehension check. Optional: a script without it is said with code's fallback, and
  // scripts/lesson-scripts/compile-report.mjs lists the hole)
  const ask = s.wrap?.ask;
  if (ask !== undefined) {
    if (!Array.isArray(ask) || ask.length !== 3) e.push("wrap.ask: three forms [{ hi, en }] (the wrap's closing question)");
    else {
      const seenA = new Set();
      ask.forEach((f, i) => {
        for (const l of ["hi", "en"]) {
          const t = String(f?.[l] ?? "").trim(), a = `wrap.ask[${i}]${l === "en" ? " (en)" : ""}`;
          if (!t) { e.push(`${a}: empty`); continue; }
          if (sentencesOf(t).length !== 1 || !/[?？]$/.test(t)) e.push(`${a}: one sentence, a question`);
          if (t.split(/\s+/).length > 12) e.push(`${a}: at most 12 words`);
          if (/\b(samajh|samjha|samjhi|theek hai\?|clear|understand|make sense)\b/i.test(t)) e.push(`${a}: asks how the lesson felt, never whether it was understood`);
          if (l === "hi") { const k = t.toLowerCase(); if (seenA.has(k)) e.push(`${a}: the same as another form`); seenA.add(k); }
        }
      });
    }
  }
  const ack = s.wrap?.ack;
  if (!Array.isArray(ack) || ack.length !== 3) e.push("wrap.ack: three forms [{ hi, en }] (director23 T2: said when the child spoke after the closing key's check-in)");
  else e.push(...ackFormErrors(ack, "wrap.ack"));
  e.push(...ackByKindErrors(s));
  return e;
}
/** A promise she cannot keep in an authored line (dc-r8-director27's joints rule; to-brain 056's `wrap.ackHard` reads the same words). A
 *  function, not a const: the checker's CLI runs before module-level consts below it are set. */
function promiseRe() { return /\b(zaroor|pakka|promise|wada|vaada|kal|tomorrow|surely|i will|main\s+\w+\s+(?:dungi|karungi|aaungi))\b/i; }
/** The rules every form of the wrap's reply obeys (`wrap.ack`, and to-brain 056's `wrap.ackLiked` and `wrap.ackHard`): one sentence of at most
 *  8 words, asking nothing, grading and praising nothing, no two forms of one list alike. */
function ackFormErrors(list, field) {
  const e = [], seen = new Set();
  list.forEach((f, i) => {
    for (const l of ["hi", "en"]) {
      const t = String(f?.[l] ?? "").trim(), a = `${field}[${i}]${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${a}: empty`); continue; }
      if (sentencesOf(t).length !== 1) e.push(`${a}: one sentence`);
      if (t.split(/\s+/).length > 8) e.push(`${a}: at most 8 words`);
      if (/[?？]/.test(t)) e.push(`${a}: asks nothing`);
      if (/\b(sahi|galat|theek nahi|right|wrong|correct|shabaash|bahut badhiya|great|well done|good job|excellent)\b/i.test(t)) e.push(`${a}: grades and praises nothing`);
      if (l === "hi") { const k = t.toLowerCase(); if (seen.has(k)) e.push(`${a}: the same as another form`); seen.add(k); }
    }
  });
  return e;
}
/** to-brain 056 B1: the optional `wrap.ackLiked` and `wrap.ackHard` — the reply the wrap's second turn opens on when the walk reads her answer to
 *  the closing question as liking or as hard (server/director/state.js wrapAckForms). Each, where present, is a list of one to three forms
 *  under `wrap.ack`'s rules (ackFormErrors here, "achha laga" in d29Errors, "yaad rakh" in d32Errors), never a `wrap.ack` form (no form twice
 *  in the wrap: 056 B3), and fits its kind by the walk's own rule (state.js ackFitsKind: a liking is not met with a form that only notes it
 *  or opens on "Hmm"; a hard lesson is not thanked). And: an `ackLiked` form is glad or thanks; an `ackHard` form hears that it was hard
 *  without saying it should not have been ("aasaan", "mushkil nahi"), without brushing it off ("koi baat nahi") and promises nothing
 *  ("agli baar", "ho jayega", "next time"). */
export function ackByKindErrors(s) {
  // (inside the function: the checker's CLI runs above this line, before a module-level const would be set)
  const ACK_GLAD = /(?<![\p{L}])(?:shukriya|thanks?|khushi|khush|glad|happy|maza|mazaa|enjoy\w*)(?![\p{L}])/iu;
  const ACK_EASY = /(?<![\p{L}])(?:aasaan|aasan|asaan|asan|easy|simple|mushkil\s+nahi|kathin\s+nahi|not\s+(?:that\s+)?hard|not\s+difficult|koi\s+baat\s+nahi|no\s+problem|never\s+mind)(?![\p{L}])/iu;
  // (her promise words, the joints' rule's own; and the forms that promise it gets easier: "agli baar", "ho jayega", "next time")
  const ACK_PROMISE = new RegExp(`${promiseRe().source}|(?<![\\p{L}])(?:agli\\s+baar|next\\s+time|ho\\s+(?:jayega|jaayega|jaega|jaaega|jayegi|jaayegi)|aa\\s+(?:jayega|jaayega)|we'll|you'll|it'll)(?![\\p{L}])`, "iu");
  const e = [], w = s?.wrap ?? {};
  const acks = new Set((Array.isArray(w.ack) ? w.ack : []).flatMap((f) => [f?.hi, f?.en]).filter(Boolean).map((x) => String(x).trim().toLowerCase()));
  for (const [field, kind] of [["ackLiked", "liked"], ["ackHard", "hard"]]) {
    const list = w[field];
    if (list === undefined) continue;
    const at = `wrap.${field}`;
    if (!Array.isArray(list) || list.length < 1 || list.length > 3) { e.push(`${at}: one to three forms [{ hi, en }] (to-brain 056 B1)`); continue; }
    e.push(...ackFormErrors(list, at));
    list.forEach((f, i) => {
      for (const l of ["hi", "en"]) {
        const t = String(f?.[l] ?? "").trim(), a = `${at}[${i}]${l === "en" ? " (en)" : ""}`;
        if (!t) continue;
        if (acks.has(t.toLowerCase())) e.push(`${a}: the same as a wrap.ack form (no form twice in the wrap: to-brain 056 B3)`);
        if (!ackFitsKind(t, kind)) e.push(`${a}: ${kind === "liked" ? "only notes it or opens on \"Hmm\"; to a child who liked it, be glad or thank" : "thanks; a hard lesson is heard, not thanked"} (state.js ackFitsKind)`);
        if (kind === "liked" && !ACK_GLAD.test(t)) e.push(`${a}: is glad or thanks (to-brain 056 B1)`);
        if (kind === "hard") {
          if (ACK_EASY.test(t)) e.push(`${a}: hears that it was hard; never that it should not have been, never brushed off ("${t.match(ACK_EASY)[0]}")`);
          if (ACK_PROMISE.test(t)) e.push(`${a}: promises nothing ("${t.match(ACK_PROMISE)[0]}")`);
        }
      }
    });
  }
  return e;
}
/** director24 (dc-r8-director24, clause 4): code picks the hardest card the child got right at the first try and says what was
 *  authored for it. `did` { hi, en } on every check card and on the teach-back: a short second-person clause that follows "Aaj
 *  tumne" ("1/3 ke neeche do 1/6 ke tukde gine"): no question, no praise, one clause of at most 12 words, not starting with
 *  "Aaj tumne" or "tumne" itself. `wrap.didFrames`: three frames, each one sentence with one {did} slot. */
export function d25Errors(s) {
  if (!isV24(s)) return [];
  const e = [];
  const did = (c, at) => {
    if (!c?.did) { e.push(`${at}.did: what doing this card was, a clause after "Aaj tumne" (director24 clause 4)`); return; }
    for (const l of ["hi", "en"]) {
      const t = String(c.did[l] ?? "").trim(), a = `${at}.did${l === "en" ? " (en)" : ""}`;
      if (!t) { e.push(`${a}: empty`); continue; }
      if (/[?？]/.test(t)) e.push(`${a}: asks nothing`);
      if (/[.!]\s*\S/.test(t) || sentencesOf(t).length > 1) e.push(`${a}: one clause`);
      if (t.split(/\s+/).length > 12) e.push(`${a}: at most 12 words`);
      if (/^(aaj\s+)?tumne\b|^(today\s+)?you\b/i.test(t)) e.push(`${a}: the clause only; "Aaj tumne" / "Today you" is the frame's`);
      if (/\b(shabaash|bahut badhiya|achha kiya|great|well done|good job|excellent|perfect)\b/i.test(t)) e.push(`${a}: praises nothing`);
    }
  };
  (s.skills ?? []).forEach((k, i) => (k.checks ?? []).forEach((c, j) => did(c, `skills[${i}].checks[${j}]`)));
  if (s.teachback) did(s.teachback, "teachback");
  const f = s.wrap?.didFrames;
  if (!Array.isArray(f) || f.length !== 3) e.push("wrap.didFrames: three frames [{ hi, en }], each one sentence with one {did} slot");
  else f.forEach((x, i) => { for (const l of ["hi", "en"]) { const t = String(x?.[l] ?? ""), a = `wrap.didFrames[${i}]${l === "en" ? " (en)" : ""}`;
    if ((t.match(/\{did\}/g) ?? []).length !== 1) e.push(`${a}: one {did} slot`);
    if (/[?？]/.test(t)) e.push(`${a}: asks nothing`);
    if (sentencesOf(t.replace("{did}", "x")).length !== 1) e.push(`${a}: one sentence`);
    if (/\b(shabaash|bahut badhiya|great|well done|good job|excellent)\b/i.test(t)) e.push(`${a}: praises nothing`); } });
  return e;
}
/** Every board and answerBoard in a script resolves (a remediation's own board is held under its then-card's when its say does
 *  not speak it, so the unit gate never resolves it: c5-ch13-t02's 1 × 20 shade-grid went past cols 10 unseen). */
export async function allBoardsResolve(s, kit) {
  const { resolveBoardRef } = await import("../../server/forge/explainer/board-ref.js");
  const e = [];
  const walk = (x, p) => {
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${p}[${i}]`));
    if (!x || typeof x !== "object") return;
    for (const [k, v] of Object.entries(x)) {
      if ((k === "board" || k === "answerBoard") && v && typeof v === "object" && v.template) { const r = resolveBoardRef(v, { kit }); if (!r.ok) e.push(`${p}.${k}: ${v.template} ${r.why}`); }
      else walk(v, p ? `${p}.${k}` : k);
    }
  };
  walk(s, "");
  return e;
}

/** Brain's renderer pass (bda4da9e) left three things only the text can fix: a bare "m" as a unit ("cm lenge ya m?", "har m mein
 *  100 cm"), a plural on a number or fraction ("100s", "1/5s"), and a glossary symbol in brackets ("greater than (>)"). A line
 *  named m ("line l aur m") is a name, not a unit. */
export function voiceTextErrors(s) {
  const e = [];
  const lineM = /\bline\s+m\b|\bl\s+aur\s+m\b|\bl and m\b/i.test(JSON.stringify(s));
  const walk = (x, p, k) => {
    if (typeof x === "string") {
      if (k !== "hi" && k !== "en") return;
      const at = `${p}${k === "en" ? " (en)" : ""}`;
      if (!lineM && (/\b(cm|km|mm|metre|meter|centimetre|kilometre)s?\b/i.test(x) || /(?<![\p{L}\d.'’])m\s+mein\b|\bin\s+m\b(?![\p{L}])/iu.test(x)))
        for (const m of x.matchAll(/(?<![\p{L}\d.'’])m(?![\p{L}])/gu)) if (!/[\d½¼¾]\s*$/.test(x.slice(0, m.index))) { e.push(`${at}: a bare "m" as a unit is read as a letter; say "metre" ("${x.slice(Math.max(0, m.index - 20), m.index + 15)}")`); break; }
      const ns = x.match(/\d(?:\/\d+)?s\b/);
      if (ns) e.push(`${at}: "${ns[0]}" (a plural on a number or fraction) is mis-said; say it in words ("hundreds", "fifths")`);
      const br = x.match(/\(\s*(?:&gt;|&lt;|>|<|°|1\/n|=|×|÷)\s*\)/);
      if (br) e.push(`${at}: a glossary symbol in brackets "${br[0]}" is read aloud; say the word only`);
      return;
    }
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${p}[${i}]`, k));
    if (x && typeof x === "object") for (const [kk, v] of Object.entries(x)) { if (kk === "board" || kk === "answerBoard") continue; walk(v, p ? `${p}.${kk}` : kk, kk); }
  };
  walk(s, "", null);
  return e;
}

export function frameRepeatErrors(s, kit = null) {
  const e = [];
  const frame = (t) => String(t ?? "").replace(/\{[a-zA-Z]+\}/g, "@n").replace(/\b[A-Z]{1,3}\b/g, "@").replace(/\d+(?:[.,/]\d+)*/g, "#").toLowerCase().replace(/[^\p{L}#@ ]+/gu, " ").split(/\s+/).filter((w) => w && !deStop().has(w));
  const jac = (a, b) => { const A = new Set(a), B = new Set(b); let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n || 1); };
  const kclass = (key) => { const k = String(key ?? "").trim().toLowerCase(); return /^(yes|no|haan|nahi)$/.test(k) ? "yn" : /\d/.test(k) ? null : "w:" + k.replace(/\b[a-z]{1,3}\b/g, "@"); };
  for (const k of s.skills) {
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [b.id, b.ask]), ...(k.workedExample?.yourStep ? [["workedExample.yourStep", k.workedExample.yourStep]] : []), ...k.checks.map((c) => [c.id, c]), ...k.remediation.map((r, i) => r.then && [`remediation[${i}].then`, r.then]).filter(Boolean)];
    for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) {
      const [ia, a] = cards[i], [ib, b] = cards[j], ka = kclass(a.key), kb = kclass(b.key);
      if (!ka || ka !== kb) continue;
      const J = jac(frame(a.prompt?.en), frame(b.prompt?.en));
      if (J >= 0.6) e.push(`${k.skillId}/${ib}: asks ${k.skillId}/${ia}'s question again (same frame, ${Math.round(J * 100)}% alike, key ${b.key}): ask something new`);
    }
    // (e2, main on batch 5: c6-ch07-t01 c3 = ladder rl-o2, c6-ch02-t03 s2 c1 = i03) each card against its own skill's ladder
    // items: the same frame with the same answer is a repeat of the practice
    const items = new Map((kit?.items ?? []).map((it) => [it.id, it]));
    const norm = (x) => String(x ?? "").toLowerCase().replace(/(\d),(?=\d{2,3}\b)/g, "$1").replace(/[^\p{L}\p{N}/.]+/gu, " ").trim();
    for (const l of k.ladder ?? []) {
      const it = items.get(l.itemId);
      if (!it) continue;
      for (const [ia, a] of cards) {
        const ck = norm(a.key), ik = norm(it.answer);
        if (!ck || !ik) continue;
        const same = ik === ck || ik.startsWith(`${ck} `) || [it.answer, ...(it.acceptable ?? [])].some((v) => norm(v) === ck);
        if (!same) continue;
        const J = jac(frame(a.prompt?.en), frame(it.prompt_en));
        if (J >= 0.4) e.push(`${k.skillId}/${ia}: asks its ladder item ${l.itemId.replace(/^c\d+-[a-z]+-ch\d+-t\d+-/, "")}'s question (same frame, ${Math.round(J * 100)}% alike, answer ${a.key}): ask something the practice does not, or drop that rung`);
      }
    }
  }
  return e;
}

/** (f2, main on batch 5: every "which is more" in c6-ch07-t03 s1 is "same"; every factor-or-multiple card in c6-ch05 is
 * "multiple"): a two- or three-way word key — same/more/less, before/after, factor/multiple, … — is not one answer through a
 * skill: never three in a row with the same word, and not all one word when a skill asks three or more. */
export function wordKeySpreadErrors(s) {
  const e = [];
  const CHOICE = /^(same|barabar|equal|ek jaise|utna hi|utni hi|more|less|bigger|smaller|zyada|kam|bada|chhota|badi|chhoti|before|after|pehle|baad|baad mein|factor|multiple|factors|multiples|gunankhand|guneej|common factor|common multiple|above|below|upar|neeche|left|right|daayein|baayein|clockwise|anticlockwise|even|odd|sam|visham)$/i;
  const canon = (k) => { const x = String(k ?? "").trim().toLowerCase(); return CHOICE.test(x) ? x.replace(/^(barabar|equal|ek jaise|utna hi|utni hi)$/, "same").replace(/^(zyada|bigger|bada|badi)$/, "more").replace(/^(kam|smaller|chhota|chhoti)$/, "less").replace(/^(pehle)$/, "before").replace(/^(baad|baad mein)$/, "after").replace(/^(factors|gunankhand)$/, "factor").replace(/^(multiples|guneej)$/, "multiple").replace(/^sam$/, "even").replace(/^visham$/, "odd") : null; };
  for (const k of s.skills) {
    const cards = [...k.explain.filter((b) => b.ask).map((b) => [b.id, b.ask]), ...(k.workedExample?.yourStep ? [["workedExample.yourStep", k.workedExample.yourStep]] : []), ...k.checks.map((c) => [c.id, c]), ...k.remediation.map((r, i) => r.then && [`remediation[${i}].then`, r.then]).filter(Boolean)];
    const run = cards.map(([id, c]) => [id, canon(c.key)]).filter(([, v]) => v);
    for (let i = 2; i < run.length; i++) if (run[i][1] === run[i - 1][1] && run[i][1] === run[i - 2][1]) e.push(`${k.skillId}/${run[i][0]}: the third card in a row keyed "${run[i][1]}" (${run[i - 2][0]}, ${run[i - 1][0]}): vary the answer`);
    if (run.length >= 3 && new Set(run.map(([, v]) => v)).size === 1) e.push(`${k.skillId}: all ${run.length} of its choice cards are keyed "${run[0][1]}": a child who always says it passes every one`);
  }
  return [...new Set(e)];
}

/** (g) main on batch 3's wrong key (c4-ch04 s2 e2: "5281 ka 1 … value?" keyed 10): a place-value card's key is solved from
 * its number — in its prompt, else on its own board — and must be one of the asked digit's values there; its wrongIfMis
 * must not be. Card form: "<number> mein/ka <digit> … value / jagah", "the <digit> in/of <number> … worth". */
export function placeValueKeyErrors(s) {
  const e = [];
  const text = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const nums = (t) => (String(t ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\b\d{3,}\b/g) ?? []);
  const boardNums = (b) => { const o = []; JSON.stringify(b?.params ?? {}, (k, v) => { if (typeof v === "string" || typeof v === "number") o.push(...nums(String(v))); return v; }); return o; };
  const valOf = (v) => { const m = String(v ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/^\s*(\d+)\s*$/); return m ? Number(m[1]) : null; };
  for (const [where, c, board] of cardsInOrder(s)) {
    const en = String(c.prompt?.en ?? ""), hi = String(c.prompt?.hi ?? "");
    if (!/\b(value|worth|place|jagah|keemat|kimat)\b/i.test(`${en} ${hi}`)) continue;
    const dm = en.match(/\bthe (\d)\b/i) ?? hi.match(/\b(?:ka|ke|mein|me)\s+(?:ank\s+)?(\d)\b/i) ?? en.match(/\bdigit (\d)\b/i);
    const key = valOf(c.key);
    if (!dm || key == null) continue;
    const d = dm[1], cand = [...new Set([...nums(en), ...nums(hi)])], ns = cand.length ? cand : [...new Set(boardNums(c.board ?? board))];
    const values = new Set(ns.flatMap((n) => [...n].map((ch, i) => (ch === d ? Number(d) * 10 ** (n.length - 1 - i) : null)).filter((v) => v != null)));
    if (!values.size) continue;
    if (!values.has(key)) e.push(`${where}: its key ${c.key} is not the value of the ${d} in ${ns.join(" / ")} (${[...values].join(" or ")}): solve the card`);
    for (const w0 of wrongsOf(c)) { const w = valOf(w0);
    if (w != null && values.has(w) && w !== key) e.push(`${where}: its wrongIfMis ${w0} is a right value of the ${d} in ${ns.join(" / ")}`); }
  }
  return e;
}

/** main on the pilots' third read (9 says naming their own rectangle or fractions over the then-card's board): a remediation's
 * say and simpler are spoken over its then-card's board, so every number they name is on that board or in the then-card's
 * own prompt. (A shape the board does not draw is the whiteboard gate's W10.) */
export function sayBoardNumberErrors(s) {
  const e = [];
  const txt = (x) => (x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" ") : String(x ?? ""));
  const nums = (t) => (String(t ?? "").replace(/(\d),(?=\d{2,3}\b)/g, "$1").match(/\d+(?:[./]\d+)?/g) ?? []);
  for (const k of s.skills) (k.remediation ?? []).forEach((r, i) => {
    if (!r.then?.board) return;
    const p = r.then.board.params ?? {};
    const onBoard = new Set([...nums(JSON.stringify(p)), ...nums(txt(r.then.prompt))]);
    // (a fraction-line or bars board shows num/den pairs: [[1,8]] and den 8 draw 1/8 and 8)
    JSON.stringify(p, (key, v) => { if (Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === "number")) onBoard.add(`${v[0]}/${v[1]}`); return v; });
    for (const d of [p.den, ...(p.dens ?? [])].filter(Boolean)) for (let n = 0; n <= 3 * d; n++) onBoard.add(`${n}/${d}`);
    // (a constant the lesson teaches — in its skill's points or mustSay, or a unit fact: 12 on a clock, 90/180/360 degrees, 100 cm,
    // 1000 m — is the method, not another instance)
    const taught = new Set([...k.explain.flatMap((b) => nums([txt(b.point), ...(b.mustSay ?? []).map(txt)].join(" "))), "12", "60", "90", "180", "270", "360", "100", "1000"]);
    // (the two-page turn, director7 + board-first scriptBoardSpoken: a remediation's own board is drawn under its say when the say
    // speaks every number on it — then the say is judged against THAT board; otherwise it plays over the then-card's)
    const sayNums = new Set(nums(`${txt(r.say)}`));
    // (dc-r8-director27: the params read with a space after each comma, so [2,12] is not read as the number 212)
    if (r.board) { const own = nums(isD27(s) ? JSON.stringify(r.board.params ?? {}).replace(/,/g, ", ") : JSON.stringify(r.board.params ?? {})).filter((n) => n !== "0" && n !== "1");
      if (own.length && own.every((n) => sayNums.has(n))) { for (const n of own) onBoard.add(n); for (const n of nums(JSON.stringify(r.board.params ?? {}))) onBoard.add(n);
        // (dc-r8-director27: its own line's fractions too, as the then-card's: [1, 9] marks and dens [3, 9] draw 1/9 and 1/3)
        if (isD27(s)) { const q = r.board.params ?? {}; JSON.stringify(q, (key, v) => { if (Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === "number")) onBoard.add(`${v[0]}/${v[1]}`); return v; });
          for (const d of [q.den, ...(q.dens ?? [])].filter(Boolean)) for (let n = 0; n <= 3 * d; n++) onBoard.add(`${n}/${d}`); } } }
    const missing = [...new Set(nums(`${txt(r.say)} ${txt(r.simpler)}`))].filter((n) => !onBoard.has(n) && !taught.has(n) && !(Number(n) <= 10 && !n.includes("/")));
    if (missing.length) e.push(`${k.skillId}/remediation[${i}]: its say names ${missing.join(", ")}, not on its then-card's board (the say is spoken over it): say the method, or what that board shows`);
  });
  return e;
}
/** rule (f), main 2026-11-11: a yes/no card states a positive claim. "{friend} says it is NOT half", keyed Yes, is refused: a
 * child who understands may answer "nahi, aadha nahi". */
export function negatedClaimErrors(s) {
  const e = [];
  for (const [where, c] of cardsInOrder(s)) {
    if (!/^(yes|haan|han)$/i.test(String(c.key ?? "").trim())) continue;
    // (a closing "haan ya nahi?" / "yes or no?" names the options, not a negation)
    const t = `${c.prompt?.en ?? ""} || ${c.prompt?.hi ?? ""}`.replace(/\b(haan|han|yes)\s*(ya|or)\s*(nahi|nahin|no)\b/gi, "");
    if (/\b(says|claims|kehta|kehti|kehna|ka kehna)\b[^?|]*\b(not|isn't|aren't|doesn't|nahi|nahin)\b/i.test(t)) e.push(`${where}: a "Yes" keyed on a negated claim: state the claim positively`);
  }
  return e;
}


