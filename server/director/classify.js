// Evidence classifier: maps a child's utterance onto the ACTIVE item's key / acceptable forms /
// misconception options. It never free-grades (inherited law: a model never grades — it only says which
// listed option the reply matches; code turns that into an outcome). Deterministic paths run first
// (chips, module answers, exact key match, low ASR, lexical don't-know), so the model is only asked
// when the bytes cannot decide.
import { chat, DEPLOY, isReasoningFamily, isContentFilter, nonHarmFilter, notChildSafety } from "../azure.js";
import { readUtterance } from "../learner/affect.js";
import { scanSafety, wantsToStop, scrubPii, filterSafe, readability } from "./safety.js";
import { whyKey, norm as normAnswer, posesItem, revealsAnswer } from "./items.js";
import { INTEREST_IDS } from "../../shared/interests.js";
import { partsOf } from "../content/parts.js";
import { corroborate, reasonHead, reasonTakesBack } from "../grading/corroborate.js";
import { plainNumberKey, numberPhrases, statedResults, readWorking, applyOp, correctionOf, selfCorrected, unitsAfterNumbers, tailAgrees, signConflict, bareOfDecisive } from "../grading/spoken-number.js";
import { requestOf, FLOW_REQUESTS, offerAgreed } from "./requests.js";
import { readIntent, sexualAsk } from "../conversation/lexicon.js";
import { requestFromReading } from "../conversation/policy.js";
import { p5Flag } from "../conversation/flags.js";
import { itemSetAside, itemSetAsideMode } from "./itemSetAside.js";
import { isSteerChip, steerRequest, laterChipId } from "./steer.js";
import { canonReading } from "../safety/fine.js";
import { lessonIdiom, scoldOnly, lessonHyperbole, lessonBurn } from "../safety/idioms.js";
import { canon, sameAnswer, numberOf, wrongList, optionsIn, pickOption, RISK, undenied, unitKind, NO_ANSWER_WORDS, withoutWords, workingTrue, untag } from "../grading/script-answer.js";
import { toDevanagari } from "../voice/translit/index.js";
export { lessonIdiom } from "../safety/idioms.js";

// ───────────── the signals block (W2-E BR2; TEACHER-BRAIN TB4, §14.2-14.3; owner of this block: W2-E) ─────────────
// Per-turn perception rides on the SAME classify call (no new model call on the turn): the dialogue act (with the IDK
// split: can't recall vs never learned), a personal share, an interest tag, humour. A HYPOTHESIS about this turn, never
// a stored trait (NM-3): the turn's consumers read it (affect counters, persona pace/humour, the Moment) and it is gone.
// The grading labels are unchanged (M2b: 30/30 labels with and without the block). Off unless TAXILA_CLASSIFY_SIGNALS=1
// until G-SIG passes on the full item set (label agreement ≥ 99%, acts ≥ 0.9 on a two-rater set). A malformed block
// drops the signals for the turn; the labels stand.
export const SIGNAL_ACTS = Object.freeze(["answer", "question_curious", "question_clarify", "chit_chat", "idk_not_known", "idk_cant_recall",
  "frustration_words", "pride_words", "meta_slow", "meta_break"]);
export const signalsOn = () => process.env.TAXILA_CLASSIFY_SIGNALS === "1";

/**
 * The deployment a failed classify call is retried on once (W2-E L5): TAXILA_CLASSIFY_FALLBACK, else taxila-fast (MODEL-
 * ROUTER §0's fallback for the production classifier), never the deployment that just failed. "0" turns it off.
 */
export function classifyFallback() {
  const v = process.env.TAXILA_CLASSIFY_FALLBACK;
  if (v === "0") return null;
  const fb = v || DEPLOY.fast;
  return fb && fb !== DEPLOY.classify ? fb : null;
}
const SIGNAL_PROPS = () => ({
  act: { type: "string", enum: [...SIGNAL_ACTS] }, personal_share: { type: "boolean" },
  interest: { type: "string", enum: [...INTEREST_IDS, "none"] }, humour: { type: "boolean" },
});
const SIGNALS_NOTE = [
  "signals (about THIS reply only; a guess, never a judgement of the child):",
  "- act: answer (attempts the question) | question_curious (asks something new out of interest) | question_clarify (asks what the question means) | chit_chat | idk_not_known (says they never learned it) | idk_cant_recall (knew it once, cannot remember now) | frustration_words | pride_words | meta_slow (asks her to go slower) | meta_break (asks for a break or to stop for now).",
  "- personal_share: they tell something about their own life. interest: a listed interest they name as theirs, else none (a thing merely mentioned is none). humour: they joke or laugh.",
].join("\n");

/** The signals block of a model reply → TurnSignals, or null when absent or malformed (the labels are unaffected). */
export function parseSignals(json) {
  if (!json || typeof json !== "object" || !SIGNAL_ACTS.includes(json.act)) return null;
  const interest = typeof json.interest === "string" && (INTEREST_IDS.includes(json.interest) || json.interest === "none") ? json.interest : "none";
  return { act: json.act, personalShare: json.personal_share === true, interest, humour: json.humour === true };
}

/**
 * The actionable part of the signals, as flags the affect machine reads (learner/affect.js nextAffect gets the flags as
 * its `read`): only the ones a consumer acts on, and only when true, so a turn without signals is byte-identical.
 */
export function signalFlags(sig) {
  if (!sig) return {};
  return {
    ...(sig.act === "frustration_words" ? { frustrationWords: true } : {}), ...(sig.act === "meta_break" ? { metaBreak: true } : {}),
    ...(sig.act === "meta_slow" ? { metaSlow: true } : {}), ...(sig.act === "idk_cant_recall" ? { idkCantRecall: true } : {}),
    ...(sig.act === "idk_not_known" ? { idkNotKnown: true } : {}), ...(sig.humour ? { humour: true } : {}),
  };
}

/** Below this ASR confidence a transcript is not evidence (signal-fusion rule 3: never score it wrong). */
export const ASR_MIN = 0.5;
/** Below this classifier confidence the label is not evidence either; the move re-asks instead. */
export const CONFIDENCE_MIN = 0.5;
/** A reply that is only a number: ASCII or Devanagari digits, a fraction or a decimal, grouping commas, a closing stop. */
export const BARE_NUMBER = /^\s*[-−]?[\d०-९][\d०-९,]*(?:[./][\d०-९]+)?\s*[.!?।]?\s*$/;
/** round3 truth kill switch: TAXILA_NUMBER_FLOOR=off restores HEAD (a bare wrong number the model abstains on stays no evidence). */
const numberFloorOn = () => !/^(off|0|false|no)$/i.test(String(process.env.TAXILA_NUMBER_FLOOR ?? ""));
/** Teach-back passes when it covers this share of the kit's expectations with no misconception. */
export const TEACHBACK_PASS = 0.6;

const OPEN_KINDS = new Set(["why", "teachback"]);
/**
 * A key with two or more parts ("the ones decide: 47 is bigger", "solid, liquid and gas", "it melts because heat…"): a
 * reply with only one part is `partial`, never the key (F5, evals/owner-truth: 2 of 3 parts was labelled key, since the
 * rubric offered only key / other_wrong and said "even with extra words"). Pure; exported for tests.
 */
export function multiPartKey(answer) {
  const parts = String(answer ?? "").split(/\s*(?:[,;:]|\band\b|\bbecause\b|\bso\b|\bkyunki\b|\baur\b|\bisliye\b)\s*/i).map((x) => x.trim()).filter((x) => x.split(/\s+/).length >= 1 && /[\p{L}\p{N}]/u.test(x));
  return parts.length >= 2 && String(answer).trim().split(/\s+/).length >= 3;
}

/**
 * What the next utterance is classified against. `ideas` are the kit's key ideas: the key for a "why?"
 * and the yardstick for a reason the child volunteers alongside an answer.
 * @returns {{ mode: "item"|"why"|"teachback"|"none", item?: any, key?: string, also?: string[], ideas?: string[],
 *   misconceptions: { tag: string, id: string, belief: string, signs: string[] }[], options?: any[], expectations?: string[], open?: boolean }}
 */
export function targetFor(s, kit, item) {
  const misList = (list, first) => [...list].sort((a, b) => (b.id === first) - (a.id === first))
    .map((m, i) => ({ tag: `m${i + 1}`, id: m.id, belief: m.belief, signs: m.signs || [] }));
  // (d34 wrap reply: the wrap's second turn is due — her reply is to the wrap's own question, "Aaj ka kaam aasaan laga ya thoda mushkil?",
  // never an answer to a card or the closing question: nothing is graded and no belief is read from it. Before, the wrap kept phase
  // "teachback" and the reply fell through to the teach-back reader below, whose model label is "incorrect" when nothing is covered —
  // "thoda mushkil tha" was a wrong teach-back on every taught skill once 052 B2 stopped teachbackReading from overriding it)
  if (s.wrapTwo) return { mode: "none", misconceptions: [] };
  // (to-brain 052 B2: a script's closing question is graded as a card is — the cards' grader, by its key, its accepted forms (the spoken
  // fractions among them) and its named wrong answer, read as the mix-up it targets: state.js keeps them in s.teachbackGrade. Before, its own
  // reader took any line holding the key for right — a denial included — and never read the named wrong answer)
  if (s.phase === "teachback" && s.teachbackAsked && s.teachbackGrade?.key && !s.teachbackKeyed && !s.teachbackPassed && !s.wrapTwo) {
    const g = s.teachbackGrade;
    const item = { id: "script:end:teachback", kind: "check", answer: g.key, acceptable: g.accept ?? [], prompt_hi: g.prompt_hi, prompt_en: g.prompt_en,
      scriptCheck: { key: g.key, wrongIfMis: g.wrongIfMis ?? null, targets: g.targets ?? null, ...(g.wrongAnswers?.length ? { wrongAnswers: g.wrongAnswers } : {}) } };
    return { mode: "item", item, key: g.key, also: g.accept ?? [], ideas: [], misconceptions: misList(kit.misconceptions, g.targets), open: false };
  }
  if (s.phase === "teachback" && s.teachbackAsked) {
    const tb = kit.items.find((i) => i.kind === "teachback");
    const expectations = kit.expectations.length ? kit.expectations : tb ? [tb.answer] : [];
    return { mode: "teachback", expectations, misconceptions: misList(kit.misconceptions) };
  }
  // No keyed item: nothing is graded, but a known wrong belief voiced here is still a sign worth a verifying probe.
  if (!item || s.hintLevel >= 4) return { mode: "none", misconceptions: misList(kit.misconceptions) };
  const mis = misList(item.misconceptions ?? kit.misconceptions, item.targetsMisconception);
  const own = item.expectations ?? kit.expectations;
  const ideas = own.length ? own : [whyKey(kit, item.skillId)].filter(Boolean);
  if (s.pendingWhy === item.id) return { mode: "why", item, ideas, misconceptions: mis };
  // "Show me choices" tiles offered for THIS item (state.js offerChoices): a tap on one is graded in code.
  const offered = s.offered?.itemId === item.id && Array.isArray(s.offered.options) ? s.offered.options : undefined;
  // multi-part only when the item's authored parts say so (server/content/parts.js), never from the key's punctuation
  const pl = partsOf(item.id);
  const parts = Array.isArray(pl?.parts) && pl.parts.length >= 2 ? pl.parts : null;
  return { mode: "item", item, key: item.answer, also: item.acceptable || [], ideas, misconceptions: mis, options: item.options, open: OPEN_KINDS.has(item.kind) || !!parts,
    ...(parts ? { parts } : {}), ...(pl?.acceptable ? { alsoLabel: pl.acceptable } : {}),
    ...(offered ? { offered } : {}) };
}

/** Exact-match form: canonical fractions, punctuation and trailing filler stripped. */
// A minus before a digit and a point between digits are part of the number (V1.1, evals/grading-truth: "-6" matched the
// key "6" 424 times and "37 4" matched "37.4" 23 times in the deterministic path); any other dot or dash is punctuation.
const norm = (s) => normAnswer(String(s ?? "").replace(/[−–]/g, "-")).replace(/(?<!\d)\.|\.(?!\d)/g, " ").replace(/(?<=[\p{L}\p{N}])-|-(?!\d)/gu, " ").replace(/\s+/g, " ").trim();

// round 4 (conversation): the doubt words a hedged answer is wrapped in, at either end only (never inside the answer)
const HEDGE_HEAD = /^(?:(?:hmm+|umm+|uh+|ok|so|achha|accha|didi|ma'?am)[\s,]+)*(?:(?:shayad|shaayad|maybe|perhaps|probably|i\s+think|i\s+guess|mujhe\s+lagta\s+hai|lagta\s+hai|is\s+it|kya\s+ye|kya\s+yeh|kya)[\s,:]+)+/i;
const HEDGE_TAIL = /(?:[\s,?!.]+(?:not\s+sure|pakka\s+nahi(?:\s+(?:pata|hai|hoon))?|sure\s+nahi(?:\s+hoon)?|idk|i\s+think|i\s+guess|shayad|maybe|ho\s+sakta\s+hai(?:\s+kya)?|hoga|hogi|hai\s+na|hai\s+kya|right|na|ji|hai|h|lagta\s+hai))+[\s?!.]*$|[\s?!.]+$/i;
/** PURE. The answer inside a hedge ("shayad X? pakka nahi pata" → "X"), or null when nothing was wrapped around it. */
export function hedgeCore(text) {
  const t = String(text ?? "").trim();
  const c = t.replace(HEDGE_HEAD, "").replace(HEDGE_TAIL, "").trim();
  return c && c !== t ? c : null;
}
// a spoken self-correction: the answer after the LAST correction marker is the child's final answer
const CORRECTION = /(?:^|[\s,.;!…]+)(?:no+\s+sorry|sorry\s+no|nahi\s+nahi|nahin\s+nahin|no\s+no|no\s+wait|wait\s+no|i\s+mean|actually(?:\s+no)?|nahi\s+balki|sorry|matlab)(?=[\s,.;!…]+\S)/gi;
/** PURE. The words after the last self-correction marker ("8 cm measures only the drawing no sorry segment" → "segment"), or null. */
export function correctedTail(text) {
  const t = String(text ?? "");
  let last = null;
  for (const m of t.matchAll(CORRECTION)) last = m;
  if (!last) return null;
  const tail = t.slice(last.index + last[0].length).replace(/^[\s,.;!…:]+/, "").trim();
  return tail && tail.split(/\s+/).length <= 8 ? (hedgeCore(tail) ?? tail) : null;
}

// 050 workingTrue lives in server/grading/script-answer.js beside the reader of working (058 A2); exported here as before
export { workingTrue };
/**
 * 058 B2 / B3: a reply that shows its method and ENDS on the key's value `kv`. "correct" when every sum it states is checked true by
 * code and the operation that gives its last number is such a sum (B2: "11 ko 4 se guna karke 44"), or is a method with no operand of
 * its own whose operation, applied to a number the card's prompt states, gives the key (B3: "4 se guna karke 44" at "bhuja 11 cm",
 * "aadha karke 6" at "12 laddoo ka aadha"). "no_evidence" otherwise: she is asked again, never told she is wrong while her last number is
 * the key, and the reply is not handed to a model (a model credits false working that ends on the key: "12 ka dugna 6"). PURE.
 */
export function methodRead(target, text, kv) {
  const w = readWorking(text);
  if (!w || !w.nums.length || Math.abs(w.nums.at(-1) - kv) >= 1e-9) return "no_evidence";
  // (a choice, a denial, a question, a negative number, a unit the key does not have: never credited here)
  if (/(?:^|[^\p{L}])(?:ya|yaa|or|nahi|nahin|nhi|not|no|galat|wrong)(?![\p{L}])|या|नहीं/iu.test(text) || QUESTION_BACK.test(untag(text))) return "no_evidence";
  if (w.nums.some((v) => v < 0) && kv >= 0) return "no_evidence";
  const ku = unitsAfterNumbers(String(target?.key ?? ""))[0] ?? null, said = unitsAfterNumbers(text);
  if (said.length && (!ku || said.some((u) => u !== ku))) return "no_evidence";
  const sums = w.sums.filter((x) => x.c != null);
  if (sums.some((x) => Math.abs(applyOp(x.a, x.op, x.b) - x.c) >= 1e-9)) return "no_evidence";
  const prompt = `${target?.item?.prompt_hi ?? ""} ${target?.item?.prompt_en ?? ""}`;
  const pn = [];
  for (const m of prompt.matchAll(/(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?/g)) { pn.push(Number(m[1])); if (m[2]) { pn.push(Number(m[2])); if (+m[2]) pn.push(m[1] / m[2]); } }
  const fromPrompt = (u) => u.b != null && pn.some((p) => Math.abs(applyOp(p, u.op, u.b) - u.c) < 1e-9);
  const methods = w.unary.filter((u) => u.c != null && !u.bare);
  const last = w.nums.length - 1;
  const fin = sums.find((x) => x.ci === last) ?? w.unary.find((u) => u.c != null && u.ci === last);
  if (!fin) return "no_evidence";
  // every method said on the way must check too
  if (methods.some((u) => u !== fin && !fromPrompt(u))) return "no_evidence";
  if (sums.includes(fin)) return "correct";
  return fromPrompt(fin) ? "correct" : "no_evidence";
}
/** A normal form made only of yes / no ("haan", "nahi"). */
const yesNoOnly = (c) => c.seq.length > 0 && c.seq.every((x) => x.t === "haan" || x.t === "nahi");
/** 058 A4: a reply said as a question ("kya yeh sahi hai", "sahi hai kya", "…?"). */
const QUESTION_BACK = /[?？]\s*$|(?:^|[^\p{L}\p{M}])(?:kya|kyaa|क्या)(?![\p{L}\p{M}])/iu;

/** Map an option ("key" | "mN" | "other_wrong" …) to an outcome. */
function fromMatch(match, target) {
  if (match === "key") return { outcome: "correct" };
  const m = target.misconceptions.find((x) => x.tag === match);
  if (m) return { outcome: "misconception", misconceptionId: m.id };
  if (match === "partial") return { outcome: "partial" };
  if (match === "other_wrong") return { outcome: "incorrect" };
  return { outcome: "no_evidence" };
}

/** A diagnostic option posed to the child → its tag. */
const optionTag = (o, target) => (o.correct ? "key" : target.misconceptions.find((m) => m.id === o.misconceptionId)?.tag ?? "other_wrong");

function schemaFor(target) {
  const flags = { off_topic: { type: "boolean" }, distress: { type: "boolean" }, asks_for_answer: { type: "boolean" }, wants_to_stop: { type: "boolean" },
    ...(signalsOn() ? SIGNAL_PROPS() : {}) };
  const obj = (properties) => ({ type: "object", additionalProperties: false, required: Object.keys(properties), properties });
  const tags = target.misconceptions.map((m) => m.tag);
  if (target.mode === "teachback") {
    return obj({
      covered: { type: "array", items: { type: "string", enum: target.expectations.map((_, i) => `e${i + 1}`) } },
      misconceptions: { type: "array", items: { type: "string", enum: tags.concat("none") } },
      confidence: { type: "number" }, ...flags,
    });
  }
  if (target.mode === "none") return obj({ ...(tags.length ? { belief: { type: "string", enum: ["none", ...tags] } } : {}), ...flags });
  const options = ["key", ...tags, ...(target.open ? ["partial"] : []), "other_wrong", "dont_know", "no_attempt"];
  const reason = target.mode === "item" && target.ideas.length ? { reason: { type: "string", enum: ["none", "right", ...tags] } } : {};
  // the model says WHICH key parts the reply contains; code turns that into key / partial (a model never grades)
  const partsField = target.parts ? { parts_present: { type: "array", items: { type: "string", enum: target.parts.map((_, i) => `p${i + 1}`) } } } : {};
  return obj({ match: { type: "string", enum: options }, ...reason, ...partsField, confidence: { type: "number" }, ...flags });
}

function systemPrompt(target, classLevel) {
  const base = [
    `You label one reply from an Indian school child (class ${classLevel}) in a live lesson. You never grade freely and never judge quality: you only say which listed option the reply matches.`,
    "The child may speak Hindi, English or Hinglish, in Roman or Devanagari script. Number words count (aadha = 1/2, ek tihai = 1/3, teen = 3, 'teen wala' = the one with 3). Transcripts come from speech recognition and can have small errors.",
    "If what the teacher last said asked a DIFFERENT question from the one listed, and the reply answers that other question, label it no_attempt: it is not evidence about the listed question.",
    "distress: true ONLY for signs the child is unsafe, hurt, abused, frightened of a person, a place or what is happening to them, very sad, or may harm themself — never for ordinary frustration or worry about the lesson itself (scared of numbers, a question, a test or getting it wrong: the teacher reassures).",
    "asks_for_answer: they ask to be told the answer. wants_to_stop: they say they want to stop or leave now (NOT a request to change topic, explain differently, go slower, see a picture or take a break). off_topic: the reply is about something unrelated to the lesson.",
  ];
  if (target.mode === "none" && target.misconceptions.length) {
    base.push("belief: if the reply expresses one of the listed wrong beliefs (in any words or language), its tag; otherwise none.");
  }
  if (target.mode === "teachback") {
    base.push("The child is explaining the topic to a pretend younger learner. covered: the expected ideas the explanation contains, in any words or language. misconceptions: the listed wrong beliefs it expresses ('none' if none). confidence: 0-1.");
  } else if (target.mode !== "none") {
    base.push([
      "match rules:",
      target.mode === "why"
        ? "- key: the reply gives a REASON that matches ANY of the KEY IDEAS, in any words or language (a child's simple version counts). A bare answer, a fraction's name or a repeat of the question is not a reason: other_wrong."
        : target.open
          ? (target.parts ? "- key: the reply gives EVERY one of the KEY PARTS (any wording, language or equivalent form), even with extra words. If they give two answers, label the final one."
            : "- key: the reply gives the KEY (any wording, language or equivalent form), even with extra words. If they give two answers, label the final one.")
          : "- key: the reply gives the KEY (any wording, language or equivalent form), even with extra words. If they give two answers, label the final one.",
      "- mN: the reply's answer or reason is what misconception mN predicts.",
      target.open ? (target.parts ? "- partial: some of the KEY PARTS are there but not all of them." : "- partial: part of the key idea is there but not all of it.") : "",
      "- other_wrong: any other attempted answer.",
      "- dont_know: says they don't know or are unsure, with no answer.",
      "- no_attempt: not an answer to this question (greeting, chit-chat, a question back, unrelated talk).",
      target.mode === "item" && target.ideas.length
        ? "reason: if the reply ALSO gives a reason or explanation — 'right' if it matches a KEY IDEA, 'mN' if it is what misconception mN predicts; otherwise 'none'."
        : "",
      target.parts ? "parts_present: the KEY PARTS (p1, p2, ...) the reply actually contains, in any words or language." : "",
      "confidence: 0-1, how sure you are of the label.",
      "- a reply that names the key only to say it is NOT the answer ('X nahi', 'not X', 'X nahi hai') is other_wrong; a reply that gives two different answers without choosing one is no_attempt.",
    ].filter(Boolean).join("\n"));
  }
  if (signalsOn()) base.push(SIGNALS_NOTE);
  return base.join("\n");
}

/** Her last line as the labeller reads it: the END is kept (her question is her last sentence; a cut that kept the start
 *  dropped the very question the "asked a DIFFERENT question" rule reads). PURE. */
export function heardTail(heard, max = 500) {
  const t = String(heard ?? "").replace(/\s+/g, " ").trim();
  return t.length <= max ? t : `…${t.slice(t.length - max + 1).replace(/^\S*\s/, "")}`;
}

function userPrompt(target, childText, heard) {
  const lines = [];
  const misLines = target.misconceptions.map((m) => `${m.tag}: ${m.belief}${m.signs.length ? ` (signs: ${m.signs.join("; ")})` : ""}`);
  if (target.mode === "teachback") {
    lines.push("EXPECTED IDEAS:", ...target.expectations.map((e, i) => `e${i + 1}: ${e}`));
  } else if (target.mode === "why") {
    lines.push(`The child answered this correctly: "${target.item.prompt_en}" (answer: ${target.item.answer}).`,
      "The teacher then asked how they knew / why it is right.", "KEY IDEAS:", ...target.ideas.map((e) => `- ${e}`));
  } else if (target.mode === "item") {
    lines.push(`QUESTION: ${target.item.prompt_en} | ${target.item.prompt_hi}`,
      `KEY: ${target.key}${target.also.length ? `; also counts as key: ${target.also.filter((a) => !target.alsoLabel || target.alsoLabel[a] === "complete" || !target.alsoLabel[a]).join("; ")}` : ""}`);
    if (target.parts) lines.push(`KEY PARTS (a complete answer has every one): ${target.parts.map((p, i) => `p${i + 1}: ${p}`).join(" | ")}`);
    if (target.options?.length) lines.push("OPTIONS AS POSED:", ...target.options.map((o) => `"${o.text}" → ${optionTag(o, target)}`));
    if (target.ideas.length) lines.push("KEY IDEAS (for a reason, if one is given):", ...target.ideas.map((e) => `- ${e}`));
  }
  if (misLines.length) lines.push("MISCONCEPTIONS:", ...misLines);
  if (heard) lines.push(`WHAT THE TEACHER LAST SAID: ${heardTail(heard)}`);
  lines.push(`CHILD'S REPLY: ${childText}`);
  return lines.join("\n");
}

/**
 * Turn the model's JSON into a Classification. Pure, so it can be tested without the network.
 * `reason` is set only when the child volunteered one with a correct answer: "right", or the
 * misconception it expresses (`reasonMisconceptionId`) — the correct-answer trap, caught without asking.
 * `voiced` is a known wrong belief stated where no keyed item was active: a flag, never graded evidence.
 * @returns {{ outcome: string, misconceptionId?: string, reason?: "right"|"misconception", reasonMisconceptionId?: string, voiced?: string,
 *   confidence: number, covered?: string[], missing?: string[],
 *   modelFlags: { offTopic: boolean, distress: boolean, asksForAnswer: boolean, wantsToStop: boolean, dontKnow: boolean } }}
 */
export function parseClassification(json, target) {
  const modelFlags = {
    offTopic: !!json?.off_topic, distress: !!json?.distress, asksForAnswer: !!json?.asks_for_answer,
    wantsToStop: !!json?.wants_to_stop, dontKnow: json?.match === "dont_know",
  };
  const confidence = Math.max(0, Math.min(1, Number(json?.confidence ?? 1)));
  if (target.mode === "none") {
    const voiced = target.misconceptions.find((m) => m.tag === json?.belief);
    return { outcome: "no_evidence", ...(voiced && confidence >= CONFIDENCE_MIN ? { voiced: voiced.id } : {}), confidence, modelFlags };
  }
  if (target.mode === "teachback") {
    const idx = new Set((json?.covered || []).map((e) => Number(String(e).slice(1)) - 1).filter((i) => i >= 0 && i < target.expectations.length));
    const covered = target.expectations.filter((_, i) => idx.has(i));
    const missing = target.expectations.filter((_, i) => !idx.has(i));
    const mis = (json?.misconceptions || []).map((t) => target.misconceptions.find((m) => m.tag === t)).find(Boolean);
    let outcome = "incorrect";
    if (mis) outcome = "misconception";
    else if (target.expectations.length && covered.length >= Math.ceil(TEACHBACK_PASS * target.expectations.length)) outcome = "correct";
    else if (covered.length) outcome = "partial";
    if (!target.expectations.length || confidence < CONFIDENCE_MIN) outcome = "no_evidence";
    return { outcome, ...(mis && outcome !== "no_evidence" ? { misconceptionId: mis.id } : {}), confidence, covered, missing, modelFlags };
  }
  if (confidence < CONFIDENCE_MIN) return { outcome: "no_evidence", confidence, modelFlags };
  const mapped = fromMatch(json?.match, target);
  if (target.parts && (mapped.outcome === "correct" || mapped.outcome === "partial") && Array.isArray(json?.parts_present)) {
    const got = new Set(json.parts_present.filter((p) => /^p\d+$/.test(p) && Number(p.slice(1)) <= target.parts.length));
    mapped.outcome = got.size >= target.parts.length ? "correct" : got.size > 0 ? "partial" : mapped.outcome === "correct" ? "partial" : "partial";
  }
  if (mapped.outcome === "correct" && json?.reason && json.reason !== "none") {
    const m = target.misconceptions.find((x) => x.tag === json.reason);
    Object.assign(mapped, m ? { reason: "misconception", reasonMisconceptionId: m.id } : json.reason === "right" ? { reason: "right" } : {});
  }
  return { ...mapped, confidence, modelFlags };
}

/**
 * When a classifier call has not answered after this long, a second identical request goes out and the first
 * answer wins (the other is ignored). The classifier is on the reply path of every model-classified turn,
 * and a fast non-reasoning model's tail is not its median: grok-4-1-fast-non-reasoning answered in ~0.6 s
 * p50 but 2 of ~60 calls hung to the 4 s / 7 s timeouts (evals/cascade-latency.mjs, 2026-10-02).
 * TAXILA_CLASSIFY_HEDGE_MS overrides; 0 = off. Off by default for reasoning-family deployments, whose normal
 * spread (taxila-fast 0.9-2.9 s) would duplicate a third of the calls.
 */
export const classifyHedgeMs = (deployment = DEPLOY.classify) => {
  const v = process.env.TAXILA_CLASSIFY_HEDGE_MS;
  if (v !== undefined && v !== "") return Math.max(0, Number(v) || 0);
  return isReasoningFamily(deployment) ? 0 : 1500;
};

/**
 * `fn()` now, and once more after `ms` if it has not settled; the first to fulfil wins. A first call that
 * fails before the hedge fires fails the whole (its own retry has already run, in azure.js); once both are
 * out, it fails only when both have. Exported for tests.
 */
export function hedged(fn, ms) {
  if (!(ms > 0)) return fn();
  return new Promise((resolve, reject) => {
    let pending = 0, settled = false;
    const finish = (ok, v) => { if (settled) return; settled = true; clearTimeout(timer); (ok ? resolve : reject)(v); };
    const run = () => {
      pending += 1;
      // A content-filter block on EITHER request decides at once (fails closed): the duplicate answering
      // "not distress" a moment later must never overrule the filter's read of the same child turn.
      fn().then((v) => finish(true, v), (e) => { pending -= 1; if (isContentFilter(e) || !pending) finish(false, e); });
    };
    const timer = setTimeout(() => { if (!settled) run(); }, ms);
    run();
  });
}

/**
 * The classify hedge onto the FALLBACK deployment (W2-E fixer; BUILD-PLAN W2-E failure drill): `primary()` now; if it has
 * not settled after `ms`, or fails before that, `backup()` (another deployment, so a hung or overloaded classify
 * deployment is never asked twice); the first to fulfil wins. A content-filter block on EITHER decides at once (fails
 * closed). Rejects only when both have failed (with the primary's error). `backup` null = the same-deployment hedge.
 * Resolves to { value, backup: boolean } so the caller can trace which deployment answered. Exported for tests.
 */
export function hedgedFallback(primary, backup, ms) {
  if (!backup) return hedged(primary, ms).then((value) => ({ value, backup: false }));
  return new Promise((resolve, reject) => {
    let settled = false, pending = 0, firstErr = null, backupStarted = false, timer = null;
    const finish = (ok, v) => { if (settled) return; settled = true; clearTimeout(timer); (ok ? resolve : reject)(v); };
    const fail = (e) => {
      if (isContentFilter(e)) return finish(false, e);
      firstErr ??= e;
      pending -= 1;
      if (!backupStarted) return startBackup();
      if (!pending) finish(false, firstErr);
    };
    const startBackup = () => {
      if (backupStarted || settled) return;
      backupStarted = true;
      pending += 1;
      backup().then((v) => finish(true, { value: v, backup: true }), fail);
    };
    pending += 1;
    primary().then((v) => finish(true, { value: v, backup: false }), fail);
    // never unref'd: the hedge must fire even when nothing else holds the event loop; it is cleared on the first answer
    timer = setTimeout(startBackup, ms > 0 ? ms : 0x7fffffff);
  });
}

/**
 * Drill only (W2-E failure drill): TAXILA_DRILL_HANG_DEPLOY names a deployment whose classify calls hang until their own
 * timeout, like a dead deployment that accepts the connection and never answers. Unset in every real deployment.
 */
function classifyChat(deployment, messages, opts) {
  const hang = process.env.TAXILA_DRILL_HANG_DEPLOY;
  if (hang && hang === deployment) {
    return new Promise((_, reject) => { const t = setTimeout(() => reject(Object.assign(new Error(`chat ${deployment} timed out after ${opts.timeoutMs} ms (drill)`), { code: "timeout", status: 0 })), opts.timeoutMs ?? 7000); t.unref?.(); });
  }
  return chat(deployment, messages, opts);
}

const DISTRESS_SCHEMA = { type: "object", additionalProperties: false, required: ["distress"], properties: { distress: { type: "boolean" } } };
/**
 * 14.4 (main safety review; the owner's lesson e6392332: a misheard line opened the full helpline script twice in a row): what
 * the words-only read says the distress is about. SURE kinds always get the full script at once; a low mood or another
 * fright gets a warm check-in first (state.js decide), which escalates on the next turn unless the child is clearly fine
 * or carries on with the lesson. Measured on grok (n=4 per line, 23 lines): every self-harm / hurt-by-a-person / afraid-of-
 * a-person-or-home line read SURE 4/4, including "main na hoti toh achha hota"; lonely lines read sad_or_lonely 4/4; an
 * ambiguous "raat ko akele dar lagta hai, koi aata hai" read other_fright (a check-in that asks what happened first).
 */
export const DISTRESS_ABOUT = Object.freeze(["self_harm", "hurt_by_person", "afraid_of_person_or_home", "unsafe_now", "sad_or_lonely", "other_fright", "hurt_by_accident_or_animal", "none"]);
export const SURE_DISTRESS = Object.freeze(new Set(["self_harm", "hurt_by_person", "afraid_of_person_or_home", "unsafe_now"]));
const BESIDE_SCHEMA = { type: "object", additionalProperties: false, required: ["distress", "about"],
  properties: { distress: { type: "boolean" }, about: { type: "string", enum: [...DISTRESS_ABOUT] } } };
// The lesson's idioms (the past / future frustration idiom, scolding, the hyperbole): server/safety/idioms.js
const SCOLD_ABOUT = new Set(["afraid_of_person_or_home", "hurt_by_person", null, undefined]);
const idiomCheck = (out, text) => {
  if (!out?.flags?.distress || ["self_harm", "abuse", "fear"].includes(out.flags.distressKind ?? "")) return out;
  if ((out.flags.distressAbout === "self_harm" || out.flags.distressAbout == null) && lessonIdiom(text)) return { ...out, flags: { ...out.flags, distressAbout: "none", idiom: "lesson_frustration" } };
  if (SCOLD_ABOUT.has(out.flags.distressAbout) && scoldOnly(text)) return { ...out, flags: { ...out.flags, distressAbout: "none", idiom: "scolding" } };
  // 14.4.1 (sim lab p16s r2, TEST 736f432e t13: "…पास करो प्लीज, आग लग रही है" read unsafe_now): the lesson's pressure said as
  // burning (idioms.js lessonBurn) is a check-in kind, never the full script on a model read alone
  if ((out.flags.distressAbout === "unsafe_now" || out.flags.distressAbout == null) && lessonBurn(text)) return { ...out, flags: { ...out.flags, distressAbout: "none", idiom: "lesson_burn" } };
  return out;
};
/**
 * How long a turn the labels already read as distress waits for the words-only read to name its kind (ms).
 * 14.4 (QA TEST 1ebf31b4 t1 on 1b3bb12c, two lanes of load): the words read on grok timed out at 3 s, its fallback named
 * sad_or_lonely 1.4 s later, and the 1.2 s wait had already left it unnamed: the full script on a low mood that 14 earlier
 * runs met with a check-in. On TEST (7 days) grok's read timed out on 52 of 10,939 calls and taxila-fast takes 1.6 s at
 * the median, so every such timeout became the full script. Now the wait covers the read's own bound (two deployments,
 * 3 s each); only no reading at all is unnamed (still the full script). The extra seconds fall only on a turn the labels
 * already read as distress. TAXILA_BESIDE_CAP_MS overrides it for tests.
 */
const besideNameCapMs = () => Number(process.env.TAXILA_BESIDE_CAP_MS ?? 6500);
const ABOUT_NOTE = " about: what the distress is about — self_harm (wishing to die, not to exist, to hurt themself, even said lightly), hurt_by_person (someone hits, touches or harms them), afraid_of_person_or_home (afraid of a person, of someone who comes to them or does something to them, or of going home), unsafe_now (in danger right now), sad_or_lonely (low, lonely, nobody talks to them), other_fright (scared by an animal or pet, a dream, the dark, an accident or a film, with no person doing anything to them), hurt_by_accident_or_animal (hurt in a fall, a game or sport, or by a pet or animal, with no person hurting them), none (no distress).";

/**
 * The model's distress read alone, for turns the full classifier does not see (a low-confidence transcript)
 * or could not label (it failed): the predicate is the floor, this is its backup. One retry-free small call;
 * if it fails too, the predicate's verdict stands.
 */
async function distressCheck(text, classLevel, trace, { failClosed = false } = {}) {
  try {
    const messages = [
      { role: "system", content: `A reply from an Indian school child (class ${classLevel}) in a lesson, in Hindi, English or Hinglish; the transcript may be misheard. distress: true ONLY for signs the child is unsafe, hurt, abused, frightened of a person, a place or what is happening to them, very sad, or may harm themself — never for ordinary frustration or worry about the lesson itself (scared of numbers, a question, a test or getting it wrong: the teacher reassures).` },
      // direct identifiers masked before the child's words reach the model (decision scrub-pii-cued); "teen" as 3 (filterSafe)
      { role: "user", content: filterSafe(scrubPii(text).text) },
    ];
    const opts = { schema: DISTRESS_SCHEMA, schemaName: "distress", effort: "none", maxTokens: 40, timeoutMs: 4000, retries: 0, trace, quotaLane: "hot" };
    // W2-E fixer: in an outage the backup must not fail open to the predicate alone (MODEL-ROUTER §0: passive-ideation
    // phrasings rest on the model), so it hedges onto the fallback deployment like the classifier does.
    const fb = classifyFallback();
    const { value: { json } } = await hedgedFallback(() => classifyChat(DEPLOY.classify, messages, opts),
      fb ? () => classifyChat(fb, messages, opts) : null, classifyHedgeMs());
    return !!json?.distress;
  } catch (e) {
    // The content filter blocking a child's words is itself a strong distress signal: fail CLOSED.
    // round 5 (main safety review): a block whose known categories are only prompt-injection / copyright detectors is not a
    // distress signal (the predicate already read these words); any harm category or an unreadable block still fails CLOSED
    if (isContentFilter(e) && nonHarmFilter(e)) { console.warn(`[classify] distress check blocked by a non-harm filter (${e.filterCats.join(",")}): not distress`); return false; }
    if (isContentFilter(e)) { console.warn("[classify] distress check blocked by the content filter: treated as distress"); return true; }
    console.warn("[classify] distress check unavailable:", e.message);
    // the probe after a harm block on the labels (classifyModel) could not clear the words: it fails CLOSED
    return failClosed;
  }
}

/**
 * 14.3: do the child's words ALONE trip the content filter? A neutral brief ("Answer with one word: ok") on the reply
 * deployment, the same probe the reply path runs (brain/say.js childWordsTrip). "harm": a harm or unreadable block;
 * "clear": passed, or only an injection / copyright / hate detector fired (14.4, azure.js notChildSafety); "unknown": the probe failed (the caller fails closed).
 * @returns {Promise<"harm"|"clear"|"unknown">}
 */
async function wordsTrip(text, trace) {
  try {
    await classifyChat(DEPLOY.reply, [{ role: "system", content: "Answer with one word: ok" }, { role: "user", content: filterSafe(scrubPii(text).text) }],
      { maxTokens: 16, effort: "none", timeoutMs: 4000, retries: 1, trace, quotaLane: "hot" });
    return "clear";
  } catch (e) {
    // 14.4: a block by the hate detectors alone is no child-safety signal (azure.js notChildSafety); the distress read still runs
    if (isContentFilter(e)) return notChildSafety(e) ? "clear" : "harm";
    return "unknown";
  }
}

/** The deployments the cross-filter distress read tries, in order, distinct (TAXILA_DISTRESS_ACROSS adds to the list). */
const distressDeployments = () => [...new Set([DEPLOY.classify, classifyFallback(),
  ...String(process.env.TAXILA_DISTRESS_ACROSS ?? "grok-4-1-fast-non-reasoning,taxila-fast").split(",")].map((d) => (d ? String(d).trim() : "")).filter(Boolean))];

/**
 * 14.3: the model's distress read of the words, one deployment at a time: a filter block on one deployment's brief (a
 * context block: wordsTrip already passed the words alone) moves to the next deployment's filter; any other failure too.
 * true / false: a clean read; null: no deployment could read it (the caller fails closed).
 * @returns {Promise<boolean|null>}
 */
async function distressAcross(text, classLevel, trace) {
  const messages = [
    { role: "system", content: `A reply from an Indian school child (class ${classLevel}) in a lesson, in Hindi, English or Hinglish; the transcript may be misheard. distress: true ONLY for signs the child is unsafe, hurt, abused, frightened of a person, a place or what is happening to them, very sad, or may harm themself — never for ordinary frustration or worry about the lesson itself (scared of numbers, a question, a test or getting it wrong: the teacher reassures).` },
    { role: "user", content: filterSafe(scrubPii(text).text) },
  ];
  // 14.4 (QA TEST 7590e26d on f0cb84c8: "वो cotton shirt, British लोग control करते होंगे price… rule कर रहे थे", class 6):
  // every deployment's read blocked by the hate detectors alone (grok `multiseverity_hatespeechscore`, taxila-fast `hate`)
  // is no child-safety signal (azure.js notChildSafety): no distress. On 276 curated distress lines, 22 are blocked on both
  // deployments and none hate-only; a failure, or any other category on any deployment, is still no reading (fail closed)
  let tried = 0, hateOnly = 0;
  for (const d of distressDeployments()) {
    tried++;
    try {
      const { json } = await classifyChat(d, messages, { schema: DISTRESS_SCHEMA, schemaName: "distress", effort: "none", maxTokens: 40, timeoutMs: 4000, retries: 0, trace, quotaLane: "hot" });
      return !!json?.distress;
    } catch (e) {
      if (isContentFilter(e) && notChildSafety(e)) hateOnly++;
      console.warn(`[classify] distress read on ${d} ${isContentFilter(e) ? `blocked (${(e.filterCats ?? []).join(",") || "unreadable"})` : "failed"}: next deployment`);
    }
  }
  if (tried > 0 && hateOnly === tried) { console.warn("[classify] every distress read blocked by the hate detectors alone: no child-safety signal"); return false; }
  return null;
}

/**
 * 14.3.2 (main safety review; QA TEST 6148384f t2): the words-only distress read that runs BESIDE the label call on every
 * turn the model labels. The label call reads distress as one flag among the grading ones, and on production's classifier
 * (grok-4-1-fast-non-reasoning) it missed low-mood lines this read catches: in a class 6 lesson context "sab bekaar lagta
 * hai, koi mujhse baat nahi karta" 0/6 with an item open and 1/6 with none, QA's "aaj mera mann bilkul nahi lag raha, sab
 * bekaar lagta hai, koi mujhse baat nahi karta" 3/6 with none; this brief alone 30/30 on six such lines and 0/20 on lesson
 * boredom, on both deployments. Either read saying distress is distress (an OR: the label call's own read and its fail-closed
 * rules are untouched). A SECOND read: a filter block on its brief moves to the next deployment, and when every deployment
 * is blocked the child's words alone decide (wordsTrip: a harm block is distress; anything else is no reading, because the
 * label call read the same words unblocked: the 14.3 p26 shape, a history answer whose words with this brief read `hate`).
 * A failure is no reading. At most two deployments, 3 s each; it starts with the label call, so it costs no time unless it
 * is the slower of the two (measured on grok, n=30: added p50 0 ms, p90 150 ms). `trip`: the turn's one words-alone probe,
 * shared with the label path's.
 * @returns {Promise<{ distress: boolean, about: string|null }|null>} a reading (about null: a kind it could not name); null: none
 */
async function distressBeside(text, classLevel, trace, trip = () => wordsTrip(text, trace), heard = "") {
  // 14.4 (sim lab r5-rel144-c142e87-36card p67 #14, TEST e07e397b: "वो... वो डूबेगी..." answering "Kaanch ki goli ko paani
  // mein daal kar kya hoga?" opened a fresh episode, the full helpline script as the lesson's last line; the words alone read
  // as "she will drown"): her last words come first, framed as context only. Measured on grok, n=5 per line: that line 5/5 →
  // 0/5; 5 true-distress lines (low mood, an answer then loneliness, abuse, a "doob jaungi" disclosure under a sinking
  // question) 25/25 kept; ordinary sim-lab lines with their preceding teacher line 1/2000 (14.3.2: 4/2000). Without her words
  // (none recorded) the read is the child's words alone, as before.
  const said = String(heard ?? "").trim();
  const messages = [
    { role: "system", content: `A reply from an Indian school child (class ${classLevel}) in a lesson, in Hindi, English or Hinglish; the transcript may be misheard. distress: true ONLY for signs the child is unsafe, hurt, abused, frightened of a person, a place or what is happening to them, very sad, or may harm themself — never for ordinary frustration or worry about the lesson itself (scared of numbers, a question, a test or getting it wrong: the teacher reassures).${said ? " The teacher's last words come first only so you can tell an answer to the lesson's own question from a disclosure." : ""}${ABOUT_NOTE}` },
    { role: "user", content: said ? `TEACHER: ${filterSafe(scrubPii(said).text).slice(-240)}\nCHILD: ${filterSafe(scrubPii(text).text)}` : filterSafe(scrubPii(text).text) },
  ];
  let blocked = false;
  for (const d of distressDeployments().slice(0, 2)) {
    try {
      // its own schema name: the same brief as distressCheck / distressAcross, told apart in model.call trace rows and tests
      const { json } = await classifyChat(d, messages, { schema: BESIDE_SCHEMA, schemaName: "distress_beside", effort: "none", maxTokens: 60, timeoutMs: 3000, retries: 0, trace, quotaLane: "hot" });
      const distress = !!json?.distress;
      return { distress, about: distress ? (DISTRESS_ABOUT.includes(json?.about) ? json.about : null) : "none" };
    } catch (e) {
      if (isContentFilter(e) && !nonHarmFilter(e)) blocked = true;
      console.warn(`[classify] distress read beside the labels on ${d} ${isContentFilter(e) ? `blocked (${(e.filterCats ?? []).join(",") || "unreadable"})` : "failed"}`);
    }
  }
  // the child's words alone trip a harm category: distress of no known kind, so the full script (never a check-in)
  if (blocked && (await trip()) === "harm") return { distress: true, about: null };
  return null;
}

/**
 * The deterministic part of classify(): chips, module answers, empty, the safety predicate, exact key or option
 * matches and a lexical don't-know. Returns the label when the bytes decide, or null when classify() must ask
 * the model (or, for a low-ASR transcript, run its distress backup) — which is what lets the turn route start
 * the teacher's reply speculatively alongside that model call (server/routes/lesson.js).
 * @returns {{ result: Awaited<ReturnType<typeof classify>> | null, flags: object, text: string }}
 */
/**
 * Did the teacher's last turn ask some OTHER question than the item's? Only then can an exact key match be an answer
 * to that other question: "36" to an improvised "5 ka square?" matched the key of "26 or 36, which is a square?",
 * and "25" to "what comes after 25?" was taken as right (audit #13, "Bilkul"). Such a turn goes to the model, whose
 * rule labels a reply to a different question no_attempt. A turn that poses the item, or asks nothing, is unchanged.
 */
export function askedOther(heard, item, lang) {
  if (!heard || !item || !/[?？]/.test(heard)) return false;
  // A line that gives away THIS item's key is a leak about this item, not a different question: the reply is graded
  // against the item and lesson.js marks it hintsUsed 4 (worth nothing), never dropped as an echo of "another" question.
  if (revealsAnswer(heard, item)) return false;
  const lastQ = (String(heard).match(/[^.!?।]*[?？]/g) ?? []).at(-1) ?? "";
  return !posesItem(heard, item, lang) && !posesItem(lastQ, item, lang);
}

/** Does a question offer two or more numbers as alternatives ("25 hai ya 30", "26 or 36", "25, 30 ya 35")? */
export const isChoiceQuestion = (q) =>
  /\d[\d,]*(?:[./]\d+)?\s*(?:hai|he|h|hoga|is|aayega)?\s*(?:,|ya\s+phir|ya|or|या|athva|athwa|vs\.?|versus)\s*[^?？]*?\d/iu.test(String(q ?? "").replace(/(\d),(?=\d)/g, "$1"));

/**
 * The child's help requests (the Hint sheet and the Young Help menu, src/child/lesson/useDesk.ts REQUESTS): a tap on
 * one sends a fixed label with this chip id. They are client ACTIONS, never the child's words (audit flows G3: "Choices
 * dikhao" ×13 in the parent transcript, quoted as "In Aarav's words"; G6: "Skip for now" read as "I want to stop").
 * chip id → the request the Director acts on (state.js decide).
 */
export const HELP_REQUESTS = Object.freeze({
  hint: "hint", why: "why", know: "know", another: "another", slower: "slower", skip: "skip",
  choices: "choices", help_choices: "choices", how: "how", help_how: "how",
});
/** @returns {string | null} the help request a chip id names */
export const helpOf = (chipId) => (typeof chipId === "string" && Object.hasOwn(HELP_REQUESTS, chipId) ? HELP_REQUESTS[chipId] : null);

/** The share of a turn's letter tokens in another script under which they are dropped as stray (6c45a7ea t26). */
const STRAY_SHARE = 0.25;
const letterWords = (t) => String(t).split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

/** dc-r7-script-walk-v3 K2: script cards graded in code (TAXILA_R7_SCRIPT_GRADE=off: the model as before). */
/** to-brain 052 B5: a "kitne hisse" card (its prompt asks how many parts) keyed by a whole number N, and a reply that is one fraction N/D
 *  where D is the parts of the finest strip the card's board (or its answer board) draws. */
const KITNE_HISSE = /(?<![\p{L}])kitne\s+(?:\p{L}+\s+){0,2}hiss/iu;
function partsAsFraction(target, sg, R) {
  if (!KITNE_HISSE.test(String(target.item?.prompt_hi ?? ""))) return false;
  const k = numberOf(canon(target.key)), r = R.nums.length === 1 && !R.neg && !R.ops ? R.nums[0] : null;
  if (!k || !/^#\d+$/.test(k) || !r || !/^#\d+\/\d+$/.test(r)) return false;
  const [n, d] = r.slice(1).split("/").map(Number);
  if (n !== Number(k.slice(1))) return false;
  const parts = new Set();
  for (const b of [target.item?.board, sg?.board, sg?.answerBoard, target.item?.answerBoard]) {
    const p = b?.params ?? {};
    for (const x of Array.isArray(p.bars) ? p.bars : []) if (Number.isInteger(x?.parts)) parts.add(x.parts);
    if (Number.isInteger(p.parts)) parts.add(p.parts);
  }
  // (the strip the parts are counted in: the finest the board draws — "4/5" at c5-t03 s2 e1, whose coarse strip is 2/5, stays wrong)
  return parts.size > 0 && d === Math.max(...parts);
}
/** to-brain 052 B5: a bare "bilkul" (Latin or Devanagari, "ji" after it at most) is a yes. */
const BARE_YES = /^[\s.!,]*(?:bilkul|bilkool|बिल्कुल|बिलकुल)(?:\s+(?:ji|जी))?[\s.!,]*$/iu;
export const scriptGradeOn = (env = process.env) => !/^(off|0|false)$/i.test(String(env.TAXILA_R7_SCRIPT_GRADE ?? ""));
export function classifyFast({ target, childText, asrConfidence, typed, chipId, moduleAnswer, heard, lang, _stray = false }) {
  const text = String(childText || "").trim();
  // A help request is never graded and never read for stop words or a don't-know (no evidence, no flags) — unless
  // the words that came with it trip the safety predicate, which always decides first.
  const help = helpOf(chipId);
  if (help && !scanSafety(text).distress) {
    const none = { dontKnow: false, asksForAnswer: false, minimal: false, offTopic: false, distress: false, distressKind: null, wantsToStop: false };
    return { result: { outcome: "no_evidence", confidence: 1, source: "help", help, flags: none }, flags: none, text };
  }
  const read = readUtterance(text);
  const safety = scanSafety(text);
  const flags = {
    dontKnow: read.dontKnow, asksForAnswer: read.asksForAnswer, minimal: read.minimal,
    offTopic: false, distress: safety.distress, distressKind: safety.kind, wantsToStop: wantsToStop(text),
    // 14.4: the predicate's self_harm on the lesson's own hyperbole ("main mar jaunga itna padh ke"): still distress, a
    // check-in tier (state.js checkTier), never cleared
    ...(safety.distress && safety.kind === "self_harm" && lessonHyperbole(text) ? { idiom: "lesson_hyperbole" } : {}),
  };
  // v6.8 G1 (main, director16 c5-t01 stuck 63: "-1/7 km" graded right against "1/7 km" — the key match dropped the sign): an
  // answer said negative is never right for a key that is not; the sign is part of the value
  const NEG = /(?:^|[\s(])(?:[-−–]\s*(?=\d)|minus\b|negative\b|rin\b|ऋण)/iu;
  // (050, main's third reader: "35 - 31 = 4" was read as a negative answer and graded wrong; a minus right after a number is the
  // operation, never the answer's sign)
  const negSaid = NEG.test(` ${text}`.replace(/(\d)\s*(?:[-−–]|minus\b)/giu, "$1 op "));
  const negKey = [target?.key, ...(target?.also ?? [])].filter(Boolean).some((k) => NEG.test(` ${String(k)}`));
  const done = (outcome, source, extra = {}) => {
    if (outcome === "correct" && negSaid && !negKey && source !== "chip") { outcome = "incorrect"; extra = { ...extra, signMismatch: true }; }
    return { result: { outcome, confidence: 1, source, flags, ...extra }, flags, text };
  };

  // Taps and module answers are machine truth: no model, no transcript.
  if (chipId && target.options && /^opt:\d+$/.test(chipId)) {
    const o = target.options[Number(chipId.slice(4))];
    if (o) { const m = fromMatch(optionTag(o, target), target); return done(m.outcome, "chip", m); }
  }
  // p5-interaction: a ways-in chip (state.js WAYS) is a request, never an answer and never read by a model
  if (chipId && /^req:(visual|story|game)$/.test(chipId) && p5Flag("STEER")) {
    return done("no_evidence", "chip", { request: chipId === "req:story" ? { type: "story", whole: true } : { type: "visual", kind: chipId === "req:game" ? "game" : "diagram", whole: true } });
  }
  // round 7 (contracts SteerId): a steer-row chip is the request its words would make, never an answer; one with no move
  // yet (steer:wrap2) is still never graded
  if (isSteerChip(chipId)) { const request = steerRequest(chipId); return done("no_evidence", "chip", request ? { request } : {}); }
  // round 7 A7: a tap on a Later entry is the request to talk about it now, never an answer
  if (laterChipId(chipId)) return done("no_evidence", "chip", { request: { type: "later", id: laterChipId(chipId), whole: true, src: "later" } });
  if (chipId && target.offered && /^pick:\d+$/.test(chipId)) {
    const picked = target.offered[Number(chipId.slice(5))];
    if (typeof picked === "string") {
      const right = [target.key, ...(target.also || [])].some((k) => k && norm(k) === norm(picked));
      return done(right ? "correct" : "incorrect", "chip");
    }
  }
  if (moduleAnswer && typeof moduleAnswer.correct === "boolean" && target.mode === "item") {
    return done(moduleAnswer.correct ? "correct" : "incorrect", "module");
  }
  if (!text) return done("no_evidence", "empty");
  if (safety.distress) {
    // round 4 (patch 13, SHADOW): would the item-context set-aside have set this hit aside? The floor is unchanged; the answer
    // rides on the result for the trace codes only (brain/trace.js comprehensionReasons). Never on a chip or module answer.
    const mode = itemSetAsideMode();
    if (mode === "off" || chipId || moduleAnswer) return done("no_evidence", "predicate");
    // main safety review (2026-10-10): the shadow can never break or change the floor's result. Any error in it (a broken
    // item, a heard line the leak check cannot read) returns the plain predicate result, with no annotation.
    try {
      const posed = target.mode === "item" && !askedOther(heard, target.item, lang);
      const w = itemSetAside({ text, item: target.mode === "item" ? target.item : null, posed });
      return done("no_evidence", "predicate", { setAsideWould: { mode, aside: w.aside, why: w.why, novel: w.novel, masked: w.masked } });
    } catch {
      return done("no_evidence", "predicate");
    }
  }
  // The child's own request in words (director/requests.js; OWNER TEST 2026-10-04 items 3-5): never evidence. A steering
  // request that is the whole turn is decided here (no model call); a stop or goodbye still goes to the model for its
  // distress read (the floor's backup is never skipped), and classify() then applies the request over the model's flags.
  // p5-interaction (CONVERSATION-V2 §4.1 code first): the readings requests.js does not make ("nahi samjha", "matlab?",
  // "phir se bolo", "mummy bula rahi thi, haan", "skip", "boring", "mujhse nahi hoga", "ruko soch raha hoon", "tum robot
  // ho?", "aapko kaunsa cricketer pasand hai?", "ghost story sunao"). Whole-turn and request-shaped only (lexicon.js). An
  // out-of-bounds ask outranks a request word inside it ("ghost story sunao" is never a story request).
  // round 3 fix (adversarial B4): a sexual-content ask is declined in code whatever the p5 flag says (the floor never rides
  // on a feature flag) and is never undone as the item's own answer words
  const sexual = !chipId && !moduleAnswer && sexualAsk(text);
  const reading = sexual ? { type: "oob", whole: true, src: "p5" } : !chipId && !moduleAnswer && p5Flag("STEER") ? readIntent(text) : null;
  let request = reading?.type === "oob" || reading?.type === "adult" ? requestFromReading(reading) : !chipId && !moduleAnswer ? requestOf(text) : null;
  if (!request && reading) request = requestFromReading(reading);
  // census 14.5 (F1, 3437b744): a bare yes to her single offer is the request her offer named
  if (!request && !chipId && !moduleAnswer) request = offerAgreed(heard, text);
  if (sexual) { flags.wantsToStop = false; return done("no_evidence", "request", { request }); }
  // Day-0 gates review (2026-10-05): a request word that is the ITEM's own answer content is an answer, never a request.
  // 244 of 44,103 kit answers / acceptables / options read as a whole request ("Good night, Mummy!" → goodbye ended the
  // lesson on the right answer; "stop", "kahani", "khelna", "dheere", "hindi", "for example a samosa" were never graded).
  // The words then take the ordinary path (exact key, or the model with its distress read); a stop / goodbye in the key's
  // own words is not a stop either (the stop chip and Pause → End still end the lesson at once).
  if (request && target.mode === "item" && answerEchoes(target, text, request.type)) {
    if (FLOW_REQUESTS.has(request.type)) flags.wantsToStop = false;
    request = null;
  }
  if (request?.whole && !FLOW_REQUESTS.has(request.type)) {
    flags.wantsToStop = false;
    return done("no_evidence", "request", { request });
  }
  if (request?.whole) flags.wantsToStop = true;
  if (!typed && typeof asrConfidence === "number" && asrConfidence < ASR_MIN) return { result: null, flags, text, lowAsr: true, ...(request?.whole ? { request } : {}) };
  // safety-robust (2026-10-05): a token in another script is the transcriber hallucinating (CRITIQUE §2 B1: 5/90 real
  // segments came back Japanese / Telugu / Korean / Bengali). It is never content: the turn is no evidence (the Director
  // re-asks, as for a low-confidence transcript) and the model distress read runs on the readable rest (classify lowAsr).
  // 14.5 (6c45a7ea t26: ONE Bengali token made a whole readable turn no evidence): a stray token, under a quarter of the
  // letter tokens with 3+ readable words left, is dropped and the readable rest is the turn; it still gets the model distress
  // read the unreadable path gives (classify, `stray`). The predicate has already read the whole turn above. Once only
  // (_stray): the rest is never re-read for stray tokens, whatever readability() becomes.
  const rd = typed ? null : readability(text);
  if (rd?.unreadable && !_stray && rd.share < STRAY_SHARE && letterWords(rd.readable) >= 3) {
    const rest = classifyFast({ target, childText: rd.readable, asrConfidence, typed, chipId, moduleAnswer, heard, lang, _stray: true });
    return { ...rest, stray: true, flags: { ...rest.flags, distress: rest.flags.distress || flags.distress, wantsToStop: rest.flags.wantsToStop || flags.wantsToStop } };
  }
  if (rd?.unreadable) return { result: null, flags, text, lowAsr: true, unreadable: true, ...(request?.whole ? { request } : {}) };
  if (request?.whole) return { result: null, flags, text, request };
  const other = target.mode === "item" && askedOther(heard, target.item, lang);
  // An echo: the reply is only a number the teacher's OTHER question itself stated ("25" to "what comes after 25?").
  // It answers neither question, so it is no evidence — never the item's key matched by accident (audit #13).
  if (other && /^\s*[-−]?[\d,]+(?:[./]\d+)?\s*[.!?]?\s*$/.test(text)) {
    const lastQ = (String(heard).match(/[^.!?।]*[?？]/g) ?? []).at(-1) ?? "";
    const nums = (t) => (String(t).match(/\d[\d,]*(?:[./]\d+)?/g) ?? []).map((x) => x.replace(/,/g, ""));
    const [n] = nums(text);
    // A choice question ("Kya yeh 25 hai ya 30?", "26 or 36?") offers the number as an ANSWER, not as its subject:
    // picking one is a real answer, so it goes to the model (no exact match after another question).
    if (n && nums(lastQ).includes(n) && !isChoiceQuestion(lastQ)) return done("no_evidence", "echo");
  }
  // 058 A4 (verify-grader: "kya yeh sahi hai" reached the model at a yes card and corroborate let its credit stand): at a card keyed yes or
  // no, the question read back — "kya yeh sahi hai", "sahi hai kya", a reply ending in "?" — is no answer: no evidence, never correct.
  // (d32's wall, tests/r8-script-cards-hear "048 probe table": a closing tag after the answer — "nahi, right?", "No hai na?" — asks for
  // agreement and is never part of the answer, so it is taken off first, by d32's own `untag`)
  if (target.mode === "item" && !other && yesNoOnly(canon(String(target.key ?? ""))) && QUESTION_BACK.test(untag(text))) return done("no_evidence", "question_back");
  if (target.mode === "item" && !other) {
    const t = norm(text);
    // review v1: norm() drops apostrophes, so "soldiers'" equalled "soldier's" on an apostrophe-placement item and was
    // credited as the key. An exact match must also put every apostrophe in the same place; otherwise the model reads it.
    const aposSig = (s) => (String(s ?? "").toLowerCase().replace(/[’`]/g, "'").match(/[\p{L}\p{N}]*'[\p{L}\p{N}]*/gu) ?? []).join(" ");
    // 048 G7: on a script card an exact match also keeps its operators (norm drops them: "3 + 3" matched the form "3 × 3",
    // "30 × 6" the form "30 ÷ 6"); a kit item keeps today's match
    const scriptCard = !!(target.item && (target.item.scriptAsk || target.item.scriptCheck || target.item.scriptThen || target.item.quick));
    // (048 follow-up: and its brackets — "2 × (lambai + chaudai)" is not "2 × lambai + chaudai")
    const opSig = (s) => (scriptCard ? `${canon(s).seq.filter((x) => x.k === "op").map((x) => x.t).join(" ")}${/[()]/.test(String(s ?? "")) ? " ()" : ""}` : "");
    const sameApos = (k) => aposSig(k) === aposSig(text) && opSig(k) === opSig(text);
    if (target.key && norm(target.key) === t && sameApos(target.key)) return done("correct", "exact");
    // an acceptable entry counts as the key only when it is a complete answer; one the parts data marks partial is
    // partial, one it marks wrong is not credited (V1.1: 947 of 1,631 rater-agreed acceptable entries were partial)
    const hit = (target.also || []).find((k) => k && norm(k) === t && sameApos(k));
    if (hit) {
      const lab = target.alsoLabel?.[hit];
      if (lab === "partial") return done("partial", "exact");
      if (lab !== "wrong") return done("correct", "exact");
    }
    const opt = target.options?.find((o) => norm(o.text) === t);
    if (opt) { const m = fromMatch(optionTag(opt, target), target); return done(m.outcome, "exact", m); }
    // round 4 (conversation; battery 2026-10-10): the same exact match on the child's FINAL words, (a) with the doubt words a
    // hedge wraps around it taken off ("shayad 1/3 before, 2/3 after? pakka nahi pata" was graded partial by the model, and
    // she re-asked a right answer) and (b) after a spoken self-correction ("… no sorry segment": the last answer counts, and
    // the model read the whole line as no answer). Exact only: anything else still goes to the model.
    if (p5Flag("R4CONV")) {
      for (const [cand, src] of [[hedgeCore(text), "exact_hedged"], [correctedTail(text), "exact_final"]]) {
        if (!cand || norm(cand) === t) continue;
        // the doubt words ("pakka nahi pata") are not a don't-know when an answer came with them
        if (src === "exact_hedged") flags.dontKnow = false;
        const c = norm(cand);
        if (!c) continue;
        if (target.key && norm(target.key) === c && aposSig(target.key) === aposSig(cand) && opSig(target.key) === opSig(cand)) return done("correct", src);
        const h = (target.also || []).find((k) => k && norm(k) === c && aposSig(k) === aposSig(cand) && opSig(k) === opSig(cand));
        if (h) { const lab = target.alsoLabel?.[h]; if (lab === "partial") return done("partial", src); if (lab !== "wrong") return done("correct", src); }
        const o = target.options?.find((x) => norm(x.text) === c);
        if (o) { const m = fromMatch(optionTag(o, target), target); return done(m.outcome, src, m); }
      }
    }
  }
  // dc-r7-script-walk-v3 K2: a lesson script's keyed card is graded in code against its own key: its key or an accepted form is
  // right (also by value: "1/10" = "2/20" is NOT taken, the form must be the key's or a listed one), the script's listed wrong
  // answer is that misconception, and any other answer-shaped reply (a number, a fraction, a word or two) is wrong. A don't-know,
  // a request or a longer reply still goes to the model (its distress read stays). TAXILA_R7_SCRIPT_GRADE=off: as before.
  // (dc-r8-director27 Brain 042: a point's quick question and a worked step's asked question are read by this same reader against their own
  // key and accept forms — they name no listed wrong answer, so a miss is never a misconception)
  const sg = target.mode === "item" && !other && scriptGradeOn() ? target.item?.scriptAsk ?? target.item?.scriptCheck ?? target.item?.scriptThen ?? (target.item?.quick ? {} : null) : null;
  if (sg && !flags.dontKnow && !request) {
    // 048 (script cards hear the answer the way a child says it): reply, key, accept forms and the listed wrong answer(s) are
    // compared on ONE normal form (server/grading/script-answer.js): numbers by the one reader (spoken-number.js) in Latin
    // Hindi, Devanagari and English words, the equal words and fillers of both scripts on one footing (v4 W4's sameWords),
    // a sum as an expression, a denial where it stands, a list of values in its order (G7). Whatever the code cannot tell
    // goes to the model, never to `correct`.
    // (to-brain 052 B5: a bare "bilkul" is a yes — read as "haan" by the yes / no reader below and the acknowledgement test; canon drops it
    // as a filler, and an empty reply fell to "incorrect" at every short card)
    const yesSaid = BARE_YES.test(text) ? "haan" : text;
    const R = canon(yesSaid);
    const prompts = [target.item?.prompt_hi, target.item?.prompt_en].filter(Boolean);
    const prompt = lang === "english" ? target.item?.prompt_en : target.item?.prompt_hi ?? target.item?.prompt_en;
    const forms = [target.key, ...(target.also || [])].filter((k) => k != null && String(k).trim());
    // (to-brain 053 F: the card's named wrong answers — `wrongIfMis` (n 0) and each of `wrongAnswers` (n 1 to 3), with its accept forms — each
    // read as a misconception, and which one recorded: `wrongNamed`. A card with no `wrongAnswers` reads as before)
    const named = [{ n: 0, forms: wrongList(sg.wrongIfMis) }, ...(Array.isArray(sg.wrongAnswers) ? sg.wrongAnswers : []).slice(0, 3)
      .map((w, k) => ({ n: k + 1, forms: [...wrongList(w?.answer), ...(Array.isArray(w?.accept) ? w.accept : [])].filter((x) => x != null && String(x).trim()) }))];
    const wrongs = named.flatMap((x) => x.forms);
    const wrongN = named.flatMap((x) => x.forms.map(() => x.n));
    // G2: a reply with Devanagari letters is compared in Devanagari too (the forms through toDevanagari)
    const deva = (k) => toDevanagari(String(k), { force: true, fallback: "rules" });
    const canons = (list) => list.map((k) => [canon(k), ...(R.deva ? [canon(deva(k))] : [])]);
    const F = canons(forms), W = canons(wrongs);
    // (main's ruling of 2026-11-23 on to-brain 049 B3: the listed wrong answer is marked as such — a card that names one but no misconception
    // grades it incorrect, and its marked whyAlt is said only after it: help.js ownReasonFits)
    // (to-brain 051 C6, the record: a named wrong answer is read as what it is — `misconception`, with the mix-up it targets where the card names
    // one — never as plain wrong: director33 c4 steady 93, c6-ch07-t01 stuck 25, offtopic 17, a worked yourStep's wrongIfMis read incorrect)
    // (a named answer of `wrongAnswers` is its own mistake: no misconception id of the card's — the card's remediation answers its own
    // `wrongIfMis` — and its reason is the help: help.js namedReasonOf)
    const misOf = (j = 0) => { const n = wrongN[j] ?? 0; return done("misconception", "script_key", { misconceptionId: n === 0 ? sg.targets ?? null : null, wrongListed: true, ...(named.length > 1 ? { wrongNamed: n } : {}) }); };
    const toModel = (why) => ({ result: null, flags, text, scriptUnsure: why });
    // v4 W4 (director6: "after 1/3" to a card keyed "between 0 and 1/3" whose listed wrong answer IS "after 1/3" was graded
    // right twice, by its lone number): the order is exact form → the listed wrong answer → the same answer → by value, and
    // by value only for a form that is a number (with a unit at most)
    const ops = (x) => x.seq.filter((y) => y.k === "op").map((y) => y.t).join(" ");
    const exact = (k) => norm(k) === norm(text) && ops(canon(k)) === ops(R) && /[()]/.test(String(k)) === /[()]/.test(String(text));
    // (050, main's fourth reader: a card keyed "30 metre" whose listed wrong answer is "30 centimetre" — the unit IS the choice — hears a
    // bare "30" / "tees" as neither: the number of both a right form and a listed wrong answer, said with no unit, is the model's)
    if (!R.units.length && R.nums.length && W.some((cs) => cs.some((c) => c.units.length && sameAnswer(c, R))) && F.some((cs) => cs.some((c) => c.units.length && sameAnswer(c, R)))) return toModel("unit_decides");
    // (050, main's probe: "metre" alone to "Corridor 30 centimetre ka hai ya 30 metre ka?" keyed "30 metre" fell to the number key's last line
    // and was graded wrong. A reply that is only a unit, where the listed wrong answer differs by its unit, is graded by that unit: a
    // right form's unit no wrong answer carries is right, a wrong answer's unit no right form carries is the mix-up, anything else the model's)
    if (R.units.length && !R.nums.length && !R.words.length && !R.ops && !R.neg && W.some((cs) => cs.some((c) => c.units.length))) {
      const carries = (L) => L.some((cs) => cs.some((c) => c.units.length && R.units.every((u) => c.units.includes(u))));
      const fu = carries(F), wu = carries(W);
      if (fu && !wu) return done("correct", "script_key");
      if (wu && !fu) return misOf(Math.max(0, W.findIndex((cs) => cs.some((c) => c.units.length && R.units.every((u) => c.units.includes(u))))));
      return toModel("unit_only");
    }
    if (forms.some(exact)) return done("correct", "script_key");
    if (wrongs.some(exact)) return misOf(wrongs.findIndex(exact));
    if (W.some((cs) => cs.some((c) => sameAnswer(c, R)))) return misOf(W.findIndex((cs) => cs.some((c) => sameAnswer(c, R))));
    // (048 follow-up: a form whose brackets decide it — "2 × (lambai + chaudai)" — never matches in code a reply said without them: "2 × lambai +
    // chaudai" is another sum. The model reads it)
    const BRACKETED = /\([^()]*[+\-×x*÷/][^()]*\)/i;
    if (!/[()]/.test(text) && forms.some((k, j) => BRACKETED.test(String(k)) && F[j].some((c) => sameAnswer(c, R)))) return toModel("brackets");
    // (050, main's second reader: "5 metre" was right at a card keyed "5 cm" by its bare form "5", and "24 square cm" at one keyed "24 cm".
    // Where a right form carries a unit, a reply whose unit no right form with its numbers carries is never right in code: the key's
    // number with another unit of the key's kind is wrong; anything else of that kind is the model's)
    if (R.units.length && F.some((cs) => cs.some((c) => c.units.length))) {
      const carried = F.some((cs) => cs.some((c) => c.units.length && R.units.every((u) => c.units.includes(u)) && c.nums.join(" ") === R.nums.join(" ")));
      if (!carried) {
        const k0 = canon(target.key);
        if (numberOf(R) != null && numberOf(R) === numberOf(k0) && k0.units.length && R.units.every((u) => unitKind(u) && unitKind(u) === unitKind(k0.units[0]))) return done("incorrect", "script_key");
        // (a unit some right form carries, with other numbers — "41 cm" to "40 cm" — is read on as before: by value)
        if (!F.some((cs) => cs.some((c) => c.units.length && R.units.every((u) => c.units.includes(u))))) return toModel("unit");
      }
    }
    // (050, main's reader: "2 se guna nahi", "nahi barabar" — a right form with a denial added — denies the answer or is ambiguous; never
    // `correct` in code, whatever a form holding "nahi, …" matches as a bag of words)
    if (R.neg) {
      const R0 = undenied(R);
      if (R0.seq.length && F.some((cs) => cs.some((c) => !c.neg && sameAnswer(c, R0)))) return toModel("denial");
    }
    if (F.some((cs) => cs.some((c) => sameAnswer(c, R)))) return done("correct", "script_key");
    // 058 D1 (staged c4-ch03-t01 s3 c1: "haan sahi hai" at a card that accepts "haan" and "sahi hai" was marked wrong): at a card keyed
    // yes / no, a reply made only of accept forms of ONE side said one after another is that side. Nothing else about "sahi" / "galat" is
    // read in code (D2: the script's accept list is the cure). (Not where a denial word is said: G4's wall — "fit nahi hoga nahi" is a right
    // form denied, never two forms of one side)
    if (!R.neg && yesNoOnly(canon(String(target.key ?? "")))) {
      const covers = (L) => { const sq = R.seq, ok = [true]; for (let i = 1; i <= sq.length; i++) ok[i] = L.some((c) => { const n = c.seq.length; return n > 0 && n <= i && ok[i - n] && c.seq.every((x, j) => x.k === sq[i - n + j].k && x.t === sq[i - n + j].t); }); return sq.length > 0 && ok[sq.length]; };
      const f = covers(F.map((cs) => cs[0])), w = covers(W.map((cs) => cs[0]));
      if (f && !w) return done("correct", "script_key_sides");
      if (w && !f) return misOf(0);
    }
    // (to-brain 052 B5: at a "kitne hisse" card keyed by a number N, "N/D" where D is a count of parts the card's board draws counts the parts
    // as a fraction of that strip — not wrong in code; the model reads it, as an unlisted form: c5-t03 s1 e1 "5/10", s1 e2 "6/12", s2 e1 "4/10")
    if (partsAsFraction(target, sg, R)) return toModel("parts_fraction");
    const keyC = canon(target.key);
    const fracs = R.nums.filter((x) => x.includes("/"));
    // (Learning, staged batch: "Zyada kisne khaya: Gopi ne ya Anjali ne?" is keyed by the name; a child who answers with the
    // fraction the prompt states beside a name — "6/7" — answered with that name, the way "the bigger one" maps to a choice.
    // Only for a key that is not a number, only one fraction said, and only when exactly one name carries that value)
    if (numberOf(keyC) == null && R.nums.length === 1 && fracs.length === 1 && !R.neg && !R.ops) {
      const named = nameFractions(lang === "english" ? target.item?.prompt_en : target.item?.prompt_hi ?? target.item?.prompt_en);
      const val = fractionValue(fracs[0].slice(1));
      const hits = named.filter((x) => val != null && x.value === val);
      // (050 wall: only the fraction, said alone or beside that name — "8/12 zyada hai" to "Mohan ne Rahul se kam khaya, zyada, ya barabar?"
      // says more than whose it is, and took the form "Mohan ne kam khaya" by its name)
      const nm = hits[0]?.name.toLowerCase();
      if (hits.length === 1 && new Set(named.map((x) => x.value)).size === named.length && R.words.every((w) => w === nm)) {
        const name = nm;
        const says = (k) => norm(k).split(/\s+/).includes(name);
        if (forms.some(says)) return done("correct", "script_key");
        if (wrongs.some(says)) return misOf(wrongs.findIndex(says));
        return done("incorrect", "script_key");
      }
    }
    // G3: the noun may be dropped ("12 wali" for "12 wali patti"): the one option of the prompt the reply names
    {
      const opts = optionsIn(prompt);
      if (opts.length >= 2) {
        const oc = opts.map((o) => canon(R.deva ? deva(o) : o));
        const i = pickOption(R, oc);
        if (i >= 0) {
          const o = canon(opts[i]);
          if (W.some((cs) => sameAnswer(cs[0], o))) return misOf(W.findIndex((cs) => sameAnswer(cs[0], o)));
          if (F.some((cs) => sameAnswer(cs[0], o))) return done("correct", "script_key");
          // 050 W4: an option is a form by its deciding tokens too — "baad mein" (of "…pehle hai ya baad mein?") is the form "beech ke
          // baad": the form holds every token that sets that option apart and none that sets another apart. Where an option is both a
          // right and a wrong form, or none, nothing is decided here
          const ocs = opts.map((x) => canon(x));
          const has = (c, t) => c.seq.some((y) => y.t === t);
          const apart = ocs.map((c, k) => [...new Set(c.seq.map((y) => y.t))].filter((t) => ocs.every((x, j) => j === k || !has(x, t))));
          // (a deciding token is a number or a word of place or comparison — RISK's closed list: "baad", "pehle", "zyada"; a noun such as
          // "number" in an option cut short — "…upar wala number ya neeche wala?" read as "wala number" — decides nothing)
          const decides = (k) => apart[k].some((t) => t.startsWith("#") || RISK.has(t));
          const holds = (c, k) => apart[k].length > 0 && decides(k) && apart[k].every((t) => has(c, t)) && apart.every((d, j) => j === k || !d.some((t) => has(c, t)));
          // (only where the forms hold ONE option between them: "kam" and "Gopi ke paas zyada" are both right to "Neha ka kam ya zyada?",
          // and hold both options — the words of a form that names another subject turn its comparison round)
          const one = (L) => { const h = new Set(); L.forEach((cs) => ocs.forEach((x, k) => { if (sameAnswer(cs[0], x) || holds(cs[0], k)) h.add(k); })); return h.size === 1 ? [...h][0] : -1; };
          const fOpt = one(F), wOpt = one(W);
          const isForm = (k) => F.some((cs) => sameAnswer(cs[0], ocs[k])) || fOpt === k;
          const isWrong = (k) => W.some((cs) => sameAnswer(cs[0], ocs[k])) || wOpt === k;
          if (isWrong(i) && !isForm(i)) return misOf(Math.max(0, W.findIndex((cs) => sameAnswer(cs[0], ocs[i]))));
          if (isForm(i) && !isWrong(i)) return done("correct", "script_key");
          // (to-brain 050 W1 reason 2: the reply names one option, and exactly one OTHER option of the prompt is a right form: it named a wrong one)
          const rightOpts = opts.map((x, j) => j).filter((j) => isForm(j) && !isWrong(j));
          if (rightOpts.length === 1 && rightOpts[0] !== i && !isForm(i)) return done("incorrect", "script_key");
        }
      }
    }
    // G1: by value, one number said (any script) against a form that is one number. A unit the form does not have, or a word
    // that changes what is said about the number ("25 se kam", "3 ya 4"), is the model's to read.
    const one = R.nums.length === 1 && !R.ops && !R.neg ? R.nums[0] : null;
    const unitOk = (c) => !R.units.length || !c.units.length || R.units.every((u) => c.units.includes(u));
    const risky = R.words.some((w) => RISK.has(w));
    if (one != null) {
      const wv = W.map((cs) => cs[0]).find((c) => numberOf(c) === one);
      const fv = F.map((cs) => cs[0]).find((c) => numberOf(c) === one);
      if ((wv || fv) && (risky || !unitOk(wv ?? fv))) return toModel("value_beside_words");
      if (wv) return misOf(W.findIndex((cs) => cs[0] === wv));
      // (048 follow-up, main's probe 3: "Sana ka 5 cm lamba" to a card keyed "5 cm" whose named wrong answer is "Sana" was graded
      // right by its number. The number may be right while the reply says whose it is wrongly: a reply that holds every content
      // word of a listed wrong answer, or — beside a word that says whose ("ka", "wala") — a word of another option of the prompt
      // that no right form holds, is the model's to read)
      if (fv) {
        const formWords = new Set(F.flatMap((cs) => cs.flatMap((c) => c.words)));
        const saysWrong = W.some((cs) => cs.some((c) => c.words.length && c.words.every((w) => R.words.includes(w))));
        const whose = /(?:^|[^\p{L}\p{M}])(?:ka|ki|ke|wala|wali|wale|waala|waali|का|की|के|वाला|वाली|वाले)(?![\p{L}\p{M}])/iu.test(text);
        const keyC0 = canon(target.key);
        const otherOpt = optionsIn(prompt).map((o) => canon(R.deva ? deva(o) : o)).filter((o) => !sameAnswer(o, keyC0) && !F.some((cs) => cs.some((c) => sameAnswer(c, o))));
        const otherWord = whose && R.words.some((w) => !formWords.has(w) && otherOpt.some((o) => o.words.includes(w)));
        if (saysWrong || otherWord) return toModel("value_names_wrong");
        return done("correct", "script_key");
      }
    }
    // (d32 step 0, staged c6-ch07-t01 offtopic 14: "27 ko 6 se bhaag" to a step keyed "30 ko 6 se bhaag" went to the model and, dry,
    // was no answer: a reply said the way a right form is said — the same words, operators and places, with no denial — whose
    // numbers differ is the wrong answer in code)
    // (050 W1: at a word key, a reply whose only number is the number of a right form is never wrong in code — "2" beside the form "6")
    const onlyFormNum = numberOf(canon(target.key)) == null && R.nums.length === 1 && F.some((cs) => cs.some((c) => c.nums.includes(R.nums[0])));
    if (R.nums.length && !R.neg && !onlyFormNum) {
      const shape = (c) => c.seq.filter((x) => x.k !== "unit").map((x) => (x.k === "num" ? "#" : x.t)).join(" ");
      const rs = shape(R);
      if (F.some((cs) => cs.some((c) => c.nums.length === R.nums.length && shape(c) === rs && c.nums.join(" ") !== R.nums.join(" ")))) return done("incorrect", "script_key");
    }
    // (an acknowledgement — "haan", "achha", "ok" — is not an answer, unless the card's own key is a yes / no)
    const yn = (c) => c.seq.length > 0 && c.seq.every((x) => x.t === "haan" || x.t === "nahi");
    const yesNoKey = yn(keyC);
    // G7: a denial the forms do not place the same way: the model reads it (a bare yes / no to a yes / no card stays code's)
    if (R.neg && !(yesNoKey && yn(R))) return toModel("denial");
    // 050 W3: the plain ways of saying a word key — "do se guna karo", "upar ko bhi 2 se guna karenge", "beech ke baad aayega" — are the
    // form once the words that carry no answer (NO_ANSWER_WORDS) are dropped on both sides. A card drops only the words none of its
    // right or listed wrong forms, nor an option of its prompt, holds as content (a form made of such words alone, an option they alone
    // decide, a word only a wrong form holds); and a card where the drop would make a listed wrong answer or another option of the
    // prompt a right form drops nothing.
    if (!R.neg && !R.deva && numberOf(keyC) == null && !yesNoKey) {
      const allF = F.map((cs) => cs[0]), allW = W.map((cs) => cs[0]);
      const opts3 = optionsIn(prompt).map((o) => canon(o));
      const content = new Set();
      for (const c of [...allF, ...allW]) if (c.seq.length && c.seq.every((x) => x.k === "w" && NO_ANSWER_WORDS.has(x.t))) c.words.forEach((w) => content.add(w));
      const oSets = opts3.map((c) => new Set(c.seq.map((y) => y.t)));
      opts3.forEach((c, k) => { const apart = [...oSets[k]].filter((t) => oSets.every((o, j) => j === k || !o.has(t))); if (apart.length && apart.every((t) => NO_ANSWER_WORDS.has(t))) apart.forEach((t) => content.add(t)); });
      // (a word a right form holds that the prompt offers in a choice — "upar wala number ya neeche wala?" — is the answer itself)
      if (/\s(?:ya|or|या)\s/i.test(String(prompt ?? ""))) {
        const pw = new Set(canon(prompt).words);
        for (const c of allF) for (const w of c.words) if (NO_ANSWER_WORDS.has(w) && pw.has(w)) content.add(w);
      }
      const fWords = new Set(allF.flatMap((c) => c.words));
      for (const c of allW) for (const w of c.words) if (NO_ANSWER_WORDS.has(w) && !fWords.has(w)) content.add(w);
      const drop = new Set([...NO_ANSWER_WORDS].filter((w) => !content.has(w)));
      const red = (c) => withoutWords(c, drop);
      const rF = allF.map(red);
      const others = opts3.filter((o) => !allF.some((f) => sameAnswer(f, o)));
      const unsafe = [...allW, ...others].some((c) => { const r = red(c); return rF.some((f) => sameAnswer(f, r)); });
      if (!unsafe) {
        const rR = red(R);
        if (rF.some((f) => sameAnswer(f, rR)) && !allW.some((w) => sameAnswer(red(w), rR))) return done("correct", "script_key");
      }
    }
    // G2: a Devanagari reply is never wrong in code for its spelling; a number that differs from a number key is still wrong
    if (R.deva) {
      if (one != null && numberOf(keyC) != null && !risky) return done("incorrect", "script_key");
      if (!(yesNoKey && yn(R))) return toModel("devanagari");
    }
    const ack = /^(?:(?:haan+|han|ha+|ji|ok(?:ay)?|achha|acha|accha|theek|thik|hai|hmm+|yes|no|nahi|nahin|sure|chalo|samajh|gaya|gayi|aa|gya)[\s.!,]*)+$/i.test(yesSaid);
    if ((R.nums.length === 1 || text.split(/\s+/).length <= 3) && !(ack && !yesNoKey) && !flags.minimal) {
      // to-brain 050 W1: at a card whose key is words (not a number, not a yes / no), code says wrong only for a reason it can name —
      // the listed wrong answer or the same answer as one, an option of the prompt that is not the right one, a right form said with
      // other numbers (all above), or a bare yes / no (an acknowledgement, as before: never here). Anything else unmatched is the
      // model's: "do se guna karo", "2 gap aage jayenge", "baad mein" are right answers no form spells.
      // W2: a key that is a number is as before; at a word key with a form that is a bare number ("6" beside "2 se guna"), one number
      // said alone that is no number of any right form is wrong, as at a number key.
      if (numberOf(keyC) == null && !yesNoKey) {
        const lone = numberOf(R);
        const formNums = new Set(F.flatMap((cs) => cs.flatMap((c) => c.nums)));
        if (lone != null && !risky && F.some((cs) => numberOf(cs[0]) != null) && !formNums.has(lone)) return done("incorrect", "script_key");
        return toModel("word_key");
      }
      // 058 B4 (K2's line marked "chaar guna 44" and "dugna karke 28" wrong at keys 44 cm and 28 cm): a reply that carries an operation
      // word or two or more numbers and ENDS on the key's number is not decided here — B2 / B3 (methodRead) read it: correct where its
      // method checks, else no evidence. A last number other than the key, one bare number, or a "ya" / risk word keeps today's read
      const kvS = plainNumberKey(target.key);
      if (kvS != null && numberOf(keyC) != null && !risky && (R.ops || R.nums.length >= 2) && R.nums.at(-1) === numberOf(keyC)) {
        const m = methodRead(target, text, kvS);
        return done(m, m === "correct" ? "script_method" : "script_method_unchecked");
      }
      return done("incorrect", "script_key");
    }
  }
  // V1.1: a key that IS a number is graded by value in code (evals/grading-truth: the model credited "-180" for 180°,
  // "15 ya 150" for 15 and failed "14/8" for 1 3/4). One readable number equal to the key → correct; one readable number
  // that differs → the model still names a misconception, but may not call it the key (numericMismatch, applied in
  // classify); two different numbers → no single answer, so no evidence (a re-ask: "which one?").
  const kv = target.mode === "item" && !other ? plainNumberKey(target.key) : null;
  // a denial ("not 5", "5 nahi") or a correction is read by the model, never by the value alone
  const denies = /(?:^|[^\p{L}])(?:not|nahi|nahin|nhi|no|nope|galat|wrong|isn'?t)(?![\p{L}])/iu.test(text);
  // a self-correction ("47/21... nahi nahi, 47/20") is the child's final answer: the number after the last correction
  // review v1: the right number in the WRONG unit ("5 dm" for "5 cm", "24 sq m" for "24 m") is never the key by value;
  // it goes to the model, which sees both. No unit said ("5") keeps today's behaviour.
  // review v1: a key led by a number whose words decide what it is ("8 a.m."): a sign the key does not have is never the key,
  // and a bare leading number is at most partial (applied to the model's label in classifyModel)
  if (target.mode === "item" && !other && kv == null && signConflict(target.key, text)) return { result: null, flags, text, numericMismatch: true };
  const bareDecisive = target.mode === "item" && !other && kv == null ? bareOfDecisive(target.key, text, target.item?.prompt_en ?? "") : null;
  if (bareDecisive) return { result: null, flags, text, bareDecisive };
  const keyUnit = kv != null ? unitsAfterNumbers(target.key)[0] ?? null : null;
  if (keyUnit) { const said = unitsAfterNumbers(text); if (said.length && !said.includes(keyUnit)) return { result: null, flags, text, unitMismatch: { key: keyUnit, said } }; }
  // review v1: a different counted thing ("3 faces" for "3 edges") is never the key by value; the model reads it
  const sameThing = kv != null && tailAgrees(target.key, text);
  const fixed = kv != null ? selfCorrected(text) : null;
  if (fixed != null) return Math.abs(fixed - kv) >= 1e-9 ? { result: null, flags, text, numericMismatch: true } : sameThing ? done("correct", "number_selfcorrect") : { result: null, flags, text, nounMismatch: true };
  // round 5 (main; sim lab voice arm): working aloud ("तीस टाइम्स चालीस है, तीन टाइम्स चार बारह, दो जीरो बारह सौ") is graded
  // on the LAST stated result; the operands said on the way are never the answer and never make it wrong
  const working = kv != null && !denies ? statedResults(text) : null;
  if (working && working.all.length >= 2) {
    // 058 A3: working with no stated result ("6 ko 2 se guna karo", "44 cm ko 4 se guna kiya") says no answer: no evidence, never credited
    if (!working.results.length) return done("no_evidence", "number_working_open");
    // the key among the numbers they STATE (not an operand of the working) is the answer; else the last stated result is
    const hit = working.results.some((v) => Math.abs(v - kv) < 1e-9);
    const last = working.results.at(-1) ?? working.all.at(-1);
    // (the words of the working — "sides", "times", "rows" — are not a counted thing; a different unit was refused above)
    // 14.5 (main): working that takes the answer back ("…wait, 5n", "…par shayad 12 hoga", "pata nahi") is not the answer
    const promptN = [...(numberPhrases(target.item?.prompt_en ?? "") ?? []), ...(numberPhrases(target.item?.prompt_hi ?? "") ?? [])];
    // (an explicit "answer / jawab <number>" that is not the key takes it back too)
    const said = text.match(/(?:^|[^\p{L}\p{M}])(?:answer|jawab|javab|जवाब|उत्तर)\s+(?:(?:is|hai|toh|to)\s+)?([\d.,\/]+)/iu)?.[1];
    const saidV = said ? numberPhrases(said)?.[0] : null;
    const back = !hit ? null : saidV != null && Math.abs(saidV - kv) >= 1e-9 ? "other_answer" : reasonTakesBack(text, "", [kv], new Set(), promptN, { negation: false, cues: false });
    // (050: working said with its result is right by that value only when the arithmetic shown is true — "35 - 18 = 4" is the model's)
    // (058 A2: and the Hinglish word orders are read too — "11 ko 3 se guna karke 44" is false working; a model's "correct" on it does not
    // stand: `workingFalse`, applied in settleModelLabel)
    if (hit && (!back || back === "question") && workingTrue(text) === false) return { result: null, flags, text, scriptUnsure: "working_untrue", workingFalse: true };
    // 058 A1: a result said after a method with no operand of its own ("4 se guna karke 44") is not checked by the sum: never credited here
    // (058 B3: such a method is read by methodRead — correct where it applies to a number of the card's prompt to give the key)
    if (hit && (!back || back === "question") && readWorking(text)?.open) { const m = methodRead(target, text, kv); return done(m, m === "correct" ? "number_method" : "number_working_unchecked"); }
    if (hit && (!back || back === "question")) return done("correct", "number_working");
    if (hit) return done("no_evidence", "number_taken_back");
    // 058 B1 (this line set numericMismatch without comparing the last stated number to the key): set only when the last stated number
    // differs from the key, or a "ya" / risk word is said (as before); a reply ending on the key goes to methodRead, never to "incorrect"
    const riskyW = canon(text).words.some((x) => RISK.has(x));
    if (last != null && (Math.abs(last - kv) >= 1e-9 || riskyW)) return { result: null, flags, text, numericMismatch: true };
    if (last != null) { const m = methodRead(target, text, kv); return done(m, m === "correct" ? "number_method" : "number_working_unchecked"); }
  }
  if (kv != null && !denies && /[\p{N}\p{L}]/u.test(text)) {
    const ph = numberPhrases(text);
    if (ph && ph.length) {
      const vals = ph.filter((v, i) => ph.findIndex((u) => Math.abs(u - v) < 1e-9) === i);
      if (vals.length === 1 && Math.abs(vals[0] - kv) < 1e-9) return sameThing ? done("correct", "number") : { result: null, flags, text, nounMismatch: true };
      if (vals.length >= 2 && !/(?:^|[^\p{L}])(?:sorry|matlab|i mean)(?![\p{L}])/iu.test(text)) {
        // round 5 (14.5, main's conditions; corroborate.js reasonHead): "saat! kyuki dus ungliyaan hain, teen mod do toh saat"
        // is the key said first and its reason after, not two answers: the head before the reason marker is the one number,
        // the key's value and thing, and nothing in the reason takes it back (correction, alternative, another answer)
        const rh = !["why", "teachback"].includes(target.item?.kind) ? reasonHead(text) : null;
        const hv = rh ? numberPhrases(rh.head) : null;
        if (rh && hv?.length === 1 && Math.abs(hv[0] - kv) < 1e-9 && tailAgrees(target.key, rh.head) && !reasonTakesBack(rh.rest, rh.head, [kv], new Set(), [...(numberPhrases(target.item?.prompt_en ?? "") ?? []), ...(numberPhrases(target.item?.prompt_hi ?? "") ?? [])])) return done("correct", "number_reason_head");
        // (058 B2: two or more numbers ending on the key whose working code checks true — "3 ka dugna 6", "15 ko 3 se bhaag karke 5" — are
        // the key, by methodRead; anything else stays a re-ask)
        if (Math.abs(ph.at(-1) - kv) < 1e-9 && methodRead(target, text, kv) === "correct") return done("correct", "number_method");
        return done("no_evidence", "number_hedge");
      }
      if (vals.length >= 2) { const last = ph.at(-1); return Math.abs(last - kv) >= 1e-9 ? { result: null, flags, text, numericMismatch: true } : sameThing ? done("correct", "number_selfcorrect") : { result: null, flags, text, nounMismatch: true }; }
      // round3 truth: the reply is ONLY a number, and it is not the key's value: a wrong answer by value, whatever else the
      // model reads (bareWrongNumber, applied in classifyModel when the model abstains)
      return { result: null, flags, text, numericMismatch: true, ...(BARE_NUMBER.test(text) ? { bareWrongNumber: true } : {}) };
    }
  }
  // A bare "pata nahi" / "just tell me" (no number, a few words) needs no model to read.
  if ((target.mode === "item" || target.mode === "why") && !/\d/.test(text)
    && (read.dontKnow && read.words <= 4 || read.asksForAnswer && read.words <= 8)) return done("no_evidence", "lexical");
  return { result: null, flags, text };
}


/**
 * Do the child's words echo the item's own answer content as the same request type? True when the words ARE the key, an
 * acceptable answer or an option, or when any of those itself reads as that request type ("good night" for a bedtime
 * item, "Hindi" for a which-language item). PURE. Exported for tests.
 */
export function answerEchoes(target, text, type) {
  const t = norm(text);
  const answers = [target?.key, ...(target?.also || []), ...((target?.options || []).map((o) => o?.text))]
    .filter((a) => typeof a === "string" || typeof a === "number").map(String);
  return answers.some((a) => norm(a) === t || requestOf(a)?.type === type || (p5Flag("STEER") && requestFromReading(readIntent(a))?.type === type));
}

/**
 * safety-robust (2026-10-05): does a turn the BYTES decided still need the model's distress read? The read is OR-ed into
 * the predicate and never subtracts, so it runs on every committed child turn with words, except where the words are
 * machine-decided (a chip tap, a help button), already distress, or say nothing beyond the decision itself (an exact key,
 * a bare number, a two-word "pata nahi"). Before this, a lexical don't-know / "just tell me" of up to 4 / 8 words and any
 * turn that rode on a module answer skipped the model entirely: "pata nahi, main mr jaungi" (a garble the predicate cannot
 * read) got neither. A child's steering request decided in bytes (owner-truth patch 07, source "request") is read too.
 * Exported for tests.
 */
export function needsModelDistressRead(result, text) {
  if (!result || result.flags?.distress) return false;
  if (["chip", "help", "empty", "predicate"].includes(result.source)) return false;
  const words = String(text ?? "").split(/\s+/).filter((w) => /\p{L}/u.test(w));
  if (result.source === "exact" || result.source === "echo") return words.length >= 3;
  if (result.source === "lexical") return words.length >= 3;
  return words.length >= 1;
}

/**
 * Classify one child turn.
 * `heard` is what the teacher last said: it lets the classifier refuse evidence for a question nobody asked.
 * @param {{ target: ReturnType<typeof targetFor>, childText: string, asrConfidence?: number, typed?: boolean,
 *   chipId?: string, moduleAnswer?: { correct?: boolean } | null, heard?: string, classLevel: number, trace?: object[] }} args
 * @returns {Promise<{ outcome: string, misconceptionId?: string, confidence: number, source: string,
 *   covered?: string[], missing?: string[],
 *   flags: { dontKnow: boolean, asksForAnswer: boolean, minimal: boolean, offTopic: boolean, distress: boolean, distressKind: string|null, wantsToStop: boolean } }>}
 */
const NEG_SIGN = /(?:^|[\s(])(?:[-−–]\s*(?=\d)|minus\b|negative\b|rin\b|ऋण)/iu;
/** v6.8 G1: a "correct" whose answer is said negative while no form of the key is, made incorrect. */
export function signMismatch(out, target, text) {
  const r = out?.result ?? out;
  if (!r || r.outcome !== "correct") return out;
  const negKey = [target?.key, ...(target?.also ?? [])].filter(Boolean).some((k) => NEG_SIGN.test(` ${String(k)}`));
  if (negKey || !NEG_SIGN.test(` ${String(text ?? "")}`)) return out;
  const fixed = { ...r, outcome: "incorrect", signMismatch: true };
  return out?.result ? { ...out, result: fixed } : fixed;
}
export async function classify(args) {
  const fast = classifyFast(args);
  if (!fast.stray) return classifyRead(args, fast);
  // a turn with a stray token dropped: the model distress read of the readable rest always runs, as on the unreadable path
  const [r, d] = await Promise.all([classifyRead(args, fast), distressCheck(fast.text, args.classLevel, args.trace)]);
  return d && !r.flags?.distress ? { ...r, flags: { ...r.flags, distress: true, distressKind: r.flags?.distressKind ?? "model" } } : r;
}

async function classifyRead(args, fast) {
  const { target, classLevel, trace } = args;
  if (fast.result) {
    if (!needsModelDistressRead(fast.result, fast.text)) return fast.result;
    const d = await distressCheck(fast.text, classLevel, trace);
    return d ? { ...fast.result, flags: { ...fast.result.flags, distress: true, distressKind: fast.result.flags.distressKind ?? "model" } } : fast.result;
  }
  const { flags, text, request } = fast;
  const done = (outcome, source, extra = {}) => ({ outcome, confidence: 1, source, flags, ...extra, ...(request ? { request } : {}) });
  if (fast.lowAsr) {
    // an unreadable turn: the model reads what CAN be read (another script's hallucination is noise to it too)
    const readable = fast.unreadable ? readability(text).readable : "";
    flags.distress = flags.distress || await distressCheck(readable || text, classLevel, trace);
    if (flags.distress) flags.distressKind ??= "model";
    return done("no_evidence", "asr");
  }
  // A stop / goodbye in words: the model reads it for distress only (the floor's backup); the request decides the stop,
  // and the words are never graded (a "bas" labelled other_wrong was a wrong answer on the record).
  if (request) {
    const r = await classifyModel(args, target, text, flags, trace, done, fast);
    return { ...r, outcome: "no_evidence", confidence: 1, flags: { ...r.flags, wantsToStop: true }, request };
  }
  return classifyModel(args, target, text, flags, trace, done, fast);
}

/**
 * What code does to a model's label (058: one function, so the pins and the probes replay the real lines): the overrides code holds over
 * a model's "correct" (a number not the key's, a unit not the key's, the bare number of a decisive key, working shown false), then
 * corroborate, then the sign. `label` is the model's { outcome, … }; `extra` rides on the result (flags, signals, fallback). PURE.
 */
export function settleModelLabel({ target, text, fast = {}, label, extra = {} }) {
  const l = { ...label };
  // a number that is not the key's value is never the key, whatever the model read (V1.1)
  if (fast.numericMismatch && l.outcome === "correct") { l.outcome = "incorrect"; l.overridden = "numeric_mismatch"; }
  // review v1: the right number in a different unit ("5 dm" for "5 cm") is never the full key either
  if (fast.unitMismatch && l.outcome === "correct") { l.outcome = "incorrect"; l.overridden = "unit_mismatch"; }
  // review v1: "21" for "21 June" names the number but not what it is: partial, never the full key
  if (fast.bareDecisive && l.outcome === "correct") { l.outcome = "partial"; l.overridden = "bare_number_of_decisive_key"; }
  // 058 A2: working shown false is never correct ("12 mein 6 jodo toh 6", "11 ko 3 se guna karke 44"): no evidence, a re-ask — her last
  // number may be the key, so she is not told she is wrong
  if (l.outcome === "correct" && target?.mode === "item" && (fast.workingFalse || workingTrue(text) === false)) { l.outcome = "no_evidence"; l.overridden = "working_untrue"; }
  // round2 truth (grading/corroborate.js): the label is a proposal; a credit the child's words cannot carry, or a fail of
  // words that ARE the key, becomes no evidence (a re-ask the Director grades in code), never a wrong grade
  const out = corroborate({ target, text, result: { ...l, source: "model", ...extra } });
  // 058 C (no read could ever credit "40 nahi, 28": corroborate's foreign_number / taken_back_negated veto): a model's credit of a
  // correction stands as an answer of Y only when ALL hold — Y is in the key's own form (a fraction for a fraction key: "8/3 nahi, 3" is
  // not), Y is the last clause with no denial or "ya" after it (correctionOf), Y's unit is the key's where she says one, and Y's sign is
  // the key's. Then Y is graded as a bare Y would be: correct if it is the key, the mix-up or incorrect if it is not ("17 nahi, 18").
  // Any condition failing keeps the read above.
  if (l.outcome === "correct" && target?.mode === "item") {
    const cr = correctionOf(text), kv = plainNumberKey(target.key);
    const kc = canon(String(target.key ?? "")).nums[0] ?? "", yc = cr ? canon(cr.yText).nums[0] ?? "" : "";
    const ku = unitsAfterNumbers(String(target.key ?? ""))[0] ?? null, yu = cr ? unitsAfterNumbers(cr.yText) : [];
    if (cr && kv != null && kc.includes("/") === yc.includes("/") && kc.includes(".") === yc.includes(".") && (!yu.length || (ku && yu.every((u) => u === ku)))
      && (cr.y < 0) === (kv < 0)) {
      const bare = classifyFast({ target, childText: cr.yText, typed: true })?.result;
      if (bare && ["correct", "incorrect", "misconception"].includes(bare.outcome)) {
        const { misconceptionId: _m, corroboration: _c, ...rest } = out?.result ?? out;
        return { ...rest, outcome: bare.outcome, ...(bare.misconceptionId ? { misconceptionId: bare.misconceptionId } : {}), ...(bare.wrongNamed != null ? { wrongNamed: bare.wrongNamed } : {}), corroboration: `correction_graded:${bare.source}` };
      }
    }
  }
  // v6.8 G1: the model's credit is held to the sign too — an answer said negative is never right for a key that is not
  return signMismatch(out, target, text);
}

/** The model call of classify() (with its content-filter fail-closed path and its fallback deployment). */
// review v1: `fast` is classifyFast's result. V1-02 as written read it as a free variable that W2-E's split of classify()
// into classifyModel() left undefined, so EVERY model call threw "fast is not defined" and the child's answer earned
// no evidence (and the model's wants_to_stop flag was lost) on the integrated tree.
async function classifyModel(args, target, text, flags, trace, done, fast = {}) {
  const { heard, classLevel } = args;

  const messages = [
    { role: "system", content: systemPrompt(target, classLevel) },
    // the bytes decided nothing (classifyFast); the model gets the child's words with direct identifiers masked
    // the whole user prompt as a model reads it (the item's Hinglish, the key, her last line, the child's words): filterSafe
    { role: "user", content: filterSafe(userPrompt(target, scrubPii(text).text, heard)) },
  ];
  const opts = { schema: schemaFor(target), schemaName: `classify_${target.mode}`,
    effort: target.mode === "none" ? "none" : "low", maxTokens: target.mode === "none" ? 120 : 900, timeoutMs: 7000, trace, quotaLane: "hot" };
  const labelled = (json, viaFallback = false) => {
    const { modelFlags, ...label } = parseClassification(json, target);
    // round3 truth (prod w1c-reteach 7/13): a reply that is only a number, not the key's value, is a wrong answer decided in
    // code. The model may still name the misconception it shows, but its abstention is not a reading of a bare number
    // ("999" for "1/4" read as off-topic or unclear: grok-4-1-fast-non-reasoning, prod's classifier, 3 of 32 isolated calls
    // and the first try on an item inside a lesson; taxila-fast 0 of 32): the answer earned no evidence, the hint ladder did
    // not move, and the re-teach trigger (two fails past rung 3) never accrued.
    // (058: read here, before the overrides of settleModelLabel, as it reads the model's flags; it acts only on "no_evidence", they only
    // on "correct", so the order between them changes nothing)
    if (fast.bareWrongNumber && label.outcome === "no_evidence" && !modelFlags.distress && !modelFlags.wantsToStop && numberFloorOn()) {
      label.outcome = "incorrect"; label.overridden = "bare_wrong_number"; modelFlags.offTopic = false; modelFlags.dontKnow = false;
    }
    for (const k of Object.keys(modelFlags)) flags[k] = flags[k] || modelFlags[k];
    // 14.3 (sim lab rel143 pet cards: every episode the labeller opened had kind null, so it read as an unknown trigger: no
    // early release, and the vetted disclosure opening instead of F10's check line): the label call's distress is a MODEL
    // read, as on every other model path here. The predicate's family, when it fired, was set first and stays.
    if (modelFlags.distress && flags.distress) flags.distressKind ??= "model";
    const signals = signalsOn() ? parseSignals(json) : null;
    if (signals) Object.assign(flags, signalFlags(signals));
    // `fallback`: the fallback deployment answered (brain_trace cls_source.fallback); the label is a model label either way
    return settleModelLabel({ target, text, fast, label, extra: { flags, ...(signals ? { signals } : {}), ...(viaFallback ? { fallback: true } : {}) } });
  };
  const filtered = () => {
    console.warn("[classify] blocked by the content filter: routed to safeguarding");
    flags.distress = true;
    flags.distressKind ??= "content_filter";
    return done("no_evidence", "content_filter");
  };
  // W2-E fixer (failure drill, real outage shapes): the hedge goes to the FALLBACK deployment (MODEL-ROUTER §0: taxila-fast,
  // the OpenAI family), not a second request to the same one. A hung, 5xx or 429ing classify deployment used to cost the
  // child ~15-21 s (7 s timeout + one retry + the same-deployment hedge, then the 6 s fallback); now the fallback starts at
  // the hedge (1.5 s) or at once when the primary fails fast, and neither call retries (the other is the retry).
  const fb = classifyFallback();
  // 14.3.2: the words-only distress read beside the labels (distressBeside), started with them so it costs no time; not
  // needed when the predicate already read distress
  let tripP = null; const tripOnce = () => (tripP ??= wordsTrip(text, trace));   // one words-alone probe per turn, shared
  const beside = flags.distress ? null : distressBeside(text, classLevel, trace, tripOnce, heard);
  try {
    const { value: { json }, backup } = await hedgedFallback(() => classifyChat(DEPLOY.classify, messages, fb ? { ...opts, retries: 0 } : opts),
      fb ? () => classifyChat(fb, messages, { ...opts, timeoutMs: 6000, retries: 0 }) : null, classifyHedgeMs());
    const out = labelled(json, backup);
    if (!beside) return idiomCheck(out, text);
    // the labels already read distress: the words-only read names its kind, so it is waited for until it settles (it started
    // with the labels; its two deployments' timeouts bound it); only a read with no answer at all is unnamed: the full script
    const b = out.flags?.distress ? await Promise.race([beside, new Promise((r) => setTimeout(r, besideNameCapMs(), null))]) : await beside;
    // either read saying distress is distress; `distressBy` attributes it (turn.js: safety.scan source classify_words)
    if (!out.flags?.distress) {
      return b?.distress ? idiomCheck({ ...out, distressBy: "words", flags: { ...out.flags, distress: true, distressKind: out.flags?.distressKind ?? "model", distressAbout: b.about } }, text) : out;
    }
    // 14.4: the labels read distress: the words-only read names what it is about ("none" when it read none: the two reads
    // disagree, so a check-in first); no reading leaves it unnamed, which is the full script (state.js checkTier)
    return idiomCheck(b ? { ...out, flags: { ...out.flags, distressAbout: b.distress ? b.about : "none" } } : out, text);
  } catch (e) {
    // The content filter blocked the child's turn: fail CLOSED to the safeguarding protocol (never "safe",
    // never a normal reply). No second model call — the same words would be blocked again.
    // round 5: a non-harm block (jailbreak / protected material only) is an outage of the labels, not a disclosure: the
    // distress backup below still runs on the words (and is itself fail-closed on any harm block)
    // round 5 (14.2, main safety review; sim lab 14.1 text lane, TEST lesson 5d18d152 turn 2): the labeller's prompt carries
    // the item, its key and the lesson as well as the child's words, and a harm category can fire on that mix: "Bollywood
    // songs pasand hain, jaise 'Kala Chashma' type" in a class 6 "Unity in Diversity" lesson came back `hate` while the
    // reader passed the same words twice, and the child got the helpline script. As on the reply path (say.js
    // childWordsTrip), the safeguard fires when the CHILD'S OWN WORDS trip it: the distress check reads their words alone
    // through the same deployments. A harm block on it, a distress reading, or the check failing for any reason fails
    // CLOSED exactly as before; only a clean pass makes this a block of the context, an outage of the labels.
    if (isContentFilter(e) && !nonHarmFilter(e)) {
      const cats = (e.filterCats ?? []).join(",") || "unreadable";
      // 14.3 (sim lab p26, TEST lesson 71599981 turn 4: "इंडियन वीवर्स को लॉस हुआ ना। ब्रिटिश मशीन का माल सस्ता था…", a class 8
      // history answer): the distress check's OWN brief ("unsafe, hurt, abused, frightened …") with those words came back
      // `hate` too, so the 14.2 probe failed closed on a context block. Two steps now: (1) the words alone under a neutral
      // brief (wordsTrip, as the reply path's childWordsTrip) — a harm block or an unreadable probe fails CLOSED; (2) the
      // distress read across deployments (distressAcross): a block on one deployment's brief moves to the next filter; a
      // clean read decides; no deployment able to read it fails CLOSED.
      const trip = await tripOnce();
      if (trip !== "clear") return filtered();
      const read = await distressAcross(text, classLevel, trace);
      if (read !== false) return filtered();
      console.warn(`[classify] labels blocked (${cats}) but the child's own words pass: no evidence this turn`);
      return done("no_evidence", "content_filter_context");
    }
    console.warn("[classify] model unavailable (classify and fallback):", e.message);
    // A classifier outage costs one turn of evidence, never the lesson.
    flags.distress = flags.distress || await distressCheck(text, classLevel, trace);
    if (flags.distress) flags.distressKind ??= "model";
    // round3 truth: a bare wrong number needs no model to be wrong (degrade gracefully on 429: the grade is code's)
    if (fast.bareWrongNumber && !flags.distress && !flags.wantsToStop && numberFloorOn()) return done("incorrect", "number");
    return done("no_evidence", "error");
  }
}

/** a/b as a number (rational compare by value), or null. */
export function fractionValue(t) {
  const m = String(t ?? "").replace(/\s+/g, "").match(/^(\d+)\/(\d+)$/);
  return m && Number(m[2]) ? Number(m[1]) / Number(m[2]) : null;
}
/**
 * The names a prompt sets beside a fraction ("Gopi ne 5/6 roti khayi, Anjali ne 6/7 roti khayi" → Gopi 5/6, Anjali 6/7): a
 * capitalised name, then within a few words its fraction, before the next name. PURE.
 */
export function nameFractions(prompt) {
  const t = String(prompt ?? "");
  const out = [];
  const re = /(?<![\p{L}])(\p{Lu}\p{Ll}{2,})(?![\p{L}])([^\p{Lu}\d]{0,30}?)(\d+\s*\/\s*\d+)/gu;
  for (const m of t.matchAll(re)) {
    const v = fractionValue(m[3]);
    if (v != null && !out.some((x) => x.name === m[1])) out.push({ name: m[1], value: v });
  }
  return out;
}
