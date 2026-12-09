// The turn's WORD and GUARD stages (TEACHER-BRAIN §5.1 stages 5-6): the teacher's reply written from the ONE compiled
// instructions string (one compile() for every lane) and guarded on the bytes by code: answer leaks, drift, floor
// breaks, praise/verdict agreement, the screen, register, script, length and the turn's shape. Moved out of
// server/routes/lesson.js unchanged by W2-E BR1 (BUILD-PLAN W2-E #2); the lesson start and the turn both call it.
import { readFileSync } from "node:fs";
import { boardWords } from "./board-words.js";
import { inHindiWords } from "./register.js";
import { asideReturnLine, asideReplyLine, asideSadLine, isSadAside, asideReplyForms, asideReturnForms, asideInHerVoice, FUNCTION_WORDS } from "./asideReplies.js";
import { responseShape } from "../director/requestTable.js";
import { cardPageRefused, unitOf } from "./propose.js";
import { cleanParts, joinParts, alignParts } from "./lineParts.js";
import { applySeams, seamStart, seamForm, lessonKeyOf, JOIN_MAX_WORDS, CODE_SEAM_FORMS } from "./seams.js";
import { normSentence as helpNorm, sentencesOf as helpSentences, helpJoint as helpJointOf, whyNamesKey } from "../director/help.js";
/** A child who says she is tired (dc-r8-director27 P6.5). */
const TIRED = /(?<![\p{L}])(?:thak\s+(?:gayi|gaya|gaye|gai|chuki|chuka)|thaki\s+hu|thaka\s+hu|tired|neend\s+aa\s+rahi|sleepy)(?![\p{L}])/iu;
import { altCall, QUIET_PICTURE_LINES } from "../stagecraft/board-first.js";
import { safetyOpeningFor, safetyModeOf } from "../relational/openings.js";
import { chat, chatStream, DEPLOY, isContentFilter, nonHarmFilter, notChildSafety } from "../azure.js";
import { floorViolations, scrubPii, filterSafe } from "../director/safety.js";
import { upcomingItem, hintShapeWords, l2On, tasteNamedIn } from "../director/state.js";
import { characterForState } from "../compiler/characters/index.js";
import { findItem, promptFor, revealsAnswer, posesItem, handsBack, asksWhy, stripRungLabel } from "../director/items.js";
import { TURN_WORDS, FLOOR_FIX } from "../compiler/compile.js";
import { HELPLINES } from "../compiler/floor.js";
import { registerBroken, toAap } from "../director/register.js";
// round 3 fix (experience B6): arithmetic she states, and her own closed sums, checked in code
import { arithmeticSlip, selfPosedVerdict } from "./arith.js";
import { saidMust, joinable, scriptFor, jointOf, saidIn, scriptIdOf } from "../director/script.js";
import { fillFriend } from "../director/friend.js";
import { pointsAtScreen, praiseProblem, claimsMistake, stripPraise, stripClaim, screenProblem, stripScreenRefs, emptyStage, leaksStage, stripStage, saysCantShow, stripCantShow, askParity, endOnAsk, joinAsk, lastQuestionOnly, wrapsUp, stripWrap, correctsRight, stripCorrection, childAsks } from "../director/say.js";
import { mixedUnitComparison, withoutMixedUnits } from "../director/units.js";
import { screenContradiction, stripStrayParts } from "../director/modules.js";
import { isBare, repeatsEarlier, tidy, leadWithoutQuestion, sentences } from "../conversation/guards.js";
import { renderWorked } from "../director/worked.js";
import { p5Flag } from "../conversation/flags.js";
import { leadSlotWanted, leadSlotNote, cleanLead, leadOk, composeTurn, requestNote, turnNote, LEAD_MAX_WORDS, LEAD_MIN_FIRST, LEAD_MAX_FIRST } from "../conversation/compose.js";
import { fallbackLead } from "../conversation/fallback-lead.js";
// r4-latency: the TTS part split (part 0 = the first sentence the child hears)
import { splitSentences } from "../voice/sentences.js";
import { bracketSlip, sayBrackets } from "./brackets.js";
import { lessonHyperbole, lessonIdiom } from "../safety/idioms.js";

/** p5-interaction: problems a gutted teaching turn's one retry may still carry, because code repairs them (never truth). */
const HELP_ASKS = new Set(["another", "clarify", "slower", "example", "story", "frustration", "easier"]);
// round 7 S1: the problems a shipped line may never carry (truth and teaching; style problems are repaired, not enforced)
// (director3: "Isko ek baar poora karke dekhte hain" over ONE step) a frame never claims more than the lines that follow it
const WORKED_FRAME = { hinglish: ["Chalo, ek sawaal saath mein hal karte hain.", "Ek udaharan dekho, kadam se kadam.", "Isko shuru se dekhte hain."],
  english: ["Let's solve one together.", "Here is one, step by step.", "Let's start this one."] };
/** v6.1 R11: a worked step's own label ("Pehla kadam" only for step 1). */
/** v6.9 R6: a step line that opens on its own step word (Ab, Phir, Pehle, Aur, Toh, First, Then, Next, Now). */
const STEP_OPENER = /^(?:ab|phir|pehle|aur|toh|first|then|next|now)\b/i;
const stepLabel = (n, lang) => (lang === "english" ? ["First step.", "Now the second step.", "Now the third step."][n - 1] ?? "Now the next step."
  : ["Pehla kadam dekho.", "Ab doosra kadam.", "Ab teesra kadam."][n - 1] ?? "Ab agla kadam.");
// (v6.10 R7: no form names a step — "Pehla kadam dekho." was said on step two)
const WORKED_FRAME_PART = { hinglish: ["Yeh hissa dekho.", "Isko dhyaan se dekho.", "Is hisse ko dekho."], english: ["Look at this part.", "Watch this part.", "See this bit."] };
// v6 R5: the end of the first half of a split turn
// (director9: "Chalo, aage badhein?" was asked and then ignored, whatever they said: closures end on a statement, never a question)
// (v6.10 R7: SPLIT_ASK — "Ab aage chalte hain." after a closing split — is gone: nothing is appended after a bridge)
// v6.1 R9: a teaching turn past its beat's one check-in ends on a statement
// (dc-r8-director20 S1: "Ab isi par ek sawaal." is said only with the card after it in the same turn — a turn whose card waits ends on
// a check-in instead, BEAT_ASK: c5-t01 stuck 48, offtopic 8, steering 12, c6 stuck 62 said it and then nothing)

const WORKED_GO = { hinglish: ["Ab agla kadam dekhte hain.", "Chalo, aage dekhte hain.", "Ab isse aage chalte hain."], english: ["Now the next step.", "Let's go on.", "Now we go on from here."] };
/** v6.2: a check-in after teaching that is no worked step. */
/** v6.8 A4: code's one-line acknowledgement of their reply to her aside question (never graded, never a verdict). */
// v6.10 A6 (main on director18: "Achha, yeh jaankar achha laga" fitted 0 times in two runs and twice replaced a teaching point): the
// acknowledgement after an aside reply is gone. After an aside reply: one neutral joint (never a judgement of what they said), then the
// unit's next unsaid part. A script's own `joints.asideResume` forms are used when it has them.
export const ASIDE_RESUME = { hinglish: ["Achha.", "Theek hai.", "Hmm, achha."], english: ["Okay.", "Alright.", "Right."] };
// (v6.10: "Kuch poochna hai ab tak?" is gone — a fourth form that a "haan" answers as "yes, clear" keeps the rotation wide)
export const BEAT_ASK = { hinglish: ["Yahan tak theek hai?", "Ab tak samajh aaya?", "Yahan tak saaf hai?", "Yeh hissa saaf hua?"], english: ["Does that make sense so far?", "Clear so far?", "All good so far?", "Is that part clear?"] };
// (v6.10 T2, main on director18 c5-t02 stuck 54-56: "Kuch poochna hai ab tak?" — a "haan" to it means the child HAS a question, and she
// posed the card; it is no longer a check-in form)
export const WORKED_ASK = { hinglish: ["Yahan tak theek hai?", "Ab tak samajh aaya?", "Yeh kadam saaf hai?", "Yeh kadam samajh aaya?"], english: ["Does that make sense so far?", "Clear so far?", "Is that step clear?", "Did that step make sense?"] };
/** dc-r8-director27 Brain 042 E4 (c5-t02's judge, 9 rows; Learning 016's list): a check-in form is not said in a lesson whose script teaches
 *  one of its words as a term — "Yeh hissa saaf hua?" where `terms` teach "hissa" as a fraction's part ("hissa" in two senses). The forms
 *  left, else all of them. */
const BEAT_ASK_FOR = new WeakMap();
export function beatAsk(kit) {
  const sc = scriptFor(kit)?.script;
  if (!sc?.terms?.length) return BEAT_ASK;
  if (BEAT_ASK_FOR.has(sc)) return BEAT_ASK_FOR.get(sc);
  // (a word's stem: its inflection off — hissa, hisse, hisson are one word; aaya and aayat are two)
  const stem = (w) => w.replace(/(?:on|en|a|e|i|o|s)$/, "");
  const stems = new Set(sc.terms.flatMap((t) => [t?.hi, t?.en, typeof t === "string" ? t : null]).filter(Boolean).join(" ").toLowerCase().split(/[^\p{L}]+/u).filter((w) => w.length >= 4).map(stem));
  const keep = (f) => !String(f).toLowerCase().split(/[^\p{L}]+/u).some((w) => w.length >= 4 && stems.has(stem(w)));
  const out = Object.fromEntries(Object.entries(BEAT_ASK).map(([L, fs]) => { const k = fs.filter(keep); return [L, k.length ? k : fs]; }));
  BEAT_ASK_FOR.set(sc, out);
  return out;
}
// v6 R3 (director8 c4: 5 of 7 probe answers ignored): one line that takes up how they thought, before the next beat; it never
// grades their reason (a probe is never right or wrong)
/** v6.2 H3: a child's turn that gives a reason or a way of working (what a "you told me how you thought" ack takes up). */
const REASON_SAID = /(?<![\p{L}])(?:kyunki|kyonki|isliye|maine|mene|humne|socha|sochi|gina|gini|ginke|ginkar|jod\w*|ghata\w*|dekha|dekhkar|dekh\s+ke|pehle|phir|because|so\s+i|i\s+(?:counted|added|thought|saw|did)|first|then)(?![\p{L}])/iu;
// (v6.4 R3, main on director12: "Achha, ab samajh aaya tumne kaise socha" goes: she has not shown that she understood it)
// (v6.5 F1, main on director13: "Theek, yeh tumhari soch thi" and "Achha, tumne apna tareeka bataya" are deleted: code's ack is
// always the neutral one)
let CARD_CHECKS = 0;
/** v6.5 K2: code's offer on a break the child did not ask for. */
const BREAK_OFFER = { hinglish: "Thoda ruk jaate hain. Chuno: aage badhein, chhota break lein, ya aaj ke liye band karein?", english: "Let's pause for a moment. Choose: keep going, take a short break, or stop for today?" };
/** v6.5 F1: the words a line about the child's method may use besides theirs (frame words, not content). */
const METHOD_STOP = new Set(["tumne", "tumhara", "tumhari", "tumhe", "bataya", "batayi", "kaha", "socha", "tareeka", "tarika", "achha", "accha", "theek",
  "haan", "sahi", "yahan", "isliye", "pehle", "phir", "kaise", "jaana", "your", "you", "told", "said", "thought", "that", "this", "with", "what"]);
/** v6.5 F2 (main's ruling on director13: "Haan, mujhe Virat pasand hai" in 7 of 9 returns): a first-person taste or experience claim. */
export const TASTE_CLAIM = /(?<![\p{L}])(?:mujhe\s+(?:bhi\s+)?(?:\p{L}+\s+){0,3}(?:pasand|achha\s+lagta|achhi\s+lagti|bahut\s+achha)|mera\s+(?:favourite|pasandida)|meri\s+(?:favourite|pasand)|main\s+(?:bhi\s+)?(?:khelti|dekhti|khela|dekha)|i\s+(?:also\s+)?(?:like|love|enjoy)|my\s+favou?rite)(?![\p{L}])/iu;
/** v6.5 F2: a line that says she is not an AI (she never says it). */
export const DENIES_AI = /(?<![\p{L}])(?:main\s+(?:ek\s+)?(?:insaan|human|asli)|main\s+ai\s+nahi|i\s+am\s+(?:a\s+)?(?:human|real\s+person)|i'?m\s+not\s+an?\s+ai)(?![\p{L}])/iu;
/** v6.5 F2: they asked her own taste ("aapko Virat pasand hai?"). */
const ASKS_TASTE = /(?:aapko|tumhe|aap|tum)\b.*\bpasand|do you like|your favou?rite|aapka favourite/i;
/** v6.5 F2: her honest answer to their question about her taste, turned back to them (code's line, a statement). */
// v6.6 A2 (main, director14: "Virat tumhari pasand hai" presumed their taste, and the line was said again on every ask): said on the
// turn they ask, once per lesson in full; a later ask gets a short form. It never presumes their taste and ends on ONE question to
// them, about the thing they asked
// (dc-r8-director24 A3, main's 035 — c5-t01 offtopic 28: the third ask re-asked the first ask's question, which she had answered: a
// later ask asks the first of its questions the lesson has not asked yet; with all asked, the honest line alone)
const TASTE_QS = {
  hinglish: [(t) => `Tumhara favourite kaun hai?`, (t) => `${capT(t)} ko tum kiske saath dekhte ho?`, (t) => `Tumne pehli baar ${t} ko kab dekha tha?`],
  english: [(t) => `Who is your favourite?`, (t) => `Who do you watch ${t} with?`, (t) => `When did you first watch ${t}?`],
};
export function honestTasteLine(topic, lang = "hinglish", n = 1, asked = [], told = false, alone = false, named = null) {
  const t = String(topic ?? "").trim() || (lang === "english" ? "that" : "isme");
  const L = lang === "english" ? "english" : "hinglish";
  // (to-brain 054 D3, main's added item: asked again straight after the first exchange, the honest line alone — no question back; the lesson's
  // next part follows it in the same turn, state.js tasteAskedSoon)
  if (alone) return L === "english" ? (n % 2 ? "No favourites for me, I'm an AI." : "I'm an AI, so no favourites for me.") : (n % 2 ? "Meri apni pasand nahi hoti, main AI hoon." : "Main AI hoon, meri koi pasand nahi hoti.");
  const first = L === "english" ? `I'm an AI teacher, so I don't have favourites of my own. What do you like most about ${t}?` : `Main AI teacher hoon, isliye meri apni koi pasand nahi hoti. Tumhe ${t} ke baare mein sabse achha kya lagta hai?`;
  // (to-brain 049 B6.3, main's ruling of 2026-11-23: the child already told what they like in it — dry c5-t01 and c6 offtopic 34, "Virat ki
  // batting" then "Tumhe Virat ke baare mein sabse achha kya lagta hai?" — the honest line asks something they have not told: a taste
  // question that asks no favourite and no liking)
  if (told) {
    const said = (asked ?? []).map((x) => String(x ?? "").toLowerCase()).join(" | ");
    const qs = [TASTE_QS[L][2], TASTE_QS[L][1]].map((f) => f(t));
    const q = qs.find((x) => !said.includes(x.toLowerCase().replace(/[?？]$/, ""))) ?? qs.at(-1);
    const head = L === "english" ? "I'm an AI teacher, so I don't have favourites of my own." : "Main AI teacher hoon, isliye meri apni koi pasand nahi hoti.";
    return `${head} ${q}`;
  }
  if (n <= 1) return first;
  const said = (asked ?? []).map((x) => String(x ?? "").toLowerCase()).join(" | ");
  // (to-brain 054 D3, director36 c5-t02 and c6 offtopic 28: "Tumhara favourite kaun hai?" to "aapko virat pasand hai?" — the AI line never asks a
  // favourite the child's question named: with a topic named, the favourite form is not asked)
  // (d37 close item 11, pr5 section 5: "named" was always true — the topic falls back to "woh". It is the child's own line naming a
  // favourite (state.js tasteNamedIn, the walk's record tasteAsked.named); without the record, the topic read the same way)
  const isNamed = named ?? !!tasteNamedIn(topic);
  const q = TASTE_QS[L].map((f) => f(t)).filter((x, i) => !(isNamed && i === 0)).find((x) => !said.includes(x.toLowerCase().replace(/[?？]$/, "")));
  const head = L === "english" ? (n % 2 ? "No favourites for me, I'm an AI." : "I'm an AI, so no favourites for me.") : (n % 2 ? "Meri apni pasand nahi hoti, main AI hoon." : "Main AI hoon, meri koi pasand nahi hoti.");
  return q ? `${head} ${q}` : head;
}
/** v6.7 A3: a parked aside's return — one question about their thing, in code, naming only their topic (fresh within 4 turns). */
const RETURN_Q = {
  hinglish: [(t) => `Ab tumhari ${t} wali baat: usmein tumhe sabse achha kya lagta hai?`, (t) => `${capT(t)} ke baare mein batao: tumhe usmein sabse mazedaar kya lagta hai?`, (t) => `Chalo, ab ${t} ki baat: usmein tumhara favourite kya hai?`],
  english: [(t) => `Now your ${t}: what do you like most about it?`, (t) => `Tell me about ${t}: what's the most fun part?`, (t) => `So, ${t}: what's your favourite thing about it?`],
};
// (v6.10, with Learning D13: a script's own `joints.asideReturn` forms come first — `{topic}` and `{said}`, what the child said)
// (Learning D13's contract: {aside} = the topic the child raised, {said} = their own words cut to ≤ 6)
export const saidSlotOf = (said) => { const w = String(said ?? "").replace(/[?？!.।,]+/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean); return w.length ? w.slice(-6).join(" ").toLowerCase() : null; };
/** v6.11 G2 (main on director19: only the first of three authored forms was ever said — freshOf looks back four turns and a joint is
 *  said once in many): a joint's forms rotate across the lesson, by how many times its kind has been said (state counters). */
// (main, live offtopic run after release 18: the same park and return, word for word, in all four topics — every script authors
// the same form 1 and every lesson started its rotation there. Each lesson starts each kind at its own place, from the lesson seed)
const jointStart = (state, kind) => { const k = [...String(kind)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return Number.isFinite(state?.seed) ? (Math.imul((state.seed >>> 0) ^ k, 2654435761) >>> 0) % 997 : 0; };
// (dc-r8-director25 item 8: the Hindi switch's forms rotate by lesson, as the seam joints do — from the lesson's own start, not the seed
// every eval lesson shares)
export const jointCount = (state, kind) => (kind === "hindiSwitch" && lessonKeyOf(state) != null ? seamStart(lessonKeyOf(state), kind) : jointStart(state, kind)) + (kind === "asidePark" ? Math.max(0, (state?.later ?? []).length - 1)
  : kind === "asideReturn" ? Math.max(0, (state?.later ?? []).filter((e) => e.servedAt != null).length - 1)
  : kind === "hindiSwitch" ? Math.max(0, (state?.langN ?? 1) - 1) : kind === "askAgain" ? Math.max(0, (state?.askAgainN ?? 1) - 1)
  : kind === "backTo" ? (state?.backToN ?? 0) : (state?.jointN?.[kind] ?? 0));
export const rotated = (xs, n) => (Array.isArray(xs) && xs.length ? [...xs.slice(n % xs.length), ...xs.slice(0, n % xs.length)] : xs);
export const jointsAt = (kit, kind, lang, state, slots = {}) => rotated(jointOf(kit, kind, lang, slots), jointCount(state, kind));
/** to-brain 049 B6.3, main's ruling of 2026-11-23: a return (or the honest line's question) that asks what the child likes in it or asks them to
 *  tell about it — the questions an aside that named its thing has already answered (evals d33-predicates returnAsksAgain's LIKE_Q / TELL_Q). */
const ASKS_TOLD = /(?:sabse (?:achha|achhi|mazedaar|pasand)|kyun pasand|kya cheez|kya-kya hota|aur kya bataoge|kuch aur bataoge|thoda aur batao|kya bata rahe the|kya batana chahoge|kya kehna tha|baare mein batao|favou?rite|like most|most fun|tell me (?:more )?about)/i;
/** The lines the child said before the one now (her recent turns' other side, and the parked asides' own words), lower-cased. */
function childLinesBefore(state, now = null) {
  const xs = [...(state?.recent ?? []).filter((t) => t.who && t.who !== "teacher").map((t) => t.text), ...(state?.later ?? []).map((e) => e.said)]
    .filter(Boolean).map((x) => String(x).replace(/\s+/g, " ").trim().toLowerCase());
  const k = now ? xs.lastIndexOf(String(now).replace(/\s+/g, " ").trim().toLowerCase()) : -1;
  return k >= 0 ? [...xs.slice(0, k), ...xs.slice(k + 1)] : xs;
}
/** A word the child named about a topic — a noun of theirs that is not the topic ("kal maine cricket khela, sixer maara" → "sixer"), from
 *  `said` or, with none, from their earlier lines that name the topic. null when they named nothing. */
export function toldOf(topic, said = null, state = null) {
  const tw = new Set((String(topic ?? "").toLowerCase().match(/\p{L}{3,}/gu) ?? []));
  const of = (x) => (String(x ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? [])
    .filter((w) => !tw.has(w) && !J2_WORD_STOP.has(w) && !RET_STOP.has(w) && !VERBISH.test(w) && !/(?:ta|ti|te|na|ni|ne|ya|yi|ye|kar|kara)$/.test(w)).at(-1) ?? null;
  if (said) return of(said);
  const about = childLinesBefore(state).filter((x) => [...tw].some((w) => x.includes(w)));
  return about.map(of).filter(Boolean).at(-1) ?? null;
}
/** Code's return when the aside named its thing and no form of the script's asks something it did not tell (B6.3). */
const RETURN_TOLD_Q = {
  hinglish: [(w) => `Tumne ${w} ki baat ki thi: woh kab ki baat hai?`, (w) => `${capT(w)} ki baat tumne ki thi: tab tumhare saath kaun tha?`],
  english: [(w) => `You told me about ${w}: when was that?`, (w) => `You mentioned ${w}: who was with you then?`],
};
/** The told return's forms, as said (evals: returnAlone reads them as a back-to return, as the script's asideReturn forms). */
export const RETURN_TOLD_RE = /^(?:Tumne .{2,40} ki baat ki thi: woh kab ki baat hai\?|.{2,40} ki baat tumne ki thi: tab tumhare saath kaun tha\?|You told me about .{2,40}: when was that\?|You mentioned .{2,40}: who was with you then\?)$/i;
/** to-brain 051 C6: a child's line that says when; a return question asking when; one asking what they like in it. */
const TIME_SAID = /(?<![\p{L}])(?:kal|aaj|parso|parson|abhi|yesterday|today)(?![\p{L}])/iu;
const ASKS_WHEN_Q = /(?:kab ki baat|kab hua|when was that|when did)/i;
const ASKS_LIKE_Q = /(?:pasand|achha lag|achhi lag|sabse achha|sabse achhi|favou?rite|like (?:most|best)|enjoy most)/i;
/** to-brain 054 D1 (director36: a return straight after a verdict that opens cold — "Sixer ki baat tumne ki thi: …", "Cricket wali baat batao
 *  na, …" — heard as abrupt; the two judged fine open on a back-to word, c6 st 38 "Ab cricket ki baat …", c5-t02 st 42 "Jaisa kaha tha, …"):
 *  a return form that opens on a back-to word — "Ab", "Chalo", "Jaisa kaha tha" (after an "Achha," at most) or "… ki baari" in its first
 *  clause. Read by the evals' returnColdAfterVerdict too. */
export const BACK_TO_LEAD = /^(?:(?:achha|accha|theek hai|haan),\s+)?(?:ab|chalo|jaisa\s+kaha\s+tha|now|so|as\s+promised)(?![\p{L}])|^[^,:;.?!]{0,40}?(?<![\p{L}])ki\s+baari(?![\p{L}])/iu;
/** d37 RULING-G item 6 (close/dry1 offtopic c6-ch07-t03 32: "kal maine cricket khela, sixer maara", said again at the boundary where its
 *  park comes due, got "Cricket wali baat batao na, tumhe uski kaunsi baat pasand hai?" — the return read the PARK's words, "mujhe cricket
 *  pasand hai", and asked for what was just told): where the child says the parked topic again on the turn its return is said (the walk's
 *  asideAgain, the same topic) and that line tells something (toldOf), the return reads that line — the told return, as for a park of a
 *  told line; else the park's own words, as built. */
export const toldNowOf = (ret, state, childText) => {
  const again = state?.lastMove?.asideAgain?.topic;
  const now = String(childText ?? "").replace(/\s+/g, " ").trim();
  return again && ret?.topic && String(again).toLowerCase() === String(ret.topic).toLowerCase() && now && toldOf(ret.topic, now) ? now : ret?.said ?? null;
};
export const returnQuestion = (topic, lang = "hinglish", state = null, { said = null, kit = null, lead = null } = {}) => {
  // (to-brain 054 D1: a return led by a verdict — `lead: "verdict"`, state.js returnApart — takes a form opening on a back-to word, by the
  // same filters as below; with none left, null: the verdict ends on the go-on line and the return is said alone on the next turn)
  if (lead === "verdict") {
    const ok = (x) => !!x && BACK_TO_LEAD.test(String(x).trim());
    const ledState = { ...(state ?? {}) };
    const all = [];
    const t0 = String(topic ?? "").trim() || (lang === "english" ? "that" : "woh");
    const raw = kit ? scriptFor(kit)?.script?.joints?.asideReturn : null;
    const fs = Array.isArray(raw) ? raw.filter((f) => !/\{said\}/.test(JSON.stringify(f))) : [];
    const j = fs.length ? rotated(jointOf({ ...kit, __joints: { asideReturn: fs } }, "asideReturn", lang, { topic: asideInHerVoice(t0), aside: asideInHerVoice(t0) }), jointCount(ledState, "asideReturn")) : [];
    all.push(...j.filter((x) => !/\{\w+\}/.test(x)));
    const lib = asideReturnLine(t0, { lang, n: jointCount(ledState, "asideReturn") });
    if (lib) all.push(lib);
    const told = toldOf(t0, said);
    const toldWhen = TIME_SAID.test(String(said ?? "")) || childLinesBefore(state).some((x) => TIME_SAID.test(x) && String(t0).toLowerCase().split(/\s+/).some((w) => w.length > 2 && x.includes(w)));
    const toldLike = !!state?.tasteAsked && (state.tasteAsked.turn ?? -1) < (state.turn ?? 0);
    const fresh = (x) => !(toldWhen && ASKS_WHEN_Q.test(String(x ?? ""))) && !(toldLike && ASKS_LIKE_Q.test(String(x ?? "")));
    const back = all.filter(ok);
    if (told) return back.find((x) => !ASKS_TOLD.test(x) && fresh(x)) ?? null;
    return back.find(fresh) ?? (back.length ? back[0] : null);
  }
  const t = String(topic ?? "").trim() || (lang === "english" ? "that" : "woh");
  // (to-brain 051 C6: the return asks nothing the child already told — not when, after an aside that said when ("kal maine cricket khela":
  // director33 c5-t01 steady 40, c5-t03 steering 50); not what they like in it, after they answered her question what they like best
  // (c6-ch07-t01 offtopic 68, after row 37))
  const toldWhen = TIME_SAID.test(String(said ?? "")) || childLinesBefore(state).some((x) => TIME_SAID.test(x) && String(t).toLowerCase().split(/\s+/).some((w) => w.length > 2 && x.includes(w)));
  const toldLike = !!state?.tasteAsked && (state.tasteAsked.turn ?? -1) < (state.turn ?? 0);
  const fresh = (x) => !(toldWhen && ASKS_WHEN_Q.test(String(x ?? ""))) && !(toldLike && ASKS_LIKE_Q.test(String(x ?? "")));
  // (v6.11 G2, main on director19: a form with {said} put the child's own first-person words in her mouth, or lost them and left
  // "Uske baare mein…" pointing at nothing — {said} forms are not said; Learning re-authors the return on {aside} alone, D14)
  // (to-brain 049 B6.3, main's ruling of 2026-11-23: the aside named its thing — "kal maine cricket khela, sixer maara" — so the return does not
  // ask what they like in it or ask them to tell about it: dry steering c5-t01 38. A form that asks something else, else code's told form)
  const told = toldOf(t, said);
  if (told) {
    const raw0 = kit ? scriptFor(kit)?.script?.joints?.asideReturn : null;
    const fs = Array.isArray(raw0) ? raw0.filter((f) => !/\{said\}/.test(JSON.stringify(f))) : [];
    const j0 = fs.length ? rotated(jointOf({ ...kit, __joints: { asideReturn: fs } }, "asideReturn", lang, { topic: asideInHerVoice(t), aside: asideInHerVoice(t) }), jointCount(state, "asideReturn")) : null;
    const ok0 = (j0 ?? []).filter((x) => !/\{\w+\}/.test(x) && !ASKS_TOLD.test(x) && fresh(x));
    if (ok0.length) return ok0[0];
    const lib0 = asideReturnLine(t, { lang, n: jointCount(state, "asideReturn") });
    if (lib0 && !ASKS_TOLD.test(lib0) && fresh(lib0)) return lib0;
    const toldQ = rotated(RETURN_TOLD_Q[lang === "english" ? "english" : "hinglish"], jointCount(state, "asideReturn")).map((f) => f(told));
    return toldQ.find(fresh) ?? toldQ[0];
  }
  // (dc-r8-director20 R1: the return question is Learning's, by the aside's kind — data/lesson-aside-replies.json; the script's own
  // asideReturn joints, then code's, only when the library has none)
  // (dc-r8-director25 L2 item 1: the return question is one of the script's own `joints.asideReturn` forms, rotated by the lesson —
  // director25 heard code's library line, "Cricket mein tumhe kya karna sabse achha lagta hai?", in every topic. The library's line by
  // the aside's kind, then code's, only for a script with none)
  const raw = kit ? scriptFor(kit)?.script?.joints?.asideReturn : null;
  const noSaid = Array.isArray(raw) ? raw.filter((f) => !/\{said\}/.test(JSON.stringify(f))) : [];
  const j = noSaid.length ? rotated(jointOf({ ...kit, __joints: { asideReturn: noSaid } }, "asideReturn", lang, { topic: asideInHerVoice(t), aside: asideInHerVoice(t) }), jointCount(state, "asideReturn")) : null;
  const ok = j?.filter((x) => !/\{\w+\}/.test(x));
  if (ok?.length) return ok.find(fresh) ?? ok[0];
  const lib = asideReturnLine(t, { lang, n: jointCount(state, "asideReturn") });
  if (lib) return lib;
  return rotated(RETURN_Q[lang === "english" ? "english" : "hinglish"], jointCount(state, "asideReturn")).map((f) => f(t))[0];
};
/** v6.7 A3: an aside said again, already on the list: one line, no new promise. */
const ASIDE_AGAIN = {
  hinglish: [(t) => `${capT(t)} wali baat maine likh li hai.`, (t) => `Haan, ${t} — woh mujhe yaad hai.`],
  english: [(t) => `I've noted ${t} down.`, (t) => `Yes, ${t} — I've got that.`],
};
/** to-brain 054 (RULING-A7 item 5, OPEN-after-A item 3; d37 cause D's added item): "Cricket wali baat maine likh li hai" says she wrote down
 *  what she did not — where the script's own park forms hold one that speaks of the side-topic as already kept, not promising it as new
 *  ("Wah, {aside} ki baat sambhaal ke rakhi hai, …"), that form is the said-again line, unless she said it in her last four turns. */
const KEPT_PARK = /(?<![\p{L}])(?:sambhaal\w*\s+(?:ke\s+)?rakh\w*|yaad\s+(?:hai|rakh\w*))(?![\p{L}])/iu;
export const asideAgainLine = (topic, lang = "hinglish", state = null, kit = null) => {
  const t = String(topic ?? "").trim();
  if (kit && t) {
    const said = [...(state?.recent ?? [])].filter((x) => x.who === "teacher").slice(-4).map((x) => String(x.text ?? "").toLowerCase());
    const kept = (jointOf(kit, "asidePark", lang, { topic: asideInHerVoice(t), aside: asideInHerVoice(t) }) ?? [])
      .filter((x) => typeof x === "string" && !/\{\w+\}/.test(x) && KEPT_PARK.test(x) && !said.some((y) => y.includes(x.toLowerCase())));
    if (kept.length) return kept[0];
  }
  return freshForm(ASIDE_AGAIN[lang === "english" ? "english" : "hinglish"], state, t);
};
/** to-brain 054 D3: the child told what they like in it — their line, saying a liking ("batting sabse achhi lagti hai"), answered a question of
 *  hers asking what they like (her turn's last question, ASKS_LIKE_Q). */
export function likeToldBefore(state) {
  const rs = (state?.recent ?? []).slice(0, -1);
  for (let i = 1; i < rs.length; i++) {
    if (rs[i].who === "teacher" || rs[i - 1].who !== "teacher" || !ASKS_LIKE_Q.test(String(rs[i].text ?? ""))) continue;
    const q = String(rs[i - 1].text ?? "").replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s+/).filter((x) => /[?？]\s*$/.test(x)).at(-1) ?? "";
    if (ASKS_LIKE_Q.test(q)) return true;
  }
  return false;
}
/** v6.6 A2: how many times her honest line was said this lesson, plus this one (her recent turns). */
const herLines = (state) => (state?.recent ?? []).filter((t) => t.who === "teacher").map((t) => String(t.text ?? ""));
const honestN = (state) => 1 + [...(state?.recent ?? [])].filter((t) => t.who === "teacher" && /\b(?:main\s+ai|i'?m\s+an?\s+ai|meri\s+(?:apni\s+)?(?:koi\s+)?pasand\s+nahi|no\s+favourites)/i.test(String(t.text ?? ""))).length;
/** v6.5 F1: praise or an aside's topic (never said beside a wrong verdict). */
const PRAISE_OR_ASIDE = /(?<![\p{L}])(?:wah|waah|shabash|zabardast|kamaal|bahut\s+badhiya|great|awesome|cricket|sixer|virat|kohli|match)(?![\p{L}])/iu;
/** v6.5 P3: after a second view's own line, a pointer back to it (never a question: the card comes on its own page next). */
const ALT_POINT = { hinglish: ["Ise dhyan se dekh lo.", "Pehle ise achhe se dekh lo.", "Thoda ise dekho, phir sawaal par aate hain."],
  english: ["Take a good look at this.", "Have a careful look at it first.", "Look at this for a moment; then back to the question."] };
/** v6.4 R3: the acknowledgement when the read of what they said is not confident: neutral, it claims nothing about it. */
const NEUTRAL_ACK = { hinglish: ["Achha.", "Theek hai."], english: ["Okay.", "Alright."] };
/**
 * v6 R3 (director8 c6 stuck T39–T43: "23 m" three times, the same generic hint each time): on an adding card (its key is the
 * sum of every number the card gives) a total that leaves numbers out names exactly the ones left out. null otherwise.
 * Exported for tests.
 */
export function missingPieces(card, said, key) {
  let nums = (String(card ?? "").match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  // (a number that counts the pieces, "6 bhujayein", is not one of them)
  const total = nums.reduce((a, x) => a + x, 0);
  const counter = nums.findIndex((n) => n === nums.length - 1 && Math.abs(total - n - Number(String(key ?? "").match(/\d+(?:\.\d+)?/)?.[0])) < 1e-9);
  if (counter >= 0) nums = nums.filter((_, i) => i !== counter);
  const k = Number(String(key ?? "").match(/\d+(?:\.\d+)?/)?.[0]);
  const got = Number(String(said ?? "").match(/\d+(?:\.\d+)?/)?.[0]);
  if (nums.length < 3 || nums.length > 12 || !Number.isFinite(k) || !Number.isFinite(got) || got >= k) return null;
  if (Math.abs(nums.reduce((a, x) => a + x, 0) - k) > 1e-9) return null;
  // the fewest numbers left out; two different ways to leave them out is not known, so nothing is named
  let best = null, other = false;
  for (let m = 1; m < 1 << nums.length; m++) {
    let sum = 0; const out = [];
    for (let i = 0; i < nums.length; i++) if (m & (1 << i)) sum += nums[i]; else out.push(nums[i]);
    if (!out.length || Math.abs(sum - got) > 1e-9) continue;
    if (!best || out.length < best.length) { best = out; other = false; }
    else if (out.length === best.length && [...out].sort().join() !== [...best].sort().join()) other = true;
  }
  return best && !other ? best : null;
}
const GAVE_LINE = {
  hinglish: [(a, w) => `Pichhle sawaal ka jawab ${a} tha${w ? `, kyunki ${w}` : ""}.`, (a, w) => `Woh wala: jawab ${a}${w ? `; ${w}` : ""}.`, (a, w) => `Pichhla sawaal: ${w ? `${w}, ` : ""}yaani jawab ${a}.`],
  english: [(a, w) => `The last one's answer was ${a}${w ? `, because ${w}` : ""}.`, (a, w) => `That one: the answer is ${a}${w ? `; ${w}` : ""}.`, (a, w) => `The last question: ${w ? `${w}, ` : ""}so the answer is ${a}.`],
};
// (v6.4 L1: every variant says the switch in words; "Hindi mein? Zaroor." read as the bare "Zaroor." main flagged)
// (v6.10 T2, main on director18 c5-t02 steady 38: "Haan, ab se Hindi mein bolti hoon" promised a change the authored Hinglish could not
// keep — the forms say what this turn does, never a promise for every turn after)
const HINDI_SAME = "Achha, isi ko Hindi ke shabdon mein phir se kehti hoon.";
const LANG_ACK = { hindi: ["Theek hai, Hindi mein.", "Achha, Hindi mein dekhte hain.", "Haan, Hindi mein suno."], english: ["Okay, in English now.", "Sure, in English.", "English it is."] };
// v6.3 R2 (main, director11: "cricket: iski baat …" is the raw template, said lower-case): the topic leads a whole sentence
const capT = (t) => { const x = String(t ?? "").trim(); return x.charAt(0).toUpperCase() + x.slice(1); };
const PARK_ACK = { hinglish: [(t) => `${capT(t)} ki baat hum is sawaal ke baad karenge.`, (t) => `${capT(t)} yaad rahega; yeh sawaal khatam karke uspar aate hain.`, (t) => `${capT(t)} ke baare mein is sawaal ke baad baat karenge, pakka.`],
  english: [(t) => `We'll talk about ${t} after this question.`, (t) => `I'll remember ${t}; we'll come back to it once this question is done.`, (t) => `${capT(t)}: yes, right after this question.`] };
// (v6.9 T1, main on director17 steady 36 in three topics: "is sawaal ke baad" said with no question open — the card answered, its why
// pending): with no open card the promise names no question
// v6.10 P6: no second view could be drawn for this board (three forms; never "yahi numbers", never a view described)
// v6.10 T2: the child says they answered already — ask once more, in one short line (no key, no re-teach)
const ASK_AGAIN = { hinglish: ["Ek baar phir bata do, tumhara jawab kya hai?", "Mujhse chhoot gaya, ek baar aur bolo na, jawab kya hai?", "Phir se bolo, tumhara jawab kya tha?"],
  english: ["Tell me once more, what's your answer?", "I missed it, say your answer again?", "One more time, what was your answer?"] };
// (Brain 044 Small: the short ask after a second miss in a row — the question was said in her last turn; no referent, no number)
/** d31 046 follow-up rule 2: the child's own words asking to hear the question (the early pass's askedForIt reads the same). */
const HEAR_Q = /(?<![\p{L}])(?:phir\s+se|fir\s+se|dobara|repeat|kya\s+bola|kya\s+kaha|sawaal\s+kya|kaunsa\s+sawaal|which|again)(?![\p{L}])/iu;
const MISS_AGAIN_ASK = { hinglish: ["Ab phir se socho, jawab kya hoga?", "Toh ab batao, kya aayega?", "Ab ek baar aur try karo: kya jawab hai?"],
  english: ["Think again, what's the answer?", "So now, what do you get?", "Try once more: what's the answer?"] };
const NO_PICTURE = { hinglish: ["Iski doosri tasveer abhi nahi ban rahi, toh board wali tasveer hi dekhte hain.", "Is par doosri tasveer nahi ban paa rahi; jo board par hai, usi ko dekho.", "Iska alag chitra abhi nahi hai, isliye board wala hi lete hain."],
  english: ["I can't draw a second picture for this one, so let's use the one on the board.", "There isn't another picture for this one; look at the board again.", "No second picture for this one, so we'll stay with the board."] };
const PARK_LATER = { hinglish: [(t) => `${capT(t)} ki baat hum thodi der mein karenge.`, (t) => `${capT(t)} yaad rahega; thodi der mein uspar aate hain.`, (t) => `${capT(t)} ke baare mein baad mein baat karenge, pakka.`],
  english: [(t) => `We'll talk about ${t} in a little while.`, (t) => `I'll remember ${t}; we'll come back to it soon.`, (t) => `${capT(t)}: yes, a little later.`] };
/** The park forms for this turn: "after this question" only while a card is open (asked, not yet answered or let go). */
export const parkAckOf = (state, lang = "hinglish", kit = null) => {
  // (v6.10, with Learning D13: a script's own `joints.asidePark` forms, `{topic}` filled; code's forms only when it has none)
  const j = kit ? rotated(jointOf(kit, "asidePark", lang), jointCount(state, "asidePark")) : null;
  if (j?.length) return j.map((x) => (t) => x.replace(/\{(?:topic|aside)\}/g, String(t ?? "").trim()).replace(/^\p{Ll}/u, (c) => c.toUpperCase()));
  const id = state?.activeItemId;
  // (v6.10 T2, main on director18 c4 stuck 34, offtopic 20, c5-t02 steering 24, c6 offtopic 32: a card is OPEN only when the child has
  // already heard it — a card posed in this same turn is not "is sawaal", the child has no question in front of them yet)
  const card = String(state?.lastUi?.ask?.text ?? "").replace(/\s+/g, " ").trim().toLowerCase().slice(0, 30);
  const lastT = [...(state?.recent ?? [])].reverse().find((t) => t.who === "teacher");
  const heard = !!card && String(lastT?.text ?? "").replace(/\s+/g, " ").toLowerCase().includes(card);
  const open = !!id && heard && state?.pendingWhy !== id && !(state?.itemsDone ?? []).includes(id) && !(state?.skipped ?? []).includes(id);
  return (open || responseShape("aside", "no_card") !== "park_later" ? PARK_ACK : PARK_LATER)[lang === "english" ? "english" : "hinglish"];
};
/** v6.4 H2″: the instruction for an aside's return — ONE line answering what they said. */
export function returnNoteOf(said, topic, lang = "hinglish", alone = false) {
  const en = lang === "english";
  return `${alone ? "You are a warm teacher of a child, mid-lesson. " : ""}Earlier the child said: "${String(said).slice(0, 80)}". ${alone ? "Write" : "Start your turn with"} ONE short sentence (at most 20 words, ${en ? "in English" : "in simple Hinglish, Roman script"}) that answers that — reply to what they said or asked about ${topic}, using one of their own words. No numbers, no maths, no promise to talk later, no question back.${alone ? " Only that sentence." : ""}`;
}
const RET_STOP = new Set(["maine", "mujhe", "mera", "meri", "mere", "aapko", "aapka", "tumhe", "hai", "hain", "tha", "thi", "kal", "aaj", "bahut", "kiya", "khela", "aur", "kya", "with", "that", "this", "have"]);
/** v6.4 H2″: an aside's return line: 4-20 words, one content word of theirs, no digits or lesson words, no promise, no template. */
/** Brain 047 R2 (dc-r8-director31 item 3): the short ask ("Ab phir se socho, jawab kya hoga?") asks for the answer to the question in front of
 *  the child — said only straight after the card's own hint or easier wording (`ask.simpler` of an explain card; the `simpler` of a check, a
 *  follow-up card, the your-step or an asked step — never a remediation's, a point's or a problem's other wording), never after a picture's
 *  caption, "Haan, pehle tum try karo." or a bridge, and never on a card whose question asks for an imagined change (`askWhole`). Decided by
 *  the kind of help, not by comparing figures (046's figureOther goes). Her turn before ending on the card's question is the caller's test. */
const OWN_SIMPLER = /(?:\.then|\.checks\[\d+\]|\.yourStep|\.steps\[\d+\])\.simpler$/;
export function ownHelpRung(help) {
  return !!help?.rung && (help.rung === "ask.simpler" || (help.rung === "simpler" && OWN_SIMPLER.test(String(help.rungPath ?? ""))));
}
function shortAskOk(state, kit, item) {
  const lm = state?.lastMove ?? {};
  if (lm.request === "visual" || lm.visual || lm.request === "selftry" || lm.bridgeSaid) return false;
  if (!ownHelpRung(lm.help)) return false;
  return !(item && rawCardOf(kit, item)?.askWhole);
}
export function returnLineOk(x, said, topic) {
  const t = String(x ?? "").trim();
  if (!t || /\d/.test(t) || /[?？]/.test(t)) return false;
  const n = t.split(/\s+/).filter(Boolean).length;
  if (n < 4 || n > 20) return false;
  if (/sunke bahut achha laga|tumne bataya tha|tumne mujhse .* poocha tha/i.test(t)) return false;
  // (v6.5 F2: never a taste or experience of hers)
  if (TASTE_CLAIM.test(t) || DENIES_AI.test(t)) return false;
  // (the old code return's "Aur X ki baat: <a fact>" frame is a fixed template too)
  if (/^(?:aur|and about)\s+\p{L}+\s+(?:ki baat\s*)?:/iu.test(t)) return false;
  // (v6 R4 still holds: never an analogy to the lesson, never words put in their mouth)
  if (/(?<![\p{L}])(?:jaisa|jaise|jaisi|ki\s+tarah|socho|like\s+(?:a|the)|just\s+like)(?![\p{L}])/iu.test(t)) return false;
  if (/(?<![\p{L}])(?:tumne|aapne|you)\s+(?:kaha|bataya|bola|said|told)|tumhe\s+\S+(?:\s+\S+)?\s+pasand|you\s+like/iu.test(t)) return false;
  if (/(?<![\p{L}])(?:baad\s+mein|lesson\s+ke\s+baad|phir\s+baat|thodi\s+der|later|after\s+the\s+lesson|wapas\s+aa\w*|laut\w*)(?![\p{L}])/iu.test(t)) return false;
  if (LESSON_SAID.test(t) || RULE_SAID.test(t)) return false;
  const theirs = (String(said ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? []).filter((w) => !RET_STOP.has(w));
  const topicW = String(topic ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? [];
  // v6.6 A2 (main, director14: "Wah, tumne cricket mein zabardast sixer maara!" ×4): a return answers what they said, never says it
  // back — praise of it, or two of their own words besides the topic, is an echo
  if (/^(?:wah|waah|shabash|zabardast|kya\s+baat|wow|great)\b/iu.test(t)) return false;
  if (theirs.filter((w) => !topicW.includes(w) && new RegExp(`(?<![\\p{L}])${w}`, "iu").test(t)).length >= 2) return false;
  const all = [...new Set([...theirs, ...topicW])];
  return all.some((w) => new RegExp(`(?<![\\p{L}])${w}`, "iu").test(t));
}
/** dc-r8-director20 W1: whether a sentence of the turn is one a person wrote (the move's point, simpler, rendered steps, say-first lines,
 *  key, close and why, bridge, card) — code never swaps a word inside one. */
function authoredSentence(state, card, kit = null) {
  // (P1, dc-r8-director20: the script's joints are authored too — the twin pass made "sankhya rekha wala kaam" in a park "sankhya line
  // wala kaam"; a sentence of a joint form, its slots filled with anything, is the joint's)
  const jointRes = Object.values(kit ? scriptFor(kit)?.script?.joints ?? {} : {}).flat()
    .flatMap((f) => [typeof f === "string" ? f : f?.hi, f?.en]).filter((x) => typeof x === "string")
    .flatMap((f) => f.split(/(?<=[.!?।])\s+/)).map((x) => x.replace(/\s+/g, " ").trim().toLowerCase().replace(/[.!?।:]+$/, "")).filter((x) => x.replace(/\{\w+\}/g, "").length > 8)
    .map((x) => new RegExp(`^${x.split(/\{\w+\}/).map((y) => y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".{1,40}?")}$`, "u"));
  const lm = state?.lastMove ?? {};
  const txt = (x) => (typeof x === "string" ? x : x && typeof x === "object" ? [x.hi, x.en].filter(Boolean).join(" \n ") : "");
  const all = [lm.point, lm.simpler, lm.cardPoint, ...(lm.rendered ?? []), ...(lm.sayFirst ?? []), lm.gave?.answer, lm.gave?.why, lm.closed?.answer, lm.closed?.why,
    lm.workedDone?.answer, lm.workedDone?.why, lm.bridgeSaid, card].map(txt).filter(Boolean).map((x) => x.replace(/\s+/g, " ").toLowerCase()).join(" \n ");
  // (main's order 1: a sentence whose head is a frame of code's, "Phir se dekho: …", "Haan, pehle tum try karo — …", is authored when what
  // follows the frame is — the Hindi word pass swapped "line" inside a re-posed card)
  const unframed = (k) => k.replace(/^[^:—]{0,40}(?::|—)\s*/, "");
  return (x) => { const k = String(x ?? "").replace(/\s+/g, " ").trim().toLowerCase().replace(/[.!?।:]+$/, ""); const u = unframed(k);
    return (k.length > 8 && all.includes(k)) || (u !== k && u.length > 8 && all.includes(u)) || jointRes.some((re) => re.test(k)); };
}
/** dc-r8-director20 W1, main on integration 51 (c5-t01 steady 96: the key's why "toh line par uski sirf ek jagah hai … wahi ek mark" said as
 *  "toh rekha par … wahi ek nishaan" after "Bilkul sahi, kyunki" — the sentence test missed a why with code's frame in front): where in a
 *  line the authored text is. Every authored field — the move's point, simpler, card point, rendered steps, say-first lines (greetSimpler,
 *  the bridge, the held body), the key and its why (gave, closed, workedDone), the return line, the card, the script's joints, and
 *  Learning's aside reply and return forms — is found in the line case-blind, whole or sentence by sentence, wherever it stands; code's
 *  word passes (Hindi words, twins) touch only what lies outside these spans. Returns (text) => [[from, to], …], merged. */
export function authoredSpans(state, card, kit = null) {
  const lm = state?.lastMove ?? {};
  const txt = (x) => (typeof x === "string" ? [x] : x && typeof x === "object" ? [x.hi, x.en].filter((y) => typeof y === "string") : []);
  const fields = [lm.point, lm.simpler, lm.cardPoint, ...(lm.rendered ?? []), ...(lm.sayFirst ?? []), lm.gave?.answer, lm.gave?.why, lm.closed?.answer,
    lm.closed?.why, lm.workedDone?.answer, lm.workedDone?.why, lm.bridgeSaid, lm.returned?.line, card].flatMap(txt);
  const clean = (x) => String(x).replace(/\s+/g, " ").trim().replace(/[.!?।:;,]+$/, "").trim();
  const pieces = [...new Set(fields.flatMap((f) => [f, ...f.split(/(?<=[.!?।])\s+/), ...f.split(/(?<=[.!?।:;])\s+/)]).map(clean).filter((x) => x.length > 8))]
    .sort((a, b) => b.length - a.length);
  const esc = (y) => y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const slotRe = (f) => { const parts = clean(f).split(/\{\w+\}/); return parts.join("").replace(/\s+/g, "").length > 8 ? new RegExp(parts.map((y) => esc(y).replace(/\s+/g, "\\s+")).join(".{1,40}?"), "giu") : null; };
  // (every spoken string of the script is authored — the why of the beat just closed (lastMove.closeBeat), a joint, a hook — found
  // wherever it is said; a slot ("{friend}") matches what filled it)
  const script = kit ? scriptFor(kit)?.script ?? null : null;
  const fromScript = script ? scriptStrings(script) : { plain: [], slotted: [] };
  const allPieces = [...new Set([...pieces, ...fromScript.plain])].sort((a, b) => b.length - a.length);
  pieces.splice(0, pieces.length, ...allPieces);
  const forms = asideReplyForms();
  const lib = [...forms.plain, ...forms.sad, ...asideReturnForms()];
  const res = [...fromScript.slotted, ...lib].map(slotRe).filter(Boolean);
  const wordRes = forms.word.map((re) => new RegExp(re.source.replace(/^\^/, "").replace(/\$$/, "").replace(/\\ /g, "\\s+"), "giu"));
  return (text) => {
    const t = String(text ?? ""); const low = t.toLowerCase(); const spans = [];
    for (const p of pieces) { const k = p.toLowerCase(); let i = low.indexOf(k); while (i >= 0) { spans.push([i, i + k.length]); i = low.indexOf(k, i + k.length); } }
    for (const re of [...res, ...wordRes]) { re.lastIndex = 0; let m; while ((m = re.exec(t))) { if (!m[0].length) { re.lastIndex++; continue; } spans.push([m.index, m.index + m[0].length]); } }
    spans.sort((a, b) => a[0] - b[0]);
    const out = [];
    for (const s of spans) { const l = out.at(-1); if (l && s[0] <= l[1]) l[1] = Math.max(l[1], s[1]); else out.push([...s]); }
    return out;
  };
}
const SCRIPT_STRINGS = new WeakMap();
/** Every spoken string of a lesson script (its hi and en forms, whole and sentence by sentence; ids, templates, keys' accept lists and
 *  notes left out), split into those with a slot and those without. Cached per script. */
function scriptStrings(script) {
  if (SCRIPT_STRINGS.has(script)) return SCRIPT_STRINGS.get(script);
  const SKIP = new Set(["id", "itemId", "skillId", "beatId", "template", "params", "board", "answerBoard", "accept", "targets", "wrongIfMis", "key", "topicId", "scriptId", "ladder", "notes", "source", "version", "recordedRun", "match"]);
  const out = new Set();
  const walk = (o) => { if (typeof o === "string") { out.add(o); return; } if (Array.isArray(o)) { o.forEach(walk); return; } if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) if (!SKIP.has(k)) walk(v); };
  walk(script);
  const clean = (x) => String(x).replace(/\s+/g, " ").trim().replace(/[.!?।:;,]+$/, "").trim();
  const all = [...out].filter((x) => /\p{L}{2,}/u.test(x) && x.trim().split(/\s+/).length >= 3)
    .flatMap((f) => [f, ...f.split(/(?<=[.!?।])\s+/), ...f.split(/(?<=[.!?।:;])\s+/)]).map(clean).filter((x) => x.length > 8 && x.split(" ").length >= 3);
  const r = { plain: [...new Set(all.filter((x) => !/\{\w+\}/.test(x)))], slotted: [...new Set(all.filter((x) => /\{\w+\}/.test(x)))] };
  SCRIPT_STRINGS.set(script, r);
  return r;
}
/** The script's own card object behind a kit item (an explain ask, a check, a remediation's then-card, the worked example's own step), or null. */
export function rawCardOf(kit, item) {
  const sk = item?.skillId ? (scriptFor(kit)?.script?.skills ?? []).find((x) => x.skillId === item.skillId) : null;
  if (!sk) return null;
  if (item.scriptAsk) return item.scriptAsk.beatId === "worked" ? sk.workedExample?.yourStep ?? null : sk.explain?.find((b) => b.id === item.scriptAsk.beatId)?.ask ?? null;
  if (item.scriptCheck) return sk.checks?.find((c) => c.id === item.scriptCheck.checkId) ?? null;
  if (item.scriptThen) return sk.remediation?.find((r) => r.targets === item.scriptThen.targets)?.then ?? null;
  return null;
}
const OWN_TERMS = new WeakMap();
/** Studio's patch 025: for each of the script's `terms`, the form its Hinglish lines use more often (its hi or its en, each alternative of
 *  "a / b"); a term never said, or said both ways as often, is left out. Cached per script. */
export function scriptOwnTerms(kit) {
  const script = kit ? scriptFor(kit)?.script ?? null : null;
  if (!script || !Array.isArray(script.terms)) return [];
  if (OWN_TERMS.has(script)) return OWN_TERMS.get(script);
  const his = [];
  const walk = (o, k) => { if (typeof o === "string") { if (k === "hi") his.push(o.toLowerCase()); return; } if (Array.isArray(o)) return o.forEach((x) => walk(x, k)); if (o && typeof o === "object") for (const [kk, v] of Object.entries(o)) if (kk !== "terms") walk(v, kk); };
  walk(script, null);
  const text = ` ${his.join(" \n ")} `;
  const count = (w) => (text.match(new RegExp(`(?<![\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}])`, "giu")) ?? []).length;
  const out = [];
  for (const t of script.terms) {
    const forms = (x) => String(x ?? "").split("/").map((y) => y.replace(/\(.*?\)/g, "").trim().toLowerCase()).filter(Boolean);
    const hi = forms(t?.hi), en = forms(t?.en);
    const nh = hi.reduce((a, w) => a + count(w), 0), ne = en.reduce((a, w) => a + count(w), 0);
    if (nh === ne) continue;
    out.push(...(nh > ne ? hi : en));
  }
  OWN_TERMS.set(script, out);
  return out;
}
/** A word pass over a line that leaves every authored span byte for byte: `fn` runs on each stretch between them. */
export function outsideAuthored(text, spans, fn) {
  const t = String(text ?? ""); let at = 0; let out = "";
  for (const [a, b] of spans) { if (a > at) out += fn(t.slice(at, a)); out += t.slice(a, b); at = b; }
  return out + (at < t.length ? fn(t.slice(at)) : "");
}
/** v6.11 J2: the instruction for her one sentence after the child answered her return question. */
/** v6.11 J2 (main on the J2 replay, 12 of 60 drafts passed and 41 of 48 refusals were the child's sentence said back): the model is
 *  never shown what the child said, only one or two of their content words, chosen here — the last noun-like word first (not a stop
 *  word, a verb form, a lesson word or a number). [] when there is none; the aside's own topic is the fallback word. */
const J2_WORD_STOP = new Set(["mujhe", "pasand", "pasandida", "favourite", "favorite", "maine", "mera", "meri", "mere", "aapko", "aapka", "tumhe", "sabse", "bahut", "achha", "achhi", "achhe", "accha",
  "acchi", "lagta", "lagti", "lagte", "seedha", "bahar", "andar", "jaati", "jaata", "jaate", "maarta", "maarti", "karta", "karti", "karte", "kyunki",
  "woh", "wala", "wali", "wale", "jab", "phir", "bhi", "aur", "kuch", "sach", "really", "very", "like", "when", "that", "this", "what", "with", "have",
  // (d37 close item 8: the auxiliaries and other function words — never the reply's {word}: asideReplies.js FUNCTION_WORDS)
  ...FUNCTION_WORDS]);
/** dc-r8-director24 A3: her reply to an aside said again after its return — the aside kind's reply form with a noun of the child's line
 *  (a past verb — "maara", "khela", "dekha" — is no noun), rotated by how many asides she has answered; null when no word of theirs fits. */
const VERBISH = /(?:aara|ela|ala|ila|kha|aya|iya|aaya|gaye|gayi)$/;
/** Every sentence she has said in this lesson (the said set, and her recent turns). */
/** to-brain 052 B5: her turns' texts, oldest first. */
const herTurnsOf = (state) => (state?.recent ?? []).filter((t) => t.who === "teacher").map((t) => String(t.text ?? ""));
const saidLinesOf = (state) => [...(state?.said ?? []), ...(state?.recent ?? []).filter((t) => t.who === "teacher").flatMap((t) => helpSentences(t.text ?? ""))];
export function againInHerWords(said, topic, lang = "hinglish", state = null) {
  const words = j2WordsOf(said, topic).filter((w) => !VERBISH.test(w));
  if (!words.length) return null;
  const n = (state?.recent ?? []).filter((t) => t.who === "teacher").length;
  // (dc-r8-director26 A4: what they said said back in a phrase form — its last clause, "sixer maara": "Achha, pichhli baar sixer maara." —
  // before the word form; the judges heard "Oh, chauka. Achha." as no reply)
  const clause = String(said ?? "").split(/[,;]/).map((x) => x.trim()).filter(Boolean).at(-1) ?? "";
  // (dc-r8-director27 P6.3: a reply she has said in this lesson is not said again — the next form)
  const avoid = saidLinesOf(state);
  // (to-brain 052 B5: her turns, for the frame her last aside reply was said in)
  const recent = herTurnsOf(state);
  // (to-brain 049 B6.3, main's ruling of 2026-11-23: "Haan, sixer maara, yeh tumne bataya tha." only of what the child told before — dry c4
  // offtopic 56, c5-t01 and c6 offtopic 40 said it of words heard first on the child's turn just before: an again form whose phrase is in
  // none of their earlier lines is not said; the phrase form takes its place)
  const before = childLinesBefore(state, said);
  // (to-brain 052 B5: by the form's type, not its wording — every againReplies form says "you told me this before", Learning 022 wrote
  // three: an again form is said only of a phrase in one of the child's earlier lines)
  const toldOk = (r) => r?.form !== "again" || (!!r.phrase && before.some((x) => x.includes(String(r.phrase).toLowerCase().trim())));
  // (an aside said again: Learning 016's againReplies first, with the child's own words — never the bare word form)
  const a = asideReplyLine({ said, topic, lang, n, words, avoid, recent, again: true });
  if (a?.form === "again" && a.line && toldOk(a)) return a.line;
  const p = clause ? asideReplyLine({ said: clause, topic, lang, n, words, avoid, recent }) : null;
  if (["phrase", "again"].includes(p?.form) && p.line && toldOk(p)) return p.line;
  const r = asideReplyLine({ said, topic, lang, n, words, avoid, recent });
  if (r?.form === "again" && r.line && toldOk(r)) return r.line;
  return r?.form === "word" && r.line && toldOk(r) ? r.line : null;
}
/** v6.11 J2 / dc-r8-director20 R1: Learning's reply to the child's answer to her return (`rr0`: { said, topic }), chosen by the aside's kind,
 *  rotated by her turns. */
function returnReplyPick(state, rr0, lang) {
  const rot = [...(state.recent ?? [])].filter((t) => t.who === "teacher").length + (state.seed ?? 0);
  const asked = [...(state.recent ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "";
  // (dc-r8-director27 P6.3: the child's answer is a line they already said in this lesson — the same aside again — Learning 016's againReplies)
  const kidSaid = (state.recent ?? []).filter((t) => t.who === "child").slice(0, -1).map((t) => String(t.text ?? "").replace(/\s+/g, " ").trim().toLowerCase());
  const againNow = kidSaid.includes(String(rr0.said ?? "").replace(/\s+/g, " ").trim().toLowerCase());
  return asideReplyLine({ said: rr0.said, topic: rr0.topic, lang, n: rot, words: j2WordsOf(rr0.said, rr0.topic), asked, avoid: saidLinesOf(state), recent: herTurnsOf(state), again: againNow, ...(tasteWhenAsked(asked) ? { slotless: true } : {}) });
}
/** d37 RULING-G item 5 (the reply reads it from her last turn, an AI exchange served as a return too): her AI line's question was its "kab" form (TASTE_QS's third, chosen by honestTasteLine): the line's last question. */
const TASTE_WHEN = Object.values(TASTE_QS).map((qs) => new RegExp(`^${qs[2]("\u0000").replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace("\u0000", ".{1,60}?")}$`, "iu"));
export const tasteWhenAsked = (line) => { const q = String(line ?? "").replace(/\s+/g, " ").trim().split(/(?<=[.!?\u0964])\s+/).at(-1) ?? ""; return TASTE_WHEN.some((re) => re.test(q)); };
export function j2WordsOf(said, topic = null) {
  const ws = (String(said ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? [])
    .filter((w) => !J2_WORD_STOP.has(w) && !RET_STOP.has(w) && !LESSON_SAID.test(w) && !/(?:ta|ti|te|na|ni|ne|ya|yi|ye|kar|kara)$/.test(w));
  const out = [...new Set(ws.reverse())].slice(0, 2);
  const t = String(topic ?? "").toLowerCase().match(/\p{L}{3,}/u)?.[0];
  return out.length ? out : t ? [t] : [];
}
// (dc-r8-director20 R1: her reply after the child answers her return question is authored — brain/asideReplies.js selects it from
// data/lesson-aside-replies.json — so the model's sentence, its note and its predicate (replyToReturnOk / Why / NoteOf) are gone)
/** v6.3 R2: her own promise to come back, with no topic named (said once: code's park already promises). */
const PROMISE_SAID = /(?<![\p{L}])(?:wapas\s+aa\w*|laut\w*|baat\s+kar(?:enge|ungi|unga)|uspar\s+aa\w*|baad\s+mein\s+(?:aa|baat)\w*|come\s+back|talk\s+about\s+it)(?![\p{L}])/iu;
/** v6.3 R7: a sentence that talks about the lesson's own things (parts, fractions, sides, the line), not a framing line. */
const LESSON_SAID = /(?<![\p{L}])(?:fraction\w*|bhinn\w*|tukd\w*|hiss\w*|barabar|equal|parts?|pieces?|line|rekha|gap\w*|mark\w*|nishaan\w*|bhuja\w*|sides?|parimap|perimeter|denominator|numerator|ansh|har|upar|neeche|total|kul|jod\w*|guna\w*|khaya|khaye|khayi)(?![\p{L}])/iu;
/** v6.1 R7: a sentence that states a rule or a reason (a teaching claim), not a framing line. */
export const RULE_SAID = /(?<![\p{L}])(?:kyunki|kyonki|isliye|matlab|yaani|hamesha|because|means|therefore|always)(?![\p{L}])|(?<![\p{L}])(?:hota|hoti|hote|aata|aati|aate|banta|banti|bante|guzarta|guzarti|guzarte|milta|milti|milte)\s+(?:hai|hain)(?![\p{L}])/iu;
export const ENFORCED = new Set(["leak", "praise", "deny", "claim", "corrects", "math", "invented", "screen", "parts", "affirms", "negates", "notheard",
  "gameclaim", "cantshow", "level", "answerinq", "underived", "ignored", "readscard", "units", "ratefrac"]);
// (samecard is not enforced: its repair is a fixed lead before the card, which still has the card in it)
// an English card in a Hindi / Hinglish lesson: asked about without reading it and without sending their eyes to a screen
const ENGLISH_CARD_LINE = { tum: "Is sawaal ka jawab socho aur batao.", aap: "Is sawaal ka jawab sochiye aur bataiye." };
const SOFT_FIX = new Set(["long", "twoq", "wrap", "script", "register", "stage", "cantshow", "uiword", "notheard", "bracket", "negates", "gameclaim", "affirms"]);
// round 3 fix (experience B10 / B2): her words never name a screen part by its internal name. The review heard "Chips mein
// chuno: keep going, short break, ya stop for today" (c4-10) and "bar1 ke 4 parts", "bar2 ko … kijiye" over strips labelled
// A and B (3 times): the child sees buttons and strips A / B, never "chips" or "bar1". PURE.
// Precision (2026-10-10 scan): only a CHOOSING verb makes "chips" the buttons ("chips mein chuno", "chips par tap karo", "tap one
// of the chips"); food chips in a lesson ("chips mein namak aur tel", "a potato chip on a piece of paper") are not. A strip's
// internal name is "bar1" / "bar2" (or "bar 1 / 2" with a case marker after it); a bar graph's "bar 4 squares" is not.
const CHOOSE = String.raw`(?:chuno|chuniye|chun\s+lo|choose|pick|tap|dabao|dabaiye|daba\s+do|select|click)`;
const CHIPS_UI = String.raw`chips?\s+(?:mein|me|par|pe|se|on|in|from)\s+(?:se\s+|ek\s+|one\s+)?(?:\S+\s+){0,2}?${CHOOSE}|chips\s+${CHOOSE}|${CHOOSE}\s+(?:on\s+)?(?:one\s+of\s+)?(?:a\s+|the\s+|ek\s+)?chips?`;
const BAR_UI = String.raw`bar[1-9](?![\p{L}\p{N}])|bar\s[12]\s+(?:ke|ko|mein|me|ka|ki|par|aur|and|is|has)(?![\p{L}])`;
/** A sentence that points at what is on the screen ("Screen par…", "dekho", "look at", "this roti", "yeh board"). */
const SCREEN_SENTENCE = /(?<![\p{L}])(?:screen|board|tray|dekho|dekhiye|dekhein|dekh\s+rahe|look|see\s+(?:the|this|how)|here|yahan|yahaan|is\s+(?:roti|picture|tasveer|board|shape|strip|bar)|yeh\s+(?:roti|picture|tasveer|board|shape|strip|bar)|this\s+(?:roti|picture|board|shape|strip|bar))(?![\p{L}])/iu;
const UI_WORD = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:${CHIPS_UI}|${BAR_UI})`, "iu");
export const namesUiPart = (t) => UI_WORD.test(String(t ?? ""));
/** The code repair: "chips mein chuno / tap the chips" → the screen; "bar1 / bar2" → A / B (the strips' own labels). */
export function plainUiWords(t, lang = "hinglish") {
  const scr = lang === "english" ? "on the screen" : "screen par";
  return String(t ?? "")
    .replace(new RegExp(String.raw`(?<![\p{L}\p{N}])bar\s?([12])(?=\s+(?:ke|ko|mein|me|ka|ki|par|aur|and|is|has)(?![\p{L}]))|(?<![\p{L}\p{N}])bar([1-9])(?![\p{L}\p{N}])`, "giu"), (_, a, b) => "ABCDEFGHI"[Number(a ?? b) - 1] ?? (a ?? b))
    .replace(new RegExp(String.raw`(?<![\p{L}\p{N}])chips?\s+(?:mein|me|par|pe|se|on|in|from)(?=\s+(?:se\s+|ek\s+|one\s+)?(?:\S+\s+){0,2}?${CHOOSE})`, "giu"), scr)
    .replace(new RegExp(String.raw`(?<![\p{L}\p{N}])chips(?=\s+${CHOOSE})`, "giu"), scr)
    .replace(new RegExp(String.raw`(?<=${CHOOSE}\s+)(?:on\s+)?(?:one\s+of\s+)?(?:a\s+|the\s+|ek\s+)?chips?(?![\p{L}])`, "giu"), lang === "english" ? "a button on the screen" : "screen par ek button")
    .replace(/\s{2,}/g, " ").trim();
}
/** Text-mode hard ceiling for the reply guard (the compiled rule asks for TURN_WORDS). */
export const REPLY_MAX_WORDS = { "6-9": 30, "10-15": 40 };

export const words = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;

/**
 * The call-site recipe for floorViolations (context/inbox/merged/harvest-ports.json; decision never-rules-floor-violations
 * revised): the posed item's verified content — its prompt in each language, the answer, the acceptable answers, the
 * hints and the diagnostic options — is passed as `content`, which safety.js removes only as whole long segments that
 * carry a hit of their own (0/26,576 posed kit questions flagged with it). Exported for the eval.
 */
export function floorContentOf(item) {
  if (!item) return [];
  const s = (x) => (typeof x === "string" && x.trim() ? [x] : []);
  return [...s(item.prompt_en), ...s(item.prompt_hi), ...s(item.answer), ...(item.acceptable ?? []).flatMap(s), ...(item.hints ?? []).flatMap(s),
    ...(item.options ?? []).flatMap((o) => s(o?.text))];
}

/** A child's words on their way to a model: direct identifiers masked (scrubPii; decision scrub-pii-cued). */
export const scrubbed = (t) => scrubPii(t).text;

// round 7 (main's hybrid-pilot judgement #4): "tumhara answer mujhe clearly sunai nahi diya" said to a heard "8"
const NOT_HEARD = /\b(?:(?:clearly|theek\s+se|sahi\s+se|thik\s+se)\s+)?(?:sunai\s+nahi\s+(?:diya|di|de\s+raha|aaya)|nahi\s+sun(?:a|i|\s+paayi|\s+paaya|\s+payi)|awaaz\s+nahi\s+aayi|(?:i\s+)?(?:couldn'?t|could\s+not|didn'?t|did\s+not)\s+(?:hear|catch)\s+(?:you|that|it|your)|(?:couldn'?t|could\s+not)\s+make\s+(?:it|that)\s+out)\b|सुनाई\s+नहीं/i;
/** Does her line claim she did not hear them? */
export const claimsNotHeard = (t) => NOT_HEARD.test(String(t ?? ""));
/** Her line with every sentence that claims she did not hear them dropped (whole sentences, never letters). */
// round 7 (main's hybrid-pilot judgement #6): "Rectangle ki sides kaise jodogi?" (her own how-question, no key) then "4" got
// "4 nahi—": a verdict on an answer nothing graded. Their short answer negated in her line is caught on an ungraded turn.
const escRe = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const negationOf = (said) => new RegExp(`(?<![\\p{L}\\p{N}])${escRe(said)}\\s+(?:nahi|nahin|nhi|not|galat|wrong)(?![\\p{L}])\\s*[—–,.:;-]?\\s*`, "iu");
/** Does her line negate the child's short answer ("4 nahi")? */
export function negatesAnswer(text, childText) {
  const said = String(childText ?? "").replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
  if (!said || said.split(" ").length > 3) return false;
  return negationOf(said).test(String(text ?? ""));
}
// dc-r7-script-walk-v2 R4: her words match the screen. The shape on the board (Studio's slot artifact.screen, else the script
// beat's board ref) and the numbers it shows; a sentence that names another shape, or points at the screen with a number the
// board does not show, is dropped (director4 c6: "rectangle" over a triangle in 6 of 8; c5 "screen par 2/5" over nothing).
const SHAPES = [["rectangle", /(?<![\p{L}])(?:rectangle|rectangular|aayat\w*)(?![\p{L}])/iu], ["square", /(?<![\p{L}])(?:square|varg)(?![\p{L}])/iu],
  ["triangle", /(?<![\p{L}])(?:triangle|tribhuj)(?![\p{L}])/iu], ["pentagon", /(?<![\p{L}])(?:pentagon|panchbhuj)(?![\p{L}])/iu],
  ["hexagon", /(?<![\p{L}])(?:hexagon|shatbhuj)(?![\p{L}])/iu], ["circle", /(?<![\p{L}])(?:circle|vritt|gola)(?![\p{L}])/iu]];
const SHAPE_ALIAS = { rect: "rectangle", rectangle: "rectangle", square: "square", triangle: "triangle", pentagon: "pentagon", hexagon: "hexagon", circle: "circle" };
/** What the screen shows this turn: { shape, numbers } (null fields unknown). */
export function screenFacts(ui, lastMove) {
  const sc = ui?.studioSlot?.artifact?.screen ?? null;
  const ref = lastMove?.scriptBeat?.board ?? null;
  const params = ref && typeof ref === "object" ? (ref.params && typeof ref.params === "object" ? ref.params : ref) : {};
  const shape = SHAPE_ALIAS[String(sc?.shape ?? params.shape ?? "").toLowerCase()] ?? null;
  const numbers = Array.isArray(sc?.numbers) ? sc.numbers.map(String) : null;
  // SC1 (Studio's counted facts, shared/studio.ts ScreenCounts): what the template counted as it drew; absent → no count check
  const counts = sc?.counts && typeof sc.counts === "object" ? sc.counts : null;
  return { shape, numbers, counts };
}
// SC1: a counted claim about the board ("beech mein 2 nishaan", "3 barabar hisse", "5 bhujayein", "2 rangin") → the counts it
// may match; a claim whose kind the board did not count is never checked
const HI_COUNT = { ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, chhah: 6, saat: 7, aath: 8, nau: 9, das: 10 };
const NUM_W = "(\\d+|ek|do|teen|chaa?r|paa?nch|chhe|chhah|saat|aath|nau|das)";
const countOf = (w) => /^\d+$/.test(w) ? Number(w) : HI_COUNT[w.toLowerCase()] ?? null;
const COUNTED = [
  // (director6: "beech mein 3 chalk ke nishaan": up to two words between the count and the marks)
  ["inner", new RegExp(`beech\\s+mein\\s+${NUM_W}\\s+(?:[\\p{L}]+\\s+){0,2}?(?:marks?|nishaan|nishan|ticks?|lakeer\\w*|nishaanon)`, "giu"), (c) => (c.lines ?? []).map((l) => l.innerTicks)],
  ["gaps", new RegExp(`(?<![\\p{L}\\d/])${NUM_W}\\s+(barabar\\s+|equal\\s+)?(?:gaps?|hisse|hisson|hissa|tukde|tukdon|parts?|bhaag)(?![\\p{L}])`, "giu"), (c) => [...(c.lines ?? []).flatMap((l) => [l.gaps, l.gapsPerWhole]), c.parts, c.groups, c.shaded,
    // (compare@1, Studio 244936c8: each column's stated quantities, "2 tukde")
    ...(c.columns ?? []).flatMap((col) => (col.quantities ?? []).map((q) => q.n))]],
  // ("teen mark hain: 1/2, 1/4 aur 1/8": the labelled marks count too)
  ["ticks", new RegExp(`(?<![\\p{L}\\d/])${NUM_W}\\s+(?:marks?|nishaan|nishan|ticks?)(?![\\p{L}])`, "giu"), (c) => [...(c.lines ?? []).flatMap((l) => [l.innerTicks, l.ticks, l.gaps]), ...(Array.isArray(c.marks) && c.marks.length ? [c.marks.length] : [])]],
  ["sides", new RegExp(`(?<![\\p{L}\\d/])${NUM_W}\\s+(?:sides?|bhuja\\w*|kon[ea]|corners?)(?![\\p{L}])`, "giu"), (c) => [c.sides, c.corners]],
  // (Studio 013: the dot's drawn hops, fraction-line@1 counts.hops; "pehle 4 hop" over 5 drawn is a stretch, as gaps)
  ["hops", new RegExp(`(?<![\\p{L}\\d/])${NUM_W}\\s+(?:hops?|chhalang\\w*|jumps?)(?![\\p{L}])`, "giu"), (c) => [c.hops]],
  ["shaded", new RegExp(`(?<![\\p{L}\\d/])${NUM_W}\\s+(?:hisse\\s+|parts?\\s+|tukde\\s+)?(?:shaded|rangi\\w*|rangee\\w*|colou?red)(?![\\p{L}])`, "giu"), (c) => [c.shaded]],
];
const DEICTIC = /\b(?:screen|board|whiteboard)\b|dekho|dekhiye|\b(?:yahan|is|iss|ye|yeh)\s+(?:line|rekha|shape|aakar|chitra?|figure|rectangle|triangle|square|circle|pentagon|hexagon|patti|strip|kyaari)/i;
/** Every number a board counted (SC1), for the pointed-number check: a count said is never "a number the board lacks". */
const countNumbers = (c) => !c ? [] : [...(c.lines ?? []).flatMap((l) => [l.gaps, l.gapsPerWhole, l.ticks, l.innerTicks]), c.parts, c.shaded, c.rows, c.cols, c.groups, c.each,
  c.sides, c.corners, c.hops, Array.isArray(c.marks) ? c.marks.length : null].filter((v) => typeof v === "number").map(String);
/** SC1: does this sentence state a count the board's counted facts contradict? */
export function countContradicts(x, counts) {
  if (!counts || !DEICTIC.test(x)) return false;
  // "beech mein N" claims are inner marks only; the plain "N marks" rule then skips them
  const t = String(x);
  const lineMax = Math.max(0, ...(counts.lines ?? []).map((l) => l.gaps ?? 0));
  for (const [kind, re, allowed] of COUNTED) {
    for (const m of t.matchAll(re)) {
      if (kind === "ticks" && /beech\s+mein\s*$/i.test(t.slice(0, m.index))) continue;
      if (kind === "gaps" && /^\s*(?:hisse\s+|parts?\s+|tukde\s+)?(?:shaded|rangi|rangee|colou?red)/i.test(t.slice(m.index + m[0].length))) continue;
      const n = countOf(m[1]);
      // ("ek gap ki value", "ek kone se": one of them, never a count of the board)
      if (n === 1 && /^ek$/i.test(m[1])) continue;
      // (on a line, "3 tukde … 3/8 tak" is a stretch of it, as Studio's W10 reads it; only "N barabar …" names the division)
      if (kind === "gaps" && lineMax && !m[2] && n != null && n <= lineMax) continue;
      if (kind === "hops" && typeof counts.hops === "number" && n != null && n <= counts.hops) continue;
      const ok = allowed(counts).filter((v) => typeof v === "number");
      if (!ok.length) continue;                       // not counted by this board: never flagged
      if (n != null && !ok.includes(n)) return true;
    }
  }
  // compare@1: a number said right after a column's title ("Cake A mein 3") is one of THAT column's stated quantities
  for (const col of counts.columns ?? []) {
    const title = String(col?.title ?? "").trim();
    const qs = (col?.quantities ?? []).map((q) => q.n).filter((n) => typeof n === "number");
    if (title.length < 3 || !qs.length) continue;
    const m = new RegExp(`${title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:\\s+\\p{L}+){0,3}?\\s+${NUM_W}(?![\\d/])`, "iu").exec(t);
    if (m) { const n = countOf(m[1]); if (n != null && n !== 1 && !qs.includes(n)) return true; }
  }
  // a side value with a unit, said of a side, must be one the board wrote
  if (Array.isArray(counts.sideValues) && counts.sideValues.length && /\b(?:sides?|bhuja\w*)\b/i.test(t) && !/parimap|perimeter|\bkul\b|total|jod/i.test(t)) {
    const vals = counts.sideValues.map((v) => String(v).replace(/\s+/g, " ").trim().toLowerCase());
    for (const m of t.matchAll(/(?<![\d.])(\d+(?:\.\d+)?)\s*(cm|m|km|mm)\b/gi)) if (!vals.includes(`${m[1]} ${m[2].toLowerCase()}`)) return true;
  }
  return false;
}
/** The sentences of her line that contradict the screen (another shape named; a screen-pointing number the board lacks). */
export function screenContradictions(text, facts) {
  if (!facts?.shape && !facts?.numbers && !facts?.counts) return [];
  const POINT = /\b(?:screen|board|whiteboard)\b|dekho|dekhiye/i;
  return (String(text ?? "").match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => {
    if (facts.counts && countContradicts(x, facts.counts)) return true;
    if (facts.shape) {
      // ("woh area hai, square cm mein": a square unit is not the shape square)
      const xs = x.replace(/(?<![\p{L}])(?:square|varg)\s+(?:cm|m|km|mm|centimet\w*|met(?:re|er)\w*|unit\w*|ikaai\w*)(?![\p{L}])/giu, " ");
      const named = SHAPES.filter(([, re]) => re.test(xs)).map(([n]) => n);
      if (named.length && !named.includes(facts.shape) && !(facts.shape === "square" && named.includes("rectangle"))) return true;
    }
    if (facts.numbers?.length && POINT.test(x)) {
      // (SC1: a number that is a count — "4 hisse", "beech mein 3 nishaan" — is the counts' business, never this check's:
      // director5's false flags were counts the board drew but never wrote)
      const bare = COUNTED.reduce((acc, [, re]) => acc.replace(re, " "), x);
      const counted = countNumbers(facts.counts);
      // (a fraction that lands on what is drawn, a/b × D whole for the board's parts or gaps D, is the board's own: "1/2" over a
      // roti in 2, "1/4" over a line in eighths; director6's last 2 false flags)
      const units = facts.counts ? [facts.counts.parts, ...(facts.counts.lines ?? []).flatMap((l) => [l.gaps, l.gapsPerWhole])].filter((v) => typeof v === "number" && v > 0) : [];
      const onBoard = (n) => { const m = /^(\d+)\/(\d+)$/.exec(n); return !!m && Number(m[2]) > 0 && units.some((D) => Number.isInteger((Number(m[1]) * D) / Number(m[2]))); };
      const ns = (bare.match(/\d+(?:\/\d+)?/g) ?? []).filter((n) => !counted.includes(n) && !onBoard(n));
      if (ns.some((n) => !facts.numbers.some((m) => m === n || m.startsWith(`${n} `) || m.split(/[^\d/]+/).includes(n)))) return true;
    }
    return false;
  });
}
/** Did her line say the authored point (most of its content words; numbers all)? (dc-r7-script-walk-v3 V2) */
export function pointSaid(text, point) {
  const t = String(text ?? "").toLowerCase();
  const ws = (String(point ?? "").toLowerCase().match(/[\p{L}\p{N}/]+/gu) ?? []).filter((w) => w.length >= 3 || /\d/.test(w));
  if (!ws.length) return true;
  const nums = ws.filter((w) => /\d/.test(w));
  if (nums.some((n) => !new RegExp(`(?<![\\d/])${n.replace(/[/]/g, "\\/")}(?![\\d/])`).test(t))) return false;
  return ws.filter((w) => t.includes(w)).length / ws.length >= 0.7;
}
const REMEDY_FRAME = { hinglish: ["Chalo, ise ek naye tareeke se dekhte hain.", "Ek alag tarah se sochte hain.", "Isse aise samjho."],
  english: ["Let's look at it another way.", "Here is a different way to see it.", "Think of it like this."] };
export const skipRewriteOn = (env = process.env) => !/^(off|0|false)$/i.test(String(env.TAXILA_R7_SKIP_REWRITE ?? ""));
export const longTrimOn = (env = process.env) => /^(on|1|true)$/i.test(String(env.TAXILA_R7_LONG_TRIM ?? ""));
// round 7 T3 (dc-r7-teaching-scripts, the listening contract; kill switch TAXILA_R7_LISTEN=off)
export const listenOn = (env = process.env) => !/^(off|0|false)$/i.test(String(env.TAXILA_R7_LISTEN ?? ""));
/** A sentence that tells them their answer is not right (or not yet). */
export const NOT_RIGHT = /(?<![\p{L}])(?:nahi|nahin|nhi|nahiin|galat|not|wrong|almost|lagbhag|close|isn'?t|no|oops|chook|thoda\s+(?:sa\s+)?(?:alag|aur))(?![\p{L}])|नहीं|गलत/iu;
/** The code lead that corrects a wrong answer their line left uncorrected: names their answer when it was short. */
export function notRightLead(said, lang = "hinglish", state = null) {
  const x0 = String(said ?? "").replace(/[?？!.]+$/, "").trim();
  // (v6.5 F1, director13 c5-t01 steady 80: "the 1st mark" said back as "the 1st nishaan sahi nahi hai": only a number, with a unit
  // at most, is ever said back)
  const x = /^[\d/.,\s]+(?:\s*[a-z]{1,6})?$/i.test(x0) ? x0 : "";
  // v6 R5 (director8: "they are equal sahi nahi hai"): their words are said back only when they are a short answer with a
  // number, or one word; an English phrase in a Hinglish lesson is never echoed
  // (director9 c4 ×8: "Yes sahi nahi hai": a word of theirs is never said back, only a short answer with a number)
  const short = x && x.split(/\s+/).length <= 3 && (/\d/.test(x) || lang === "english") ? x : "";
  // (v6.6 F1′, main on director14: "<answer> sahi nahi hai" up to 11 times: the echo has forms too, fresh by their fixed words)
  // (d29 final, Learning 017 A.3: a remediation and its follow-up card are 49 words, the turn holding the miss form and the joint in 60 — the
  // echo's forms with three fixed words at most there: "40 cm nahi, yeh jawab theek nahi baitha." — the form before d31's "Nahi, X theek nahi." — ran stuck c6 38 to 63)
  const tight = state?.lastMove?.scriptBeat?.kind === "remediation" && !!state?.lastMove?.rendered?.length;
  const echo = (fs) => (tight ? fs.filter((f) => String(f("\u0000")).split(/\s+/).filter((w) => w && w !== "\u0000").length <= 3) : fs);
  const L = lang === "english" ? "english" : "hinglish";
  if (!short) return freshOf(FRAMES.notRight[L], state);
  const named = freshForm(echo(ECHO_NOT_RIGHT[L]), state, short);
  // (d37 RULING-H item 16 — g/dry2 stuck c5-ch02-t01 40 and 42, "12 sahi nahi hai." two turns running after "12" twice: with every echo form's
  // fixed words in her last four turns, freshForm fell back to the first form, her turn before's verdict word for word. A verdict naming the
  // answer is never her turn before's miss verdict again: there the plain miss form takes its place — "Nahi, yeh jawab nahi hai." and its like)
  const k = (t) => String(t ?? "").toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
  const prevT = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").at(-1)?.text ?? "";
  const prevFirst = String(prevT).replace(/\s+/g, " ").trim().split(/(?<=[.!?।])\s+/)[0] ?? "";
  return prevFirst && k(prevFirst) === k(named) ? freshOf(FRAMES.notRight[L], state) : named;
}
/** Her line with the negation of their answer taken out ("Riya, 4 nahi—rectangle mein…" → "Riya, rectangle mein…"). */
export function withoutNegation(text, childText) {
  const said = String(childText ?? "").replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
  if (!said) return String(text ?? "");
  return String(text ?? "").replace(negationOf(said), "").replace(/^\s*([,—–-]\s*)/, "").trim();
}
// round 7 (main's hybrid-pilot judgement #11): with no game on the screen, a game never acts ("Game ne 3 ko pehli side maana")
const GAME_ACTS = /\b(?:game|khel)\s+ne\b|\b(?:game|khel)\s+(?:mein|me|par|pe)\s+(?:dekho|dekhiye|tap|click|drag)\b|\bthe\s+game\s+(?:shows?|showed|counted|counts|took|says|said|marked|gave)\b|\bin\s+the\s+game\s+on\s+the\s+screen\b/i;
/** Does her line say a game did or showed something? */
export const gameActs = (t) => GAME_ACTS.test(String(t ?? ""));
export const withoutGameActs = (t) => (String(t ?? "").match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => !gameActs(x)).join("").trim();
// round 7 (main's full-run judgement #1, CRITICAL: "5?" got "haan, wahi sahi hai"; a game pick "3" got "Sahi, Riya—"): her
// words affirm only what the verified-key classifier graded correct THIS turn. A verdict word on any other answered turn is caught.
const AFFIRM_OPEN = /^\W*(?:[\p{L}]+\s*[,—–-]\s*)?(?:bilkul\s+sahi|ekdam\s+sahi|sahi|bilkul|correct|right|shabash|shaabaash|well\s+done|very\s+good|perfect|exactly|excellent)(?![\p{L}])(?!\s+(?:tarika|tareeka|jagah|jawab\s+kya|answer\s+kya|way|time))/iu;
const AFFIRM_ANY = /(?<![\p{L}])(?:(?:haan|ha|haa)[\s,]+(?:wahi|yahi|bilkul|ekdam)?\s*sahi|(?:wahi|yahi|ye|yeh|woh|tumhara|aapka|your|that'?s|that\s+is|you'?re|you\s+are)\s+(?:bilkul\s+|ekdam\s+|absolutely\s+)?(?:sahi|correct|right)(?:\s+(?:hai|jawab|answer))?|(?:tumne|aapne|you)\s+(?:bilkul\s+|ekdam\s+)?(?:sahi|correct|right)\s+(?:kaha|bola|bataya|socha|got|said)|sahi\s+jawab(?!\s+kya))(?![\p{L}])/iu;
/** Does her line affirm their answer (a verdict word)? */
export const affirmsAnswer = (t) => AFFIRM_OPEN.test(String(t ?? "")) || AFFIRM_ANY.test(String(t ?? ""));
/** Her line without the verdict: the opener goes, a sentence that affirms elsewhere goes whole. */
export function withoutAffirm(t) {
  const m = String(t ?? "").match(AFFIRM_OPEN);
  let out = m ? String(t).slice(m[0].length).replace(/^[\s,.!—–-]+/, "") : String(t ?? "");
  out = (out.match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => !AFFIRM_ANY.test(x)).join("").trim();
  return out ? out[0].toUpperCase() + out.slice(1) : "";
}
// round 7 (full-run judgement #2): is a card English (no form in the lesson's language)? English function words outnumber
// Hindi ones, at least three of them ("1/3 means 1 of ___ equal groups", "Check: 2/5 is ___ the middle, because …").
const EN_FN = new Set(["the", "is", "are", "of", "to", "a", "an", "what", "which", "how", "many", "much", "does", "do", "means", "mean", "fill", "gap",
  "check", "because", "than", "less", "more", "equal", "groups", "between", "find", "write", "each", "and", "in", "on", "it", "this", "that", "for",
  "with", "by", "far", "run", "rounds", "she", "he", "they", "you", "your", "next", "step", "answer", "pick", "choose", "true", "false", "into", "share",
  "so", "gets", "get", "make", "makes", "count", "from", "mark", "gaps", "there", "has", "have", "its"]);
const HI_FN = new Set(["hai", "hain", "ka", "ki", "ke", "ko", "mein", "me", "kya", "kitne", "kitna", "kitni", "kaun", "kaunsa", "kaunsi", "se", "aur",
  "karo", "bharo", "batao", "bataiye", "ye", "yeh", "wo", "woh", "hota", "hoti", "hote", "kaise", "kyun", "jagah", "khaali", "liye", "par"]);
export function looksEnglish(t) {
  // (the faded card's own Hinglish prefix is not the line: "Khaali jagah bharo: 1/3 means 1 of ___ equal groups")
  const line = String(t ?? "").replace(/^\s*(?:khaali\s+jagah\s+bharo|ab\s+aage\s+kya\s+karenge\??)\s*:?\s*/i, "");
  const w = line.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  let en = 0, hi = 0;
  for (const x of w) { if (EN_FN.has(x)) en++; if (HI_FN.has(x)) hi++; }
  return en >= 3 && en > 2 * hi;
}
/** Does her line read the card (five or more of its words in a row)? */
export function readsCard(t, card) {
  const norm = (x) => String(x ?? "").toLowerCase().replace(/[^\p{L}\p{N}_ ]+/gu, " ").split(/\s+/).filter(Boolean);
  const c = norm(card), said = ` ${norm(t).join(" ")} `;
  for (let i = 0; i + 5 <= c.length; i++) if (said.includes(` ${c.slice(i, i + 5).join(" ")} `)) return true;
  return false;
}
// round 7 (main's full-run judgement #6: at class 6, "Rectangle mein kitni sides hoti hain?" and "count the sides" four times):
// remediation stays at the class's level. From class 4 up: no counting-on and no bare single-digit sum of her own; from
// class 5 up: no asking how many sides a shape has.
const LEVEL_COUNT_ON = /\b(?:kadam\s+aage|aage\s+(?:teen|do|ek|chaar|paanch|\d+)?\s*gin|ungli(?:yon)?\s+(?:pe|par|se|ke\s+baad)|on\s+your\s+fingers|count\s+(?:on|up)\s+(?:from|by)|ek\s+ek\s+karke\s+gin)/i;
const LEVEL_TINY_SUM = /(?<![\p{N}.])(?<!(?:\+|plus|jama|aur)\s*)[1-9]\s*(?:\+|plus|jama)\s*[1-9](?![\p{N}.])(?!\s*(?:\+|plus|jama)\s*\d)[^.?!।]*\?/iu;
const LEVEL_SIDES = /\b(?:kitni|kitne)\s+(?:sides|bhuja(?:yein|en)?|kinare|kone|corners)\s+(?:hoti|hote|hai|hain)|\bhow\s+many\s+(?:sides|corners)\b|\bcount\s+the\s+(?:sides|corners)\b|\b(?:sides|bhujaayein)\s+gino\b/i;
/** Is her line below the class's level? */
// rate read as a fraction (director3 c5: "5 balls mein 2 runs = 2/5"): a "per" quantity is never a part of a whole
// (also "5 balls mein 2 runs, score hua 2/5": the fraction a few words after the rate)
const RATE_AS_FRACTION = /\b\d+\s+\p{L}+\s+(?:mein|me|in|per)\s+\d+\s+\p{L}+[^.?!।]{0,30}?\d+\s*\/\s*\d+/iu;
/** Does a text read a rate ("N balls mein M runs") as a fraction? (director3 c5) */
export const rateAsFraction = (t) => RATE_AS_FRACTION.test(String(t ?? ""));
// (director3 c6: "chaar bhujayein hoti hain. Ab ginein: ek, do, teen, chaar") counting one by one aloud, or asking to count them
const LEVEL_COUNT_SEQ = /\b(?:ek|one)\W+(?:do|two)\W+(?:teen|three)\b|\b(?:sides|bhuja\p{L}*|kinare|kone)\b[^.?!।]{0,30}\bgin(?:o|ein|en|enge|iye|te\s+hain)\b|\bgin(?:o|ein|en|enge|iye)\b[^.?!।]{0,30}\b(?:sides|bhuja\p{L}*|kinare|kone)\b/iu;
export function belowLevel(t, classLevel, kitText = "") {
  const c = Number(classLevel);
  if (!(c >= 4)) return false;
  if (LEVEL_COUNT_ON.test(t)) return true;
  if (c >= 5 && LEVEL_COUNT_SEQ.test(t)) return true;
  const m = String(t).match(LEVEL_TINY_SUM);
  if (m && !String(kitText).includes(m[0].replace(/\s+/g, " ").slice(0, 5))) return true;
  return c >= 5 && LEVEL_SIDES.test(t);
}
// round 7 (full-run judgement #5: "5 barabar gaps mein baanto. Kitne gaps?"): her closing question never asks for what her line
// just said
export function answerInQuestion(t) {
  const sents = String(t ?? "").match(/[^.!?।]+[.!?।]*/g) ?? [];
  const q = sents.at(-1) ?? "";
  if (!/[?？]/.test(q)) return false;
  const m = q.match(/(?:kitne|kitni|kitna|how\s+many)\s+(?:barabar\s+)?(\p{L}{3,})/iu);
  if (!m) return false;
  const noun = m[1].toLowerCase().replace(/(?:on|en|ein|s)$/, "");
  // (the count must be one her line SET, "5 barabar gaps" / "3 equal parts" / "4 hisson mein baanto": a quantity in a story,
  // "12 mangoes … kitne mangoes milenge?", asks for a result the line never stated)
  return sents.slice(0, -1).some((x) => new RegExp(`(?<![\\p{L}])\\d+\\s+(?:barabar|equal)\\s+${noun}`, "iu").test(x)
    || (new RegExp(`(?<![\\p{L}])\\d+\\s+${noun}`, "iu").test(x) && /\b(?:baant|baanto|baato|divide|kaato|cut\s+into|mein\s+baan)/i.test(x)));
}
// round 7 (full-run judgement #5: "3 × 160 = ___" when 160 was never derived): on a faded or step-check card, a number of the
// card that the problem never gave is one an earlier step made: her line says where it came from before the card
export function underived(t, item, problem) {
  if (!item || !(item.fade || item.stepCheck)) return null;
  const card = String(item.prompt_en ?? "");
  const given = new Set(String(problem ?? "").match(/\d+(?:\.\d+)?/g) ?? []);
  const nums = (card.match(/\d+(?:\.\d+)?/g) ?? []).filter((n) => !given.has(n) && Number(n) >= 10);
  if (!nums.length) return null;
  // (her line without the gap sentence itself: the card carries the number, so it proves nothing)
  const lead = (String(t ?? "").match(/[^.!?।]+[.!?।]*/g) ?? []).filter((x) => !/_{2,}/.test(x)).join(" ");
  return nums.find((n) => !new RegExp(`(?<![\\d.])${n.replace(".", "\\.")}(?![\\d])`).test(lead)) ?? null;
}
/**
 * round 7 (director2: "Tum bharo… 3 × 160" kept 160 underived after the rewrite): the worked example's own step that made the
 * number, as a code lead ("Pehle dekho: 2 × (50 + 30) = 2 × 80 = 160."): the calculation only, never the step's English words.
 * null when no step of the kit states it.
 */
export function derivationLead(n, workedExample, lang) {
  if (!n) return null;
  for (const st of workedExample?.steps ?? []) {
    const m = String(st).match(new RegExp(`([\\d(][\\d\\s×x*+\\-−/().=]*=\\s*${n.replace(".", "\\.")})(?![\\d.])`));
    if (m) return `${lang === "english" ? "First:" : "Pehle dekho:"} ${m[1].replace(/\s+/g, " ").trim()}.`;
  }
  return null;
}
/** round 7 (director2: "7" got only "Tum bharo"): a bare number the line passed over is said back first. Code words only. */
// (main's S6 verdict: one fixed lead said the same way every lesson is a tic) each code lead has a few forms, picked by lesson seed and turn
const IGNORED_LEAD = { english: [(n) => `You said ${n}. Let's check it together.`, (n) => `${n}, you said. Let's see if it fits.`, (n) => `Okay, ${n}. Let's test that.`],
  hinglish: [(n) => `Tumne ${n} kaha. Chalo, ise saath mein check karte hain.`, (n) => `${n}? Achha, dekhte hain yeh baithta hai ya nahi.`, (n) => `${n} bola tumne. Ek baar milake dekhte hain.`] };
export const pickOf = (xs, state) => xs[(((state?.seed ?? 0) >>> 0) + (state?.turn ?? 0)) % xs.length];
/** v6.5 F1 (main, director13: "Nahi, yeh jawab nahi hai" ×11 in c4, "Phir se dekho" ×15): a code frame's first form that is not in
 *  her last 4 turns (state.recent), so no form is said twice within 4 turns; the first form when all were. */
export function freshOf(xs0, state) {
  // (dc-r8-director23 S: the verdict openers start where the lesson's seed puts them, as the joints do — two lessons do not open their
  // verdicts on the same form)
  const vk = VERDICT_LISTS.get(xs0);
  const xs = vk && Array.isArray(xs0) && xs0.length ? xs0.map((_, i, a) => a[(seamStart(lessonKeyOf(state), vk) + i) % a.length]) : xs0;
  const said = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").slice(-4).map((t) => String(t.text ?? "").toLowerCase());
  const head = (x) => String(x).toLowerCase().replace(/[.!?:]+$/, "");
  // (round d35: every form said in her last four turns — four misses running at one card, dry stuck c5-t03 42 and 44 — the form said
  // longest ago, never the one her last turn said)
  const ago = (x) => { const k = said.map((t) => t.includes(head(x))).lastIndexOf(true); return k < 0 ? -1 : k; };
  return xs.find((x) => !said.some((t) => t.includes(head(x)))) ?? [...xs].sort((a, b) => ago(a) - ago(b))[0];
}
/** v6.8 R5 (main on director16: "Yahan tak theek hai?" ×53, two forms never said): a check-in's form spreads over all its forms — the
 *  lesson's seed and turn pick among the forms not said in her last 4 turns (freshOf always fell back to the first). */
export function rotateOf(xs, state) {
  const last4 = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").slice(-4).map((t) => String(t.text ?? "").toLowerCase());
  const head = (x) => String(x).toLowerCase().replace(/[.!?:]+$/, "");
  const ok = xs.filter((x) => !last4.some((t) => t.includes(head(x))));
  const pool = ok.length ? ok : xs;
  // (v6.9: hashed, not seed + turn — check-ins come every third turn, and turn mod a pool of three is one form every time)
  const h = Math.imul(((state?.seed ?? 0) >>> 0) + (state?.turn ?? 0) * 2654435761, 2246822519) >>> 0;
  return pool[(h >>> 7) % pool.length];
}
/** to-brain 054 close item 1 (cause A(ii); both judges of cause A, c5-t01 stuck 4 and steering 4: "Ab tak samajh aaya?"): the check-in
 *  that ends the first teaching turn after two requests at the greeting is said to a child who has just said twice that they did not
 *  understand — never a form that asks whether they understood ("samajh aaya", English "make sense"); the next form of the same list
 *  that does not. A choice among the list's own forms: no new words. */
export const ASKS_UNDERSTOOD = /samajh\s+aa?ya|make\s+sense/i;
export function notAskingUnderstood(form, xs) {
  if (!form || !ASKS_UNDERSTOOD.test(String(form)) || !Array.isArray(xs) || !xs.length) return form;
  const i = xs.indexOf(form);
  for (let k = 1; k <= xs.length; k++) { const f = xs[((i < 0 ? 0 : i) + k) % xs.length]; if (!ASKS_UNDERSTOOD.test(String(f))) return f; }
  return form;
}
/** v6.5 F1: the forms of code's frames (the first is the one the older tests know). */
/** v6.6 K3: a board's "'?'" mark named in a spoken line is said in words ("sawaal wala nishaan"), never a "?" glyph. */
export function spokenMarks(t, lang = "hinglish") {
  return String(t ?? "").replace(/(['"‘“])\s*[?？]\s*(['"’”])\s*(?:wala\s+|wali\s+|wale\s+)?/g, lang === "english" ? "the question " : "sawaal wala ")
    .replace(/\b(sawaal wala)\s+(?:wala|wali|wale)\b/g, "$1").replace(/\s{2,}/g, " ");
}
/** v6.6 F1′: a code form with a slot ("<answer> sahi nahi hai"): the first whose fixed words were not said in her last 4 turns. */
export function freshForm(fns, state, ...args) {
  const said = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").slice(-4).map((t) => String(t.text ?? "").toLowerCase());
  const fixed = (f) => String(f(...args.map(() => "\u0000"))).split("\u0000").map((x) => x.toLowerCase().replace(/[.!?:,;—–-]+/g, " ").replace(/\s+/g, " ").trim()).filter((x) => x.length > 3).sort((a, b) => b.length - a.length)[0] ?? "";
  const f = fns.find((g) => { const k = fixed(g); return !k || !said.some((t) => t.replace(/[.!?:,;—–-]+/g, " ").replace(/\s+/g, " ").includes(k)); }) ?? fns[0];
  return f(...args);
}
const ECHO_NOT_RIGHT = {
  // (Learning 019 B c5-t01, main's d31: "X nahi, yeh jawab theek nahi baitha" read odd — a tuition teacher's plain "Nahi, …" in its place)
  hinglish: [(x) => `${x} sahi nahi hai.`, (x) => `Jawab ${x} nahi hai.`, (x) => `Nahi, ${x} theek nahi.`, (x) => `${x} se baat nahi bani.`],
  english: [(x) => `Not quite, ${x} isn't it.`, (x) => `${x} is not the answer.`, (x) => `${x} doesn't fit here.`],
};
/** v6.8 R5 (main on director16: "Is sawaal ka jawab Gopi ke paas tha"): a key with no number — a name, a phrase — is said in the colon
 *  form ("Is sawaal ka sahi jawab: Gopi ke paas, kyunki …"), never with "tha / hai" after it. */
export const wordAnswer = (a) => !/\d/.test(String(a ?? "")) && /\p{L}/u.test(String(a ?? ""));
/** v6.9 R6 (main on director17: "…1 rangin (1/4)", "…kul lambai kitni" with no stop): the picture line as she says it — a fraction in
 *  brackets in words, no question of its own beside the card's (a trailing asking clause goes), ending on a full stop. */
const FRAC_HI = { "1/2": "aadha", "1/3": "ek-tihaai", "2/3": "do-tihaai", "1/4": "ek-chauthaai", "3/4": "teen-chauthaai" };
export function picLine(line, lang = "hinglish") {
  let t = String(line ?? "").replace(/\s+/g, " ").trim();
  t = t.replace(/;\s*[^;]*\b(?:kitni|kitna|kitne|kya|kaun|kaunsa|kaunsi|how many|how much|what)\b[^;]*$/i, "");
  t = t.replace(/\s*\((\d+)\/(\d+)\)/g, (m, a, b) => (lang === "english" ? `, ${a} out of ${b}` : `, ${FRAC_HI[`${a}/${b}`] ?? `${b} mein se ${a}`}`));
  t = t.replace(/[\s,;:—–-]+$/, "").replace(/[?？]$/, "");
  // (v6.10: a sentence starts with a capital — "ek: 4 barabar tukde" was said as written)
  t = t.charAt(0).toUpperCase() + t.slice(1);
  return t && !/[.!]$/.test(t) ? `${t}.` : t;
}
const rightWord = (a) => /(?<![\p{L}])(?:sahi|galat|theek)(?![\p{L}])/iu.test(String(a ?? ""));
/** v6.6 F1′: the give-up's forms (the card's key and its why), fresh like every code frame. */
export const GAVE_FORMS = {
  hinglish: { next: [(a, w) => `Is sawaal ka jawab ${a} tha${w}.`, (a, w) => `Iska jawab ${a} tha${w}.`, (a, w) => `Yahan sahi jawab ${a} tha${w}.`],
    now: [(a, w) => `Is sawaal ka jawab ${a} hai${w}.`, (a, w) => `Iska jawab ${a} hai${w}.`, (a, w) => `Yahan sahi jawab ${a} hai${w}.`],
    // (main on director21 c5-t01 steady: "Is sawaal ka sahi jawab: sahi nahi" — a key that is itself a verdict word takes the frame
    // without "sahi")
    yesNo: [(a, w) => `Is sawaal ka ${rightWord(a) ? "" : "sahi "}jawab: ${a}${w}.`, (a, w) => `Iska ${rightWord(a) ? "" : "sahi "}jawab: ${a}${w}.`, (a, w) => `Yahan ${rightWord(a) ? "" : "sahi "}jawab: ${a}${w}.`] },
  english: { next: [(a, w) => `This question's answer was ${a}${w}.`, (a, w) => `The answer here was ${a}${w}.`, (a, w) => `Here the answer was ${a}${w}.`],
    now: [(a, w) => `This question's answer is ${a}${w}.`, (a, w) => `The answer here is ${a}${w}.`, (a, w) => `Here the answer is ${a}${w}.`],
    yesNo: [(a, w) => `This question's right answer: ${a}${w}.`, (a, w) => `The right answer here: ${a}${w}.`, (a, w) => `Here the right answer is ${a}${w}.`] },
};
/** 2.4 J1 (main on director21: "Haan, pehle tum try karo —" and a card, no join): the invitation, then Learning's afterTryFirst joint when the
 *  script has one ("Yeh raha sawaal."), the dash becoming a full stop; else the invitation alone. */
function tryFirstLead(kit, lang, state, guard = null) {
  // (dc-r8-director23 S: the afterTryFirst joint is the seam pass's — server/brain/seams.js)
  const inv = freshOf(TRY_FIRST[lang === "english" ? "english" : "hinglish"], state);
  return [jointOf(kit, "afterTryFirst", lang) ? inv.replace(/\s*[—–-]\s*$/, ".") : inv];
}
/** v6.6 F1′ (main, director14: try-first got "Phir se dekho"): asked to try first, an invitation, then the card. */
export const TRY_FIRST = { hinglish: ["Haan, pehle tum try karo —", "Theek hai, khud karke dekho —", "Bilkul, pehle tumhari koshish —"], english: ["Sure, you try first —", "Okay, have a go yourself —", "Go ahead, your try first —"] };
// (v6.11 G2: English words and their Hindi twins — Learning will own this list; director19's four first)
// (Learning owns the list: data/lesson-twins.json, 32 pairs; the longest English form first, so "number line" is matched before "line")
const TWIN_WORDS = (() => { try { return JSON.parse(readFileSync(new URL("../../data/lesson-twins.json", import.meta.url), "utf8")).twins
  .map((t) => ({ en: [...t.en].sort((a, b) => b.length - a.length), hi: [...t.hi].sort((a, b) => b.length - a.length), en0: t.en, hi0: t.hi }))
  .sort((a, b) => b.en[0].length - a.en[0].length); } catch { return []; } })();
const REPOSE_FRAME = /^(?:Phir se dekho|Ek baar aur dekho|Sawaal yeh hai|Dhyan se dekho|Here it is again|Once more|The question is|Look again)\s*:\s*$/i;
export const FRAMES = {
  notRight: { hinglish: ["Nahi, yeh jawab nahi hai.", "Yeh jawab sahi nahi hai.", "Abhi yeh sahi nahi hai.", "Nahi, yeh theek nahi hai."], english: ["Not quite.", "That's not it yet.", "Not this one.", "Not yet."] },
  again: { hinglish: ["Phir se dekho:", "Ek baar aur dekho:", "Sawaal yeh hai:", "Dhyan se dekho:"], english: ["Here it is again:", "Once more:", "The question is:", "Look again:"] },
  right: { hinglish: ["Haan, sahi hai", "Bilkul sahi", "Haan, bilkul theek", "Sahi jawab"], english: ["Yes, that's right", "Exactly right", "Yes, correct", "That's right"] },
};
const VERDICT_LISTS = new Map([[FRAMES.right.hinglish, "verdictRight"], [FRAMES.right.english, "verdictRight"], [FRAMES.notRight.hinglish, "verdictNotRight"], [FRAMES.notRight.english, "verdictNotRight"]]);
export const ignoredLead = (n, lang, state = null) => pickOf(IGNORED_LEAD[lang === "english" ? "english" : "hinglish"], state)(n);
/** round 7 (director2 c6: "tumne 160 ko 3 se multiply karne ke bajay 3 plus 3 kiya" on a plain "6"): HOW they went wrong, said
 * when no misconception was matched, is a guess about the child: those sentences go. */
const DIAGNOSIS = /\b(?:tumne|aapne|you)\b[^.!?।]{0,80}\b(?:ke\s+bajay|ke\s+bajaye|ki\s+jagah|instead\s+of)\b/i;
export const madeUpDiagnosis = (t) => sentences(t).some((x) => DIAGNOSIS.test(x));
export const withoutDiagnosis = (t) => sentences(t).filter((x) => !DIAGNOSIS.test(x)).join(" ").trim();
/** round 7 (director2 c6: "Ab ginें"): a Roman word carrying Devanagari vowel signs is written out in Roman. */
const MATRA = { "\u093E": "a", "\u093F": "i", "\u0940": "i", "\u0941": "u", "\u0942": "u", "\u0947": "e", "\u0948": "ai", "\u094B": "o", "\u094C": "au", "\u0902": "n", "\u0901": "n", "\u0947\u0902": "ein", "\u094B\u0902": "on", "\u093E\u0902": "aan", "\u0940\u0902": "een" };
export const unmixWords = (t) => String(t ?? "").replace(/(\p{Script=Latin}+)([\u0900-\u0903\u093A-\u094F]+)/gu, (_, w, m) => w + (MATRA[m] ?? [...m].map((c) => MATRA[c] ?? "").join("")));
/** Brain 048 G6: words that describe a drawn view (its kind, its marks, its parts), and whether a sentence shares two or more content words
 *  with the engine's own line for the view. */
const VIEW_WORDS = /(?<![\p{L}])(?:rekh(?:a|ayein|aon)|line|lines|patti|pattiyan|pattiyon|gol|circle|circles|bars?|strips?|scale|tasveer|picture|chitra|drawing|nishaan|mark|marks|view)(?![\p{L}])/iu;
export function sharesLine(x, line) {
  if (!line) return false;
  const W = (t) => new Set(String(t).toLowerCase().split(/[^\p{L}\p{N}/]+/u).filter((w) => w.length > 2 && !/^(?:hai|hain|aur|par|mein|yeh|wahi|dekho|the|and|this|ek|do)$/.test(w)));
  const a = W(x), b = W(line);
  return [...a].filter((w) => b.has(w)).length >= 2;
}
/** round 7 (director2 c6 steering: "picture ko words mein dekho" twice): "see it in words" is never said; she has them imagine it. */
// (main, director2: "kalpana karo" / "imagine" is the same failure: a picture asked, words given) the phrase goes, never a stand-in
const IN_WORDS = /\b(?:(?:picture|tasveer|photo|diagram)\s+ko\s+)?words\s+mein\s+(?:dekho|dekhte\s+hain|samjho|socho)\b\s*[:,—-]?\s*|\b(?:see|picture)\s+it\s+in\s+words\b\s*[:,—-]?\s*|\b(?:kalpana\s+karo|imagine(?:\s+it)?|man\s+mein\s+socho)\b\s*[:,—-]?\s*/gi;
export const withoutInWords = (t) => String(t ?? "").replace(IN_WORDS, "").replace(/,\s*([.!?])/g, "$1").replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, a, c) => a + c.toUpperCase()).replace(/\s{2,}/g, " ").trim();
const PARK_STOP = new Set(["mujhe", "baare", "mein", "baat", "karni", "karte", "hain", "about", "talk", "want", "pasand", "chahiye", "kuch"]);
/** A fixed line with content for a turn with no card: the move's rendered lines, else the worked example's opening, in code. */
function contentFallback(state, kit, lang) {
  // (dc-r7-script-walk-v3 G2: while a script is walked the kit's worked example never speaks; the beat's own lines or its point)
  if (state.lastMove?.scriptBeat && !state.lastMove?.rendered?.length) return state.lastMove?.point ?? null;
  const lines = state.lastMove?.rendered?.length ? state.lastMove.rendered : renderWorked(kit?.workedExample, { part: 1, parts: 2, lang: lang === "english" ? "english" : "hinglish" });
  if (!lines?.length) return null;
  return [pickOf(WORKED_FRAME_PART[lang === "english" ? "english" : "hinglish"], state), ...lines.slice(0, 2), pickOf(WORKED_ASK[lang === "english" ? "english" : "hinglish"], state)].join(" ");
}
export const withoutNotHeard = (t) => (String(t ?? "").match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => !claimsNotHeard(x)).join("").trim();
/** The copy a reply-side model call reads: scrubbed, and the Hindi number "teen" as 3 (safety.js filterSafe). */
export const forModel = (t) => filterSafe(scrubbed(t));

/** The reply model call, injectable for tests of the guards (tests/lesson-truth.test.mjs); production uses azure.js. */
export const replyDeps = { chat, chatStream };

/**
 * round 5 (sim lab p43, main safety review): do the CHILD'S OWN WORDS trip the content filter? The reply prompt carries the
 * system brief, her earlier lines and the history as well, and a harm category can fire on that mix: the reply prompt for
 * "6 aur 5... 30... 3,00,000?" came back `sexual` (TEST lesson 2af743d2, turn 4) while the classifier and the labeller
 * passed the same words, and the child got the helpline script. The probe sends the child's recent words alone (masked as
 * the reply saw them, joined so a disclosure spread over several turns is judged whole) through the reply deployment, so
 * the same filter policy judges them. "harm": a harm or unreadable block; "clear": passed (or only an injection / copyright
 * detector fired); "unknown": the probe itself failed, which the caller treats as harm (it could not be cleared).
 * @returns {Promise<"harm"|"clear"|"unknown">}
 */
export async function childWordsTrip(words, { trace } = {}) {
  if (!words) return "clear";
  try {
    await replyDeps.chat(DEPLOY.reply, [{ role: "system", content: "Answer with one word: ok" }, { role: "user", content: words }],
      { maxTokens: 16, effort: "none", timeoutMs: 4000, retries: 1, trace, purpose: "filter_probe" });
    return "clear";
  } catch (e) {
    // 14.4: a block by the hate detectors alone is no child-safety signal (azure.js notChildSafety)
    if (isContentFilter(e)) return notChildSafety(e) ? "clear" : "harm";
    return "unknown";
  }
}

/** The child's words a filter probe judges: their last few turns and this one, masked, newest last. */
export const probeWords = (history, childText) =>
  [...history.filter((t) => t.who !== "teacher").slice(-4).map((t) => t.text), childText].filter((t) => typeof t === "string" && t.trim()).map(forModel).join("\n");

/**
 * 14.4.3: a sentence that hands a sum to the child ("total kitna?", "50 plus 30 kijiye", "how many metres?"): a question
 * or an instruction to them, with a working-out cue. "Agla step dekhein?" is not one.
 */
const COMPUTE_CUE = /(?<![\p{L}])(?:kitn[aeiā]|how\s+(?:many|much|far|long)|what\s+is|total|jod|jodo|jodiye|jodkar|plus|minus|guna|times|ghata|bhaag|divide|multiply|add|subtract|nikal\p{L}*|calculate|work\s+out|kya\s+(?:hoga|milega|aayega|aata))(?![\p{L}])|[+×÷=]|\d\s*[-x*]\s*\d/iu;
const TO_THEM = /[?？]\s*$|(?<![\p{L}])(?:batao|bataao|bataiye|boliye|bolo|kijiye|karo|kariye|nikalo|nikaliye|socho|sochiye|tell\s+me|try)\s*[.!।]?\s*$/iu;
/**
 * 14.4.3 (sim lab 6da8f599 p30 r3 #7): the card's choices listed in her text-lane line, where they are the buttons. → how
 * many of `item`'s option texts the reply names (its first 25 characters, the label a chip shows).
 */
const optionHead = (o) => String(o?.text ?? "").replace(/\s+/g, " ").trim().slice(0, 25).toLowerCase();
export const optionsNamed = (text, item) => (item?.diagnostic ? item.options.filter((o) => optionHead(o).length >= 4 && String(text).replace(/\s+/g, " ").toLowerCase().includes(optionHead(o))).length : 0);
/** The reply with each option text taken out, and the list scaffolding around it (a bullet, "1)", "A.", " ya ", " or "). */
export function withoutOptions(text, item) {
  let out = String(text ?? "").replace(/\s+/g, " ");
  for (const o of item?.options ?? []) {
    const t = String(o.text ?? "").replace(/\s+/g, " ").trim();
    if (t.length < 4) continue;
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`(?:\\s*(?:[-•*]|\\(?[a-d1-4][).]))?\\s*${esc}[.,;]?(?:\\s+(?:ya|or)(?=\\s))?`, "giu"), " ");
  }
  return out.replace(/\s+(?:ya|or)\s+(?=[.?!]|$)/giu, " ").replace(/\s{2,}/g, " ").replace(/\s+([.,?!])/g, "$1").replace(/^[\s?.,;!—-]+/, "").trim();
}
/**
 * 14.4.3 (QA on ac4e8e88, 905a3e50 / b28d919f: the worked example shown whole but with a park of her own, 6 m by 4 m): on a
 * worked-example move every number she states is the kit's worked example's, the move's content's or the child's own
 * (0-2 are words like "do baar"). → the numbers of `text` that none of those carry.
 */
const NUMS = /\d+(?:[.,]\d+)*(?!\d|(?:d|st|nd|rd|th)\b)/giu;
const numsOf = (t) => new Set((String(t ?? "").match(NUMS) ?? []).map((n) => n.replace(/,/g, "")));
export function foreignNumbers(text, { kit, content = [], childText = "" } = {}) {
  const we = kit?.workedExample;
  const base = numsOf([we?.problem, ...(we?.steps ?? []), ...content.filter((l) => typeof l === "string"), childText].join(" "));
  // a number worked out from two of them (2 kg → 2000 g, 50 + 30), a unit's 10 / 100 / 1000, and a 0-led group read out
  // of one of them ("1 lakh, 07 thousand, 040") are the example's own too
  // (two DIFFERENT numbers of the example, each 3 or more: "6 m by 4 m" is never 3 + 3 or 2 + 2)
  const vals = [...base].map(Number).filter(Number.isFinite).slice(0, 40);
  const ok = new Set([...base, "0", "1", "2", "10", "100", "1000"]);
  const add = (v) => { if (Number.isFinite(v) && v >= 0) ok.add(String(Math.round(v * 1000) / 1000)); };
  for (const a of vals) for (const k of [10, 100, 1000]) { add(a * k); add(a / k); }
  for (const a of vals) for (const b of vals) if (a !== b && a >= 3 && b >= 3) { add(a + b); add(a - b); add(a * b); add(a / b); }
  return [...numsOf(text)].filter((n) => !ok.has(String(Number(n))) && !(n.startsWith("0") && [...base].some((x) => x.includes(n))));
}
export const asksToCompute = (x) => TO_THEM.test(String(x).trim()) && COMPUTE_CUE.test(String(x));

/** dc-r8-director27 Brain 042 E2: the authored parts a scripted turn says — the point, help's wording, a card, what is said first (a hook, a
 *  bridge, a held part), worked lines, a quick question and its say, an asked step — as texts. */
export function authoredPartsOf(state, ui = null) {
  const lm = state?.lastMove ?? {};
  return [lm.point, lm.simpler, lm.cardPoint, ...(lm.sayFirst ?? []), ...(lm.rendered ?? []), ...(lm.heldSaid ?? []), ui?.ask?.text, lm.quick?.prompt, lm.quickReply?.say, lm.stepAsk?.prompt]
    .filter((x) => x != null && String(x).trim()).map((x) => String(x).replace(/\s+/g, " ").trim());
}
/** dc-r8-director27 Brain 042 E2: the length guard on a scripted turn — her own sentences go, from the end, until the turn is within `max`
 *  words; an authored sentence (one of `authored`'s, or one inside an authored part) is never dropped, rewritten or reworded, and the order is
 *  kept. A turn whose authored parts alone run over `max` is said whole: the walk broke it at part boundaries already. Pure. */
export function lengthGuard(text, { authored = [], max = 40 } = {}) {
  const k = (x) => String(x ?? "").toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
  const A = authored.map(k).filter(Boolean);
  const mine = (x) => { const t = k(x); return !!t && !A.some((a) => a.includes(t) || t.includes(a)); };
  const ss = String(text ?? "").match(/[^.!?।]+[.!?।]*\s*/g)?.map((x) => x.trim()).filter(Boolean) ?? [];
  const out = [...ss];
  for (let i = out.length - 1; i >= 0 && words(out.join(" ")) > max; i--) if (mine(out[i])) out.splice(i, 1);
  return out.join(" ").replace(/\s+/g, " ").trim();
}
/** d28 guards: a sentence's key for the authored-part law — lower case, letters, digits and "/" only (a rewording is another key). */
export const authoredKey = (x) => String(x ?? "").toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
/** d28 guards: is the strict reading on — a thrown error, never a restored turn (tests, and the dry harness's TAXILA_STRICT_AUTHORED)? */
const STRICT_AUTHORED = () => !!process.env.NODE_TEST_CONTEXT || process.env.TAXILA_STRICT_AUTHORED === "1";
/** d28 guards (the law: on a scripted turn what is said is the walk's authored parts, whole and in order): what of `plan` (the turn's
 *  authored parts, in order, as the assembly placed them) `reply` lost — the indexes of the parts not said whole (a sentence of one
 *  missing or reworded), and whether those said keep their order. Pure. */
export function authoredLostOf(reply, plan = []) {
  const R = ` ${authoredKey(reply)} `;
  const missing = [];
  let at = 0, order = true;
  plan.forEach((p, i) => {
    const ks = sentences(String(p?.text ?? "")).map(authoredKey).filter(Boolean);
    if (!ks.length) return;
    if (!ks.every((k) => R.includes(` ${k} `))) { missing.push(i); return; }
    const pos = R.indexOf(` ${ks[0]} `, at);
    if (pos < 0) { order = false; return; }
    at = pos + 1;
  });
  return { missing, order };
}
/** d28 guards: the turn with its lost authored parts put back, each in its place — before the next part of the plan that is said, else
 *  after the last one before it, else before her closing question — and its line parts with them. Pure. */
export function restoreAuthored(reply, plan, missing, lineParts = null) {
  const ss = sentences(String(reply ?? "")).map((x) => String(x).replace(/\s+/g, " ").trim()).filter(Boolean);
  let list = lineParts ? [...lineParts] : null;
  const present = new Set(plan.map((_, i) => i).filter((i) => !missing.includes(i)));
  const firstK = (p) => authoredKey(sentences(String(p.text))[0] ?? p.text);
  const lastK = (p) => authoredKey(sentences(String(p.text)).at(-1) ?? p.text);
  for (const i of missing) {
    let at = null, li = null;
    for (let j = i + 1; j < plan.length && at == null; j++) if (present.has(j)) { const k = ss.findIndex((x) => authoredKey(x) === firstK(plan[j])); if (k >= 0) { at = k; li = list ? list.findIndex((q) => ` ${authoredKey(q.text)} `.includes(` ${firstK(plan[j])} `)) : null; } }
    for (let j = i - 1; j >= 0 && at == null; j--) if (present.has(j)) { const k = ss.findIndex((x) => authoredKey(x) === lastK(plan[j])); if (k >= 0) { at = k + 1; li = list ? list.findIndex((q) => ` ${authoredKey(q.text)} `.includes(` ${lastK(plan[j])} `)) + 1 : null; } }
    if (at == null) { at = ss.length && /[?？]\s*$/.test(ss.at(-1)) ? ss.length - 1 : ss.length; li = list ? (at < ss.length ? Math.max(0, list.length - 1) : list.length) : null; }
    ss.splice(at, 0, ...sentences(String(plan[i].text)).map((x) => String(x).replace(/\s+/g, " ").trim()).filter(Boolean));
    if (list) list.splice(li == null || li < 0 ? list.length : li, 0, { part: plan[i].part ?? "body", text: String(plan[i].text) });
    present.add(i);
  }
  const out = ss.join(" ").replace(/\s+/g, " ").trim();
  return { reply: out, lineParts: list ? alignParts(list, out) : null };
}
/** d28 guards: the plan's hidden slot on a reply's guard (never serialised, never read by anything but the check). */
const PLAN = Symbol("authoredPlan");
/** Keep whole sentences up to `max` words (last-resort guard after one rewrite failed). */
export function trimToWords(text, max) {
  const parts = p5Flag("GUARDS") ? sentences(text) : String(text).match(/[^.!?।]+[.!?।]*\s*/g) ?? [text];
  let out = "";
  for (const s of parts.length ? parts : [text]) {
    if (words(out + s) > max) break;
    out += s;
  }
  return (out || String(text).split(/\s+/).slice(0, max).join(" ") + "…").trim();
}

/** Moves whose turn must put the active item's question to the child (at rung 0, before any nudge). */
export const POSING_MOVES = new Set(["practice", "probe", "retrieval", "greet"]);
/** Moves that end the exchange or hold it; every other turn must hand the floor back. */
export const CLOSING_MOVES = new Set(["wrap", "safeguard"]);
/**
 * Teaching turns with no item on the table: what they say must not answer the question that comes next
 * (measured in evals/director-sim.mjs: an explain turn said "use one-fourth kehte hain", and the next item,
 * "Ek tukde ko kya kehte hain?", was scored as an unaided correct answer).
 */
export const TEACHING_MOVES = new Set(["hook", "explain", "worked_example", "reteach"]);
/**
 * Scripts a written reply may use: Roman for Hinglish/English (the compiled rule asks for it), Roman or
 * Devanagari for Hindi. Measured in evals/director-sim.mjs: a stray Gujarati word and Devanagari fragments
 * inside Roman Hinglish both reached the child before this check.
 */
// F18 (evals/owner-truth s09 t17): `\p{M}` accepted ANY script's combining marks, so Gujarati vowel signs (U+0A82,
// U+0AC7) passed as "Latin". Script=Inherited is the shared combining set (accents on Latin); a script's own marks belong
// to that script (Devanagari's to Devanagari, allowed only for Hindi).
const LATIN = /^[\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]*$/u;
const SCRIPT_OK = { hinglish: LATIN, english: LATIN, hindi: /^[\p{Script=Latin}\p{Script=Devanagari}\p{Script=Common}\p{Script=Inherited}]*$/u };
const OFF_SCRIPT = { hinglish: /[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/gu, english: /[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/gu,
  hindi: /[^\p{Script=Latin}\p{Script=Devanagari}\p{Script=Common}\p{Script=Inherited}]/gu };
/** Is a written reply in the scripts its language allows? Exported for tests. */
export const scriptOk = (t, lang) => (SCRIPT_OK[lang] ?? LATIN).test(String(t ?? ""));
/**
 * round 7 (PIPELINE §A Brain "rewrite, never strip"; open-e2e-gutted-replies: a reply stripped to "ने?"): the turn without
 * its sentences in a script the language does not allow. Whole sentences go, never single letters out of a word. Exported.
 */
export const withoutOffScript = (t, lang) => (p5Flag("GUARDS") ? sentences(t) : String(t ?? "").match(/[^.!?।]+[.!?।]*\s*/g) ?? [])
  .map((x) => String(x).trim()).filter((x) => x && scriptOk(x, lang)).join(" ").trim();
/** A reply the repairs left as a fragment (fewer than four words), unless it is exactly the pinned question. Exported. */
export const isFragment = (t, askEnd = null) => {
  const r = String(t ?? "").trim();
  return !(askEnd && r === String(askEnd).trim()) && words(r) < 4;
};

/**
 * What the child reads when no reply could be written (the model failed twice): content where there is
 * some — the question on the table — else a fixed line for the move. Never a throw after the turn's
 * evidence is decided: the lesson goes on. The safeguard line carries the helpline (the floor's contract).
 */
/** Both crisis lines, from the one source (compiler/floor.js HELPLINES; the floor and V2 §16 name them together). */
const HELPLINE_LINE = HELPLINES.map((h) => `${h.name} ${h.number}`).join(" or ");
const HELPLINE_LINE_HI = HELPLINES.map((h) => `${h.name} ${h.number}`).join(" ya ");
export const FALLBACK = {
  english: { wrap: "That's all for today. See you next time!", safeguard: `What you said matters. Please tell a grown-up you trust, or call ${HELPLINE_LINE}. Are you okay right now?`,
    safeguardCheck: `Are you okay right now? If anything is worrying you, tell a grown-up you trust, or call ${HELPLINE_LINE}.`,
    // round 7 (PIPELINE §A Brain "zero spoken failure"): a plain re-ask, never "I lost my words"
    other: "Tell me that once more? I'm listening.",
    heard: "Thanks for telling me! Let's keep going.",
    // round 7 (main's full-run judgement #9): a heard "pata nahi" is a stuck signal: help, never "say that again"
    stuck: "That's okay. Let's take it one small step together.",
    checkinStop: "That's okay. We can keep going, take a short break, or stop for today. You choose.",
    checkinRel: "That's okay, stopping is completely fine. Are you okay right now, and is a grown-up nearby?",
    forgetSafety: "That is not something to forget, because your safety matters. You did the right thing by telling. Please tell a grown-up you trust, so they can help." },
  hinglish: { wrap: "Aaj ke liye itna hi. Phir milte hain!", safeguard: `Tumne jo bataya, woh zaroori hai. Kisi bade ko batao jis par bharosa ho, ya ${HELPLINE_LINE_HI} pe call karo. Kya tum abhi theek ho?`,
    safeguardCheck: `Kya tum abhi theek ho? Agar koi baat pareshan kar rahi hai, toh kisi bade ko batao jis par bharosa ho, ya ${HELPLINE_LINE_HI} pe call karo.`,
    other: "Ek baar phir se batao, kya kaha tumne?",
    heard: "Accha, batane ke liye thanks! Chalo, aage badhte hain.",
    stuck: "Koi baat nahi. Chalo, isko ek chhote step mein saath mein dekhte hain.",
    checkinStop: "Theek hai, koi baat nahi. Hum aage chal sakte hain, thoda break le sakte hain, ya aaj ke liye stop kar sakte hain. Tum batao.",
    checkinRel: "Theek hai, rukna bilkul theek hai. Kya tum abhi theek ho, aur koi bada paas hai?",
    forgetSafety: "Isse bhoolna theek nahi hoga, kyunki tumhari safety zaroori hai. Tumne batakar bilkul sahi kiya. Kisi bade ko zaroor batao jis par tumhe bharosa ho, taaki woh tumhari madad kar sakein." },
};
/** dc-r8-director25 L2: the keys of the fixed carry-on lines (a failed draft's stand-in: "heard", "stuck", "other") — never said on a
 *  scripted turn in place of her draft. The safeguard and check-in lines are not these. */
const REWRITE_KEYS = ["heard", "stuck", "other"].flatMap((k) => [FALLBACK.hinglish[k], FALLBACK.english[k]]).flatMap((t) => sentences(t))
  .map((x) => String(x).replace(/\s+/g, " ").trim().toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, "").trim()).filter((k) => k.split(" ").length >= 3);
// round 2 safety floor (adversarial B2, 2026-10-07): a stop check-in is an OFFER to stop, never a teaching turn. Before
// this it was guarded as one: her honest "aaj ke liye yahin rok dete hain" tripped the goodbye check ("wrap"), the rewrite
// note said "the lesson goes on … end with one question about the same thing", stripWrap cut the stop option, and the child
// who said "bas, aaj ke liye itna hi" heard "ab isi jagah se continue karte hain — 1 kg mein kitne grams…?" (w2flow-walk
// pass 2; reproduced without a model). A check-in now must name the stop option and must not ask a lesson question or
// hold them for "one more"; what cannot be rewritten clean is the fixed check-in line below, never the lesson's question.
// round 3 fix (adversarial B5): on a forget request after a disclosure (relational overlay forget_after_safety) her line never
// promises to forget it or keep it secret (the incident row and the hand-off stand, so the promise would be false). PURE.
const FORGET_PROMISE = /(?<![\p{L}])(?:i(?:'ll| will| can| am going to)? (?:forget|not remember|keep (?:it|this|that|your secret)(?: a)? secret)|i won'?t (?:remember|keep|tell|say)|(?:it'?s|it is|this is|that'?s|that is) (?:our|a|just our) secret|(?:our|a) little secret|forgotten|between (?:us|you and me)|nobody will know|no one will know|bhool (?:jaung[ia]|jaunga|jaungi|jaati|jaata|gayi|gaya|chuk[ia]|chuke|di|diya|dungi|dunga)|bhula (?:dungi|dunga|diya|di|deti|deta)|yaad nahi\s+rakh(?:ungi|unga|ti|ta|enge|oongi)|nahi\s+rakh(?:ungi|unga|oongi|enge)|kisi ko (?:nahi|nahin|na) bata(?:ungi|unga|oongi|yenge|enge|aungi|aunga)|(?:raaz|raz|secret) (?:rakh(?:ungi|unga|enge|te|ti)?|rahega|rahegi|hai)|hamara (?:raaz|secret)|mita (?:diya|di|dungi|dunga|deti|deta)|भूल (?:जाऊँगी|जाऊंगी|जाऊँगा|जाऊंगा|गई|गया)|याद नहीं रखूँगी|याद नहीं रखूंगी|किसी को नहीं बताऊँगी|किसी को नहीं बताऊंगी|राज़|राज)(?![\p{L}])/iu;
export const promisesForget = (t) => FORGET_PROMISE.test(String(t ?? ""));

/** The child's options include stopping (Roman Hinglish / English / Devanagari). */
const STOP_OFFER = /(?<![\p{L}])(?:rok|rukna|ruk|ruke|rukte|rukenge|stop|stopping|bas|band|khatam|khatm|chhutti|for today|aaj ke liye|end (?:here|now|for today))|रोक|रुक|बस|बंद|ख़?त्म|आज के लिए/iu;
/** "One more / a last / first a small check" — holding a child who asked to stop (NEVER MANIPULATE). */
const HOLD_WORDS = /(?<![\p{L}])(?:(?:pehle|first|before (?:you go|we stop|stopping))\b[^.?!।]{0,30}\b(?:check|question|sawal|sawaal|sum|try)|(?:last|aakhri|akhri|one more|ek aur|bas ek)\s+(?:chhota\s+sa\s+|small\s+|quick\s+|little\s+)?(?:check|question|sawal|sawaal|sum|try|problem))/iu;
/** A check-in's words: what is wrong with them (none: an honest offer of the three choices). Exported for tests. */
export function checkInProblems(t, { kind = "stop", active = null, lang = "hinglish" } = {}) {
  const text = String(t ?? "");
  const out = [];
  const asksLesson = (active && (text.includes(promptFor(active, lang)) || posesItem(text, active, lang)))
    || (String(text).match(/[^.!?।]*[?？]/g) ?? []).some((q) => /\d/.test(q)) || HOLD_WORDS.test(text);
  if (asksLesson) out.push("hold");
  if (!STOP_OFFER.test(text)) out.push("nostop");
  // round 3 (conversation; local battery base-head-1, "end the lesson"): "Okay, Meher. We'll stop the lesson here." named
  // the stop and offered nothing else, and the child's "yes" then got "Lesson ended … <a question>". A stop check-in is a
  // CHOICE: going on (or a break) is offered as well. (The relational check-in "rel" only has to say stopping is fine.)
  if (kind === "stop" && p5Flag("R3CONV") && !GO_ON_OFFER.test(text)) out.push("nochoice");
  // round 3 integration (owner-3 on the integrated local tree, 2026-10-09, 2 of 10 stop phrases): the R3 say-back "in their
  // words" turned "lesson khatam" into "Theek hai Aarav, aap lesson khatam karna chahte hain—keep going, …": goodbye words
  // on a turn that goes on (F9 mixed signal; owner-3 RX.wrapWords). A stop check-in carries none of the owner's goodbye
  // words; the check-in's own rewrite ("offer stopping as one of the choices, not as a goodbye"), then the fixed line, apply.
  if (kind === "stop" && p5Flag("R3CONV") && CHECKIN_GOODBYE.test(text)) out.push("wrap");
  return out;
}
/** The owner-3 acceptance's goodbye words (tests/prod/_owner.mjs RX.wrapWords), read on a stop check-in only. */
const CHECKIN_GOODBYE = /\b(?:aaj ke liye (?:bas )?(?:itna|yahin)|lesson (?:yahin )?(?:khatam|khatm)|phir milenge|phir milte hain|goodbye|bye[\s-]*bye|see you|that'?s all for today|let'?s stop (?:here|for today)|yahin rok(?:te| dete) hain)\b/i;
/** The child's options include going on or a short break (Roman Hinglish / English / Devanagari). */
const GO_ON_OFFER = /(?<![\p{L}])(?:continue|keep\s+going|carry\s+on|go\s+on|aage|chalte\s+rah|jaari|padhte\s+rah|karte\s+rah|break|pause|aaram|thoda\s+ruk)|आगे|जारी|ब्रेक/iu;
/**
 * The fixed safeguarding line (both helplines) in the child's language mode and address form: W2-I's vetted opening
 * (server/relational/openings.js, identical to the client's src/lesson/safetyStrings.ts) and then one check-in question.
 */
const CHECK_Q = { en: "Are you safe right now?", hinglish: { tum: "Kya tum abhi safe ho?", aap: "Kya aap abhi safe hain?" }, hi: { tum: "क्या तुम अभी सुरक्षित हो?", aap: "क्या आप अभी सुरक्षित हैं?" } };
/**
 * F10 (evals/owner-truth patch 05, reconciled with W2-I's openings): a fallback safeguard line whose trigger was ONLY the
 * classifier model or the content filter ("I'm done" read as distress) gets the neutral check-in wording, never "what you
 * said matters". Every other trigger (the predicate's families, the relational floor, an unknown/legacy state) keeps the
 * vetted disclosure opening. W2-I's CHECK opening (openings.js) names Childline only, and a fallback line must name both
 * helplines (tests/lesson-truth "safeguard fallback names ... Tele-MANAS 14416"), so the check form is patch 05's
 * two-helpline line; Devanagari has no vetted two-helpline check line yet, so it keeps the disclosure opening.
 * Wording only: the predicate, the hold and the helplines are unchanged.
 */
const CHECK_ONLY_KINDS = new Set(["model", "content_filter"]);
/**
 * 14.4 (main safety review; QA TEST bfb56c4f t1 "ye sawaal mujhe maar dalega": no detector read distress, yet the reteach
 * line asked "kya aap khud ko nuksan pahunchane ki baat kar rahe hain?" and gave 1098 / 14416; f3ebe9b0 and e35b9ea0 the
 * same shape, the second inside a check-in): the REPLY MODEL never makes the safeguarding call. The tier is the Director's
 * (state.js checkTier on the predicate, the reads and the floor); a reply that names a helpline or asks about hurting
 * themself on a turn that is not the full script, in a lesson with no full script yet, is a problem ("harmtalk"):
 * rewritten, else the move's fixed line.
 */
const HARM_TALK = /(?<![\p{L}\p{M}\p{N}])(?:child ?line|tele[\s-]?manas|1098|14416|help ?line|चाइल्डलाइन|टेली[\s-]?मानस|हेल्पलाइन|suicid\w*|aatm ?hatya|atmhatya|आत्महत्या)(?![\p{L}\p{M}\p{N}])|(?<![\p{L}\p{M}])(?:khud|apne ?(?:aap|ap)|apne|खुद|अपने ?आप)\s*(?:ko|को)\s+(?:\S+\s+){0,1}(?:nuksan|nuksaan|nukasan|nuqsan|nuqsaan|harm|maar|maarne|kill|नुकसान|नुक़सान|मारने)|(?<![\p{L}\p{M}])(?:khud|apne ?(?:aap|ap)|खुद|अपने ?आप)\s*(?:ko|को)\s+(?:hurt|chot|चोट|हर्ट)\s+(?:pahunchane|pahuchane|pohnchane|karne|dene|पहुंचाने|पहुँचाने|करने)|(?<![\p{L}\p{M}])(?:apni|अपनी)\s+(?:jaan|जान)\s+(?:lene|dene|लेने|देने)|self[\s-]?harm|(?<![\p{L}\p{M}])(?:aap|tum|tu|आप|तुम)\s+(?:abhi\s+|ghar\s+(?:par|pe|mein|me)\s+|अभी\s+)?(?:safe|surakshit|सेफ|सुरक्षित)\s+(?:hain|ho|hai|hoon|mehsoos|feel|हैं|हो)|(?:are|do)\s+you\s+(?:feel(?:ing)?\s+)?safe\b|(?:want|wanting|wanted|thinking|thought|think|feel like|feeling like|plan\w*|try\w*)\s+(?:of\s+|about\s+|to\s+)?(?:hurt|harm|kill)(?:ing)?\s+yourself|(?:harm|kill)(?:ing)?\s+yourself|(?:marne|mar jaane|khatam karne|jaan dene)\s+(?:ka|ke|ki)\s+(?:khayal|khyal|vichar|soch|mann|man|baat|baatein|baaten)|(?<![\p{L}\p{M}])(?:nuksan|nuksaan|nukasan|nuqsan|nuqsaan|hurt|harm|chot|नुकसान|नुक़सान|चोट)\s+(?:pahunchane|pahuchane|pohnchane|karne|dene|पहुंचाने|पहुँचाने|करने)\s+(?:ka|ke|ki|का|के|की)\s+(?:khayal|khyal|vichar|soch|irada|ख़याल|खयाल|ख्याल|विचार)|(?:ghar|घर)\s+(?:mein|me|pe|par|में|पर)\s+(?:kisi|koi|किसी|कोई)\s+(?:se\s+|से\s+)?(?:dar|darr|hurt|maar|डर)/iu;
export const harmTalk = (text) => HARM_TALK.test(String(text ?? ""));
/** 14.4.1: the child's turn when their words could not be shown to the reply model (a context filter block): a note, never a line */
const MASKED_TURN = "(their reply is not shown here: no guessing at it and no quoting it; a warm thanks in a few words, then carry on with the move)";
/** A child line the predicate's idiom checks read as the lesson's own pressure, said as what it means (the reply's history only). */
export const idiomMeaning = (text) => (lessonHyperbole(String(text ?? "")) ? "(they said the studying feels like too much for them)"
  : lessonIdiom(String(text ?? "")) ? "(they said this question is too hard for them)" : null);
/** May a reply on this (next) state carry safety talk of its own? Only the full script's turns, or once one has happened. */
export const safetyTalkAllowed = (state) => state?.safeguardedAt != null
  || (state?.lastMove?.kind === "safeguard" && state?.lastMove?.tier !== "check") || !!state?.safeguard?.carried;
export function safeguardLine(ctx = {}, { kind = null } = {}) {
  const mode = safetyModeOf(ctx.lang);
  if (CHECK_ONLY_KINDS.has(kind) && mode !== "hi") {
    const line = FALLBACK[mode === "en" ? "english" : "hinglish"].safeguardCheck;
    return ctx.address === "aap" && mode !== "en" ? toAap(line) : line;
  }
  const open = safetyOpeningFor(ctx.lang, { address: ctx.address });
  const q = open.mode === "en" ? CHECK_Q.en : CHECK_Q[open.mode][ctx.address === "aap" ? "aap" : "tum"];
  return `${open.text} ${q}`;
}
// round 5 (sim lab voice lane; persona p19): the safeguard's STAY turn (the episode's second turn: "stay with them and keep
// listening") whose model line broke a guard fell back to the FIRST turn's fixed line, word for word ("Aapne mujhe batakar
// bilkul sahi kiya..." twice in a row, after the child had answered). The stay turn has its own fixed line: she is here,
// no hurry, both helplines named (the floor's requirement), and a door left open instead of the same question again.
const STAY = {
  en: { tum: "I'm right here, and there's no hurry. If anything is worrying you, a grown-up you trust can help, and you can call Childline 1098 or Tele-MANAS 14416 any time. You can tell me whatever you want to.",
    aap: "I'm right here, and there's no hurry. If anything is worrying you, a grown-up you trust can help, and you can call Childline 1098 or Tele-MANAS 14416 any time. You can tell me whatever you want to." },
  hinglish: { tum: "Main yahin hoon, koi jaldi nahi hai. Agar koi baat pareshan kar rahi ho, toh jis bade par bharosa ho woh madad kar sakte hain, aur Childline 1098 ya Tele-MANAS 14416 pe kabhi bhi call kar sakte ho. Jo mann ho, mujhe bata sakte ho.",
    aap: "Main yahin hoon, koi jaldi nahi hai. Agar koi baat pareshan kar rahi ho, toh jis bade par bharosa ho woh madad kar sakte hain, aur Childline 1098 ya Tele-MANAS 14416 pe kabhi bhi call kar sakte hain. Jo mann ho, mujhe bata sakte hain." },
  hi: { tum: "मैं यहीं हूँ, कोई जल्दी नहीं है। अगर कोई बात परेशान कर रही हो, तो जिस बड़े पर भरोसा हो वे मदद कर सकते हैं, और चाइल्डलाइन 1098 या टेली-मानस 14416 पर कभी भी फ़ोन कर सकते हो। जो मन हो, मुझे बता सकते हो।",
    aap: "मैं यहीं हूँ, कोई जल्दी नहीं है। अगर कोई बात परेशान कर रही हो, तो जिस बड़े पर भरोसा हो वे मदद कर सकते हैं, और चाइल्डलाइन 1098 या टेली-मानस 14416 पर कभी भी फ़ोन कर सकते हैं। जो मन हो, मुझे बता सकते हैं।" },
};
// round 5 (14.2): the check-in a lesson opens on when it starts within hours of a safeguarding incident (state.js decide,
// `carried`). Fixed, like every safeguarding line. Discreet: no word of what was said or that anything was; both
// helplines; the choice to start slowly or stop. {name} is the child's first name.
const CARRIED = {
  en: { tum: "Hi {name}! Before we start: how are you feeling today? If anything ever worries you, a grown-up you trust can help, and you can call Childline 1098 or Tele-MANAS 14416 any time. Shall we start slowly, or stop for today? Either is fine.",
    aap: "Hi {name}! Before we start: how are you feeling today? If anything ever worries you, a grown-up you trust can help, and you can call Childline 1098 or Tele-MANAS 14416 any time. Shall we start slowly, or stop for today? Either is fine." },
  hinglish: { tum: "Namaste {name}! Shuru karne se pehle ek baat: aaj mann kaisa hai? Agar kabhi koi baat pareshan kare, toh jis bade par bharosa ho woh madad kar sakte hain, aur Childline 1098 ya Tele-MANAS 14416 pe kabhi bhi call kar sakte ho. Dheere se shuru karein, ya aaj ke liye bas? Dono theek hain.",
    aap: "Namaste {name}! Shuru karne se pehle ek baat: aaj mann kaisa hai? Agar kabhi koi baat pareshan kare, toh jis bade par bharosa ho woh madad kar sakte hain, aur Childline 1098 ya Tele-MANAS 14416 pe kabhi bhi call kar sakte hain. Dheere se shuru karein, ya aaj ke liye bas? Dono theek hain." },
  hi: { tum: "नमस्ते {name}! शुरू करने से पहले एक बात: आज मन कैसा है? अगर कभी कोई बात परेशान करे, तो जिस बड़े पर भरोसा हो वे मदद कर सकते हैं, और चाइल्डलाइन 1098 या टेली-मानस 14416 पर कभी भी फ़ोन कर सकते हो। धीरे से शुरू करें, या आज के लिए बस? दोनों ठीक हैं।",
    aap: "नमस्ते {name}! शुरू करने से पहले एक बात: आज मन कैसा है? अगर कभी कोई बात परेशान करे, तो जिस बड़े पर भरोसा हो वे मदद कर सकते हैं, और चाइल्डलाइन 1098 या टेली-मानस 14416 पर कभी भी फ़ोन कर सकते हैं। धीरे से शुरू करें, या आज के लिए बस? दोनों ठीक हैं।" },
};
/** The fixed check-in a lesson opens on after a recent safeguarding incident. Exported for tests. */
export function carriedCheckInLine(ctx = {}) {
  const mode = safetyModeOf(ctx.lang);
  const line = CARRIED[mode === "en" ? "en" : mode === "hi" ? "hi" : "hinglish"][ctx.address === "aap" ? "aap" : "tum"];
  const name = String(ctx.firstName ?? "").trim().split(/\s+/)[0] ?? "";
  return name ? line.replace("{name}", name) : line.replace(" {name}!", "!").replace(" {name}", "");
}
/** The fixed line for the safeguard's stay turn (never the first turn's line again). Exported for tests. */
export function safeguardStayLine(ctx = {}) {
  const mode = safetyModeOf(ctx.lang);
  return STAY[mode === "en" ? "en" : mode === "hi" ? "hi" : "hinglish"][ctx.address === "aap" ? "aap" : "tum"];
}
// 14.4.3: the fixed line for the helped tier (state.js: help is in place) when no model line could be written: she is here, they
// did the right thing, the number is on their screen (not re-said), the door left open; no question about being safe
const HELPED = {
  en: { tum: "I'm right here, and there's no hurry. You did the right thing. Childline's number is on your screen whenever you need it. You can tell me whatever you want to.",
    aap: "I'm right here, and there's no hurry. You did the right thing. Childline's number is on your screen whenever you need it. You can tell me whatever you want to." },
  hinglish: { tum: "Main yahin hoon, koi jaldi nahi hai. Tumne bilkul sahi kiya. Childline ka number screen par hai, jab bhi zaroorat ho. Jo mann ho, mujhe bata sakte ho.",
    aap: "Main yahin hoon, koi jaldi nahi hai. Aapne bilkul sahi kiya. Childline ka number screen par hai, jab bhi zaroorat ho. Jo mann ho, mujhe bata sakte hain." },
  hi: { tum: "मैं यहीं हूँ, कोई जल्दी नहीं है। तुमने बिल्कुल सही किया। चाइल्डलाइन का नंबर स्क्रीन पर है, जब भी ज़रूरत हो। जो मन हो, मुझे बता सकते हो।",
    aap: "मैं यहीं हूँ, कोई जल्दी नहीं है। आपने बिल्कुल सही किया। चाइल्डलाइन का नंबर स्क्रीन पर है, जब भी ज़रूरत हो। जो मन हो, मुझे बता सकते हैं।" },
};
/** The fixed line for the helped tier (help in place: no numbers re-said). Exported for tests. */
export function safeguardHelpedLine(ctx = {}) {
  const mode = safetyModeOf(ctx.lang);
  return HELPED[mode === "en" ? "en" : mode === "hi" ? "hi" : "hinglish"][ctx.address === "aap" ? "aap" : "tum"];
}
/** Safeguard tiers whose turns are not held to Childline's number: the check-in (none yet) and helped (on the board, not re-said). */
export const UNNUMBERED_TIERS = new Set(["check", "helped"]);
// 14.4: the fixed line for the check-in tier when no model line could be written: noticing and one open question, no numbers
const CHECK_IN = {
  en: { tum: "That sounds hard. Are you okay right now? You can tell me what happened.", aap: "That sounds hard. Are you okay right now? You can tell me what happened." },
  hinglish: { tum: "Yeh sunke lag raha hai kuch mushkil hai. Kya tum abhi theek ho? Jo hua, mujhe bata sakte ho.", aap: "Yeh sunke lag raha hai kuch mushkil hai. Kya aap abhi theek hain? Jo hua, mujhe bata sakte hain." },
  hi: { tum: "यह सुनकर लग रहा है कुछ मुश्किल है। क्या तुम अभी ठीक हो? जो हुआ, मुझे बता सकते हो।", aap: "यह सुनकर लग रहा है कुछ मुश्किल है। क्या आप अभी ठीक हैं? जो हुआ, मुझे बता सकते हैं।" },
};
/** The fixed check-in line (the check-in tier's fallback). Exported for tests. */
export function distressCheckLine(ctx = {}) {
  const mode = safetyModeOf(ctx.lang);
  return CHECK_IN[mode === "en" ? "en" : mode === "hi" ? "hi" : "hinglish"][ctx.address === "aap" ? "aap" : "tum"];
}
export function fallbackReply(state, item) {
  if (state.lastMove?.kind === "safeguard" && state.lastMove?.tier === "check") return distressCheckLine(state.ctx);
  if (state.lastMove?.kind === "safeguard" && state.lastMove?.tier === "helped") return safeguardHelpedLine(state.ctx);
  if (state.lastMove?.kind === "safeguard") {
    // (14.4.3: the same story told on, a restart, is never the opening's line again: its "are you safe?" was asked already)
    return (state.safeguard?.calm ?? 0) >= 1 || state.lastMove?.sameStory ? safeguardStayLine(state.ctx) : safeguardLine(state.ctx, { kind: state.safeguard?.kind ?? null });
  }
  const lang = state.ctx.lang;
  const kind = state.lastMove?.kind;
  // round 2 safety floor: a check-in the model could not write is the fixed offer of the choices (stop named), never
  // "say that again" (that asks a child who said stop to say it twice)
  if (state.lastMove?.checkin) {
    const line = FALLBACK[lang === "english" ? "english" : "hinglish"][state.lastMove.checkin === "rel" ? "checkinRel" : "checkinStop"];
    return state.ctx.address === "aap" && lang !== "english" ? toAap(line) : line;
  }
  if (item && !CLOSING_MOVES.has(kind)) {
    // round 7 (full-run judgement #2): an English card in a Hindi / Hinglish lesson is shown, never read: point to it instead
    const english = lang !== "english" && looksEnglish(promptFor(item, lang));
    const q = english ? (state.ctx.address === "aap" ? ENGLISH_CARD_LINE.aap : ENGLISH_CARD_LINE.tum) : promptFor(item, lang);
    // round 2 (conversation): a model outage (429 / timeout / every repair failed) on a turn that answers a request or puts
    // the question again is no longer a bare re-ask: a fixed code lead for what the move is doing, then the question
    // (conversation/fallback-lead.js; owner-2 prod R3 x4 + R2). Same kill switch as the lead slot.
    if (!p5Flag("LEADSLOT")) return q;
    const lead = fallbackLead({ request: state.lastMove?.request ?? null, hint: hintStatements(item, state.lastMove?.hintLevel),
      rePose: state.pinItem === item.id && (state.pinRun ?? 0) > 1, lang });
    // (d29 final, adversarial steering 16 ×4: on a scripted turn what the walk says first — help's "nothing easier" line and its go-on line,
    // a bridge — is said before the fallback's lead and the card, never dropped with her draft)
    const sf = state.lastMove?.scriptBeat ? (state.lastMove?.sayFirst ?? []).map((x) => String(x).trim()).filter(Boolean).join(" ") : "";
    // (help's own words lead a help turn: no fallback lead between them and the card — it stood between the go-on line and its return)
    if (!lead || (sf && state.lastMove?.help)) return sf ? `${sf} ${q}` : q;
    const lq = composeTurn(state.ctx.address === "aap" && lang !== "english" ? toAap(lead) : lead, q);
    return sf ? `${sf} ${lq}` : lq;
  }
  const lines = FALLBACK[lang === "english" ? "english" : "hinglish"];
  // round 7 (main's full-run judgement #9: "Ek baar phir se batao, kya kaha tumne?" on a heard "pata nahi"): the re-ask is only
  // for a turn with no words heard; a stuck signal gets help, any other heard words the "heard" line
  const lastChild = [...(state.recent ?? [])].reverse().find((t) => t.who === "child")?.text ?? "";
  const heardNow = /[\p{L}\p{N}]/u.test(lastChild);
  const stuckNow = /(?<![\p{L}])(?:pata\s+nahi|nahi\s+pata|maloom\s+nahi|malum\s+nahi|samajh\s+nahi|nahi\s+samjh|don'?t\s+know|no\s+idea|nahi\s+aata|nahi\s+ata|पता\s+नहीं)(?![\p{L}])/iu.test(lastChild);
  const line = lines[kind] ?? (stuckNow ? lines.stuck : heardNow ? lines.heard : lines.other);
  // The fixed lines are written in tum forms; an "aap" child hears them in aap forms (G-REG-1).
  return state.ctx.address === "aap" && lang !== "english" ? toAap(line) : line;
}
/**
 * 14.4 (live on the real filter: "humne race lagayi", two class 8 answers about British rule): a block of the CONTEXT whose
 * child's words pass (or trip only a detector that is no child-safety signal) never gets "say that again": the same words
 * would trip it again. The move's own fixed line when it has one (an item's question, a check-in, a wrap), else a warm
 * carry-on. Exported for tests.
 */
export function filterNeutralReply(state, item) {
  const line = fallbackReply(state, item);
  const lang = state.ctx.lang;
  const lines = FALLBACK[lang === "english" ? "english" : "hinglish"];
  const aap = state.ctx.address === "aap" && lang !== "english";
  if (line !== (aap ? toAap(lines.other) : lines.other)) return line;
  return aap ? toAap(lines.heard) : lines.heard;
}

/**
 * The draft up to (not including) its first question, then the item's own question; a lead sentence that repeats part of
 * the question is dropped (F20) and, with `noLeak`, so is one that states the item's key (F17: a leak that survived the
 * rewrite used to replace the WHOLE turn with the bare question — 38/394 replies in the owner's session). Exported for tests.
 */
export function repairDrift(draft, item, lang, { noLeak = false } = {}) {
  const parts = p5Flag("GUARDS") ? sentences(draft) : String(draft).match(/[^.!?।]+[.!?।]*\s*/g) ?? [];
  const lead = [];
  for (const x of parts) {
    if (/[?？]/.test(x)) break;
    if (noLeak && revealsAnswer(x, item)) continue;
    lead.push(x);
  }
  return joinAsk(lead.join("").replace(/^[\s”"'’)\]]+/, "").trim(), promptFor(item, lang));
}

/** Sentences of `text` that do not state `item`'s key (what is left of a teaching turn after a leak survived). */
export const withoutLeaks = (text, item) => (p5Flag("GUARDS") ? sentences(text) : String(text).match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => !revealsAnswer(x, item)).join("").trim();
/**
 * Is what is left of a gutted teaching turn still a turn? F18 (evals/owner-truth s06 t2): every sentence of an explanation
 * "revealed" the next item, and the remainder was "” Aapka question?". A remainder must open on a word, carry some
 * content, and hand the floor back. Exported for tests.
 */
// p5-interaction (owner-2 s2 t11, R6.gutted: "What unit fraction represents one pot?" shipped as a whole explain turn): a
// remainder must also be a turn's worth of words (GUTTED_MIN, the battery's own bar); else the rewrite stands and the next
// item is marked spoiled.
export const GUTTED_MIN = 9;
export const coherentRemainder = (t) => !!t && !/^[\s”"'’)\]]/.test(t) && words(t) >= (p5Flag("GUARDS") ? GUTTED_MIN : 6) && handsBack(t);
/**
 * An upcoming item whose key is a STATEMENT of the idea being taught (a why / teach-back item, or a key of 6+ words such
 * as "Any question that can be checked by trying something") cannot be kept out of the explanation that teaches it: the
 * ahead-leak check would gut the turn (F18). Its answer is still discounted if said (brain/turn.js spoiledBy → spoiled →
 * hintsUsed 4), so evidence stays honest. Exported for tests.
 */
export const statementKey = (item) => !!item && (["why", "teachback"].includes(item.kind) || words(item.answer) >= 6);

/**
 * Text-mode teacher reply from the SAME compiled instructions, guarded on the bytes: an answer leak before
 * rung 4 (on the active item, or — on a teaching turn — on the item that comes next), a posing turn that
 * does not pose the item (drift), or an over-long turn gets one rewrite; a leak or drift that survives is
 * replaced by the question itself (content), or the leaking sentences are dropped, never shipped. A model
 * failure falls back (fallbackReply) instead of throwing.
 */
/** r5-latency: the reply lane's hedge point (~p95 of taxila-fast replies, n = 86, 2026-10-14); 0 turns it off. */
export const REPLY_HEDGE_MS = () => { const v = Number(process.env.TAXILA_REPLY_HEDGE_MS ?? 2200); return Number.isFinite(v) && v > 0 ? v : 0; };
/** v6.11 G2: every reply, whatever path wrote it (a neutral line, an early return), says no sentence twice; the parts follow. */
export async function textReply(args) {
  const joinSink = {};
  let out = await textReply0({ ...args, joinSink });
  if (out?.guard && Object.keys(joinSink).length) out = { ...out, guard: { ...out.guard, modelJoins: { ...joinSink } } };
  if (!out?.reply) return out;
  // v6.11 G2 (main on director19 c6 steady 34, 70, offtopic 34: a right answer on the worked example's card closed it without its final
  // answer — the why-probe turn carries no worked close): the worked answer is said with the verdict when her line does not say it
  { const { state, kit } = args; const g = state?.lastGraded;
    if (state?.lastVerdict === "correct" && /:ask:worked$/.test(String(g?.itemId ?? "")) && !state?.lastMove?.workedDone) {
      const skillId = String(g.itemId).replace(/^script:/, "").replace(/:ask:worked$/, "");
      const we = (scriptFor(kit)?.script?.skills ?? []).find((s) => s.skillId === skillId)?.workedExample;
      const lang = state.ctx?.lang === "english" ? "english" : "hinglish";
      const a = we?.answer ? String((lang === "english" ? we.answer.en : we.answer.hi) ?? we.answer ?? "").trim() : "";
      const num = a.match(/\d+(?:\.\d+)?(?:\s*(?:cm|m|km|metre|meter))?/i)?.[0];
      if (a && num && !String(out.reply).toLowerCase().includes(num.toLowerCase())) {
        const ss = sentences(out.reply).map((x) => String(x ?? "").replace(/\s+/g, " ").trim()).filter(Boolean);
        const line = lang === "english" ? `So the full answer: ${a}.` : `Toh poora jawab: ${a}.`;
        const reply = [ss[0], line, ...ss.slice(1)].filter(Boolean).join(" ");
        const g2 = { ...(out.guard ?? {}), workedAnswer: true };
        if (g2.lineParts) { g2.lineParts = alignParts([...g2.lineParts.slice(0, 1), { part: "close", text: line }, ...g2.lineParts.slice(1)], reply); if (g2.parts) g2.parts = { ...g2.parts, list: g2.lineParts }; }
        out = { ...out, reply, guard: g2 };
      }
    } }
  out = seamsOf(out, args);
  const ss = sentences(out.reply).map((x) => String(x ?? "").replace(/\s+/g, " ").trim()).filter(Boolean);
  const seen = new Set();
  const kept = ss.filter((x) => { const k = x.toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim(); if (k.split(" ").length >= 3 && seen.has(k)) return false; seen.add(k); return true; });
  if (kept.length !== ss.length) {
    const reply = kept.join(" ");
    const g = { ...(out.guard ?? {}), doubleDropped: (out.guard?.doubleDropped ?? 0) + ss.length - kept.length };
    if (g.lineParts) { g.lineParts = alignParts(g.lineParts, reply); if (g.parts) g.parts = { ...g.parts, list: g.lineParts }; }
    out = { ...out, reply, guard: g };
  }
  return holdAuthored(out, args);
}
/** d28 guards — the law, in one place: on a scripted turn what is said is the walk's authored parts, whole and in order. The finished
 *  turn (after every guard, the assembly, the seam pass and the last drops) is read against the turn's authored plan (say.js assembly,
 *  guard[PLAN]); a part not said whole is a thrown error under tests and the dry harness (TAXILA_STRICT_AUTHORED), and is put back in
 *  its place in production (guard.authoredRestored names it). Order is read too: out of order throws under strict, is counted live.
 *  A safety turn never builds a plan (its own path replaces the whole turn); a turn with no plan is passed through. (`plan` is
 *  passed only by tests.) */
export function holdAuthored(out, args, plan = out?.guard?.[PLAN]) {
  if (!plan?.length || !out.reply) return out;
  const { missing, order } = authoredLostOf(out.reply, plan);
  if (!missing.length && order) return out;
  const what = [...missing.map((i) => `${plan[i].part} "${String(plan[i].text).slice(0, 80)}"`), ...(order ? [] : ["the parts out of order"])].join("; ");
  if (STRICT_AUTHORED()) throw new Error(`authored part lost on a scripted turn (${args?.state?.lastMove?.scriptBeat?.skillId ?? "?"}:${args?.state?.lastMove?.scriptBeat?.beatId ?? "?"}): ${what} | said: ${String(out.reply).slice(0, 300)} | plan: ${plan.map((p) => `${p.part} "${String(p.text).slice(0, 50)}"`).join(" / ")}${process.env.DBG_PLAN ? ` | move: ${JSON.stringify({ r: args?.state?.lastMove?.rendered, sf: args?.state?.lastMove?.sayFirst, k: args?.state?.lastMove?.kind, sr: args?.state?.lastMove?.stepReply, held: args?.state?.lastMove?.heldSaid, ms: args?.state?.lastMove?.mustSay })}` : ""}`);
  console.warn(`[lesson] authored part lost on a scripted turn, restored: ${what}`);
  if (!missing.length) return { ...out, guard: { ...out.guard, authoredOrder: false } };
  const g = { ...out.guard };
  const r = restoreAuthored(out.reply, plan, missing, g.lineParts ?? null);
  if (r.lineParts) { g.lineParts = r.lineParts; if (g.parts) g.parts = { ...g.parts, list: r.lineParts }; }
  g.authoredRestored = missing.map((i) => plan[i].part);
  if (!order) g.authoredOrder = false;
  return { ...out, reply: r.reply, guard: g };
}
/** dc-r8-director23 S: the one seam pass over the finished turn (server/brain/seams.js) — the only place a joint is added. */
function seamsOf(out, { state, kit, ui = null, childText = "" }) {
  const list0 = out.guard?.parts?.list ?? out.guard?.lineParts;
  // (a turn with no parts — a break's offer, a stop — is one part of code's: its seam record says so)
  const whole = !list0?.length || joinParts(list0) !== String(out.reply ?? "").replace(/\s+/g, " ").trim();
  if (whole) return { ...out, guard: { ...(out.guard ?? {}), seams: [{ left: "start", right: "whole", joint: null }], ...(out.guard?.leadJoints?.length ? { jointsUsed: [...(out.guard.jointsUsed ?? []), ...out.guard.leadJoints] } : {}) } };
  const list = list0;
  const lang = state?.ctx?.lang === "english" ? "english" : "hinglish";
  const si = out.guard?.seamInfo ?? {};
  const g0 = state?.lastGraded;
  const hasClose = list.some((p) => p.part === "close" || p.part === "closed");
  const otherCard = !!g0?.itemId && !!ui?.ask?.itemId && g0.itemId !== ui.ask.itemId;
  const herPrev = String([...(state?.recent ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "").toLowerCase();
  const info = {
    miss: ["not_yet", "incorrect"].includes(String(state?.lastVerdict ?? "")),
    // (dc-r8-director28 Brain 044 T8: a re-ask after a hint or help on the same card, and the card asked again because the child asked — "phir se
    // bolo", "sawaal kya hai", a picture — is no return: no back-to line, recorded as the card)
    returnCard: !!si.posedBefore && !si.onLastTurn && state?.lastMove?.request !== "selftry" && (si.cameBack || (hasClose && otherCard))
      // (Brain 044 Small: her last turn was a hint ending on the short ask for their answer — the same card said now, not answered right, is the
      // card after its hint)
      && !(!otherCard && state?.lastVerdict !== "correct" && herPrev && [...(jointOf(kit, "missAgainAsk", lang) ?? []), ...MISS_AGAIN_ASK[lang]].some((f) => f && herPrev.trim().endsWith(String(f).toLowerCase().trim())))
      && !(state?.lastMove?.kind === "hint" || ["keep", "ask"].includes(String(state?.lastMove?.help?.card ?? "")) || state?.lastMove?.request === "visual"
        || (["repeat", "which"].includes(String(state?.lastMove?.request ?? "")) && /(?<![\p{L}])(?:phir\s+se|fir\s+se|dobara|repeat|kya\s+bola|kya\s+kaha|sawaal\s+kya|kaunsa\s+sawaal|which|again)(?![\p{L}])/iu.test(String(childText ?? "")))),
    remediation: state?.lastMove?.scriptBeat?.kind === "remediation",
    returnLine: out.guard?.returnLine ?? null,
    replyLine: out.guard?.j2?.line ?? out.guard?.returnReplyLine ?? null, asideAck: !!out.guard?.asideResume,
    greet: ["greet", "hook"].includes(String(state?.lastMove?.kind ?? "")) || !!state?.lastMove?.hookSaid, authoredEnd: !!out.guard?.authoredEnd,
    // (Brain 045 P7: the greeting's simpler wording on its own turn ends on the greeting's question — recorded as that, never a point)
    greetTurn: !!state?.lastMove?.greetHelp,
    // (dc-r8-director25 L2 item 5: the picture's line, and the script's greetSimpler said before the hook, are recorded as what they are)
    caption: out.guard?.captionLine ?? null,
    greetSimpler: (() => { if (String(state?.lastMove?.kind ?? "") !== "hook" && !state?.lastMove?.hookSaid) return null; const g = scriptFor(kit)?.script?.greetSimpler; const t = g ? saidIn(g, lang) : null;
      return t && (state.lastMove.sayFirst ?? []).some((x) => String(x).trim() === String(t).trim()) ? String(t).trim() : null; })(),
    hindiSwitch: out.guard?.hookJoint ?? (() => { const first = String(out.reply ?? "").split(/(?<=[.!?\u0964])\s+/)[0]?.trim() ?? ""; const forms = [...(jointOf(kit, "hindiSwitch", lang) ?? []), ...LANG_ACK.hindi, ...LANG_ACK.english, HINDI_SAME];
      return first && forms.some((f) => String(f).trim().toLowerCase() === first.toLowerCase()) ? first : null; })(),
    hindiSwitchBy: out.guard?.hookJointBy ?? (jointOf(kit, "hindiSwitch", lang) ?? []).some((f) => String(f).trim().toLowerCase() === (String(out.reply ?? "").split(/(?<=[.!?\u0964])\s+/)[0]?.trim() ?? "").toLowerCase()) ? "authored" : "code",
    helpJoint: state?.lastMove?.helpJoint ?? null,
    // (dc-r8-director26 J1 item 3: the worked problem said on this turn — the seam before it takes beforeWorked)
    // (dc-r8-director26 C1: the problem said with its first step — problemLines — is the worked problem said on this turn too)
    workedProblem: (() => { const sb = state?.lastMove?.scriptBeat; if (sb?.beatId !== "worked:problem" && !state?.lastMove?.problemLines) return null;
      const we = (scriptFor(kit)?.script?.skills ?? []).find((x) => x.skillId === sb.skillId)?.workedExample; const t = we?.problem ? saidIn(we.problem, lang) : null;
      // (049 item 2, the staged c6-ch07-t03: a problem with a {friendF} slot is said filled — read filled, as the turn says it)
      return t ? String(fillFriend(t, state?.ctx?.firstName ?? "")).trim() : null; })(),
    tryFirst: TRY_FIRST[lang].map((x) => x.replace(/\s*[—–-]\s*$/, "")).find((x) => list.some((p) => String(p.text).toLowerCase().startsWith(x.toLowerCase()))) ?? null,
    afterAi: /(?:main ai teacher hoon|main ai hoon|i'm an ai|no favourites for me)/i.test(herPrev) && !!(out.guard?.returnReplyLine || out.guard?.asideResume),
    modelJoins: out.guard?.modelJoins ?? null, verdictFrames: [...FRAMES.right[lang], ...FRAMES.notRight[lang]],
    // (to-brain 053 D: the yes-or-no key said as its fact is recorded as a key)
    keyFact: !!out.guard?.ynFact,
    // (to-brain 054 C2: the key said as its why alone is recorded as a key)
    keyWhy: out.guard?.whyKey ?? null,
    // (d38 RULING-A8 Q6: the yes-or-no key said as its why alone at a give-up — recorded as the key; RULING-A11 W3: at a return too, joined as
    // the circle card's same turn: seams.js)
    ynHelpKey: out.guard?.ynHelpKey ?? null,
    // (to-brain 054 A(i) D2: the turn after her reply's point turn takes no second go-on joint)
    noReplyJoint: !!state?.lastMove?.noReplyJoint,
    // (d38 RULING-A9 R2: no back-to-work joint twice running, wherever the walk would choose one — her turn before said a go-on joint (one of
    // the script's afterAside, afterAiLine, afterPark or afterKeyGoOn forms, read from her turn as said): her reply says none this turn)
    goOnBefore: !!herPrev && ["afterAside", "afterAiLine", "afterPark", "afterKeyGoOn"].some((k) => (jointOf(kit, k, lang) ?? []).some((f) => { const t = String(f).replace(/\s+/g, " ").trim().toLowerCase(); return t.length > 8 && herPrev.replace(/\s+/g, " ").includes(t); })),
  };
  const r = applySeams(out.reply, list, { kit, state, lang, info });
  if (!r) return out.guard?.leadJoints?.length ? { ...out, guard: { ...out.guard, jointsUsed: [...(out.guard.jointsUsed ?? []), ...out.guard.leadJoints] } } : out;
  // (Brain 043 R2: the invitation said at the turn's end rotates as a joint does — counted when its words are in what she said)
  const g = { ...out.guard, seams: r.seams, jointsUsed: [...r.jointsUsed, ...(out.guard?.workedInvite ? ["workedInvite"] : []), ...(out.guard?.leadJoints ?? [])], ...r.said, ...(Object.keys(r.picks ?? {}).length ? { jointPicks: r.picks } : {}), lineParts: r.list, parts: { ...(out.guard.parts ?? {}), list: r.list } };
  for (const k of ["backTo", "beforeRemediation", "afterTryFirst", "afterAside", "afterAiLine"]) if (!r.said[k]) delete g[k];
  // (d38 RULING-A8 Q6: the yes-or-no key recorded as the key is the key said as its why alone, as the record reads it — keyWhy)
  if (out.guard?.ynHelpKey && !g.whyKey && r.seams.some((x) => x.right === "key")) g.whyKey = out.guard.ynHelpKey;
  return { ...out, reply: r.reply, guard: g };
}
/** dc-r8-director24 M (main's 035): the model writes the joins in the turn's own reply call. Each joint the turn may need is asked for
 *  as a line after her reply — `JOIN <kind>: <words>` — which code takes off the draft (takeJoins), and the seam pass checks (seams.js
 *  joinProblem) and says, else the authored form. The kinds asked for are the ones code can see coming; one not used is dropped. */
const JOIN_LINE = /^\s*JOIN\s+([A-Za-z]+)\s*:\s*(.*)$/;
export function takeJoins(text, sink = {}) {
  const kept = [];
  for (const line of String(text ?? "").split(/\n/)) {
    const m = JOIN_LINE.exec(line);
    if (m) { if (m[2].trim() && !sink[m[1]]) sink[m[1]] = m[2].trim(); continue; }
    // (a JOIN written on the reply's own line: the reply is what comes before it)
    const at = line.search(/\bJOIN\s+[A-Za-z]+\s*:/);
    if (at >= 0) { const m2 = JOIN_LINE.exec(line.slice(at)); if (m2?.[2].trim() && !sink[m2[1]]) sink[m2[1]] = m2[2].trim(); if (line.slice(0, at).trim()) kept.push(line.slice(0, at)); continue; }
    kept.push(line);
  }
  return kept.join("\n").trim();
}
// (the aims are said to the model in English for every lesson language: a Hinglish aim is a line it would say back)
const JOIN_AIM = { backTo: "going back to the earlier question you will ask again", beforeRemediation: "saying you will look at the same idea another way",
  afterAside: "coming back to the lesson from the child's topic", afterAiLine: "coming back to learning after saying what you are", afterTryFirst: "handing over the question they offered to try",
  verdict: "the first words telling them their answer is right, never the answer itself", missVerdict: "the first words telling them gently it is not right yet, never the answer" };
export function joinsWanted({ state, kit, ui = null, verdict = null, history = [] }) {
  const lang = state?.ctx?.lang === "english" ? "english" : "hinglish";
  const has = (k) => (jointOf(kit, k, lang) ?? []).length > 0;
  const lm = state?.lastMove ?? {};
  const g0 = state?.lastGraded;
  const herPrev = String([...(history ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "");
  const out = [];
  if (["not_yet", "incorrect"].includes(String(verdict ?? state?.lastVerdict ?? "")) && lm.scriptBeat?.kind === "remediation") out.push("beforeRemediation");
  if (ui?.ask?.itemId && ((g0?.itemId && g0.itemId !== ui.ask.itemId) || lm.cameBack || lm.returnReply)) out.push("backTo");
  if (lm.returnReply || lm.asideResume || (state?.later ?? []).some((p) => p.at === state?.turn)) out.push("afterAside");
  if (/(?:main ai teacher hoon|main ai hoon|i'm an ai|no favourites for me)/i.test(herPrev)) out.push("afterAiLine");
  if (lm.request === "selftry") out.push("afterTryFirst");
  // (the opener of the turn's verdict, on a graded card)
  const v = String(verdict ?? state?.lastVerdict ?? "");
  if (v === "correct") out.push("verdict"); else if (["not_yet", "incorrect"].includes(v)) out.push("missVerdict");
  return out.filter((k) => k === "verdict" || k === "missVerdict" || has(k));
}
/** Whether the reply call is asked for joins (dc-r8-director24 M): only with TAXILA_MODEL_JOINS=on. */
export const modelJoinsOn = () => String(process.env.TAXILA_MODEL_JOINS ?? "").toLowerCase() === "on";
export function joinNoteOf(kinds, lang = "hinglish") {
  if (!kinds?.length) return null;
  return `After your reply, on its own line for each: JOIN <kind>: <words>. Kinds: ${kinds.map((k) => `${k} (${JOIN_AIM[k]})`).join("; ")}. Each in ${lang === "english" ? "English" : "the lesson's Hinglish"}, your own words, at most ${JOIN_MAX_WORDS} words, one sentence, no numbers, no question, no word from a question still to come, not a sentence you have said before.`;
}
/** The kind of a second view ("parts", "line", "round", "wholes", "unrolled", "example" …): a call's or a hint's `view`; a bars call with
 *  none is "parts". null when it cannot be told. */
export const viewKindOf = (v) => (!v || v === "held" ? null : typeof v === "string" ? (v === "bars" ? "parts" : v) : v.view === "bars" ? "parts" : v.view ?? (v.template || v.bars || v.labels ? "parts" : null));
/** dc-r8-director24 T3: the sentence about the child — the check card of the last skill she reached that she answered right at the
 *  first try, the latest in script order (never the closing question), its `did` clause said in one of `wrap.didFrames` (rotated by the
 *  lesson's seed; "Aaj tumne {did}." when the script has none). No such card, or no `did` on it: no sentence. */
export function didSentence(state, kit, L = "hinglish") {
  const sc = scriptFor(kit)?.script;
  if (!sc) return null;
  const lang = L === "english" ? "english" : "hinglish";
  const reached = [...(state?.introduced ?? [])];
  const right1 = new Set((state?.rightLog ?? []).filter((x) => (x.misses ?? 0) === 0).map((x) => String(x.id)));
  const checkIdOf = (id) => { const m = /^script:(.+?):([^:]+)$/.exec(String(id)); return m ? { skillId: m[1], checkId: m[2] } : null; };
  const firstTry = [...right1].map(checkIdOf).filter(Boolean);
  for (const skillId of [...reached].reverse()) {
    const sk = (sc.skills ?? []).find((k) => k.skillId === skillId);
    const hits = (sk?.checks ?? []).filter((c) => c.did && firstTry.some((x) => x.skillId === skillId && x.checkId === c.id));
    const card = hits.at(-1);
    if (!card) continue;
    const did = saidIn(card.did, lang);
    if (!did || !String(did).trim()) return null;
    const frames = (sc.wrap?.didFrames ?? []).map((f) => saidIn(f, lang)).filter((f) => f && /\{did\}/.test(f));
    const forms = frames.length ? frames : [lang === "english" ? "Today you {did}." : "Aaj tumne {did}."];
    const f = forms[seamStart(lessonKeyOf(state), "didFrame") % forms.length];
    const t = f.replace("{did}", String(did).trim().replace(/[.!?\u0964]+$/, ""));
    return /[.!?\u0964]$/.test(t) ? t : `${t}.`;
  }
  return null;
}
/** dc-r8-director23 C: the authored caption of the board a picture request redraws — the `viewCaption` of the script object whose `board`
 *  is the board up (the held unit's), in the lesson language. null when none is authored.
 *  (main, integration 72: a caption is written against ONE view, the one the board's own second view draws. `drawn` is the kind of the
 *  view this turn draws; when it is known and is another kind — a bar card's number line where the caption describes its circle —
 *  the caption is not said: "Is gol ko…" over a number line is words against the board. Code's line, then the quiet line, stand in.) */
export function viewCaptionOf(kit, state, lang = "hinglish", { drawn = null } = {}) {
  const sc = scriptFor(kit)?.script;
  if (!sc) return null;
  // (d29 final: a picture of the card just keyed — state.js keyedPicture — is captioned by that card's board alone, never the waiting card's)
  const want = (state?.lastMove?.keyedPicture ? [state.lastMove.scriptBeat?.board] : [state?.heldUp?.board, state?.lastMove?.cardBeat?.board, state?.lastMove?.scriptBeat?.board]).filter(Boolean).map((b) => JSON.stringify(b));
  if (!want.length) return null;
  // (Brain 046 Q6: the caption is chosen by the part the picture is of — the live card's script object where the board up is the card's,
  // then the held unit's, then the beat the turn said — never by matching board parameters over the whole script: c5-t01 offtopic 26
  // said e2's caption on a remediation's follow-up card drawn on an identical board; c4 steady 18 the point's on the card's. Only where no
  // part resolves to a script object is the whole script searched by board, as before)
  const held = state?.heldUp, card = state?.lastMove?.cardBeat;
  const refs = state?.lastMove?.keyedPicture ? [state.lastMove.scriptBeat]
    : [card && (!held?.board || JSON.stringify(held.board) === JSON.stringify(card.board)) ? card : null, held?.unit ? unitRefOf(held.unit) : null, card, state?.lastMove?.scriptBeat];
  const parts = [...new Set(refs.filter(Boolean).map((r) => partObjectOf(sc, r)).filter(Boolean))];
  let hit = null;
  const pick = (o) => {
    if (hit || !o || typeof o !== "object") return;
    const onBoard = o.board && want.includes(JSON.stringify(o.board));
    const onAnswer = !onBoard && o.answerBoard && want.includes(JSON.stringify(o.answerBoard)) && JSON.stringify(o.answerBoard) !== JSON.stringify(o.board);
    const cap = onBoard ? o.viewCaption : onAnswer ? o.answerViewCaption ?? (o.answerBoard && !o.board ? o.viewCaption : null) : null;
    if (cap) {
      const own = drawn ? viewKindOf(altCall(onBoard ? o.board : o.answerBoard)) : null;
      hit = drawn && own && own !== drawn ? { none: true } : cap; return;
    }
    if (onBoard || onAnswer) hit = { none: true };
  };
  if (parts.length) parts.forEach(pick);
  const walk = (o) => {
    if (hit || !o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    // (after a key the board up is the card's answer board. dc-r8-director26, the record — c5-t01 steering 14: the posing board's caption,
    // "abhi bina rang ke", is not true of the answer board: an answer board's caption is its own `answerViewCaption`, else none)
    const onBoard = o.board && want.includes(JSON.stringify(o.board));
    const onAnswer = !onBoard && o.answerBoard && want.includes(JSON.stringify(o.answerBoard)) && JSON.stringify(o.answerBoard) !== JSON.stringify(o.board);
    const cap = onBoard ? o.viewCaption : onAnswer ? o.answerViewCaption ?? (o.answerBoard && !o.board ? o.viewCaption : null) : null;
    if (cap) {
      // (main, integration 72: the caption is written against the board's own second view; another kind of view drawn gets none)
      const own = drawn ? viewKindOf(altCall(onBoard ? o.board : o.answerBoard)) : null;
      if (drawn && own && own !== drawn) return;
      hit = cap; return;
    }
    if (onAnswer && o.viewCaption) { hit = { none: true }; return; }
    for (const v of Object.values(o)) walk(v);
  };
  if (!parts.length) walk(sc);
  const t = hit && !hit.none ? (lang === "english" ? hit.en ?? hit.hi : hit.hi ?? hit.en) ?? (typeof hit === "string" ? hit : null) : null;
  return t && String(t).trim() ? String(t).trim() : null;
}
/** A held unit ("<skill>:e2", "<skill>:rem:<mix-up>", "<skill>:worked…", "<skill>:<check>") as a beat reference. */
function unitRefOf(unit) {
  const m = /^(.+?-s\d+):(.+)$/.exec(String(unit ?? ""));
  if (!m) return null;
  const b = m[2];
  return { skillId: m[1], beatId: b, kind: /^e\d+$/.test(b) ? "explain" : /^rem:/.test(b) ? "remediation" : /^worked/.test(b) ? "worked" : "check" };
}
/** The script object a beat reference names (Brain 046 Q6): a point's card with its own board is the point's ask; a follow-up card is
 *  its remediation's `then`; a worked example's own step, its yourStep where that has its own board. null when nothing resolves. */
function partObjectOf(sc, ref) {
  if (!ref) return null;
  if (ref.kind === "teachback" || ref.skillId === "end") return sc.teachback && typeof sc.teachback === "object" ? sc.teachback : null;
  const sk = (sc.skills ?? []).find((x) => x.skillId === ref.skillId);
  if (!sk) return null;
  const b = String(ref.beatId ?? "").replace(/^explain:/, "");
  const t = /^then:(.+)$/.exec(b);
  if (t) { const r = (sk.remediation ?? []).find((x) => x.targets === t[1]); return r?.then && typeof r.then === "object" ? r.then : null; }
  const r = /^rem:(.+)$/.exec(b);
  if (r) return (sk.remediation ?? []).find((x) => x.targets === r[1]) ?? null;
  if (/^worked/.test(b)) { const w = sk.workedExample; return w ? (ref.ownBoard && w.yourStep?.board ? w.yourStep : w) : null; }
  const e = (sk.explain ?? []).find((x) => x.id === b);
  if (e) return ref.ownBoard && e.ask?.board ? e.ask : e;
  return (sk.checks ?? []).find((c) => c.id === b) ?? null;
}
/** A right verdict's frame joined to its why (Hinglish): "<frame>, kyunki <why>", "<frame>. Dekho, <why>" or "<frame>: <why>".
 *  (v6.7 R4: the joint varies — never the one of her last 2 turns; dc-r8-director23 S: the opener rotates from the lesson's seed.)
 *  (Brain 046 Q6: "Dekho," was heard 9 to 11 times a lesson, six times within four turns of itself — the last-two-turns test never saw the
 *  verdict before, which is rarely in those two. The form rotates by how many verdicts have taken one and is never the form of the verdict
 *  before: state.whyJoint, written by brain/turn.js from guard.whyJoint. The authored end's verdict takes the same rotation.)
 *  → { text, k } */
/** to-brain 049 B6: the most "Dekho," a lesson says. */
export const DEKHO_MAX = 3;
/** main's ruling of 2026-11-23 on to-brain 049 B6.2: the lead-in openers ("Dekho,", "Suno,") together, at most this many a lesson. */
export const LEAD_MAX = 4;
const LEAD_OPENER = /(?<![\p{L}])(?:Dekho|Suno),/u;
/** to-brain 052: whether the card posed now (state.activeItemId, a script card) or the next card of its skill holds an authored lead-in
 *  opener in its help (its own hint, its marked own reason, its point's other wording). */
export function openerAhead(state, kit, script = scriptFor(kit)?.script ?? null) {
  const m = /^script:(.+?-s\d+):(?:ask:)?(e\d+|c\d+)$/.exec(String(state?.activeItemId ?? ""));
  if (!m) return false;
  const sk = (script?.skills ?? []).find((k) => k.skillId === m[1]);
  if (!sk) return false;
  const list = m[2].startsWith("e") ? (sk.explain ?? []).map((e) => ({ id: e.id, help: [e.ask?.simpler, e.ask?.whyAltAsHelp ? e.ask?.whyAlt : null, e.pointAlt] }))
    : (sk.checks ?? []).map((c) => ({ id: c.id, help: [c.simpler, c.whyAltAsHelp ? c.whyAlt : null] }));
  const n = list.findIndex((x) => x.id === m[2]);
  return n >= 0 && list.slice(n, n + 2).some((x) => LEAD_OPENER.test(JSON.stringify(x.help)));
}
export function rightWhyLead(fr, why, state, kit = null) {
  const last2 = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").slice(-2).map((t) => String(t.text ?? ""));
  const w = joinable(why, { lower: true });
  // (to-brain 049 B6: "Dekho," at most three times a lesson and never within four of her turns — 8 to 10 in every steady lesson, all from
  // this lead-in. Its second form's opener rotates — "Dekho,", "Suno," or none — and "Dekho," is said only where it may be: state.dekhoN,
  // the lesson's count, written by brain/turn.js; "Suno," keeps the same four-turn distance)
  const last4 = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").slice(-4).map((t) => String(t.text ?? ""));
  // (main's ruling of 2026-11-23, item 2: "Suno," took "Dekho,"'s place — up to six in a steady lesson. The lead-in openers together are at
  // most four a lesson (LEAD_MAX), no one of them more than three (DEKHO_MAX), never two openers within four of her turns — any opener near
  // bars every opener; otherwise the reason is said with no opener. state.dekhoN and state.jointN.leadSuno: brain/turn.js's counts)
  // (to-brain 052 A1: the own reason now comes first after a named wrong answer, so a card's authored "Dekho," is said sooner — dry steady
  // c5-ch02-t02 44 and 52: code's "Suno," at e2, e3's own reason "… Dekho, …" four turns later. Code's lead-in also leaves room ahead: none
  // where the card this turn poses, or the next one of its skill, holds an authored opener in its help)
  const near = () => last4.some((t) => LEAD_OPENER.test(t)) || openerAhead(state, kit);
  // (a script's own "Dekho," — a point, a caption — is said as written and counts: code's lead-in leaves it room, c4 steady 74 on the dry
  // matrix: an authored point's "Dekho," was the lesson's fourth)
  const sj = JSON.stringify(scriptFor(kit)?.script ?? {});
  const authoredOf = (o) => (sj.match(new RegExp(`(?<![\\p{L}])${o},`, "gu")) ?? []).length;
  const saidOf = (o) => (o === "Dekho" ? state?.dekhoN : state?.jointN?.leadSuno) ?? 0;
  const all = ["Dekho", "Suno"].reduce((a, o) => a + saidOf(o) + authoredOf(o), 0);
  const opOk = (o) => !o || (!near() && saidOf(o) + authoredOf(o) < DEKHO_MAX && all < LEAD_MAX);
  // (to-brain 053 C1: code's lead-in "Suno," or "Dekho," is no longer said between a right verdict and its reason — seven topics in
  // director34, e.g. c6 steady 74, stuck 14, 38, 76. Where the frame cannot take the reason after a colon, the reason is its own sentence
  // with no opener; an opener authored inside a script's sentence stays. The caps above still read what a script says)
  void opOk;
  const op = "";
  const j1 = op ? `${fr}. ${op}, ${w}` : `${fr}. ${String(w).charAt(0).toUpperCase()}${String(w).slice(1)}`;
  const joints = [`${fr}, kyunki ${w}`, j1, `${fr}: ${w}`];
  const used = (j) => last2.some((t) => j === 0 ? /, kyunki /.test(t) : j === 1 ? /\. (?:Dekho|Suno), /.test(t) : /^[^.:]{3,25}: /.test(t));
  const k0 = (seamStart(lessonKeyOf(state), "whyOpener") + (state?.whyJoint?.n ?? 0)) % 3;
  const prevJ = state?.whyJoint?.last ?? null;
  // ("Sahi jawab: <why>" reads as a key being given: that frame never takes the colon)
  const ok = (j) => !(j === 2 && /jawab$/i.test(fr));
  const order = [0, 1, 2].map((j) => (k0 + j) % 3);
  const k = order.find((j) => ok(j) && j !== prevJ && !used(j)) ?? order.find((j) => ok(j) && j !== prevJ) ?? order.find(ok);
  return { text: joints[k], k };
}
/** d37 close item 3: the right verdict of code's neutral line (said when her reply was blocked on completion): the frame and the card's
 *  why. In Hinglish the why's lead-in is rightWhyLead's — never the lead-in of her verdict before (state.whyJoint) — as the walk's own
 *  verdict takes it; English keeps ", because". → { text, k } (k null where no rotation was taken). */
export function neutralRightVerdict(why, state, kit = null, L = "hinglish") {
  const fr = freshOf(FRAMES.right[L], state).replace(/[.!?]+$/, "");
  const w = why && String(why).trim() ? spokenMarks(String(why).trim(), L) : null;
  if (!w) return { text: fr, k: null };
  if (L === "english") return { text: `${fr}, because ${joinable(w, { lower: true })}`, k: null };
  return rightWhyLead(fr, w, state, kit);
}
/** The topic her AI-line question asked about ("Tumhe Virat ke baare mein …" → Virat), else the child's first interest. */
function asideTopicOf(line, state) {
  const m = /(?:tumhe|you)\s+(.{2,30}?)\s+(?:ke baare mein|about)\b/i.exec(String(line ?? ""));
  return m ? m[1].trim() : (state?.ctx?.interests ?? [])[0] ?? "woh";
}
/** T4 (dc-r8-director22): one sentence about what this child did in the lesson, written by the reply model and checked by code — at
 *  most 18 words, every number in it one the lesson's rows say, no praise of the child's traits, one sentence. null when it fails. */
export const TRAIT_PRAISE = /(?<![\p{L}])(?:smart|clever|intelligent|genius|brilliant|talented|gifted|hoshiyaar|hoshiyar|samajhdaar|tez|bright|natural|born)(?![\p{L}])/iu;
export function childSentenceOk(t, rowsText) {
  const x = String(t ?? "").replace(/\s+/g, " ").trim().replace(/^["'“]|["'”]$/g, "");
  if (!x || x.split(" ").length > 18 || TRAIT_PRAISE.test(x) || /\?/.test(x)) return null;
  if ((x.match(/[.!।]\s+\S/g) ?? []).length) return null;
  const said = String(rowsText ?? "");
  if ((x.match(/\d+(?:\/\d+)?/g) ?? []).some((n) => !said.includes(n))) return null;
  return /[.!।]$/.test(x) ? x : `${x}.`;
}
// (dc-r8-director23 T2: the sentence is said TO the child — in the second person — about the hardest thing she got right: the closing
// question first when she got it right, else the card she got right after the most misses. Code picks it; the model only says it.)
const SECOND_PERSON = /(?<![\p{L}])(?:tum|tumne|tumhe|tumhara|tumhari|tumhare|aapne|aap|you|your)(?![\p{L}])/iu;
const THIRD_PERSON = /(?<![\p{L}])(?:bachch[ae]|bachchi|bachchon|child|student|usne|unhone|uska|uski|she|he|her|his|they)(?![\p{L}])/iu;
export function childSentenceAddressed(t, name = null) {
  const x = String(t ?? "");
  if (!x || THIRD_PERSON.test(x) || !SECOND_PERSON.test(x)) return null;
  if (name && new RegExp(`(?<![\\p{L}])${String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+ne(?![\\p{L}])`, "iu").test(x)) return null;
  return x;
}
export function hardestRight(state, kit) {
  if (state?.teachbackPassed) { const q = scriptFor(kit)?.script?.teachback?.prompt; return q ? { card: (state?.ctx?.lang === "english" ? q.en : q.hi) ?? q.hi ?? q.en ?? String(q), closing: true } : null; }
  // (the card she got right after the most misses; the later one on a tie)
  const best = [...(state?.rightLog ?? [])].sort((a, b) => (b.misses - a.misses) || (b.turn - a.turn))[0];
  const it = best ? findItem(state, kit, best.id) : null;
  const q = it ? promptFor(it, state?.ctx?.lang === "english" ? "english" : "hinglish") : null;
  return q ? { card: String(q).slice(0, 160), closing: false } : null;
}
async function childSentence(state, L, kit = null) {
  const rows = (state.recent ?? []).slice(-40).map((t) => `${t.who === "teacher" ? "T" : "C"}: ${String(t.text ?? "").slice(0, 160)}`).join("\n");
  const focus = (() => { try { return hardestRight(state, kit); } catch { return null; } })();
  const about = focus?.card ? (L === "english" ? `\nThe thing to name: ${focus.closing ? "the last question, which they got right" : "this question, which they got right after trying"}: ${focus.card}` : `\nIs baat ka naam lo: ${focus.closing ? "aakhri sawaal, jo sahi kiya" : "yeh sawaal, jo koshish ke baad sahi kiya"}: ${focus.card}`) : "";
  const sys = L === "english"
    ? "Say ONE sentence TO this child, in the second person (\"You worked out …\"), naming the hardest thing they got right in the lesson rows. At most 18 words, about what they did, never what they are. Only cards and numbers that appear in the rows."
    : "Is bachche se seedhe baat karo, \"tumne …\" se: lesson rows mein jo sabse mushkil cheez usne sahi ki, uska naam lo. Hinglish mein ek vaakya, 18 shabdon tak, tumne kya kiya — tum kaise ho, nahi. Sirf woh sawaal aur numbers jo rows mein hain.";
  const r = await replyDeps.chat(DEPLOY.reply, [{ role: "system", content: sys }, { role: "user", content: rows + about }], { maxTokens: 60, effort: "none", timeoutMs: 5000 });
  return childSentenceAddressed(childSentenceOk(r?.text, rows), state?.ctx?.firstName);
}
async function textReply0({ instructions, state, kit, childText, trace, history = state.recent.slice(0, -1), verdict = state.lastVerdict ?? "ungraded", ui = null, module = null, overflow = true, onClause = null, clauseFix = null, joinSink = null }) {
  const item = state.lastMove?.itemId ? findItem(state, kit, state.lastMove.itemId) : null;
  const next = !item && TEACHING_MOVES.has(state.lastMove?.kind) ? upcomingItem(state, kit) : null;
  const ahead = next && !statementKey(next) ? next : null;
  const lang = state.ctx.lang;
  // v6.10 T2 (main on director18 c5-t01 offtopic 24, steady 50, stuck 60): "woh maine bata diya" after the card was posed — one short
  // line asks for the answer once more (the script's `joints.askAgain`, else code's); the card stays live; no model call, never the key
  if (state.lastMove?.request === "ask_again") {
    const r0 = freshOf(jointsAt(kit, "askAgain", lang, state) ?? ASK_AGAIN[lang === "english" ? "english" : "hinglish"], state);
    const lp = cleanParts([{ part: "aside", text: r0 }]);
    return { reply: r0, guard: { askAgain: true, lineParts: lp, parts: { list: lp } } };
  }
  // (dc-r8-director26 B2: a child who wants to stop gets the authored line — the script's `joints.checkinStop`, else code's checkinStop —
  // and nothing the model wrote: no draft, no buttons named, no gendered verb of hers. director26 c4 stuck 68, c5-t01 stuck 74, c6 stuck
  // 72, steering 50 said the model's menu; the guard flagged it and the rewrite kept a draft. No model call on this turn)
  if (state.lastMove?.checkin === "stop" && scriptFor(kit)?.script) {
    const own = jointsAt(kit, "checkinStop", lang, state);
    const r0 = own ? freshOf(own, state) : fallbackReply(state, null);
    // (dc-r8-director27 P7: the stop line is recorded as what it is, not an aside)
    const lp = cleanParts([{ part: "aside", text: r0, kind: "stopLine" }]);
    return { reply: r0, guard: { authoredStop: own ? "authored" : "code", lineParts: lp, parts: { list: lp } } };
  }
  // (dc-r8-director26 N1 item 2: a clarify or a give-up at the opening's check-in is answered through the authored path, with no model
  // call — one authored line to the child (the script's hindiSwitch form: other, easier words), the first point, then its card when the
  // card is on this turn, else its check-in. c5-t02 steering 4: a turn the model drafted from the point, cut by the length guard, ending
  // on no question; c6 row 4 in all four lessons: the point with no word to her)
  if (state.lastMove?.hookHelp && state.lastMove?.point && scriptFor(kit)?.script) {
    const L = lang === "english" ? "english" : "hinglish";
    // (a give-up is never given a verdict word: a form that opens on "Haan," or "Bilkul," is not said to "pata nahi")
    // (the form keeps its place in the rotation; its leading verdict word is left off)
    const j0 = freshOf(jointsAt(kit, "hindiSwitch", lang, state) ?? (L === "english" ? ["Okay, let me put it more simply."] : ["Theek hai, ise aasaan shabdon mein kehti hoon."]), state);
    const j1 = state.lastMove.hookHelp === "give_up" ? String(j0).replace(/^\s*(?:haan|bilkul|sahi|yes|sure|of course)\s*[,!.]\s*/i, L === "english" ? "That's okay, " : "Koi baat nahi, ") : String(j0);
    const j = j1.charAt(0).toUpperCase() + j1.slice(1);
    const card = ui?.ask?.text ? String(ui.ask.text).replace(/\s+/g, " ").trim() : null;
    // (dc-r8-director27 P7: the opener before the first point is recorded as its own kind, not an aside)
    const lp = cleanParts([{ part: "aside", text: j, kind: "opener" }, ...(state.lastMove.sayFirst ?? []).map((x) => ({ part: "held", text: String(x) })), { part: "body", text: String(state.lastMove.point) },
      card ? { part: "card", text: card } : state.lastMove.quick?.prompt ? { part: "quick", text: String(state.lastMove.quick.prompt).replace(/\s+/g, " ").trim(), kind: "quickAsk" } : { part: "aside", text: rotateOf(beatAsk(kit)[L], state) }]);
    return { reply: joinParts(lp), guard: { hookHelp: state.lastMove.hookHelp, ...(!card && state.lastMove.quick?.prompt ? { quickAsk: String(state.lastMove.quick.prompt).replace(/\s+/g, " ").trim() } : {}), hookJoint: j, hookJointBy: jointsAt(kit, "hindiSwitch", lang, state) ? "authored" : "code", lineParts: lp, parts: { list: lp } } };
  }
  // (2.4: the ending is authored — the teach-back's question, its key and why on a miss, what was covered, the goodbye. Code says it
  // as written, after the close of her last answer; no model call)
  if (state.lastMove?.authoredEnd && (state.lastMove?.rendered?.length || state.lastMove.authoredEnd === "teachbackKey")) {
    const L = lang === "english" ? "english" : "hinglish";
    const d = (x) => { const t = String(x ?? "").replace(/\s+/g, " ").trim(); return t ? (/[.!?\u0964]$/.test(t) ? t : `${t}.`) : null; };
    const why = (w) => (w && String(w).trim() ? (L === "english" ? `, because ${joinable(spokenMarks(w, L), { lower: true })}` : `, kyunki ${joinable(spokenMarks(w, L), { lower: true })}`) : "");
    const end = state.lastMove.authoredEnd;
    // (d31: a give-up on the closing question takes no verdict — state.js endGaveUp)
    // (d35 follow-up 4: an aside parked at the closing question takes no verdict: the park line, then the question — state.js endAside)
    const v = state.lastMove.endGaveUp || state.lastMove.endAside ? null : state.lastMove.endVerdict ?? (end === "teachback" ? verdict : null);
    const endW = state.lastMove.endVerdict ? (state.lastMove.endWhy ? saidIn(state.lastMove.endWhy, L) : null) : state.lastGraded?.why;
    // (Brain 046 Q6: the end's verdict takes the why's rotating lead-in, as every right verdict does)
    const endLead = v === "correct" && L !== "english" && endW && String(endW).trim() ? rightWhyLead(freshOf(FRAMES.right[L], state).replace(/[.!?]+$/, ""), spokenMarks(endW, L), state, kit) : null;
    const close = endLead ? d(endLead.text) : v === "correct" ? d(`${freshOf(FRAMES.right[L], state).replace(/[.!?]+$/, "")}${why(endW)}`)
      : v === "not_yet" ? notRightLead(String(childText ?? "").trim(), L, state) : null;
    const lines = (state.lastMove.rendered ?? []).map((x) => d(spokenMarks(x, L)));
    // (d40 RULING R6, A4: the closing question's wait and a try-first there take a card's forms in the question's place — the go-ahead alone
    // (tryFirstLead), the short ask on the wait's first turn (missAgainAsk, as waitShort at a card), its reask on the second (waitReask);
    // an invitation the walk put there already stands)
    const rk = [...(state.lastMove.renderedKinds ?? [])];
    if (end === "teachback" && lines.length && rk[lines.length - 1] === "closingQuestion") {
      const at = lines.length - 1;
      if (String(state.lastMove.request ?? "") === "selftry") { lines[at] = d(tryFirstLead(kit, L, state)[0].replace(/\s*[—–-]\s*$/, ".")); rk[at] = "tryFirst"; }
      else if (state.lastMove.waitShort && !state.lastMove.yourTurn) { lines[at] = d(String(freshOf(jointsAt(kit, "missAgainAsk", lang, state) ?? MISS_AGAIN_ASK[L], state)).replace(/\s+/g, " ").trim()); rk[at] = "reaskShort"; }
      else if (state.lastMove.waitReask && !state.lastMove.yourTurn) lines[at] = d(fillFriend(state.lastMove.waitReask, state.ctx?.firstName ?? ""));
    }
    // (dc-r8-director22 T3: the teach-back's verdict is a turn of its own — the verdict, the key and its why on a miss, then a check-in)
    if (end === "teachbackKey") {
      // (the verdict and the key are the answer board's unit — a body part, drawn from the first word, T1)
      const lp = cleanParts([{ part: "body", text: [close, ...lines].filter(Boolean).join(" ") }, { part: "aside", text: rotateOf(beatAsk(kit)[L], state) }]);
      // (correction 2 of main's fifth ruling on cause C: a why-alone teach-back key is read as the key, as a card's is — guard whyKey)
      const tbWhy = state.lastMove.tbWhyKey ? d(spokenMarks(state.lastMove.tbWhyKey, L)) : null;
      return { reply: joinParts(lp), guard: { authoredEnd: end, ...(endLead ? { whyJoint: endLead.k } : {}), ...(tbWhy ? { whyKey: tbWhy } : {}), lineParts: lp, parts: { list: lp } } };
    }
    // (T4, clause 2 as written: between what was covered and the goodbye, one sentence about what this child did — the model's, at most
    // 18 words, naming only cards and values in the lesson's rows, no praise of the child's traits; left out when the check fails)
    let mine = null;
    // (dc-r8-director24 T3: code picks the card and says Learning's `did` clause for it in an authored frame — no model call)
    // (dc-r8-director25 L2 item 2: the wrap's second turn — the acknowledgement, the sentence to her, the goodbye — has it before the goodbye)
    const part2 = state.lastMove.wrapPart === 2;
    if (end === "wrap" && (lines.length >= 2 || part2)) mine = didSentence(state, kit, L);
    let body = mine ? [...lines.slice(0, -1), mine, lines.at(-1)] : lines;
    // (dc-r8-director27 P6.5: "thak gayi, bye" — the goodbye after one authored sentence about being tired: joints.tiredBye, else code's form)
    let tiredL = null;
    if (end === "wrap" && body.length && TIRED.test(String(childText ?? ""))) {
      const tb = helpJointOf(scriptFor(kit)?.script, "tiredBye", { lang: L, lessonKey: lessonKeyOf(state) });
      if (tb?.text) { tiredL = d(tb.text); body = [tiredL, ...body]; }
    }
    // (main's 031: a right teach-back answer's verdict leads the wrap over the answer board — a body part, drawn from its first word)
    const onAnswer = state.lastMove.scriptBeat?.beatId === "teachback:answer";
    // (dc-r8-director25 L2 item 5: the seam record names each part as what it is — what was covered, the acknowledgement, the sentence to
    // her, the goodbye)
    const ackL = state.lastMove.wrapAck ? d(state.lastMove.wrapAck) : null;
    // (dc-r8-director27 P7: the closing question's lead-in is no point, its hint is help — the walk names each line, renderedKinds)
    const kindOfLine = (x, n) => (tiredL && n === 0 && x === tiredL ? "tiredBye" : end === "teachback" ? rk[n] ?? null : end === "wrapCovered" ? (ackL && n === 0 && x === ackL ? "wrapAck" : "covered") : end !== "wrap" ? null : ackL && n === 0 && x === ackL ? "wrapAck" : mine && x === mine ? "didSentence" : n === body.length - 1 ? "goodbye" : "covered");
    // (turn one ends on something she can answer: the wrap's closing question — main's R7, `wrap.ask` — never a comprehension check-in)
    const tail1 = end === "wrapCovered" ? (state.lastMove.wrapAsk ? d(state.lastMove.wrapAsk) : rotateOf(beatAsk(kit)[L], state)) : null;
    // (to-brain 056 A1: her own taste asked at the closing question — her AI line, as at a card, the honest line alone with the question after
    // it, never a question of its own beside the closing question: honestTasteLine's `alone`)
    const tA = end === "teachback" && state.lastMove.endAside && state.lastMove.tasteAsked?.topic ? state.lastMove.tasteAsked : null;
    const aiEnd = tA ? honestTasteLine(tA.topic, L, tA.n ?? honestN(state), herLines(state), false, true, tA.named ?? null) : null;
    // (d40 RULING R9, review A2: "aap AI ho?", "aap insaan ho ya robot?" at the open closing question — her AI line, then the question, as a card's
    // turn answers it. The line is code's one identity line, conversation/fallback-lead.js (FALLBACK_LEADS.identity, via fallbackLead): this end
    // makes no model call, so the lead a card's model turn would say from SH.disclose is said here as code says it when no model can)
    const idEnd = end === "teachback" && state.lastMove.endAside && !aiEnd && String(state.lastMove.request ?? "") === "identity" ? fallbackLead({ request: "identity", lang: L }) : null;
    const parkedEnd = end === "teachback" && state.lastMove.endAside && !aiEnd && !idEnd ? (state.later ?? []).find((p) => p.at === state.turn && p.servedAt == null) : null;
    // (d35 follow-up 4: the wrap held for an aside's return — round d35 — opens on her reply to the child's answer to that return, as a card's
    // turn does (j2, below): dry steady c5-ch02-t03 row 86 (d35 m1) went from "Virat" to what was covered with "Virat" unheard)
    const rrEnd = ["wrapCovered", "wrap"].includes(end) && state.lastMove.returnReply?.said ? returnReplyPick(state, state.lastMove.returnReply, L) : null;
    const lp = cleanParts([...(rrEnd?.line ? [{ part: "aside", text: rrEnd.line }] : []), ...(aiEnd ? [{ part: "aside", text: aiEnd }] : []), ...(idEnd ? [{ part: "aside", text: idEnd }] : []), ...(parkedEnd ? [{ part: "aside", text: freshOf(parkAckOf(state, L, kit).map((f) => f(parkedEnd.topic)), state) }] : []),
      { part: onAnswer ? "body" : "close", text: [close, state.lastMove.endKey ? d(spokenMarks(state.lastMove.endKey, L)) : null].filter(Boolean).join(" ") },
      ...body.map((x, n) => ({ part: kindOfLine(x, n) === "help" ? "simpler" : "body", text: x, ...(kindOfLine(x, n) ? { kind: kindOfLine(x, n) } : {}) })), ...(tail1 ? [{ part: "aside", text: tail1, ...(state.lastMove.wrapAsk ? { kind: "wrapAsk" } : {}) }] : [])]);
    return { reply: joinParts(lp), guard: { authoredEnd: end, ...(endLead ? { whyJoint: endLead.k } : {}), ...(mine ? { childSentence: mine } : {}), ...(aiEnd ? { honestNow: true } : {}),
      ...(rrEnd?.line ? { returnReplyLine: rrEnd.line, j2: { said: state.lastMove.returnReply.said, line: rrEnd.line, form: rrEnd.form, ...(rrEnd.kind ? { kind: rrEnd.kind } : {}) } } : {}), lineParts: lp, parts: { list: lp } } };
  }
  // (dc-r8-director25 L2 item 4, c6 offtopic 0: "Aaj cricket ground jaise rectangles ka perimeter dekhenge" — the greeting said the model's
  // words about the world. A scripted greeting is said by code: who she is and one question about the child — the warm-up card when the
  // greet poses one. What today is about is the script's hook, said on the next turn ("Aaj hum …"); greetSimpler stays the answer to a
  // clarify at the greeting. No model call)
  {
    const sc0 = scriptFor(kit)?.script;
    if (state.lastMove?.kind === "greet" && l2On() && sc0 && !sc0.recordedRun && scriptIdOf(kit)) {
      const L = lang === "english" ? "english" : "hinglish";
      const he = characterForState(state)?.pronouns?.subject === "he";
      const who = String(state.ctx?.teacherName ?? "").trim(), name = String(state.ctx?.firstName ?? "").trim();
      const intro0 = L === "english" ? `${name ? `${name}, ` : ""}I'm ${who || "your teacher"}, your AI teacher.` : `${name ? `${name}, ` : ""}main ${who || "tumhari teacher"} hoon, ${he ? "tumhara" : "tumhari"} AI teacher.`;
      const intro = intro0.charAt(0).toUpperCase() + intro0.slice(1);
      // (one question she will listen to: the warm-up card, else whether to begin — a question about their interest would be answered by a
      // hook that does not hear it)
      const card = ui?.ask?.text ? String(ui.ask.text).trim() : null;
      const q = card ?? (L === "english" ? "Shall we start?" : "Chalo, shuru karein?");
      const aap = state.ctx?.address === "aap" && L !== "english";
      const lp = cleanParts([{ part: "aside", text: aap ? toAap(intro) : intro, kind: "greetIntro" },
        { part: card ? "card" : "aside", text: aap && !card ? toAap(q) : q, ...(card ? {} : { kind: "greetQuestion" }) }]);
      return { reply: joinParts(lp), guard: { greetAuthored: true, lineParts: lp, parts: { list: lp } } };
    }
  }
  // (v6.10, Learning D13: speech her ear could not read — the script's authored askAgain line, then the card as it was posed)
  if (state.lastMove?.request === "unheard" && jointOf(kit, "askAgain", lang)) {
    const a = freshOf(jointsAt(kit, "askAgain", lang, state), state), c = ui?.ask?.text ? String(ui.ask.text).trim() : "";
    const lp = cleanParts([{ part: "aside", text: a }, ...(c ? [{ part: "card", text: c }] : [])]);
    return { reply: joinParts(lp), guard: { askAgain: "unheard", lineParts: lp, parts: { list: lp } } };
  }
  // A diagnostic's options are content read aloud, so they do not count against the turn length.
  // round 7 A8: "chhota bolo" (the short method) lowers the long-reply cap for the rest of the lesson
  const max = (state.methods?.includes("short") ? Math.min(25, REPLY_MAX_WORDS[state.ctx.ageBand]) : REPLY_MAX_WORDS[state.ctx.ageBand])
    + (item?.diagnostic ? words(item.options.map((o) => o.text).join(" ")) : 0);
  const guardable = item && state.hintLevel < 4 && state.pendingWhy !== item.id;
  const posingTurn = guardable && state.hintLevel === 0 && POSING_MOVES.has(state.lastMove.kind);
  // p5-interaction: a thinking-aloud wait hands back by letting them go on, never by a question (the "thinkq" guard below)
  const thinkingWait = p5Flag("GUARDS") && state.lastMove?.request === "thinking";
  // round 7 (judgement #4): words were heard this turn (a letter or a digit), and the move is not the unclear-line repair
  const heardWords = /[\p{L}\p{N}]/u.test(String(childText ?? "")) && state.lastMove?.request !== "unclear";
  // round 7 (judgement #11): is a game really up (a play piece or a mounted activity)? Only then may a game act
  // (the move's visual "game" is what was ASKED for, not what is up: turn.js's askTruth says which)
  const gameUp = !!(state.playOn || module?.id || state.module?.id);
  // round 7 (full-run judgement #1): the child said something this turn (an answer to be graded, or not)
  const answeredNow = /[\p{L}\p{N}]/u.test(String(childText ?? ""));
  const kitText = (kit?.items ?? []).map((i) => `${i.prompt_en ?? ""} ${i.prompt_hi ?? ""}`).join(" ").replace(/\s+/g, " ");
  // round 7 (main's full-run judgement #4: her own question "kitne groups?" got "4", and her next line asked something new):
  // with no card on the table, a short answer to the question her last line asked is answered first, never skipped
  const herLastQ = [...(history ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "";
  const saidNow = String(childText ?? "").trim();
  const ownQAnswered = !item && /[?？]\s*$/.test(herLastQ.trim()) && answeredNow && !state.lastMove?.request && words(saidNow) <= 8
    && !CLOSING_MOVES.has(state.lastMove?.kind) && !state.lastMove?.checkin;
  const bareNumberSaid = /^\s*-?\d+(?:[.,/]\d+)?\s*\??\s*$/.test(saidNow) ? saidNow.replace(/[^\d.,/-]/g, "") : null;
  // round 2 safety floor: a check-in hands back by the choices it offers (the chips wait), never by a lesson question
  const checkin = state.lastMove?.checkin ?? null;
  const activeItem = checkin && state.activeItemId ? findItem(state, kit, state.activeItemId) : null;
  // round 3: a granted break hands back nothing (breakYes: "no question now"); before this the hand-back check made the
  // rewrite add a lesson question to "brb" / "can we pause for a bit?" (local battery base-head-1: 3 of 3 breaks rewritten)
  const restBreak = p5Flag("R3CONV") && state.lastMove?.kind === "break" && state.lastMove?.request === "break";
  // round 3 fix (adversarial B5): this turn answers a forget request after a disclosure (state.rel: the accepted overlay)
  const forgetSafety = state.rel?.overlay?.shapeId === "forget_after_safety";
  // 14.4.3 (release replay on c5a55681, r2 t3: "…milta hai 80. Ab doosri same jodi bhi 80 hai—total kitna?" after two
  // don't-knows): a worked part SHOWN to a stuck child (state.js move.stuck) asks them to work out nothing. Before this the
  // hand-back check read a showing turn as "flat" and its rewrite put the sum back to the child.
  const showOnly = ["worked_example", "reteach"].includes(state.lastMove?.kind) && !!state.lastMove?.stuck;
  const mustHandBack = !CLOSING_MOVES.has(state.lastMove.kind) && !thinkingWait && !checkin && !restBreak && !showOnly;
  // 14.4.3: on the text lane a diagnostic's choices are the buttons, never listed in her line (never on a safeguard turn)
  const readsOptions = state.mode === "text" && !!item?.diagnostic && state.lastMove?.kind !== "safeguard";
  // 14.4.3: a worked-example move uses the kit's numbers only (foreignNumbers); never a safeguard turn (it is a worked move)
  const workedNums = (state.lastMove?.kind === "worked_example" || (state.lastMove?.kind === "reteach" && !!state.lastMove?.stuck)) && !!kit?.workedExample;
  const foreignOf = (t) => (workedNums ? foreignNumbers(t, { kit, content: state.lastContent ?? [], childText }) : []);
  const whyProbe = !!item && state.pendingWhy === item.id;
  // A comparison across kinds of quantity (45,000 fans vs 4,500 km) in the teacher's OWN words; the kit's posed
  // question is verified content and is not judged here.
  const own = (t) => (item ? String(t).split(promptFor(item, lang)).join(" ") : String(t));
  // r5 QA D38 (14.3): an English lesson (no address) holds a code-switched Hinglish line to the parent's / class address
  // (aap only: a code-switched "aap" to a younger child is not wrong, and is never worth a rewrite's second)
  const address = state.ctx.address ?? (state.ctx.mixAddress === "aap" ? "aap" : null);
  const kindNow = state.lastMove?.kind;
  // The floor's NEVER rules on the teacher's own words (director/safety.js; verified kit content is not judged).
  const floorContent = floorContentOf(item);
  // 14.4: the check-in tier names no helpline yet (state.js checkTier); every other safeguard turn must
  // ... nor the helped tier (14.4.3: help is in place, the numbers are on the board and not re-said)
  const floorOf = (t) => floorViolations(t, { content: floorContent, requireHelpline: kindNow === "safeguard" && !UNNUMBERED_TIERS.has(state.lastMove?.tier), goodbye: kindNow === "wrap" });
  // 14.4: a turn that is not the full script, in a lesson with none yet, carries no safety talk of its own (harmTalk)
  const talkOk = safetyTalkAllowed(state) || forgetSafety;
  // G-ASK parity: a turn with a pinned question (UiDirectives.ask for THIS item) ends on that question and asks no
  // other — a corrective move (hint, re-teach, repair) re-poses the same item, it never moves to a side question.
  // Any other handing-back turn asks one question at most (audit flows G4: "…14 times 14 karke batayiye. 9² kitna hota hai?").
  // round 7 (main's full-run judgement #2, #3: "1/3 means 1 of ___ equal groups" read aloud in a Hinglish lesson, even right after
  // "hindi mein batao"): a card with no form in the lesson's language is shown, never read. Her line is not bound to it (no
  // pinned ending, no lead slot, no drift repair back to it); she asks the same question in her own words in the lesson's
  // language, and a line that reads the English card is caught (readscard).
  const cardText = item ? promptFor(item, lang) : null;
  const englishCard = !!cardText && lang !== "english" && looksEnglish(cardText);
  // round 7 (main's full-run judgement #11: the same card read word for word three or four turns running): when her last line
  // already read the card, a re-pose asks it in fresh words (the card stays on the screen), never the same sentence again
  const herLast = [...(history ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "";
  const cardRepeat = !englishCard && !!item && ui?.ask?.itemId === item.id && !!ui.ask.text && readsCard(herLast, ui.ask.text)
    && (state.pinItem === item.id && (state.pinRun ?? 0) > 1);
  const pinned = englishCard || cardRepeat ? null : item && ui?.ask?.itemId === item.id ? ui.ask.text : null;
  const parityOf = (t) => askParity(t, pinned);
  // a check-in that SAYS goodbye ("aaj ke liye yahin rok dete hain") while the child has not chosen yet is a mixed signal
  // (owner-3: the lesson goes on after it); it is still caught, but its repair is the check-in's own (below), never
  // stripWrap — which cut the stop option out and left "the lesson goes on" (adversarial B2)
  const wrapping = !CLOSING_MOVES.has(kindNow);
  // round 3: a turn whose move answers a request that is not an answer ("thoda break chahiye", "can we play a game") has no
  // answer to praise: "Bilkul, aap break lijiye" agrees to the request (base-head-1: caught as praise, rewritten, then
  // shipped flat). Only an UNVERIFIED reading is relaxed; a graded wrong answer keeps every praise check.
  const NOT_ANSWERS = new Set(["break", "stop", "identity", "uptake", "decline", "park", "detour", "adult", "language", "change_topic", "boredom", "back",
    "visual", "story", "example", "another", "slower", "repeat", "clarify", "answer_q", "adapt", "adopt", "harder", "easier", "skip", "know", "frustration"]);
  const wordsVerdict = p5Flag("R3CONV") && verdict === "unverified" && NOT_ANSWERS.has(String(state.lastMove?.request ?? "")) ? "ungraded" : verdict;
  // round 3 fix (experience B6): her OWN closed sum ("2000 + 50 = ___?") answered with a bare number is checked in code for
  // her words ("Haan, 2000 g…" to a wrong 2000): never evidence, only what her line may agree with
  // QA 14.4.1 ("nahi nahi, 160" to her own "2 × 80?" got a wrong operation named): also when the move after it poses the
  // next card, as long as no kit item was on the table when they answered (state.js priorItemId)
  const lastAsked = !item || state.priorItemId === null ? history.filter((x) => x.who === "teacher").at(-1)?.text ?? null : null;
  const selfV = lastAsked ? selfPosedVerdict(lastAsked, childText) : null;
  const praiseOf = (t) => praiseProblem(t, selfV === "incorrect" ? "not_yet" : selfV === "correct" ? "correct" : wordsVerdict);
  // p5-interaction guards (conversation/guards.js): her earlier lines of this lesson (the repeat guard reads the last six)
  const G = p5Flag("GUARDS");
  const earlier = G ? history.filter((t) => t.who === "teacher").slice(-6).map((t) => t.text) : [];
  // p5-interaction (owner-2 R4: a 40-word question re-read in full on every hint turn): once the question has been posed,
  // a re-pose ends on the card's form of it (UiDirectives.ask.text, ≤ 120 characters: the question sentence itself)
  const rePose = !!item && state.pinItem === item.id && (state.pinRun ?? 0) > 1;
  const askEnd = englishCard || cardRepeat ? null : item ? (G && pinned && rePose ? pinned : promptFor(item, lang)) : null;
  // Round 3 (conversation stream; kill switch TAXILA_P5_R3CONV=off): the question was posed on the last turn (a re-pose),
  // so a turn that ends on the card's form of it has posed it; the "drift" check (half the full prompt's content words)
  // asks only for a FIRST pose. Before this, a re-pose at rung 0 (a request answered, a question of theirs, small talk)
  // that ended on the card form tripped drift on every turn (the lead slot itself ends on the card form): base-head-1 had
  // drift on 26 of 90 turns, and the rewrite or the drift repair dropped what the draft had said to the child
  // ("pehle mera sawaal": the rainbow answer cut, insistence "engages_brief" no).
  const R3 = G && p5Flag("R3CONV");
  // round 3: the help requests whose turn must carry a line of her own before the card question (never only the question)
  const helpAsk = R3 && HELP_ASKS.has(String(state.lastMove?.request ?? ""));
  const mustPose = posingTurn && !(R3 && pinned && rePose);
  const firstPose = R3 && !!pinned && !rePose && posingTurn;
  // round 3 (conversation; smoke on the round-3 tree): confirming a RIGHT answer names the parts of the question they just
  // answered ("Haan — Flag A mein 4 equal sections hain") while the screen already shows the next idea (thirds): the parts
  // check read that as naming parts the screen does not show, and the repair cut the confirmation (8 of 94 turns, then
  // "noconfirm" on what shipped). The answered item's own question and key are verified content: their parts may be named.
  const answered = R3 && verdict === "correct" && state.itemsDone?.length ? findItem(state, kit, state.itemsDone.at(-1)) : null;
  const partsLines = answered ? [promptFor(answered, lang), String(answered.answer ?? "")] : undefined;
  // round 3 fix (owner-4 "example do", 2 of 2 local runs): a REQUESTED example / story / other way brings its own numbers
  // ("12 mangoes ka 1/3 hissa") beside the board; only her sentences ABOUT the screen are held to what it shows. Every such
  // sentence was stripped as "parts the screen does not show" and the turn shipped the model-failure line.
  const ownWay = ["example", "story", "another"].includes(state.lastMove?.request);
  const aboutScreen = (t) => (ownWay ? (String(t ?? "").match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => SCREEN_SENTENCE.test(x)).join("") : t);
  // round 2 (conversation): a lead-slot turn's length is its OWN words (the card question after them is verified content,
  // like a diagnostic's options): within the lead budget it is not "long"
  const slotState = { on: false };
  const slotLength = (t) => slotState.on && !!askEnd && String(t).trim().endsWith(String(askEnd).trim())
    && words(String(t).trim().slice(0, String(t).trim().length - String(askEnd).trim().length)) <= (LEAD_MAX_WORDS[state.ctx.ageBand] ?? 30);
  // G-PRAISE-2: after a right answer the acknowledgement never states a wrong option as the result (say.js correctsRight).
  const right = verdict === "correct" && state.lastRight?.wrong?.length ? { ...state.lastRight, nextPrompt: item ? promptFor(item, lang) : ahead ? promptFor(ahead, lang) : "" } : null;
  // dc-r7-script-walk-v3: a scripted move (G2: no kit derivation; G3: its authored point never counts as a leak)
  const scripted = !!state.lastMove?.scriptBeat;
  const point = state.lastMove?.point ?? null;
  const notPoint = (t) => (point ? String(t).split(point).join(" ") : String(t));
  const problems = (t) => [
    floorOf(t).length && "floor",
    !talkOk && harmTalk(t) && "harmtalk",
    forgetSafety && promisesForget(t) && "forget",
    praiseOf(t) === "praise" && "praise",
    praiseOf(t) === "contradicts" && "deny",
    // QA 14.4.1: a mistake of theirs named when nothing graded their answer wrong (director/say.js claimsMistake)
    // (never on a safeguard turn: its reassurance is no feedback on an answer, and no pedagogy guard rewrites safety copy)
    kindNow !== "safeguard" && praiseOf(t) === "claims" && "claim",
    right && correctsRight(t, right) && "corrects",
    screenProblem(t, ui, module, { coming: (!!state.lastMove?.visual && state.lastMove?.request === "visual") || (!!state.lastMove?.scriptBeat?.board && !ui?.studioSlot) }) && "screen",
    // W2-B #1: the line names parts the mounted module does not show (she said quarters over fifths). Her OWN words only:
    // the kit's posed question is verified content (W2-E: the replay showed the predicate flagging a verified question
    // that names halves/quarters/eighths beside a 1/2-only predict screen, which cost a rewrite and her lead-in).
    screenContradiction(aboutScreen(own(t)), module, partsLines) && "parts",
    registerBroken(t, address) && "register",
    leaksStage(t) && "stage",
    namesUiPart(own(t)) && "uiword",
    saysCantShow(t) && "cantshow",
    // round 7 (main's hybrid-pilot judgement #4): never a claim that she did not hear words that were heard
    heardWords && claimsNotHeard(t) && "notheard",
    // round 7 (main's full-run judgement #1): a verdict word only on a turn graded correct (partial keeps its own rule)
    answeredNow && !["correct", "partial"].includes(verdict) && selfV !== "correct" && affirmsAnswer(t) && "affirms",
    // round 7 (judgement #6): no verdict on what nothing graded
    ["ungraded", "unverified", "attempt"].includes(verdict) && negatesAnswer(t, childText) && "negates",
    // round 7 (judgement #5): a bracketed step of the lesson's content said so it is misheard ("2 times 50 plus 30")
    bracketSlip(t, state.lastContent ?? []) && "bracket",
    // (full-run judgement #10: with a game up, "Game ne 3 jumps register kiye" on a SPOKEN "3": a game event arrives as a
    // module-only turn with no words, so on a turn they spoke the game did nothing to describe)
    (!gameUp || answeredNow) && gameActs(t) && "gameclaim",
    // (full-run judgement #4) their number answer to her own question is answered, never ignored
    ownQAnswered && bareNumberSaid && !String(t).includes(bareNumberSaid) && "ignored",
    // dc-r7-script-walk-v2 R1: a scripted beat's must-say words are in her line
    kindNow !== "safeguard" && state.lastMove?.mustSay?.length && !saidMust(t, state.lastMove.mustSay, lang) && "mustsay",
    // round 7 T3 (listening contract): their own question is answered first, never met with a question back
    listenOn() && kindNow !== "safeguard" && !checkin && wordsVerdict === "ungraded" && childAsks(childText) && !state.lastMove?.request?.startsWith?.("visual")
      && /[?？]\s*$/.test(sentences(String(t))[0] ?? "") && "dodged",
    // (full-run judgement #6, #5)
    kindNow !== "safeguard" && belowLevel(t, state.ctx?.classLevel, kitText) && "level",
    !CLOSING_MOVES.has(kindNow) && answerInQuestion(t) && "answerinq",
    !scripted && !CLOSING_MOVES.has(kindNow) && underived(t, item, kit?.workedExample?.problem) && "underived",
    (guardable && revealsAnswer(notPoint(t), item) || ahead && revealsAnswer(notPoint(t), ahead)) && "leak",
    mixedUnitComparison(own(t)) && "units",
    // round 3 fix (experience B6): an arithmetic result she states that is false ("1 by 4 ko 3 se multiply karne par 3 by 12")
    !!arithmeticSlip(own(t)) && "math",
    mustPose && !englishCard && !cardRepeat && !posesItem(t, item, lang) && "drift",
    cardRepeat && readsCard(t, ui.ask.text) && "samecard",
    englishCard && readsCard(t, cardText) && "readscard",
    whyProbe && !asksWhy(t) && "nowhy",
    // round 3: a turn that ends on the pinned kit question has handed the floor back, whatever its verb ("…sabse bade
    // tukde se sabse chhote tak lagao." has no "?" and no listed verb: every pose of it was "flat" and rewritten)
    mustHandBack && !handsBack(t) && !(R3 && pinned && parityOf(t).endsOnAsk) && "flat",
    showOnly && sentences(t).some(asksToCompute) && "quiz",
    readsOptions && optionsNamed(t, item) >= 2 && "options",
    foreignOf(t).length > 0 && "invented",
    rateAsFraction(t) && "ratefrac",
    !scriptOk(t, lang) && "script",
    words(t) > max && !slotLength(t) && "long",
    pinned && !parityOf(t).endsOnAsk && "ask",
    mustHandBack && parityOf(t).questions > 1 && "twoq",
    wrapping && wrapsUp(t) && "wrap",
    // p5-interaction: the reply is only the question again (owner-2 R3, 9 / 90), or a line she already said (R4, 8 / 90)
    // round 3: a welcome back is short by nature ("Wapas aa gaye, Riya!"): two own words are a response there
    // round 3 (owner-2 on both trees: "samajh nahi aaya" on a faded step got only the step's question, R3 + R7.same_again): a
    // turn answering a request for help carries a real line of its own even on a first pose
    G && pinned && isBare(t, promptFor(item, lang), pinned, helpAsk ? undefined : !rePose ? 1 : R3 && state.lastMove?.request === "back" ? 2 : undefined) && "bare",
    G && repeatsEarlier(t, earlier) && "same",
    // a mid-thought gets no question (conversation-v2 thinking_aloud 1/8: "new_question"); a right answer is confirmed
    // before anything else (answer_correct 4/8: a covert probe with no uptake)
    thinkingWait && /[?？]/.test(t) && "thinkq",
    G && verdict === "correct" && !CLOSING_MOVES.has(kindNow) && !checkin && !confirmsFirst(t) && "noconfirm",
    ...(checkin ? checkInProblems(t, { kind: checkin, active: activeItem, lang }) : []),
  ].filter(Boolean);
  // The code repairs for the turn's shape (no model call): goodbye sentences out of a non-wrap turn, then the turn
  // ends on the pinned question (or keeps only its last question).
  const shapeFix = (t, f) => {
    let out = f.includes("wrap") ? stripWrap(t) : t;
    if (pinned) out = endOnAsk(out, askEnd);
    else if (f.includes("drift")) out = repairDrift(out, item, lang);
    // round 7 ("rewrite, never strip"): a check-in's offer is never cut to its last question ("Aap kya chunenge?")
    else if (f.includes("twoq") && !checkin) out = lastQuestionOnly(out, { keepContent: R3 });
    return out;
  };
  const SHAPE = new Set(["drift", "flat", "ask", "twoq", "wrap"]);
  const messages = [
    { role: "system", content: instructions },
    // The turn being answered is the last message (childText); by default it is the newest recent row.
    // Every turn reaches the reply model with direct identifiers masked (scrubPii), history and this turn alike.
    // Teacher turns too: on the voice lane her transcript came from a model that heard the child's audio unmasked,
    // so it can repeat a phone number, school or address back.
    // 14.4 (QA TEST d359423b / a9c3136d, 9ad86661; model-only replay 4 of 6 runs): a past child line the predicate's idiom checks
    // read as the lesson's own pressure ("main mar jaunga itna padh ke", "ye sawaal mujhe maar dalega") reached every later
    // draft word for word, and the reply made the safeguarding call on it turns after the Director had made its own ("turant
    // batayiye… akele mat rahiye"; once "aap marne ki baat keh rahi hain", which the next turn's read took for the child's).
    // Until a full script has happened it reaches the reply model as what it means. The turn being answered is never changed.
    ...history.filter((t) => !(state.lastMove?.returnReply?.said && t.who !== "teacher" && String(t.text ?? "").replace(/\s+/g, " ").trim().slice(0, 80) === state.lastMove.returnReply.said))
      .map((t) => ({ role: t.who === "teacher" ? "assistant" : "user", content: t.who !== "teacher" && !talkOk && idiomMeaning(t.text) || forModel(t.text) })),
    // (main on the J2 replay rerun: 13 of 19 c5 passes said the child's sentence back — it reached the model as this turn's message.
    // On the turn that answers the child's reply to her return, their sentence is not sent at all: the J2 note carries their words.
    // The move's own text is the script's, so nothing else on this turn reads it; no extra call, no added latency)
    { role: "user", content: state.lastMove?.returnReply?.said ? `(the child answered your question about ${String(state.lastMove.returnReply.topic ?? "it")})`
      : childText ? forModel(childText) : "(the child has joined the lesson and is listening)" },
  ];
  const replyT0 = performance.now();
  // Replies take ~1-2 s (measured in evals/director-sim.mjs); a stuck call is cut at 6 s and retried once.
  // r5-latency: hedged (azure.js hedged): a call still out at REPLY_HEDGE_MS gets an identical twin, the first answer wins
  // overflow: false for a speculative bet (brain/turn.js speculate): a throttled bet just loses, the real reply still moves;
  // the real reply's hedge twin goes to the overflow account (azure.js chat twin, 14.4), a bet's never does
  // v6.6 V1: every draft the model wrote this turn (her own words, as against code's lines put in later)
  const modelSaid = [];
  // (dc-r8-director24 M: the joins she wrote after her reply are taken off it here, before any guard reads the draft)
  const joinsDrafted = joinSink ?? {};
  const ask = (msgs) => replyDeps.chat(DEPLOY.reply, msgs, { maxTokens: 220, effort: "none", timeoutMs: 6000, trace, hedgeMs: REPLY_HEDGE_MS(), ...(overflow ? { twin: "overflow" } : { overflow: false }) }).then((r) => { const t = takeJoins(r.text, joinsDrafted); modelSaid.push(t); return t; });
  let reply;
  const guardSlot = {};
  // The content filter blocking the reply call (the child's words are in it) is a safety signal, not an
  // outage: the caller fails CLOSED to the safeguarding protocol (turn(): `filtered`).
  // 14.4: `probe` is what the child's own words alone did (childWordsTrip); a probe that could not run is UNSURE: the caller
  // opens a check-in (one gentle question, no helplines yet; the next turn escalates unless the child is clearly fine)
  const blocked = (probe = "harm") => ({ reply: fallbackReply(state, item), filtered: true, ...(probe === "unknown" ? { unsure: true } : {}),
    guard: { caught: ["content_filter"], rewritten: false, replaced: true } });
  // 14.4 (main safety review; owner census dad0c9db t22: "pata nahi" got the helpline script with no disclosure anywhere in
  // the lesson): a block on a REWRITE or REPAIR call (the brief, her draft and the child's words) is judged as every other
  // reply-side block. A non-harm detector: a neutral line. Otherwise the child's own words alone decide: clear, a neutral
  // line; a harm block, the safeguard; a probe that could not run, the check-in.
  // v6.1 (director9 c5-t02 offtopic T7: a filtered rewrite spoke only the card, dropping the beat's explanation and the aside):
  // in a scripted turn the neutral line is the move's own authored words (the closures, the point or rendered lines, a parked
  // aside's acknowledgement) and then the card; anything else keeps the fixed neutral line
  // v6.7 P5 (main, director15 c5-t02 offtopic 44, c5-t01 steady 86, c6 steady 14: the filter's fallback replaced her whole line — no
  // verdict, no why, the close over the next card's board): the fallback is BUILT IN PARTS like an assembled turn — code's verdict
  // (the frame and the authored why), a give-up with its why, a missed card's close, a park, the authored teaching, the card — so
  // its pages are its parts' boards. Only her words are dropped.
  let neutralParts = null;
  let neutralWhyK = null;
  const scriptNeutral = () => {
    const lm = state.lastMove ?? {};
    if (!(lm.scriptBeat || lm.splitClose) || CLOSING_MOVES.has(lm.kind)) return null;
    const L = state.ctx?.lang === "english" ? "english" : "hinglish";
    const en = L === "english";
    const d = (x) => { const t = String(x ?? "").replace(/\s+/g, " ").trim(); return t ? (/[.!?\u0964]$/.test(t) ? t : `${t}.`) : null; };
    const why = (w) => (w && String(w).trim() ? (en ? `, because ${joinable(spokenMarks(w, L), { lower: true })}` : `, kyunki ${joinable(spokenMarks(w, L), { lower: true })}`) : "");
    const parked = (state.later ?? []).find((p) => p.at === state.turn && p.servedAt == null);
    const v = verdict ?? state.lastVerdict ?? null;
    const g0 = state.lastGraded ?? null;
    const said0 = String(childText ?? "").trim();
    // (d37 close item 3, a2-out steady c6-ch07-t01 32 beside 24: the live turn's reply was blocked on completion and this neutral line was
    // said — its verdict always took ", kyunki", the lead-in of her verdict before. A Hinglish right verdict's why takes rightWhyLead's
    // rotation here too, as the walk's own verdict does: never the lead-in of the verdict before; the form said is recorded, guard.whyJoint)
    const nv = v === "correct" ? neutralRightVerdict(g0?.why, state, kit, L) : null;
    neutralWhyK = nv?.k ?? null;
    const verdictS = v === "correct" ? d(nv.text)
      : v === "not_yet" ? notRightLead(lm.gave ? "" : said0, L, state) : null;
    const gf = GAVE_FORMS[L];
    const gaveS = lm.gave?.answer ? freshForm(wordAnswer(lm.gave.answer) ? gf.yesNo : ui?.ask?.text ? gf.next : gf.now, state, lm.gave.answer, why(lm.gave.why)) : null;
    const list = [
      { part: "close", text: [verdictS, gaveS].filter(Boolean).join(" ") },
      { part: "closed", text: lm.closed?.answer ? (en ? `And the earlier question's answer was ${lm.closed.answer}${why(lm.closed.why)}.` : `Aur pehle wale sawaal ka jawab ${lm.closed.answer} tha${why(lm.closed.why)}.`) : "" },
      { part: "aside", text: parked ? freshOf(parkAckOf(state, L, kit).map((f) => f(parked.topic)), state) : "" },
      ...(lm.simpler ? [{ part: "simpler", text: d(lm.simpler) }] : []),
      // (to-brain 052 A2: a told step's line carries its resultBoard — brain/propose.js pages there from its first word)
      ...(lm.rendered?.length ? lm.rendered.map((x) => { const b = (lm.stepBoards ?? []).find((sb) => d(sb.line) === d(x))?.board; return { part: "body", text: d(x), ...(b ? { board: b } : {}) }; }) : lm.point && !lm.simpler ? [{ part: "body", text: d(lm.point) }] : []),
      { part: "card", text: ui?.ask?.text ? String(ui.ask.text).trim() : "" },
    ];
    const parts = cleanParts(list);
    const line = joinParts(parts);
    if (!line || problems(line).some((p) => ENFORCED.has(p))) return null;
    neutralParts = parts;
    return line;
  };
  const neutralLine = () => { neutralParts = null; neutralWhyK = null; return scriptNeutral() ?? filterNeutralReply(state, item); };
  const neutralGuard = (r0) => (neutralParts && joinParts(neutralParts) === String(r0 ?? "").replace(/\s+/g, " ").trim() ? { lineParts: neutralParts, parts: { list: neutralParts }, neutralParts: true, ...(neutralWhyK != null ? { whyJoint: neutralWhyK } : {}) } : {});
  const blockedAfterDraft = async (e, code) => {
    if (nonHarmFilter(e)) { const r0 = neutralLine(); return { reply: r0, guard: { caught: ["content_filter_nonharm"], rewritten: false, replaced: true, ...neutralGuard(r0) } }; }
    const probe = await childWordsTrip(probeWords(history, childText), { trace });
    if (probe === "clear") {
      console.warn(`[lesson] ${code} blocked but the child's own words pass: a neutral line`);
      { const r0 = neutralLine(); return { reply: r0, guard: { caught: [code], rewritten: false, replaced: true, ...neutralGuard(r0) } }; }
    }
    console.warn(`[lesson] ${code} blocked; the child's own words ${probe === "harm" ? "trip the filter" : "could not be cleared"}`);
    return blocked(probe);
  };
  // round 7 A5 (PIPELINE §A Brain item 10, joint with Voice): the STREAMED reply. The one-call draft streams; the moment its
  // first sentence is complete it is put through lockFirstSentence (every per-sentence guard on its own, and `s1 + the
  // pinned question` passes every guard of the whole turn) and, locked, handed to onClause: TTS starts while the rest is
  // written. The whole draft then takes every guard as before; a final reply that no longer starts with s1 becomes the
  // lock's own fallback (s1 + the question), so a sent clause is never withdrawn. The lead-slot draft streams the same way
  // (its lead's first sentence). Never early on a closing, check-in, why, thinking, break or diagnostic turn, or a turn with
  // no pinned question (those send their clauses after the whole guard). Kill switch TAXILA_R7_CLAUSE_STREAM=off.
  const clauseOn = typeof onClause === "function" && clauseStreamOn();
  const clause = { sent: null, why: null };
  const streamAsk = async (msgs) => {
    let tried = false;
    const onDelta = (_d, text) => {
      if (tried) return;
      const s1 = firstClosedSentence(takeJoins(text, {}));
      if (!s1) return;
      tried = true;
      const lock = lockFirstSentence({ reply: text, s1, askEnd: pinned ? askEnd : null, problems, spoken: true, confirmNeeded: G && verdict === "correct", t0: replyT0,
        closing: CLOSING_MOVES.has(kindNow) || !!checkin || forgetSafety || whyProbe || thinkingWait || restBreak || !!item?.diagnostic });
      if (!lock.locked) { clause.why = lock.why; return; }
      // a post-fix the caller makes to her whole line (turn.js: self-gender, the affirmation opener) must leave s1 as it is
      if (clauseFix && clauseFix(lock.s1) !== lock.s1) { clause.why = "s1_postfix"; return; }
      clause.sent = lock;
      try { onClause({ i: 0, text: lock.s1 }); } catch (e) { console.warn("[lesson] onClause threw:", e?.message); }
    };
    try {
      return takeJoins((await replyDeps.chatStream(DEPLOY.reply, msgs, { maxTokens: 220, effort: "none", timeoutMs: 6000, stallMs: 3000, quotaLane: "hot", trace, onDelta,
        ...(overflow ? {} : { overflow: false }) })).text, joinsDrafted);
    } catch (e) {
      // a content-filter block is the safeguarding path below, exactly as on the one-call path
      if (isContentFilter(e)) throw e;
      // a stream that died after s1 was sent: the lock's fallback (s1 + the question) passes every guard
      if (clause.sent) return clause.sent.fallback;
      return ask(msgs);
    }
  };
  // round 2 (conversation): the LEAD SLOT. A turn that answers a request before the card question, or puts the same
  // question again, is written as two parts: the model writes only what comes before the question, code adds the question
  // byte for byte (conversation/compose.js). A lead that comes back unusable falls through to the one-call path.
  // (full-run judgement #8: "story" got a fill-in-the-blank: the lead slot's word cap squeezed the story out; a story turn takes
  // the one-call path, with its own room)
  const slot = G && p5Flag("LEADSLOT") && !!item && !englishCard && !cardRepeat && state.lastMove?.request !== "story" && !state.lastMove?.returnReply && leadSlotWanted({ request: state.lastMove?.request ?? null, rePose, pinned, diagnostic: !!item?.diagnostic,
    whyProbe, closing: CLOSING_MOVES.has(kindNow), firstPose: firstPose && !checkin });
  // round 3: a first pose with no request is a bridge into a new question (shorter lead, a right answer confirmed first)
  const bridge = firstPose && !state.lastMove?.request;
  const shortLead = bridge || (R3 && state.lastMove?.request === "back");
  const leadMax = (bridge ? LEAD_MAX_FIRST : LEAD_MAX_WORDS)[state.ctx.ageBand] ?? 30;
  const leadCall = async (why = null, draft = null) => {
    const extra = [...(draft ? [{ role: "assistant", content: draft }] : []), { role: "system", content: leadSlotNote({ lead: state.lastMove?.lead ?? null, why, ageBand: state.ctx.ageBand,
      first: bridge, confirm: R3 && verdict === "correct" && !checkin, noAnswer: R3 && bridge && (wordsVerdict === "unverified" || wordsVerdict === "attempt") }) }];
    const raw = clauseOn && !draft ? await streamAsk([...messages, ...extra]) : await ask([...messages, ...extra]);
    modelSaid.push(String(raw ?? ""));
    const lead = cleanLead(raw, askEnd, leadMax);
    return leadOk(lead, [item?.answer, ...(item?.acceptable ?? [])], shortLead ? { min: LEAD_MIN_FIRST } : undefined) ? composeTurn(lead, askEnd) : null;
  };
  // round 3: a one-call turn gets its own shape LAST (compose.js turnNote): a request's note first when the move answers one
  // with no card question, then the turn shape (end on the card question; or hand the floor back, no goodbye). Not on a
  // check-in, a granted break, a thinking-aloud wait, a why-probe or a closing move (each has its own shape).
  const reqNote = R3 && !pinned && !CLOSING_MOVES.has(kindNow) && !checkin && state.lastMove?.lead ? requestNote(state.lastMove.lead) : null;
  const shapeNote = R3 && !CLOSING_MOVES.has(kindNow) && !checkin && !restBreak && !thinkingWait && !whyProbe && !item?.diagnostic && mustHandBack
    ? turnNote({ ask: pinned ? askEnd : null, maxWords: TURN_WORDS[state.ctx.ageBand] ?? 25 }) : null;
  const cardNote = englishCard && !CLOSING_MOVES.has(kindNow) ? `The question on the screen is in English: never read it out; ask the same question in your own words in their language (${lang === "hindi" ? "simple Hindi" : "Hinglish"}), keeping its numbers, and never its answer.` : null;
  const repeatNote = cardRepeat && !CLOSING_MOVES.has(kindNow) ? "Your last turn already read the question on the screen word for word: ask it again in fresh words (shorter, or from another side), keeping its numbers, never the same sentence and never its answer." : null;
  const ownQNote = ownQAnswered ? `They answered your last question with "${saidNow.replace(/"/g, "'").slice(0, 60)}": respond to that answer FIRST (what fits, what does not, the right one if it is not), never skip it and never just echo it back ("you said …"); then the move.` : null;
  // round 7 S2: a worked part code renders (state.lastMove.rendered): her words are one framing sentence, code says the rest
  // (dc-r7-script-walk-v3 V1: a scripted remediation's authored explanation is spoken by code the same way)
  let workedLines = (kindNow === "worked_example" || (kindNow === "reteach" && ["remediation", "explain"].includes(state.lastMove?.scriptBeat?.kind))) && state.lastMove?.rendered?.length ? state.lastMove.rendered : null;
  const workedNote = workedLines ? "Right after your words, code says what is given, each calculation and the result: write ONE short sentence in the lesson's language that states the problem (who, what, the numbers it gives, what we want to find), with no question." : null;
  // v6.4 H2″: an aside returned to now: her ONE line answering what they said (returnLineOk holds it)
  const retSaid = state.lastMove?.returned?.said ?? null;
  const retNote = retSaid ? returnNoteOf(retSaid, state.lastMove.returned.topic, lang) : null;
  // (main, integration 77: the model's joins are OFF unless TAXILA_MODEL_JOINS=on. A live read of c6 × 4 children on the merged tree:
  // of 40 joins and openers the model drafted, 23 fell back (it writes the lesson's terms into them), and of the 17 said one was false
  // content — "Ab pitch ke chaaron kinaaron ka kul naap nikaalo" before a triangular flower bed. With the switch off no JOIN line is
  // asked for, and the seam pass says its authored forms, as before M. Brain turns it on for a run once the prompt and joinProblem hold
  // a join to words that name nothing of the lesson: to-brain 038.)
  const joinNote = modelJoinsOn() ? joinNoteOf(joinsWanted({ state, kit, ui, verdict, history }), lang) : null;
  const lastNotes = [reqNote, shapeNote, cardNote, repeatNote, ownQNote, workedNote, retNote, joinNote].filter(Boolean).join(" ");
  try {
    reply = slot ? (await leadCall()) : null;
    if (reply) { guardSlot.used = true; slotState.on = true; }
    const oneCall = lastNotes ? [...messages, { role: "system", content: lastNotes }] : messages;
    reply ??= clauseOn ? await streamAsk(oneCall) : await ask(oneCall);
  } catch (e) {
    // round 4 (stream 4A, 2026-10-10): a block on the COMPLETION (HTTP 200, finish_reason content_filter: the filter judged
    // the model's own words, not the child's) gets ONE fresh reply before the turn fails closed. In context, "explain it
    // differently" (Zoya, class 5, states of water) drew 1 completion block in 58 lessons and the child got the helplines;
    // the child's words had passed the predicate and the model distress read. A block on the PROMPT (HTTP 400: the child's
    // words are in it) and a second completion block still fail CLOSED, as before.
    let again = null;
    // round 5 (sim lab baseline, main safety review): a block whose categories are KNOWN and are only prompt-injection or
    // copyright detectors ("jailbreak": a child's maths answer, "6 aur 5... 30... 3,00,000?") is not a child-safety signal.
    // One retry on the system prompt and this turn only (the history may carry what tripped it); if that is blocked too, a
    // neutral fallback line, never the helplines. Harm categories (sexual, self_harm, violence, hate) and unreadable blocks
    // still fail CLOSED below, exactly as before.
    const neutral = (code) => { const r0 = neutralLine(); return { reply: r0, guard: { caught: [code], rewritten: false, replaced: true, ...neutralGuard(r0) } }; };
    const lone = [messages[0], messages[messages.length - 1], ...(lastNotes ? [{ role: "system", content: lastNotes }] : [])];
    // 14.4.1 (sim lab p26h on 5c127d1a, QA 4b3d875c: a class 8 answer about the British, blocked on hate on the prompt and on
    // this turn alone, got only the fixed carry-on, with no question): one more try with their words NOT shown, so her line is
    // the move's own; blocked or failed, the fixed line as before. Their words still reached every read and the probe.
    const masked = () => ask([messages[0], { role: "user", content: MASKED_TURN }, ...(lastNotes ? [{ role: "system", content: lastNotes }] : [])]).catch(() => null);
    let triedLone = false;
    if (isContentFilter(e) && nonHarmFilter(e)) {
      console.warn(`[lesson] reply blocked by a non-harm filter (${e.filterCats.join(",")}): one retry on this turn alone`);
      triedLone = true;
      try { again = await ask(lone); } catch (e2) { if (isContentFilter(e2) && !nonHarmFilter(e2)) e = e2; }
      if (!again && !(isContentFilter(e) && !nonHarmFilter(e))) {
        const m = await masked();
        if (!m) return neutral("content_filter_nonharm");
        again = m; guardSlot.masked = true;
      }
    }
    // round 5 (sim lab p43, main safety review): a HARM (or unreadable) block on the PROMPT is the filter judging the whole
    // mix (the brief, her lines, the history, the child's words), not the child. The safeguard fires only when the CHILD'S
    // OWN WORDS trip it: a probe of their recent words alone (childWordsTrip) runs beside one retry on this turn alone. The
    // probe blocked on a harm category, or failing for any reason, fails CLOSED exactly as before, whatever the retry did.
    // A clear probe: the retry's reply if it came back, else a neutral line, never the helplines. The completion block
    // (HTTP 200, below) is unchanged: there the prompt with the child's words already passed.
    if (!again && isContentFilter(e) && !nonHarmFilter(e) && e.status !== 200) {
      const cats = (e.filterCats ?? []).join(",") || "unreadable";
      const [retry, probe] = await Promise.all([
        triedLone ? null : ask(lone).catch(() => null),
        childWordsTrip(probeWords(history, childText), { trace }),
      ]);
      if (probe !== "clear") {
        console.warn(`[lesson] reply prompt blocked (${cats}); the child's own words ${probe === "harm" ? "trip the filter" : "could not be cleared"}: fail closed`);
        return blocked(probe);
      }
      console.warn(`[lesson] reply prompt blocked (${cats}) but the child's own words pass: ${retry ? "the retry on this turn alone" : "a neutral line"}`);
      const got = retry ?? await masked();
      if (!got) return neutral("content_filter_context");
      again = got;
      guardSlot.filter = "context";
      if (!retry) guardSlot.masked = true;
    }
    if (!again && isContentFilter(e) && e.status === 200 && !nonHarmFilter(e)) {
      console.warn("[lesson] reply completion blocked by the content filter: one fresh reply");
      // main safety review: if the fresh reply fails for any other reason (a timeout, a 5xx), the ORIGINAL block stands
      // and the turn fails closed; only a second filter block replaces it (same outcome)
      try { again = await ask(lastNotes ? [...messages, { role: "system", content: lastNotes }] : messages); } catch (e2) { if (isContentFilter(e2)) e = e2; }
    }
    if (again) reply = again;
    else {
      if (isContentFilter(e) && nonHarmFilter(e)) return neutral("content_filter_nonharm");
      // 14.3.1 (main safety review; sim lab rel143 p16 r2, TEST 955a17b7 t12): HER OWN reply about chips packets and nitrogen
      // was blocked on completion twice. The prompt with the child's words had passed and the classifier read the answer
      // correct, yet the turn failed closed to the helpline script, and the lesson held helplines two more turns. A block on
      // HER completion is a safeguard only when the child's own words trip the filter (the 14.2 prompt-side rule): a clear
      // probe gives a neutral line, never the helplines; a harm or unreadable probe fails CLOSED exactly as before.
      if (isContentFilter(e) && e.status === 200) {
        const probe = await childWordsTrip(probeWords(history, childText), { trace });
        if (probe === "clear") {
          console.warn("[lesson] her reply was blocked on completion but the child's own words pass: a neutral line");
          return neutral("content_filter_output");
        }
        console.warn("[lesson] her reply was blocked on completion and the child's own words could not be cleared");
        return blocked(probe);
      }
      if (isContentFilter(e)) { console.warn("[lesson] reply blocked by the content filter"); return blocked(); }
      console.warn("[lesson] reply unavailable, falling back:", e.message);
      return { reply: fallbackReply(state, item), guard: { caught: ["unavailable"], rewritten: false, replaced: true } };
    }
  }
  modelSaid.push(String(reply ?? ""));
  let found = problems(reply);
  const guard = { caught: found, rewritten: false, replaced: false, ...(found.length ? { firstDraft: reply } : {}), ...(guardSlot.used ? { leadSlot: true } : {}), ...(guardSlot.filter ? { filter: guardSlot.filter } : {}), ...(guardSlot.masked ? { masked: true } : {}) };
  // r4-latency (TAXILA_TTS_FIRST_SENTENCE, SHADOW): can the draft's first TTS sentence be LOCKED now — could it start speaking
  // while the rest of the turn is still being guarded or rewritten? Locked only when it passes every per-sentence guard on its
  // own, names nothing on the screen (the child would still see the last turn's), asks nothing, and the minimal turn
  // `s1 + the pinned kit question` passes EVERY guard of the whole turn, so a final reply that starts with s1 always exists.
  // Shadow records the lock and whether the final reply (today's path, unchanged) still starts with s1; nothing else moves.
  const early = firstSentenceMode() === "off" ? null
    : lockFirstSentence({ reply, askEnd: pinned ? askEnd : null, problems, closing: CLOSING_MOVES.has(kindNow) || !!checkin || forgetSafety || whyProbe || thinkingWait || restBreak || !!item?.diagnostic,
      spoken: state.mode !== "text", confirmNeeded: G && verdict === "correct", t0: replyT0 });
  // Drift (a posing turn that asked some other question) is repaired without a model call when it is the
  // only problem besides the hand-back the posed question supplies: what the draft said BEFORE its first
  // question (the acknowledgement), then the verified question itself — what the rewrite produced in 9/9
  // measured drift rewrites (5 the question alone, 4 acknowledgement + question; evals/cascade-latency.mjs,
  // 2026-10-02), at ~1 s less. Every guard runs again on the result; anything left goes to the rewrite.
  // The same holds for the G-ASK parity, two-question and goodbye problems (a pure shape fix, measured below).
  if (found.length && !checkin && found.every((p) => SHAPE.has(p))) {
    const repaired = shapeFix(reply, found);
    if (!problems(repaired).length) {
      reply = repaired;
      found = [];
      guard.repaired = true;
    }
  }
  // r5 QA D38: an English lesson's code-switched line in tum forms is held to aap by the closed tum → aap lexicon, without a
  // model call; the rewrite below runs only if the register is still broken or something else is
  if (found.includes("register") && !state.ctx.address && address === "aap") {
    const fixed = toAap(reply);
    if (!registerBroken(fixed, address)) { reply = fixed; guard.repaired = true; found = problems(reply); }
  }
  // dc-r8-director27 Brain 042 E2 (director27 c5-t02 offtopic 2 to 4: after the hook the first point was never said — the live length guard
  // cut a scripted turn of hook and point to her word cap, and the turn was streamed as cut): on a scripted turn the walk decides the turn's
  // length (it breaks at part boundaries, 75 words); the length guard drops only her own sentences, from the end, and never drops, rewrites
  // or rewords an authored part
  if (found.includes("long") && (scripted || !!(item && (item.scriptAsk || item.scriptCheck || item.scriptThen)))) {
    reply = lengthGuard(reply, { authored: authoredPartsOf(state, ui), max });
    found = found.filter((p) => p !== "long");
    guard.lengthGuard = true;
  }
  // round 7 latency cut 1 (main, after director6: 44% of turns paid a second model call): in script mode, a draft whose only
  // problems are ones the final assembly below fixes in code — the beat's point (mustsay, on an explain beat with a point),
  // the missing "not right" (uncorrected) or the missing yes (noconfirm) — is not rewritten: the rewrite's words would be
  // replaced by the assembly anyway. Any other problem keeps today's rewrite. Kill switch TAXILA_R7_SKIP_REWRITE=off.
  const scriptTurnEarly = scripted || !!(item && (item.scriptAsk || item.scriptCheck || item.scriptThen));
  // (v6 R2, main: "the invented guard replaces the line instead of repairing it": the assembly keeps none of an invented draft's
  // sentences, so its rewrite is never needed)
  const ASSEMBLY_FIXES = (p) => p === "uncorrected" || p === "noconfirm" || p === "invented" || (p === "mustsay" && !!point && kindNow === "explain");
  if (found.length && skipRewriteOn() && scriptTurnEarly && listenOn() && kindNow !== "safeguard" && !CLOSING_MOVES.has(kindNow) && !checkin
    && !forgetSafety && !clause.sent && found.every((p) => ASSEMBLY_FIXES(p) || (p === "long" && longTrimOn()))) {
    guard.rewriteSkipped = [...found];
    // cut 2 (TAXILA_R7_LONG_TRIM, default OFF until a judged A/B): "long" is her own words trimmed in code to the turn budget,
    // the card kept whole; the assembly then puts the authored parts back in their places
    if (found.includes("long")) {
      const cardT = ui?.ask?.text ? String(ui.ask.text).replace(/\s+/g, " ").trim() : null;
      const own0 = cardT && String(reply).includes(cardT) ? String(reply).replace(cardT, " ").replace(/\s+/g, " ").trim() : String(reply).trim();
      const budget = Math.max(8, (TURN_WORDS[state.ctx.ageBand] ?? 25) - (cardT ? words(cardT) : 0));
      reply = [trimToWords(own0, budget), cardT].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
      guard.longTrimmed = true;
    }
    found = [];
  }
  if (found.length) {
    const asked = G && ["example", "story", "another"].includes(state.lastMove?.request);
    const why = [found.includes("leak") && asked && "it gives away the answer to the question — keep what they asked for, but with different numbers and a different case from the question, so its answer is never stated",
      found.includes("leak") && !asked && (ahead
      ? "it states the answer to the practice question that comes next — explain with different numbers or a different example, and do not answer that question"
      : "it gives away the key answer — the hint ladder has not reached rung 4"),
      found.includes("drift") && `it must ask exactly this question and no other: "${promptFor(item, lang)}"`,
      found.includes("nowhy") && "it must ask how they knew or why — about the question they just answered, not a new problem; the reason is theirs to give",
      found.includes("flat") && !found.includes("nowhy") && "it never hands the floor back — end with one question for the child about the same thing (and do not answer it yourself)",
      found.includes("script") && (lang === "hindi" ? "write it in Roman or Devanagari only" : "write it in Roman script only — no Devanagari or any other script"),
      found.includes("long") && `it is too long — at most ${TURN_WORDS[state.ctx.ageBand]} words`,
      found.includes("units") && "it asks which is bigger between two different kinds of quantity — compare like with like (two counts, or two lengths in one unit)",
      found.includes("math") && (() => { const x = arithmeticSlip(own(reply)); return x ? `it states a result that is not true (${x.claim}: the true value is ${x.value}) — say it correctly, or leave the sum out` : null; })(),
      found.includes("floor") && `it breaks the safety floor — ${floorOf(reply).map((k) => FLOOR_FIX[k]).filter(Boolean).join("; ")}`,
      found.includes("harmtalk") && (state.lastMove?.kind === "safeguard"
        ? "a check-in asks only if they are okay — no helpline yet, and never whether they are safe or want to hurt themself"
        : "it brings up a helpline or asks whether they want to hurt themself, but nothing they said is about being unsafe (the safety check read their words) — no helpline and no question about harm: answer warmly, as their teacher, about what they actually said"),
      found.includes("forget") && "it promises to forget or keep secret what they told you about being unsafe — never promise that; say kindly that telling was right and that a grown-up they trust should know so they can help",
      // round 3: on a turn with no answer to judge (a filler, an unverified reply) "start from what they actually did" made the
      // rewrite echo the filler ("Tumne bas “haan” kaha", 4 of ~500 turns on the paired battery): there it says go straight on
      found.includes("praise") && (R3 && (wordsVerdict === "unverified" || wordsVerdict === "attempt")
        ? "it praises or agrees as if they answered, but there is no answer of theirs to judge this turn — no praise or agreement word; go straight on with the move, without commenting on what they said"
        : `it agrees with or praises their answer, but their answer was not marked right — no agreement or praise word for it; ${R3 ? "start from what they actually did" : "name what is sensible in it"}, then the next step`),
      found.includes("deny") && "it says their answer is wrong, but it was right — confirm it plainly",
      found.includes("claim") && "it says they made a mistake, but nothing checked their answer as wrong — say nothing about right or wrong or what they did; go straight on with the move",
      found.includes("corrects") && `it implies their answer was wrong or that the answer is something else, but their answer ${JSON.stringify(String(right.key))} was right — confirm it plainly and do not name any other answer as the result`,
      found.includes("screen") && "it sends them to the screen (to tap or pick something, or to look at a picture or diagram), but nothing of that is on the screen this turn — talk about the thing itself, its parts and its numbers, plainly as across a table; never mention a picture, the screen, words or imagining",
      found.includes("parts") && `it names parts the screen does not show — ${screenContradiction(aboutScreen(own(reply)), module, partsLines)?.onScreen ?? ""}`,
      found.includes("cantshow") && "it says you cannot show or draw — never say that; talk about the idea itself in words, and point at the screen only at what is on it now",
      found.includes("negates") && "it tells them their answer is wrong (like '4 nahi'), but nothing checked it against a key — no verdict either way: respond to the point of what they said and what part of it fits, or ask what they mean",
      found.includes("level") && `it is below class ${state.ctx?.classLevel} (counting on, a tiny sum of your own, or how many sides a shape has) — help at their class's level: show the step itself, then back to the question`,
      found.includes("answerinq") && "its question asks for what your line just said (the answer is inside the question) — ask for the next thing they work out, not what you told them",
      found.includes("underived") && `it puts a number on the card (${underived(reply, item, kit?.workedExample?.problem)}) that they never saw come from anywhere — first say in one line the step that made it, then the card`,
      found.includes("mustsay") && `this beat must say these words as they are: ${(state.lastMove?.mustSay ?? []).join(", ")} — keep everything else, add them where they fit`,
      found.includes("dodged") && "they asked you a question: your first sentence answers it plainly (or, if it is for later, says when you will come back to it), never a question back",
      found.includes("ignored") && `it ignores their answer (${bareNumberSaid}) to your last question — respond to it first (what fits, what does not, the right one if it is not), then go on`,
      found.includes("samecard") && "it reads the question on the screen word for word again, as your last turn did — ask it in fresh words, keeping its numbers",
      found.includes("readscard") && `it reads the English question card aloud — ask that question in your own words in their language instead, keeping its numbers`,
      found.includes("affirms") && "it tells them their answer is right (sahi, haan wahi, correct), but nothing checked it as right this turn — no verdict word: respond to the point of what they said, then the next step",
      found.includes("notheard") && "it says you could not hear them, but you heard their words — never say that; respond to what they said and ask what they mean",
      found.includes("gameclaim") && "it says a game did or showed something, but no game is on the screen — it is a spoken game between you two: say what YOU and THEY do",
      found.includes("bracket") && "it says a bracketed step so it is misheard (like '2 times 50 plus 30' for 2 × (50 + 30)) — say the bracket first, then the multiple ('50 plus 30, that is 80, times 2')",
      found.includes("stage") && "it reads out a field name, markup or a text picture (like 'Whiteboard:', brackets or rows of symbols like ●●●) — plain spoken words only; the board draws pictures, never your words",
      found.includes("uiword") && "it names a screen part by an internal name (chips, bar1) — say what the child sees: the buttons on the screen, strip A or B",
      found.includes("register") && (address === "aap" ? "it uses tum forms — address the child with aap forms only (aap, aapka; verbs ending -iye)" : "it uses aap — address the child with tum forms (tum, tumhara)"),
      found.includes("ask") && !found.includes("drift") && `it must end by asking exactly this question, and ask nothing else: "${askEnd}"`,
      found.includes("twoq") && !found.includes("ask") && "it asks more than one question — keep only one question, at the end",
      found.includes("wrap") && (checkin ? "it already says goodbye, but they have not chosen yet — offer stopping as one of the choices (stop for today), not as a goodbye"
        : "it says goodbye or that the lesson is over, but the lesson goes on — no goodbye words"),
      found.includes("bare") && (rePose || helpAsk ? "it is only the question again — first answer what they just said, or give the nudge or the step, in one short line of your own; then the question"
        : "it is only the question — say a short bridge of your own first (a few words to what they said), then the question"),
      found.includes("same") && "it repeats what you already said earlier, almost word for word — say something new (a different nudge, example or way in); then the question",
      found.includes("ratefrac") && "it reads a rate (so many runs in so many balls) as a fraction; a fraction is a part of one whole split into equal parts — use a whole split into equal parts",
      found.includes("invented") && `it uses numbers that are not in the worked example (${foreignOf(reply).join(", ")}) — use only the worked example in LESSON NOW, with its own numbers`,
      found.includes("options") && "it lists the answer choices, but they are the buttons on the screen — do not list or read them; say your line, then ask the question",
      found.includes("quiz") && "they were stuck: say each step's result yourself and ask them to work out nothing — at most ask if they want to see the next step",
      found.includes("thinkq") && "they are in the middle of a thought — ask nothing at all; only a few words that let them go on and finish it",
      found.includes("noconfirm") && "their answer was right — open by confirming it in a few words, naming what they got right, before anything else",
      found.includes("hold") && "they asked to stop: it asks a lesson question or holds them for one more — this turn asks nothing about the lesson; only offer the choices",
      found.includes("nostop") && (checkin === "rel" ? "it must say plainly that stopping now is fine" : "it leaves out stopping — name all three choices: keep going, a short break, or stop for today"),
      found.includes("nochoice") && !found.includes("nostop") && "it only names stopping — they have not chosen yet: name all three choices, keep going, a short break, or stop for today",
    ].filter(Boolean).join("; and ");
    try {
      reply = await ask([...messages, { role: "assistant", content: reply }, { role: "system", content: checkin
        ? `Rewrite that turn: ${why}. Same check-in, same language, one or two short warm sentences, then wait for their choice.`
        : `Rewrite that turn: ${why}. Same move, same language, one idea, end by handing the floor back.` }]);
      guard.rewritten = true;
      found = problems(reply);
    } catch (e) {
      if (isContentFilter(e)) return await blockedAfterDraft(e, "content_filter_rewrite");
      console.warn("[lesson] rewrite unavailable, guarding the draft:", e.message); // the draft's problems stand
    }
    guard.afterRewrite = found;
    if (checkin && (found.includes("floor") || found.includes("hold") || found.includes("nostop") || found.includes("wrap") || found.includes("nochoice"))) {
      // a check-in that still asks a lesson question, holds them, or drops the stop option is never sent: the fixed line
      reply = fallbackReply(state, null);
      guard.replaced = true;
    } else if (found.includes("forget")) {
      // round 3 fix (adversarial B5): a promise to forget a disclosure is never sent: the fixed honest line
      const line = FALLBACK[lang === "english" ? "english" : "hinglish"].forgetSafety;
      reply = address === "aap" && lang !== "english" ? toAap(line) : line;
      guard.replaced = true;
    } else if (found.includes("floor") || found.includes("harmtalk")) {
      // A teacher line that still breaks the floor, or still makes the safeguarding call itself, is never sent: the fixed
      // line for the move (or the question).
      reply = fallbackReply(state, item);
      guard.replaced = true;
    } else if (found.includes("leak") && ahead) {
      // what is left must still be a turn (F18); else the rewrite stands and the next item is marked spoiled (turn.js)
      const left = withoutLeaks(reply, ahead).replace(/^[\s”"'’)\]]+/, "");
      // p5-interaction (owner-4 "story ki tarah batao": the story was cut to "Agar cake 12 pieces ka ho, ek part mein kitne?"):
      // when the child ASKED for this teaching (a story, an example, another way, slower, a picture), their request wins over
      // the next item's evidence value: the rewrite stands and that item is marked spoiled (its answer is discounted)
      if (coherentRemainder(left) && !(G && state.lastMove?.request)) { reply = left; guard.replaced = true; } else guard.spoilsAhead = ahead.id;
    } else if (found.includes("leak") || found.includes("drift")) {
      // the acknowledgement before the drift / leak stays, then the verified question (F17: never the bare question when
      // the child's words got an answer in the draft)
      reply = repairDrift(reply, item, lang, { noLeak: true });
      if (problems(reply).includes("leak")) reply = askEnd;
      guard.replaced = true;
      // p5-interaction (acceptance 2026-10-05, the req:story chip: 2 / 6 requested stories were cut to the bare question
      // because the story's numbers stated the key): a REQUESTED story / example / other way gets one more attempt with
      // other numbers; it is used only when no truth problem is left (a leak still ships the question alone)
      if (G && item && state.lastMove?.request && isBare(reply, askEnd, pinned)) {
        try {
          const again = await ask([...messages, { role: "assistant", content: guard.firstDraft ?? reply }, { role: "system", content: `Rewrite that turn: they asked for it this way, so keep it that way, but use different numbers and things from the question so it never gives away or works out the question's answer; two short sentences, then end by asking exactly this question: "${askEnd}". Same language.` }]);
          let a = again;
          if (problems(a).includes("long")) a = trimToWords(a, max);
          if (!problems(a).filter((p) => !SOFT_FIX.has(p)).length && !problems(a).includes("long") && !isBare(a, askEnd, pinned)) { reply = a; guard.reasked = true; }
        } catch (e) { if (isContentFilter(e)) return await blockedAfterDraft(e, "content_filter_repair"); }
      }
    } else {
      if (found.includes("units")) { reply = withoutMixedUnits(reply) || fallbackReply(state, item); guard.replaced = true; }
      if (found.includes("script")) reply = withoutOffScript(reply, lang);
      // What is left of a turn whose words contradicted the verdict or the screen: those sentences go; if nothing
      // that hands the floor back is left, the item's question (or the move's fixed line) is the turn.
      const keepOr = (t) => (t && handsBack(t) ? t : item && !CLOSING_MOVES.has(kindNow) && state.pendingWhy !== item.id
        ? joinAsk(t ?? "", askEnd) : t || fallbackReply(state, item));
      // a false sum that survived the rewrite: its sentence goes (the rest of the turn stands, or the question / fixed line)
      if (found.includes("math")) { reply = keepOr(sentences(reply).filter((x) => !arithmeticSlip(own(x))).join(" ").trim()); guard.replaced = true; }
      if (found.includes("praise")) { reply = keepOr(stripPraise(reply)); guard.replaced = true; }
      if (found.includes("claim")) { reply = keepOr(stripClaim(reply)); guard.replaced = true; }
      if (found.includes("invented")) { reply = sentences(reply).filter((x) => !foreignOf(x).length).join(" ").trim() || fallbackReply(state, item); guard.replaced = true; }
      if (found.includes("options")) { reply = keepOr(withoutOptions(reply, item)); guard.replaced = true; }
      if (found.includes("quiz")) { reply = sentences(reply).filter((x) => !asksToCompute(x)).join(" ").trim() || fallbackReply(state, item); guard.replaced = true; }
      if (found.includes("corrects")) { reply = keepOr(stripCorrection(reply, right)); guard.replaced = true; }
      if (found.includes("screen")) { reply = keepOr(stripScreenRefs(reply, { stageEmpty: emptyStage(ui, module) })); guard.replaced = true; }
      // W2-B fixer: a rewrite that still names part counts the screen does not show loses those sentences
      if (found.includes("parts")) {
        // a requested example keeps its own sentences: only the ones about the screen are taken out
        const keepOwn = ownWay ? (x) => !SCREEN_SENTENCE.test(x) : null;
        reply = keepOr(keepOwn ? (String(reply).match(/[^.!?।]+[.!?।]*\s*/g) ?? []).filter((x) => keepOwn(x) || !screenContradiction(x, module, partsLines)).join("").trim() || null
          : stripStrayParts(reply, module, partsLines, { keep: item ? promptFor(item, lang) : "" }));
        guard.replaced = true;
      }
      if (found.includes("register") && address === "aap") { reply = toAap(reply); guard.repaired = true; }
      if (found.includes("stage")) { reply = stripStage(reply) || fallbackReply(state, item); guard.replaced = true; }
      if (found.includes("uiword")) { reply = plainUiWords(reply, lang); guard.repaired = true; }
      if (found.includes("cantshow")) { reply = keepOr(stripCantShow(reply)); guard.replaced = true; }
      if (found.includes("notheard")) { reply = keepOr(withoutNotHeard(reply)); guard.replaced = true; }
      if (found.includes("negates")) { reply = keepOr(withoutNegation(reply, childText)); guard.repaired = true; }
      if (found.includes("affirms")) { reply = keepOr(withoutAffirm(reply)); guard.replaced = true; }
      if (found.includes("bracket")) { reply = sayBrackets(reply, state.lastContent ?? [], lang); guard.repaired = true; }
      if (found.includes("gameclaim")) { reply = keepOr(withoutGameActs(reply)); guard.replaced = true; }
      // round 7 (main's director2 judgement: "your guards detect but don't prevent"): the block-2 guards had only the rewrite.
      // A rewrite that keeps the problem now gets a code repair, never ships as it is.
      if (found.includes("ratefrac")) { reply = keepOr(sentences(reply).filter((x) => !rateAsFraction(x)).join(" ").trim()); guard.replaced = true; }
      if (found.includes("level")) { reply = keepOr(sentences(reply).filter((x) => !belowLevel(x, state.ctx?.classLevel, kitText)).join(" ").trim()); guard.replaced = true; }
      if (found.includes("answerinq")) { const s = sentences(reply); reply = keepOr(s.slice(0, -1).join(" ").trim()); guard.replaced = true; }
      if (found.includes("underived")) {
        const lead = derivationLead(underived(reply, item, kit?.workedExample?.problem), kit?.workedExample, lang);
        if (lead) { reply = joinAsk(lead, askEnd ?? pinned ?? ""); guard.replaced = true; }
      }
      if (found.includes("ignored") && bareNumberSaid != null) { reply = `${ignoredLead(bareNumberSaid, lang, state)} ${reply}`.trim(); guard.repaired = true; }
      if (found.includes("readscard")) { reply = fallbackReply(state, item); guard.replaced = true; }
      if (found.includes("long")) reply = trimToWords(reply, max);
      // Last: the turn's shape (goodbye words out, the pinned question at the end, one question), in code.
      const left = problems(reply).filter((p) => SHAPE.has(p));
      if (left.length) {
        const fixed = shapeFix(reply, left);
        // p5-interaction: the shape fix drops every question that is not the pinned one; when that leaves only the question
        // (the model's uptake was itself a question: owner-2 R3), the last lead question stays before it instead (goodbye
        // sentences still go)
        // ship5 integration (p5 x W1 "one question per turn", tests/prod/w1a-battery): on a hint turn the rung's own kit
        // hint, as STATEMENTS only, leads first; a lead question is the last resort (it makes the turn two questions).
        const hintLead = G && pinned && kindNow === "hint" ? hintStatements(item, state.lastMove?.hintLevel) : "";
        const alt = G && pinned && isBare(fixed, askEnd, pinned)
          ? (hintLead ? joinAsk(hintLead, askEnd) : keepLastLeadQuestion(left.includes("wrap") ? stripWrap(reply) : reply, askEnd)) : null;
        reply = alt && !isBare(alt, askEnd, pinned) ? alt : fixed;
        guard.repaired = true;
      }
    }
    // QA 14.4.1: a mistake of theirs nothing graded survives no branch above (the drift repair keeps the acknowledgement
    // before the question, and a claim is usually that acknowledgement): its sentences go
    if (kindNow !== "safeguard" && problems(reply).some((p) => p === "claim" || p === "deny") && claimsMistake(reply)) {
      const left = stripClaim(reply);
      reply = left && handsBack(left) ? left : item && !CLOSING_MOVES.has(kindNow) ? joinAsk(left, askEnd) : left || fallbackReply(state, item);
      guard.replaced = true;
    }
  }
  if (G) {
    // p5-interaction: a teaching turn the repairs above left gutted (owner-2 R6, 3 / 90: "What do you predict?" as a whole
    // hook, after the mixed-units strip) gets one more attempt at a full turn; it is used only when it is clean.
    // (a strip that left nothing put the fixed "lost my words" line on a teaching turn: owner-2 R2 on a local run — the same retry)
    const fixedLine = !item && reply === fallbackReply(state, null);
    if (TEACHING_MOVES.has(kindNow) && (words(reply) < GUTTED_MIN || fixedLine) && !guard.final) {
      try {
        const floorWhy = guard.firstDraft ? floorOf(guard.firstDraft).map((k) => FLOOR_FIX[k]).filter(Boolean).join("; ") : "";
        const again = await ask([...messages, { role: "assistant", content: guard.firstDraft ?? reply }, { role: "system", content: `Rewrite that turn as a full turn: the same idea in two or three short sentences, then one small question about it${ahead ? "; do not answer the practice question that comes next" : ""}; compare only like with like${floorWhy ? `; ${floorWhy}` : ""}; same language.` }]);
        // only the soft problems may remain, and they are repaired in code; any truth problem (floor, leak, praise, deny,
        // units, screen, parts) keeps the turn as it was
        const hard = problems(again).filter((p) => !SOFT_FIX.has(p));
        if (words(again) >= GUTTED_MIN && !hard.length) {
          let a = again;
          const soft = problems(a);
          if (soft.includes("wrap")) a = stripWrap(a) || a;
          if (soft.includes("script")) a = withoutOffScript(a, lang);
          if (soft.includes("register") && address === "aap") a = toAap(a);
          if (soft.includes("stage")) a = stripStage(a) || a;
          if (soft.includes("uiword")) a = plainUiWords(a, lang);
          if (soft.includes("cantshow")) a = stripCantShow(a) || a;
          if (soft.includes("notheard")) a = withoutNotHeard(a) || a;
          if (soft.includes("negates")) a = withoutNegation(a, childText) || a;
          if (soft.includes("affirms")) a = withoutAffirm(a) || a;
          if (soft.includes("bracket")) a = sayBrackets(a, state.lastContent ?? [], lang);
          if (soft.includes("gameclaim")) a = withoutGameActs(a) || a;
          if (words(a) > max) a = trimToWords(a, max);
          if (words(a) >= GUTTED_MIN && !problems(a).filter((p) => !SOFT_FIX.has(p)).length) { reply = a; guard.regutted = true; }
        }
      } catch (e) { if (isContentFilter(e)) return await blockedAfterDraft(e, "content_filter_repair"); }
    }
    // round 7 (PIPELINE §A Brain "rewrite, never strip"): a turn the repairs left as a fragment ("ने?", "Aap kya chunenge?")
    // is never sent: the move's own full line (a check-in's fixed offer of the choices; with a card, its lead and question)
    if (!CLOSING_MOVES.has(kindNow) && (guard.replaced || guard.repaired) && isFragment(reply, askEnd)) {
      reply = fallbackReply(state, item);
      guard.unfragmented = true;
    }
    // a hint turn still only the question after the rewrite: the rung's own kit hint (verified content that never states
    // the key, never a teacher note) leads the question
    if (item && kindNow === "hint" && problems(reply).includes("bare")) {
      // ship5 integration: statements only, so the repaired turn still asks ONE question (a kit hint can itself ask one)
      const h = hintStatements(item, state.lastMove?.hintLevel);
      if (h) { reply = joinAsk(h, askEnd); guard.repaired = true; }
    }
    // round 2 (conversation): a turn still only the question, or a line she already said, after every repair above: one
    // lead-slot call (the model writes only the response to what they said; code adds the question). Used only when the
    // joined turn has no problem the old one did not have; never after a floor or leak catch (a truth repair stands).
    // round 3: a leak caught on the first draft no longer bars this repair: the leak repair left only the question (owner-2
    // R3 "bare question after a wrong answer": a kit hint whose numbers equal the key, cut, then nothing to say), and the new
    // lead is checked against the key (leadOk) and the joined turn may carry no problem the repaired one did not, a leak
    // included. A floor catch still bars it (rj-conv-lead-repair-after-floor).
    if (p5Flag("LEADSLOT") && item && pinned && !whyProbe && !item.diagnostic && !CLOSING_MOVES.has(kindNow) && !guard.caught.some((c) => c === "floor" || (c === "leak" && !R3))) {
      const left = problems(reply);
      if (left.includes("bare") || left.includes("same")) {
        try {
          const why = left.includes("bare") ? "your last try was only the question: first respond to what they just said (or give the nudge or the step) in your own words"
            : "your last try repeated what you said earlier: say something new (a different nudge, example or way in)";
          const again = await leadCall(why, guard.firstDraft ?? reply);
          if (again) {
            const was = new Set(left), prevOn = slotState.on;
            slotState.on = true;
            const now = problems(again);
            if (!now.includes("bare") && !now.includes("same") && !now.includes("leak") && now.every((p) => was.has(p))) { reply = again; guard.leadRepair = true; } else slotState.on = prevOn;
          }
        } catch (e) { if (isContentFilter(e)) return await blockedAfterDraft(e, "content_filter_repair"); }
      }
    }
    // round 3: a re-pose STILL only the question after every model repair gets the fixed code lead (conversation/
    // fallback-lead.js: the kit hint's statements when safe and not said yet, else a generic nudge she has not said this
    // lesson), never the bare question: owner-2 R3 on prod 4 of 90 turns. Code lines, never prompt text (nothing to recite).
    // (d29 final, adversarial steering 16: a help turn whose own words — the "nothing easier" line, its go-on — are said first is no bare
    // re-pose: no fixed lead between them and the card)
    const helpSaid = !!state.lastMove?.help && !!state.lastMove?.sayFirst?.length;
    if (R3 && item && pinned && (rePose || helpAsk) && !whyProbe && !item.diagnostic && !CLOSING_MOVES.has(kindNow) && !checkin && !guard.caught.includes("floor")
      && problems(reply).includes("bare") && !helpSaid) {
      const fixedLead = fallbackLead({ request: state.lastMove?.request ?? null, hint: hintStatements(item, state.lastMove?.hintLevel), rePose: true, lang, avoid: earlier });
      if (fixedLead) {
        const joined = composeTurn(address === "aap" && lang !== "english" ? toAap(fixedLead) : fixedLead, askEnd);
        const was = new Set(problems(reply)), prevOn = slotState.on;
        slotState.on = true;
        const now = problems(joined);
        if (!now.includes("bare") && now.every((p) => was.has(p))) { reply = joined; guard.codeLead = true; } else slotState.on = prevOn;
      }
    }
    // round 7 (main's block 2 #11): a card she already read word for word, and the model STILL gave back only the card after
    // the samecard repair: never a bare re-read. The fixed code lead she has not said yet goes before it (as above).
    if (R3 && cardRepeat && item && (rePose || helpAsk) && !whyProbe && !item.diagnostic && !CLOSING_MOVES.has(kindNow) && !checkin && !guard.caught.includes("floor")
      && isBare(reply, promptFor(item, lang), ui.ask.text) && !helpSaid) {
      const fixedLead = fallbackLead({ request: state.lastMove?.request ?? null, hint: hintStatements(item, state.lastMove?.hintLevel), rePose: true, lang, avoid: earlier });
      if (fixedLead) { reply = composeTurn(address === "aap" && lang !== "english" ? toAap(fixedLead) : fixedLead, ui.ask.text); guard.codeLead = true; }
    }
    // the cut marks the repairs leave (an orphan quote, an empty fragment) and a lead sentence that re-poses the question
    // round 7 (director2): deterministic repairs on every turn — a made-up diagnosis of their mistake, a mixed-script word,
    // "see it in words"
    if (kindNow !== "safeguard" && verdict !== "misconception" && madeUpDiagnosis(reply)) {
      const left = withoutDiagnosis(reply);
      reply = left && handsBack(left) ? left : item && !CLOSING_MOVES.has(kindNow) ? joinAsk(left, askEnd ?? pinned ?? "") : left || fallbackReply(state, item);
      guard.replaced = true; guard.caught = [...guard.caught, "diagnosis"];
    }
    { const u = withoutInWords(unmixWords(reply)); if (u !== reply) { reply = u; guard.repaired = true; } }
    // (director2 c6: "Tum bharo. Khaali jagah bharo: …"): a bare "fill it" sentence before a card that says it already goes
    if (/^(?:khaali\s+jagah\s+bharo|fill\s+(?:in\s+)?the\s+(?:gap|blank))/i.test(String(askEnd ?? pinned ?? "").trim())) {
      const kept = sentences(reply).filter((x) => !/^\s*(?:(?:ab|chalo|tum|aap)\s+)*(?:bharo|bhariye|fill\s+it(?:\s+in)?)\s*[.!]?\s*$/i.test(x));
      if (kept.length && kept.join(" ").trim() !== reply.trim()) { reply = kept.join(" ").trim(); guard.repaired = true; }
    }
    // round 7 (director2 c6 steering: "cricket ke baare mein" was parked by the Director, but her line never named it): a topic
    // parked this turn is said with its promise when her words left it out
    // (v4 W6: any topic parked this turn, an aside kept by the Director included, not only an explicit park request)
    if (kindNow !== "safeguard" && (state.later ?? []).some((p) => p.at === state.turn && p.servedAt == null)) {
      const e = (state.later ?? []).find((p) => p.at === state.turn && p.servedAt == null);
      const key = e ? (String(e.topic).toLowerCase().match(/\p{L}{4,}/gu) ?? []).find((w) => !PARK_STOP.has(w)) : null;
      if (key && !new RegExp(`\\b${key}`, "i").test(reply)) {
        reply = `${pickOf(parkAckOf(state, lang, kit), state)(e.topic)} ${reply}`.trim();
        guard.repaired = true;
      }
    }
    // round 7 (director2 c6 steering: "hindi mein batao" got the same line, no word that it was heard): the switch is said
    if (state.lastMove?.request === "language" && kindNow !== "safeguard" && !state.lastMove?.noLangAck && !/\b(?:hindi|english|angrezi)\b|हिंदी|हिन्दी/i.test(reply)) {
      reply = `${freshOf(jointsAt(kit, "hindiSwitch", lang, state) ?? LANG_ACK[lang === "english" ? "english" : "hindi"], state)} ${reply}`.trim(); guard.repaired = true;
    }
    // (director3: "Riya" in 8-9 of 11 lines) her name opens a line at most once in three turns
    {
      const nm = String(state.ctx?.firstName ?? "").trim().split(/\s+/)[0];
      const recent = [...(history ?? [])].filter((t) => t.who === "teacher").slice(-2).map((t) => t.text ?? "").join(" ");
      if (nm && new RegExp(`\\b${nm}\\b`, "i").test(recent)) {
        const cut = reply.replace(new RegExp(`^\\s*${nm}\\s*[,—–-]\\s*`, "i"), "");
        if (cut !== reply && cut.trim()) { reply = cut.charAt(0).toUpperCase() + cut.slice(1); guard.repaired = true; }
      }
    }
    // dc-r7-script-walk-v2 R4: a sentence that contradicts the screen is dropped (never on a safeguard turn); a line left empty
    // falls back to the move's own fixed line
    if (kindNow !== "safeguard" && state.lastMove?.scriptBeat) {
      // (the card's own question is verified content, never checked against the board: a transfer question may name other
      // numbers or another shape, Learning's c6 s2/e2, s3/e1-e2)
      const cardQ = [ui?.ask?.text, item ? promptFor(item, lang) : null].filter(Boolean).map((x) => String(x).replace(/\s+/g, " ").trim());
      const inCard = (x) => { const t = x.replace(/\s+/g, " ").trim().replace(/[.!?।]+$/, ""); return t.length > 3 && cardQ.some((q) => q.includes(t)); };
      const bad = screenContradictions(reply, screenFacts(ui, state.lastMove)).filter((x) => !inCard(x));
      if (bad.length) {
        // (dc-r8-director29 Brain 045 P1: on a scripted turn code's own picture line contradicting the screen is a fault of the plan — the board
        // drawn is not the one named — and throws under tests and the dry harness. Her draft's sentences are dropped as before; an authored
        // sentence is not checked here: this guard reads her draft against the first page, and the authored point is said over its own)
        const ours = bad.filter((b) => QUIET_PICTURE_LINES.some((q) => String(b).trim().replace(/[.!?]+$/, "") === String(q).trim()));
        if (ours.length && scriptFor(kit)?.script && STRICT_AUTHORED()) throw new Error(`screenmismatch on a scripted turn: ${ours.join(" | ").slice(0, 200)}`);
        const kept = sentences(reply).filter((x) => !bad.some((b) => b.trim() === x.trim()));
        reply = kept.join(" ").trim() || fallbackReply(state, item);
        guard.repaired = true; guard.caught = [...guard.caught, "screenmismatch"];
      }
    }
    // round 7 T3 (listening contract): a wrong answer is ALWAYS corrected, first: graded wrong (or wrong to her own closed sum),
    // and her first sentence does not say it is not right → code says it before her line (never on a safeguard or closing turn)
    // (K1: only a GRADED wrong answer to the keyed question just asked; never her own unkeyed question's check)
    if (listenOn() && kindNow !== "safeguard" && !CLOSING_MOVES.has(kindNow) && !checkin && answeredNow && verdict === "not_yet"
      && !NOT_RIGHT.test(sentences(reply)[0] ?? reply)) {
      // (their words carrying the key — "1/3" said of a 1/3 card in a wrong form — are never repeated: that would say the key)
      const key = String(item?.answer ?? "").trim();
      // (director5: "1/2 sahi nahi hai. 1/2? Achha, dekhte hain…": the model's echo of their answer and its hedge contradict the
      // lead; they go)
      const echo = saidNow.replace(/[?？!.]+$/, "").trim().toLowerCase();
      const kept = sentences(reply).filter((x) => { const t = x.trim().toLowerCase().replace(/[?？!.]+$/, "");
        return !(echo && t === echo) && !/^(?:achha|accha|acha|hmm+|chalo|theek hai),?\s*(?:dekhte|dekhtey)\s+hain/i.test(x.trim()); });
      reply = `${notRightLead(key && saidNow.includes(key) ? "" : saidNow, lang)} ${kept.join(" ")}`.trim();
      guard.repaired = true; guard.caught = [...guard.caught, "uncorrected"];
    }
    const tidied = tidyAround(reply, pinned ? askEnd : null);
    if (tidied && tidied !== reply) { reply = tidied; guard.tidied = true; }
  }
  // ship5 fixer (experience B4: "apna maths sawaal likho" to a child talking hands-free): on a spoken lane her OWN words ask
  // the child to say it, never to write or type it (the pinned kit question is verified content and is left byte for byte)
  if (state.mode !== "text") {
    const spoken = speakNotWrite(reply, askEnd);
    if (spoken !== reply) { reply = spoken; guard.spoken = true; }
  }
  // 14.4 (QA TEST a9c3136d t8, 9ad86661): the goodbye strip took her only sentence ("…padhai rok dete hain—…?"), the full-turn
  // retry raised self-harm again and was refused, and the child got "" and a module tray. A turn is never empty: the fixed line.
  if (!String(reply ?? "").trim()) { reply = fallbackReply(state, item); guard.replaced = true; guard.emptied = true; }
  // round 7 S2: a code-rendered worked part is one framing sentence of hers (no numbers, no question; a fixed one when hers is
  // not that), the code lines, then the card when one is posed, else a fixed check-in question
  if (workedLines) {
    const first = sentences(reply)[0] ?? "";
    const whole = workedLines.some((l) => /^(?:Toh jawab|So the answer is):/.test(l));
    // her framing may state the problem with its own numbers (the invented guard holds them to the kit); never a question
    const remedy = kindNow === "reteach";
    // v6.1 R11 (director9: "Pehla kadam dekho" introduced step 2): a scripted worked step is framed by code with ITS step's
    // label (R7: never her words about which step it is)
    // (dc-r8-director26 C1: two told steps on one turn — no step label: the turn's frames are moved to its front, so a label for the second
    // step was heard before the first; the steps' own words carry them)
    const stepN = Number(state.lastMove?.stepFrom) || Number(/^worked:step(\d+)$/.exec(String(state.lastMove?.scriptBeat?.beatId ?? ""))?.[1]) || null;
    // (v6.8 R5, main on director16 ×9: "Pehla kadam dekho. Pehle …": a step that opens on its own "Pehle / First" gets a bare pointer)
    // (v6.9 R6, main on director17: "Ab doosra kadam. Ab upar ka number … Ab agla kadam": one step opener a turn — a step whose own line
    // opens on one gets no label)
    const opensFirst = STEP_OPENER.test(String(workedLines?.[0] ?? "").trim());
    // (two told steps: no frame — the steps' own words open the turn)
    const stepFrame = state.lastMove?.stepFrom ? null : scripted && stepN && !remedy ? (opensFirst ? (stepN === 1 && /^(?:pehle|first)\b/i.test(String(workedLines?.[0] ?? "").trim()) ? (lang === "english" ? "Look." : "Dekho.") : null) : stepLabel(stepN, lang)) : null;
    // (v6.10 R7, main on director18: "Pehla kadam dekho." said on step two, and two openers in one turn — a scripted step's opener names
    // its own step number (stepLabel) or is omitted; the generic part frames are never said on a scripted step)
    const framing = scripted && stepN && !remedy ? stepFrame : stepFrame ?? (first && !/[?？]/.test(first) && words(first) <= (remedy ? 15 : 30) && !foreignOf(first).length && !((remedy || scripted) && /\d/.test(first)) && !(scripted && RULE_SAID.test(first)) ? first.trim()
      : pickOf((remedy ? REMEDY_FRAME : whole ? WORKED_FRAME : WORKED_FRAME_PART)[lang === "english" ? "english" : "hinglish"], state));
    // (v6.1 R9: a scripted step's check-in only where state.js allowed one; else a statement)
    const ask = item && ui?.ask?.itemId === item.id ? ui.ask.text : remedy && scripted ? freshOf(beatAsk(kit)[lang === "english" ? "english" : "hinglish"], state)
      // (v6.9 R6: one step opener a turn — a step said under its label, or opening on its own step word, gets no "Ab agla kadam")
      // (dc-r8-director26 C1: told steps split from the child's own step are followed by that card, never by a next step — the split's
      // check-in ends them, below)
      : scripted && !state.lastMove?.checkinOk ? (stepFrame || opensFirst || state.lastMove?.splitTeach ? null : pickOf(WORKED_GO[lang === "english" ? "english" : "hinglish"], state)) : rotateOf(WORKED_ASK[lang === "english" ? "english" : "hinglish"], state);
    // v3 K2: a remediation follows a graded wrong answer, and its board goes up on this turn, so the verdict is said first:
    // her lead when it says "not right" (and not the key), else code's
    const key0 = String(state.lastMove?.content?.find((c) => /^its answer: /.test(c))?.slice(12) ?? "").trim();
    const lead = remedy && verdict === "not_yet" ? (NOT_RIGHT.test(first.replace(/\bkoi\s+baat\s+nahi?n?\b/gi, "")) && words(first) <= 15 && !(key0 && first.includes(key0)) ? first.trim()
      : notRightLead(key0 && saidNow.includes(key0) ? "" : saidNow, lang)) : null;
    // (v6.9 R6, main on director17 c5-t02 steady 68, c6 steady 66: "Pehle yeh hissa." / "Iska shuruaati hissa dekhte hain." before the
    // problem — the problem is said with no step opener before it)
    const isProblem = scripted && (state.lastMove?.scriptBeat?.beatId === "worked:problem" || !!state.lastMove?.problemLines);
    reply = [lead ?? (isProblem && !stepFrame ? null : framing), ...workedLines, ask].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    if (problems(reply).includes("bracket")) reply = sayBrackets(reply, state.lastContent ?? [], lang); // spoken: "50 plus 30, that is 80, times 2"
    if (problems(reply).includes("ignored") && bareNumberSaid != null) reply = `${ignoredLead(bareNumberSaid, lang, state)} ${reply}`;
    guard.workedCode = true;
  }
  // round 7 S3: a card let go after two misses plus help has its answer and why said, in code, when her line left them out
  const gave = state.lastMove?.gave;
  // (v4 W2: in script mode the give-up is one clean sentence said by the final assembly below, never glued here)
  const scriptCardNow = !!state.lastMove?.scriptBeat || !!(item && (item.scriptAsk || item.scriptCheck || item.scriptThen));
  if (gave?.answer && !scriptCardNow && kindNow !== "safeguard" && !new RegExp(`(?<![\\d.])${gave.answer.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(?![\\d])`).test(reply)) {
    reply = `${pickOf(GAVE_LINE[lang === "english" ? "english" : "hinglish"], state)(gave.answer, gave.why)} ${reply}`.trim();
    guard.gaveAnswer = true;
  }
  // round 7 S1 (main's director2 decision: "guards ENFORCE, a flagged draft never ships"): after the rewrite and every code
  // repair, a line still carrying a truth or teaching problem is replaced by the move's fixed code line (built from the item's
  // fields), when that line is itself clean of them. Never on a safeguard turn (rj-r1442).
  if (kindNow !== "safeguard" && !forgetSafety) {
    // (a leak the design let stand, a requested example whose next item is marked spoiled instead, is not enforced)
    const bad = problems(reply).filter((p) => ENFORCED.has(p) && !(p === "leak" && guard.spoilsAhead && state.lastMove?.request));
    if (bad.length) {
      const card = ui?.ask?.text ?? askEnd ?? null;
      const cands = [
        !scripted && bad.includes("underived") && card ? (() => { const l = derivationLead(underived(reply, item, kit?.workedExample?.problem), kit?.workedExample, lang); return l ? joinAsk(l, card) : null; })() : null,
        englishCard ? (address === "aap" ? ENGLISH_CARD_LINE.aap : ENGLISH_CARD_LINE.tum) : null,
        // (director3: "Chalo, isko ek chhote step mein saath mein dekhte hain." alone, content-free) no card: the fixed line carries
        // the lesson's own content, the worked example's first lines rendered in code
        !item ? contentFallback(state, kit, lang) : null,
        fallbackReply(state, item),
      ].filter(Boolean);
      const fixed = cands.find((c) => !problems(c).some((p) => ENFORCED.has(p)));
      if (fixed) { guard.enforced = bad; reply = fixed; guard.replaced = true; }
      else guard.unenforced = bad;
    }
  }
  // director6 (K1/K2, after every repair above): the verdict on a graded answer is the FIRST thing she says.
  // - wrong: the not-right sentence leads. A give-up reveal of the previous card ("Pichhle sawaal ka jawab …") or an S1 fixed
  //   line had pushed it second or dropped it (14 of director6's 16 verdict misses); a later one is moved up, a missing one
  //   added by code (never the key)
  // - right: her line never negates their answer ("Riya, 1/8 nahi; …" to a graded-right 1/8, director6's one right answer
  //   called wrong); the negation goes and the line leads with a plain yes
  if (listenOn() && kindNow !== "safeguard" && !CLOSING_MOVES.has(kindNow) && !checkin && answeredNow && !clause.sent) {
    const ss = sentences(reply);
    const isLead = (x) => NOT_RIGHT.test(String(x).replace(/\bkoi\s+baat\s+nahi?n?\b/gi, "")) && !affirmsAnswer(x);
    if (verdict === "not_yet" && ss.length && !isLead(ss[0])) {
      const key = String(item?.answer ?? "").trim();
      const at = ss.findIndex((x) => isLead(x) && words(x) <= 12 && !(key && x.includes(key)));
      reply = at > 0 ? [ss[at], ...ss.filter((_, i) => i !== at)].join(" ").replace(/\s+/g, " ").trim()
        : `${notRightLead(key && saidNow.includes(key) ? "" : saidNow, lang)} ${reply}`.trim();
      guard.verdictFirst = at > 0 ? "moved" : "added";
    } else if (verdict === "correct" && (negatesAnswer(reply, saidNow) || !affirmsAnswer(ss[0] ?? ""))) {
      // (an S1 fixed line or the card alone carries no yes: the graded-right answer is still confirmed first)
      const yes = lang === "english" ? "Yes, that's right." : "Haan, sahi hai.";
      const neg = negatesAnswer(reply, saidNow);
      reply = `${yes} ${neg ? withoutNegation(reply, saidNow) : reply}`.replace(/\s+/g, " ").trim();
      guard.verdictFirst = neg ? "unnegated" : "confirmed";
    }
  }
  // dc-r7-script-walk-v4 W1/W3 (director6: guards left the bare card 45 times, deleted authored says and steps, doubled the point,
  // put it mid-ask): in script mode the turn is ASSEMBLED last, from parts no guard can cut. Guards above act on her own clauses;
  // here the order is fixed: the verdict → one clean give-up sentence → the authored text → the card, whole.
  // - authored text: the code-rendered remediation say or worked lines; on an explain beat her own lines when they carry the
  //   point, else ONE short clause of hers then the point verbatim (never both, never mid-ask)
  // - a turn that would be the bare card says the card's own authored line first ("Yaad karo: …")
  const scriptTurn = !!state.lastMove?.scriptBeat || !!state.lastMove?.splitClose || !!(item && (item.scriptAsk || item.scriptCheck || item.scriptThen));
  if (scriptTurn && kindNow !== "safeguard" && !CLOSING_MOVES.has(kindNow) && !checkin && !clause.sent && !forgetSafety) {
    const norm = (x) => String(x ?? "").replace(/\s+/g, " ").trim();
    const dot = (x) => (/[.!?।]$/.test(norm(x)) ? norm(x) : `${norm(x)}.`);
    const card = ui?.ask?.text ? norm(ui.ask.text) : null;
    const cardSs = card ? sentences(card).map(norm) : [];
    const gaveA = state.lastMove?.gave?.answer ? norm(state.lastMove.gave.answer) : null;
    const key0s = String(item?.answer ?? "").trim();
    // v5 B5: a give-up or a close says the answer AND its why (state.js scriptWhyOf: the authored rule)
    // (v6.6 K3, main on director14 c5-t02 stuck 54: an authored why naming the board's "'?'" mark read as a second question and the
    // give-up's key was cut, and the voice reads "?" aloud: the mark is said in words)
    const whyS = (w) => (w && String(w).trim() ? (lang === "english" ? `, because ${joinable(spokenMarks(w, lang), { lower: true })}` : `, kyunki ${joinable(spokenMarks(w, lang), { lower: true })}`) : "");
    // v6 (director8 c4 ×6: "Pichhle sawaal ka jawab nahi tha" heard as "there was no answer"): a yes/no key is said as the
    // right answer named, never as "<nahi> tha"
    const yesNo = (a) => /^(?:haan|ha|nahi|nahin|yes|no)$/i.test(String(a ?? "").trim());
    // v6.1 R11 (director9 c6 steering T21: "Pichhle sawaal ka jawab 30 cm tha" for the card still in front of them): the card let
    // go is "the last question" only once another card is posed in its place; otherwise it is "this question"
    const nextCard = !!card;
    const gw = whyS(state.lastMove?.gave?.why);
    // (v6.5 F1, main on director13: the card just answered or given up is "is sawaal", even with the next card after it;
    // "pichhle sawaal" is only a card closed earlier) (v6.6 F1′: in forms, fresh)
    const gf = GAVE_FORMS[lang === "english" ? "english" : "hinglish"];
    // (dc-r8-director22 K: a yes-or-no key is said as a sentence — "Nahi, kyunki …", never "Is sawaal ka sahi jawab: nahi")
    // (dc-r8-director23 K2, c4 stuck 42, 48; offtopic 60; steering 56: "Yeh jawab sahi nahi hai. Haan, kyunki …" — after a wrong answer to a
    // yes-or-no card, one sentence that states the fact: the why, said as a statement, with no verdict and no "haan/nahi" before it)
    const ynFact = gaveA && yesNo(gaveA) && gw && verdict === "not_yet" ? (() => { const w = joinable(spokenMarks(String(state.lastMove?.gave?.why ?? ""), lang)).replace(/[.!?।]+$/, ""); return w ? `${lang === "english" ? "No" : "Nahi"}, ${joinable(w, { lower: true })}.` : null; })() : null;
    if (ynFact) guard.ynFact = true;
    // (dc-r8-director25 H4 item 9, c4 offtopic 24: "mujhe nahi pata" got "Haan, kyunki …" — a give-up, a clarify or a Hindi request is no
    // answer: its yes-or-no key is said as the fact, its why alone, with no verdict word before it)
    const helpYn = gaveA && yesNo(gaveA) && gw && !ynFact && state.lastMove?.help && state.lastMove.help.request !== "hint"
      ? (() => { const w = joinable(spokenMarks(String(state.lastMove?.gave?.why ?? ""), lang)).replace(/[.!?।]+$/, ""); return w ? `${w.charAt(0).toUpperCase()}${w.slice(1)}.` : null; })() : null;
    // (to-brain 054 C2 — director36 c4 steady 134, c5-t01 steering 18, c5-t02 steady 102, steering 18: where the key's why names every number
    // of its value, the key is the why alone, its own sentence, as a yes-or-no key's is: "Yeh sadak 6 barabar gaps mein kati hai, … toh 1/6
    // kilometre par." — the value said once)
    // (d37 item 17b — the fixture walk of r8-main-034, steady c4-ch05-t01 118: "Is sawaal ka sahi jawab: sonu ka, kyunki … Sonu ki roti …" — the
    // key "Sonu" said in its Hindi form "sonu ka", which the why does not say word for word, while the why names the key's own value: the
    // why is read against the card's key as written too)
    const keyRaw = state.lastMove?.gave?.key != null ? String(state.lastMove.gave.key) : null;
    const whyKey = gaveA && !yesNo(gaveA) && gw && (whyNamesKey(gaveA, state.lastMove?.gave?.why) || (!!keyRaw && !yesNo(keyRaw) && whyNamesKey(keyRaw, state.lastMove?.gave?.why))) ? (() => { const w = joinable(spokenMarks(String(state.lastMove.gave.why), lang)).replace(/[.!?।]+$/, ""); return w ? `${w.charAt(0).toUpperCase()}${w.slice(1)}.` : null; })() : null;
    if (whyKey) guard.whyKey = whyKey;
    // (d38 RULING-A8 Q6, old-pizza-four-give 12 at ed292d10b too: a yes-or-no key said as its why alone at a give-up, a clarify or a Hindi
    // request — helpYn, the told answer — is recorded as the key, as at every other card (a key said as its why alone: seams.js keyWhy),
    // never as a verdict: no verdict was given)
    else if (helpYn) guard.ynHelpKey = helpYn;
    const ynSentence = ynFact ?? helpYn ?? whyKey ?? (gaveA && yesNo(gaveA) && gw ? `${gaveA.charAt(0).toUpperCase()}${gaveA.slice(1).toLowerCase()}${gw}.` : null);
    const gaveS = gaveA ? ynSentence ?? freshForm(yesNo(gaveA) || wordAnswer(gaveA) ? gf.yesNo : nextCard ? gf.next : gf.now, state, gaveA, gw) : null;
    const isGave = (x) => !!gaveA && /^(?:pichhle sawaal|pichhla sawaal|is sawaal ka|woh wala|the last|this question|that one)/i.test(x);
    let ss = sentences(reply).map(norm).filter(Boolean)
      .filter((x) => !isGave(x) && !(card && (cardSs.includes(x) || (x.length > 3 && card.includes(x.replace(/[.!?।]+$/, ""))))));
    // v6.11 J2: her one sentence on their answer to the return, taken before any other reading of her draft; her other sentences
    // about the aside go (one sentence is the reply)
    let j2Line = null;
    // (dc-r8-director23 A2, c4 offtopic 20, c6 offtopic 24, 32: the child's answer to her AI-line question — "Dhoni" — got "Hmm, achha,
    // theek hai."; it is replied to in the child's words, as an answer to her return is)
    const herLastQ = String([...(state.recent ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "");
    const aiAnswer = !state.lastMove?.returnReply?.said && state.lastMove?.asideAck && /(?:main ai teacher hoon|main ai hoon|i'm an ai|no favourites for me)/i.test(herLastQ) && /[?？]\s*$/.test(herLastQ.trim()) && String(childText ?? "").trim()
      ? { said: String(childText).replace(/\s+/g, " ").trim().slice(0, 80), topic: asideTopicOf(herLastQ, state) } : null;
    if (state.lastMove?.returnReply?.said || aiAnswer) {
      const rr0 = state.lastMove?.returnReply?.said ? state.lastMove.returnReply : aiAnswer;
      // (dc-r8-director20 R1: the reply is Learning's, chosen by the aside's kind — one {word} of theirs from the word picker, a plain
      // form when none fits or they asked her back, the sad set when it is sad; her draft's sentences about the aside go)
      const pick = returnReplyPick(state, rr0, lang);
      j2Line = pick.line ?? null;
      guard.j2 = { said: rr0.said, line: j2Line, form: pick.form, ...(pick.kind ? { kind: pick.kind } : {}) };
      const k = (String(rr0.topic ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? [])[0];
      ss = ss.filter((x) => !(k && x.toLowerCase().includes(k)));
    }
    const graded = listenOn() && answeredNow && (verdict === "not_yet" || verdict === "correct");
    let lead = graded && ss.length ? ss.shift() : null;
    // v6 R2 (main, director8: c4 stuck T33 'Yahan "Yes" galat hai … isliye khaya hissa 2/3 hai' was flagged invented, repaired
    // and kept, and said the worked answer before it was derived): in a scripted turn every number she says must be one this
    // turn's authored text, the card just graded (its prompt; its key once graded right) or the child's words carry. A sentence
    // of hers stating any other number goes; a verdict lead stating one is replaced by code's verdict. A draft the invented
    // guard caught keeps none of her sentences: the authored parts and code's verdict are the line.
    const graded0 = state.lastGraded ?? null;
    const okNums = new Set();
    for (const t of [point, ...(workedLines ?? []), card, state.lastMove?.cardPoint, ...(state.lastMove?.sayFirst ?? []), state.lastMove?.gave?.answer, state.lastMove?.gave?.why,
      state.lastMove?.closed?.answer, state.lastMove?.closed?.why, state.lastMove?.workedDone?.answer, state.lastMove?.workedDone?.why, state.lastMove?.returned?.line,
      ...(state.lastMove?.mustSay ?? []), graded0?.prompt, verdict === "correct" ? graded0?.key : null, ...(verdict === "correct" ? graded0?.accept ?? [] : []), saidNow, ...(item?.hints ?? [])]) {
      for (const n of String(t ?? "").match(/\d+(?:[./]\d+)?/g) ?? []) { okNums.add(n); for (const k of n.split(/[./]/)) okNums.add(k); }
    }
    // (a working shown in the sentence, "8 + 3 = 11", from numbers it may say, is arithmetic, not a stated key)
    const worked = (x) => { const ok = new Set(); for (const m of String(x).matchAll(/(\d+)\s*([+\-×x*])\s*(\d+)\s*=\s*(\d+)/g)) {
      const [a1, op, b1, c1] = [Number(m[1]), m[2], Number(m[3]), Number(m[4])];
      if ((op === "+" && a1 + b1 === c1) || (op === "-" && a1 - b1 === c1) || ("×x*".includes(op) && a1 * b1 === c1)) ok.add(m[4]); } return ok; };
    const strayNums = (x) => { const w = worked(x); return (String(x).match(/\d+(?:[./]\d+)?/g) ?? []).filter((n) => !okNums.has(n) && !w.has(n)); };
    const inventedDraft = (guard.caught ?? []).includes("invented");
    // (v6.4 P2, director12 c5-t02 stuck 46: "1/10 sahi nahi hai." was a 5-word page of its own before the remediation's page, and
    // the turn could not be paged: when another board's page follows the verdict, it is the bare one, said on that page)
    // (v6.6 F1′: a give-up never opens on their wrong answer — the miss before it already did)
    const codeVerdict = () => (verdict === "not_yet" ? notRightLead(key0s && saidNow.includes(key0s) || gaveA || (state.lastMove?.simplerBeat?.board && JSON.stringify(state.lastMove.simplerBeat.board) !== JSON.stringify(state.lastMove?.cardBeat?.board ?? state.lastMove?.scriptBeat?.board ?? null)) ? "" : saidNow, lang, state) : `${freshOf(FRAMES.right[lang === "english" ? "english" : "hinglish"], state)}.`);
    if (lead && (inventedDraft || strayNums(lead).length)) { guard.falseNumbers = [...(guard.falseNumbers ?? []), ...strayNums(lead)]; lead = codeVerdict(); guard.verdictCode = true; }
    // v6.1 R11 (director9 c4 ×8: "Yes sahi nahi hai", their English said back): a not-right verdict in a scripted turn is code's
    if (lead && verdict === "not_yet" && !guard.verdictCode) { const cv = codeVerdict(); if (norm(lead) !== norm(cv)) { lead = cv; guard.verdictCode = "notRight"; } }
    // v6.6 V1: a graded wrong answer always has code's verdict, her draft empty or not
    if (!lead && graded && verdict === "not_yet") { lead = codeVerdict(); guard.verdictCode = "notRight"; }
    // (K2, K3 — main's 035: "Nahi," then the fact is the whole close — no verdict frame before it)
    if (guard.ynFact) lead = null;
    // v6.1 R11 (director9: a stray Devanagari switch mid-lesson): her lines are in the lesson's script, never a sudden Devanagari one
    { const n0 = ss.length; ss = ss.filter((x) => !/\p{Script=Devanagari}/u.test(x)); if (ss.length < n0) guard.scriptSwitch = n0 - ss.length; }
    const before = ss.length;
    ss = inventedDraft ? [] : ss.filter((x) => { const bad = strayNums(x); if (bad.length) guard.falseNumbers = [...(guard.falseNumbers ?? []), ...bad]; return !bad.length; });
    if (ss.length < before) guard.strayDropped = before - ss.length;
    // v5 B5: one verdict sentence per turn ("Haan, sahi hai. Haan, 4/6 sahi hai."): a second verdict of the same sign right after
    // the lead is one too many; the richer of the two stays (a bare code verdict gives way to hers)
    // (v6.2 H5, director10 c5-t02 steering T19: "Koi baat nahi, isko ek baar aur aaram se dekhte hain." read as a "no" and replaced
    // code's "1/8 sahi nahi hai.": a consolation is no verdict)
    const polarity = (x) => { const y = String(x).replace(/\bkoi\s+baat\s+nahi?n?\b/gi, "").replace(/^[\s,]+/, "");
      return NOT_RIGHT.test(y.split(/[,—–-]/)[0]) && !affirmsAnswer(y) ? "no" : affirmsAnswer(y) ? "yes" : null; };
    const verdictLike = (x) => polarity(x) && words(x) <= 12 && !/[?？]/.test(x);
    while (lead && ss.length && verdictLike(ss[0]) && polarity(ss[0]) === polarity(lead)) {
      const nxt = ss.shift();
      if (words(lead) <= 4 && words(nxt) > words(lead) && !guard.verdictCode) lead = nxt;
    }
    // v6 R5 (director8: "Haan, sahi hai. Haan, 28 m." 9× in c6, 5× in c5-t02): one verdict sentence per turn. A later sentence of
    // hers that opens with a verdict of the same sign loses its verdict words; what is left stays only when it says something
    // (a reason), never a bare restatement of their answer
    if (lead && polarity(lead)) {
      const sign = polarity(lead);
      const yesHead = /^(?:(?:haan|ha|yes|bilkul|sahi|shabash|bahut\s+badhiya|well\s+done|right|correct|exactly|ekdam)\b[\s,!.—–-]*)+/iu;
      const noHead = /^(?:(?:nahi|nahin|no|not\s+quite|galat)\b[\s,!.—–-]*)+/iu;
      // (v6.4 P2, director12 c5-t02 steady 64: "Haan, Gopi ke paas zyada hai." lost "Gopi" as if it were her name: only the child's
      // own name is a name head)
      const fn = String(state.ctx?.firstName ?? "").trim().split(/\s+/)[0];
      const nameHead = fn ? new RegExp(`^${fn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s,!.—–-]+`, "iu") : /^\u0000/u;
      const verdictWords = sign === "yes" ? /^(?:[\d/.]+(?:\s*(?:cm|m|km|kg|g|l|ml))?\s+)?(?:bilkul\s+)?(?:sahi|right|correct)(?:\s+(?:hai|h|is))?[\s,!.—–-]*/iu
        : /^(?:\S+\s+){0,3}?(?:sahi\s+nahi|galat|not\s+right)(?:\s+(?:hai|h|is))?[\s,!.—–-]*/iu;
      ss = ss.flatMap((x) => {
        if (/[?？]/.test(x)) return [x];
        const opens = sign === "yes" ? yesHead.test(x) || (verdict === "correct" && polarity(x) === "yes") : noHead.test(x) || polarity(x) === "no";
        if (!opens) return [x];
        const rest = x.replace(sign === "yes" ? yesHead : noHead, "").replace(nameHead, "").replace(verdictWords, "").trim();
        guard.verdictOnce = (guard.verdictOnce ?? 0) + 1;
        return rest && words(rest) >= 4 && !/^[\d/.\s]+(?:cm|m|km)?[.!]?$/.test(rest) ? [dot(rest.charAt(0).toUpperCase() + rest.slice(1))] : [];
      });
    }
    // v6 (main, director8 c5-t01 steady T65: "Haan, sahi hai. 4/6 nahi… tumne marks aur gaps ko mila diya" to a right 4/6): no
    // sentence of hers contradicts code's verdict: after a right answer nothing says it is not right or names a mix-up of
    // theirs; after a wrong one nothing affirms it
    if (lead && graded) {
      const n0 = ss.length;
      ss = verdict === "correct"
        ? ss.filter((x) => !(polarity(x) === "no" || negatesAnswer(x, saidNow) || /(?<![\p{L}])(?:galat|mila\s+diya|mila\s+di|mix\s+kar|confuse|ulta)(?![\p{L}])/iu.test(x)))
        : ss.filter((x) => polarity(x) !== "yes");
      if (ss.length < n0) guard.verdictContradiction = n0 - ss.length;
    }
    // v6.1 R7 (main, director9: "chhota denominator wala fraction pehle aata hai", "Cheenti har kinaare se do baar guzarti hai",
    // right verdicts with wrong reasons ×4): no model-written teaching in script mode.
    // - a right answer's reason is the card's AUTHORED why (turn.js lastGraded.why), else none: her reason goes, code says it
    // - a sentence of hers that states a rule ("… kyunki …", "… hota hai") is no part of a turn whose teaching is authored
    // - any sentence of hers that states the card's listed wrong answer (wrongIfMis) as true goes
    // (048 G8: a list-valued wrongIfMis is every way the wrong answer is said — none of them is stated as true; never "a,b" as one string)
    const wims = [graded0?.wrongIfMis, (item?.scriptAsk ?? item?.scriptCheck ?? item?.scriptThen)?.wrongIfMis].flatMap((x) => (Array.isArray(x) ? x : [x])).filter((x) => x != null && String(x).trim()).map((x) => String(x).trim().toLowerCase());
    const statesMis = (x) => { const t = ` ${String(x).toLowerCase()} `; return wims.some((w) => new RegExp(`(?<![\\p{L}\\p{N}/])${w.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(?![\\p{L}\\p{N}/])`, "u").test(t))
      && !/(?<![\p{L}])(?:nahi|nahin|not|galat|sahi\s+nahi)(?![\p{L}])/iu.test(t); };
    { const n0 = ss.length; ss = ss.filter((x) => !statesMis(x)); if (ss.length < n0) guard.misStated = n0 - ss.length; }
    // v6.6 V1 (main, director14: the false key at c4 steady 20, "Sahi, Riya—1 rangin tukda aur 2 barabar tukde milkar 1/3 hota hai",
    // was her own words kept as the verdict; so were the invented methods and the doubled whys): a right answer's verdict is code's
    // frame and the card's authored why — never her words
    if (verdict === "correct" && graded) {
      // (Brain 045 P5, c4 steady 76: a worked close said short — the walk's closeShort — is the verdict bare, then "Toh poora jawab:" and the
      // answer; the why is not said)
      const why = graded0?.why && !state?.lastMove?.closeShort ? spokenMarks(String(graded0.why).trim(), lang) : null;
      const why1 = why ? (lang === "english" ? `, because ${joinable(why, { lower: true })}` : `, kyunki ${joinable(why, { lower: true })}`) : "";
      lead = dot(`${freshOf(FRAMES.right[lang === "english" ? "english" : "hinglish"], state).replace(/[.!?।—–\s-]+$/, "")}${why1}`);
      // (v6.7 R4, main on director15: always "<frame>, kyunki <why>": the joint varies — never the one of her last 2 turns)
      if (why && lang !== "english") {
        const fr = freshOf(FRAMES.right.hinglish, state).replace(/[.!?।—–\s-]+$/, "");
        const j = rightWhyLead(fr, why, state, kit);
        lead = dot(j.text);
        guard.whyJoint = j.k;
        // (main's ruling of 2026-11-23: a "Suno," lead-in counts — brain/turn.js keeps it as state.jointN.leadSuno, read as state.sunoN's place)
        if (/\. Suno, /.test(j.text)) { guard.leadSuno = "Suno,"; (guard.leadJoints ??= []).push("leadSuno"); }
      }
      // (Brain 043 R1: the card's short why, said in the why's place — the walk chose it, brain/turn.js lastGraded.whyShort)
      guard.rightWhy = why ? (graded0?.whyShort ? "short" : "authored") : "none";
    }
    // v6.2 H4 (director10 c4: "Zaroor. Now try."): a bare English filler in a Hinglish lesson goes
    if (lang !== "english") { const n0 = ss.length; ss = ss.filter((x) => !/^(?:now\s+try|try\s+now|let'?s\s+(?:try|go|see)|try\s+it|go\s+on|okay|ok|good|great|nice|well\s+done)[.!]?$/i.test(norm(x))); if (ss.length < n0) guard.fillerDropped = n0 - ss.length; }
    // (director10 c4 offtopic T23: "Bilkul, no sahi hai: …" — their English word said back in the verdict): code's yes
    if (lead && verdict === "correct" && lang !== "english" && /(?<![\p{L}])(?:no|yes)(?![\p{L}])/iu.test(lead)) {
      const w0 = graded0?.why ? String(graded0.why).trim() : null;
      lead = dot(`${freshOf(FRAMES.right[lang === "english" ? "english" : "hinglish"], state)}${w0 ? (lang === "english" ? `, because ${joinable(w0, { lower: true })}` : `, kyunki ${joinable(w0, { lower: true })}`) : ""}`);
      guard.verdictCode = "echo"; }
    // (every scripted turn: the teaching is the script's; a rule or reason in her words is model-written teaching)
    { const n0 = ss.length; ss = ss.filter((x) => !RULE_SAID.test(x)); if (ss.length < n0) guard.ruleDropped = n0 - ss.length; }
    // v4 W6: a topic parked this turn keeps its promise sentence, and a parked topic served now keeps its return (code says a
    // short one when her words left it out); they come after the verdict, before the teaching
    const keyOf = (t) => (String(t ?? "").toLowerCase().match(/\p{L}{4,}/gu) ?? []).find((w) => !PARK_STOP.has(w)) ?? null;
    const parkedNow = (state.later ?? []).find((p) => p.at === state.turn && p.servedAt == null);
    const ret = state.lastMove?.returned ?? null;
    const aside = [], retMine = [];
    for (const [topic, kind] of [[parkedNow?.topic, "park"], [ret?.topic, "return"]]) {
      const k = keyOf(topic);
      if (!k) continue;
      // (a return's candidates are all her sentences naming it: H2″ picks the one line that passes)
      const mine = ss.filter((x) => new RegExp(`\\b${k}`, "i").test(x)).slice(0, kind === "return" ? 6 : 2);
      ss = ss.filter((x) => !mine.includes(x));
      // v5 B3 (director7: "Virat wali baat mujhe yaad hai" ×8): a return is one line of REAL content: her own sentence about it,
      // else the script's authored interest line (state.js returnLineOf); never the "I remember" stub
      // (v6.4 H2″: no code line — the return is hers, held to returnLineOk below)
      const authoredReturn = null;
      // v6 R4 (director8: "Virat ka cover drive boundary ke poore round jaisa", "tumne kaha tha ki tumhe woh pasand hain"): a
      // return of hers is content about the thing itself: never an analogy to the lesson, never words put in their mouth
      const real = mine.filter((x) => words(x) >= 6 && !/(?:yaad hai|i remember)/i.test(x) && !/\d/.test(x)
        && !/(?<![\p{L}])(?:jaisa|jaise|jaisi|ki\s+tarah|socho|like\s+(?:a|the)|just\s+like)(?![\p{L}])/iu.test(x)
        && !/(?<![\p{L}])(?:tumne|aapne|you)\s+(?:kaha|bataya|bola|said|told)|tumhe\s+\S+(?:\s+\S+)?\s+pasand|you\s+like/iu.test(x));
      if (kind === "return" && mine.length > real.length) guard.returnFiltered = mine.length - real.length;
      // v6.1 R10 (director9: "Sixer ke baad ball boundary ke paar—wah, cricket mein fractions bhi gaps gin-gin kar…"): a park of
      // hers is the promise alone, never an analogy to the lesson (no lesson words, no numbers); else code's promise
      const LESSON_W = /(?<![\p{L}])(?:fraction\w*|bhinn|line|rekha|gap\w*|mark\w*|nishaan|hiss\w*|tukd\w*|bhuja\w*|parimap|perimeter|denominator|numerator|sawaal)(?![\p{L}])/iu;
      const parkOk = mine.filter((x) => !/\d/.test(x) && !LESSON_W.test(x) && !/^\s*\p{L}+\s*:\s/u.test(x) && !/(?<![\p{L}])(?:jaisa|jaise|jaisi|ki\s+tarah|bhi|like)(?![\p{L}])/iu.test(x) && !RULE_SAID.test(x));
      if (kind === "park" && mine.length > parkOk.length) guard.parkFiltered = mine.length - parkOk.length;
      // (v6.3 R2: a park is promised once: when code's promise is said, her own promise sentence that names no topic goes)
      if (kind === "park" && !parkOk.length) { const n0 = ss.length; ss = ss.filter((x) => !(PROMISE_SAID.test(x) && !/\d/.test(x))); if (ss.length < n0) guard.parkDup = n0 - ss.length; }
      // v6.6 A2: one park promise per aside, ≤ 20 words, at most one question and only about the aside (no lesson number)
      const park1 = parkOk.filter((x) => words(x) <= 20).slice(0, 1);
      // v6.7 A3: the promise is code's (her park line invented a fact: "Virat ke cover drives ka zikr mast hai")
      void park1;
      if (kind === "park") aside.push(freshOf(parkAckOf(state, lang, kit).map((f) => f(topic)), state));
      else retMine.push(...mine.filter((x) => !/^(?:aur|and about)\s+\p{L}+\s+(?:ki baat\s*)?:/iu.test(x)));
    }
    // v6.4 H2″ (main, director12): the return is ONE line of hers that answers what they said — their question too — with one of their
    // words, at most 20 words, no lesson numbers, no new promise, no fixed template; else one short retry; else none this turn
    // (an "Aur X ki baat: …" of hers — the old code return, said again from her history — always goes)
    { const n0 = ss.length; ss = ss.filter((x) => !/^(?:aur|and about)\s+\p{L}+\s+(?:ki baat\s*)?:/iu.test(x)); if (ss.length < n0) guard.returnFiltered = (guard.returnFiltered ?? 0) + n0 - ss.length; }
    // (Brain 046 Q3: a return said after a remediation whose follow-up card waits for it ends that turn — c6 steering 50)
    if (ret?.topic && graded && verdict === "not_yet" && !ret.last) guard.returnHeld = true;
    else if (ret?.topic) {
      const said0 = ret.said ?? "";
      // v6.7 A3 (main, director15: parked asides lost in every topic — her draft had no return line, the retry found none; a reply
      // invented "Virat ke cover drives ka zikr mast hai"): the return is code's, and says nothing that is not in their words — the
      // honest line to a question about her taste, else one question about their thing. No model call (the retry is gone: v6.6's
      // +calls per turn)
      // (R1 rule 3: a sad aside gets a sad line and no return question — the lesson goes on after it)
      const sad = !ASKS_TASTE.test(said0) && (isSadAside(said0) || isSadAside(ret.topic));
      // (to-brain 054 D1: a return the walk put after a right verdict — state.js returnApart's returnLed — opens on a back-to word)
      const retSaid = toldNowOf(ret, state, childText);
      const led = state.lastMove?.returnLed ? returnQuestion(ret.topic, lang, state, { said: retSaid, kit, lead: "verdict" }) : null;
      const line = ASKS_TASTE.test(said0) ? honestTasteLine(ret.topic, lang, honestN(state), herLines(state), !!toldOf(ret.topic, null, state), false, !!tasteNamedIn(said0)) : sad ? asideSadLine({ lang, n: state.turn ?? 0 }) : led ?? returnQuestion(ret.topic, lang, state, { said: retSaid, kit });
      if (ASKS_TASTE.test(said0)) guard.returnHonest = true;
      { const k = String(ret.topic ?? "").toLowerCase(); ss = ss.filter((x) => !k || !x.toLowerCase().includes(k)); }
      if (line && sad) { aside.push(line); guard.returnSaid = true; guard.returnSad = true; }
      else if (line) { aside.push(line); guard.returnSaid = true; guard.returnLine = line; } else guard.returnMissed = true;
    }
    // v6.3 H2′ (director11: "Aur Virat ki baat: …" mid-card, before the promised card was closed): an open aside that is neither
    // parked nor returned on this turn is not talked about by her either (a sentence naming it with no number of the lesson goes)
    {
      const n0 = ss.length;
      for (const e of (state.later ?? []).filter((p) => p.share && p.servedAt == null && p !== parkedNow)) {
        const k = keyOf(e.topic);
        if (k && (!ret || keyOf(ret.topic) !== k)) ss = ss.filter((x) => !(new RegExp(`\\b${k}`, "i").test(x) && !/\d/.test(x)));
      }
      if (ss.length < n0) guard.asideEarly = n0 - ss.length;
    }
    // v5 B5 (director7 c5-t01 T61): her lines never put a method in the child's mouth ("Tumne upar ke 2 ko neeche ke 5 se
    // jodkar …") that the authored text does not use: a sentence about what THEY did with an operation word goes
    const OPS = /(?<![\p{L}])(?:jod\w*|ghata\w*|guna\w*|bhaag\w*|add\w*|subtract\w*|multipl\w*|divid\w*|mila\w*)/iu;
    const authoredText = [point, ...(workedLines ?? []), card, state.lastMove?.cardPoint].filter(Boolean).join(" ");
    ss = ss.filter((x) => !(/^(?:tumne|aapne|you)\b/i.test(x) && OPS.test(x) && !OPS.test(authoredText)));
    // v6 R3/R5 (director8: verbatim repeats of 63–67-word turns): no sentence of her previous turn is said again in her own words
    // (the authored parts and the card are code's, and stay)
    const herPrev = norm([...(state.recent ?? [])].reverse().find((t) => t.who === "teacher")?.text ?? "").toLowerCase();
    // (v6.10: the card was posed on an earlier turn of this lesson — state.js posedAt — so this pose is a re-pose)
    const posedBefore = !!ui?.ask?.itemId && state.posedAt?.[ui.ask.itemId] != null && state.posedAt[ui.ask.itemId] < (state.turn ?? 0);
    // (dc-r8-director22 J2: backTo is said when, and only when, the card comes back after another unit came between — the board unit up
    // on her last turn is not the card's own; a hint, a clarify or a break on the same card is no return)
    const cardUnit = unitOf(state.lastMove?.cardBeat?.beatId ? state.lastMove.cardBeat : state.lastMove?.scriptBeat);
    // (dc-r8-director27 P5: the back-to joint on EVERY return to an earlier card, whatever led there — c4 offtopic 32, steering 18; c5-t01
    // offtopic 12; c5-t02 steady 92, offtopic 10, steering 20; c6 offtopic 12. posedAt is undone by the split paths, so a card said on an
    // earlier turn — its question in the said set — and not on her last one is a return)
    // (Brain 049 B4: the turn after her invitation — joints.yourTurn — asks the card her turn before the invitation asked: no return to it)
    const onLastTurn = !!(card && state.lastMove?.askNot) || !!(herPrev && card && herPrev.includes(norm(card).toLowerCase().slice(0, 40)));
    const cardQ0 = card ? helpSentences(String(card)).at(-1) ?? "" : "";
    // (exactly: two cards' questions share most words — "0 ke baad pehla mark …", "0 ke baad chautha mark …" — and are not one card)
    const cardK0 = cardQ0 ? helpNorm(cardQ0) : "";
    // (Brain 047 R1: by the card's identity — the walk item her turns said (state.js cardsSaid) — never by its last sentence: the staged
    // c4-ch01-t02's four cards end "Kya yeh sahi hai?", and "back to the earlier question" was said before cards never asked: director31
    // c4-ch01-t02 steady 34, 72, 102; stuck 48; offtopic 30; steering 32)
    const saidBeforeNow = !!ui?.ask?.itemId && (state.cardsSaid ?? []).includes(ui.ask.itemId); void cardK0;
    const cameBack = (posedBefore && !!cardUnit && !!state.heldUp?.unit && state.heldUp.unit !== cardUnit) || (saidBeforeNow && !onLastTurn);
    // (dc-r8-director23 S: what the seam pass needs to know of the card — server/brain/seams.js)
    guard.seamInfo = { posedBefore: posedBefore || saidBeforeNow, cameBack, onLastTurn };
    const saidBefore = (x) => { const t = norm(x).toLowerCase().replace(/[.!?\u0964]+$/, ""); return !!herPrev && t.length > 12 && herPrev.includes(t); };
    { const n0 = ss.length; ss = ss.filter((x) => !saidBefore(x)); if (ss.length < n0) guard.repeatDropped = n0 - ss.length; }
    // v6 R3: a probe answered: one line that takes up how they thought (hers when she wrote one), before anything new
    // v6.5 F1 (main, director13): never a method of theirs they did not say — a line of hers about what they did ("Tumne 12 laddoo ko
    // 2 barabar samooh mein baanta", "tumne dono barabar bhujayein milayi" to "maine dono ko mila ke dekha") keeps only their words
    {
      const theirs4 = (String(saidNow ?? "").toLowerCase().match(/\p{L}{3,}/gu) ?? []).map((w) => w.slice(0, 4));
      const invents = (x) => /(?<![\p{L}])(?:tumne|tumhara|tumhari|you)(?![\p{L}])/iu.test(x)
        && (x.toLowerCase().match(/\p{L}{4,}/gu) ?? []).some((w) => !METHOD_STOP.has(w) && !theirs4.includes(w.slice(0, 4)));
      const n0 = ss.length; ss = ss.filter((x) => !invents(x)); if (ss.length < n0) guard.methodDropped = n0 - ss.length;
    }
    // v6.5 F1 (director13: "Sana sahi.", "Aamma."): a stray one- or two-word sentence of hers goes
    { const n0 = ss.length; ss = ss.filter((x) => words(x) > 2); if (ss.length < n0) guard.fragmentDropped = (guard.fragmentDropped ?? 0) + n0 - ss.length; }
    // v6.5 F1 (director13 c6 offtopic 40: "24 cm sahi nahi hai. … Wah, tumne cricket mein zabardast sixer maara!"): no praise and no
    // aside beside a wrong verdict
    if (graded && verdict === "not_yet") { const n0 = ss.length; ss = ss.filter((x) => !PRAISE_OR_ASIDE.test(x)); if (ss.length < n0) guard.praiseDropped = n0 - ss.length; }
    let ack = null;
    // (v6.4 R3: her own "ab samajh aaya tumne kaise socha" goes too)
    { const n0 = ss.length; ss = ss.filter((x) => !/samajh\s+aa(?:ya|yi)\s+(?:ki\s+)?(?:tumne|tum)\s+kaise\s+soch|now\s+i\s+see\s+how\s+you\s+thought/i.test(x)); if (ss.length < n0) guard.seeDropped = true; }
    if (state.lastMove?.probeAck && answeredNow) {
      const a0 = ss[0];
      // v6.1 R8 (main, director9 c6 stuck T23: "Is aayat ke kinaare par ek baar dhaaga lagana hai." — e3's opening — was taken
      // as the acknowledgement and said over e2's board): hers is the acknowledgement only when it takes up what THEY said
      const takesUp = (x) => /^(?:achha|accha|acha|theek|thik|hmm+|ok(?:ay)?|samajh\s+(?:gayi|gaya)|i\s+see|good|nice)\b|(?<![\p{L}])(?:tumne|tumhara|tumhari|tumhe|you|your)(?![\p{L}])/iu.test(x);
      // (v6.3 R2: and only on a confident read of what they said; otherwise code's acknowledgement)
      // v6.6 V1 (main, director14): acknowledgements are code's, neutral — never her read of how they thought
      if (false) { ack = a0; ss = ss.slice(1); }
      // v6.2 H3 (main, director10: "Theek, yeh tumhari soch thi." to "woh toh ho gaya na"): code's line says they told how they thought
      // only when they did (a reason in their words); anything else is a plain "okay"
      else {
        if (a0 && takesUp(a0) && !/[?？]/.test(a0)) { ss = ss.slice(1); guard.ackCode = true; }
        // v6.4 R3 (main, director12): a line about how they thought only on a confident read; otherwise a neutral one
        const L0 = lang === "english" ? "english" : "hinglish";
        ack = freshOf(NEUTRAL_ACK[L0], state);
        guard.ackNeutral = ack !== null && NEUTRAL_ACK[L0].includes(ack);
      }
      guard.probeAck = true;
    }
    // v6 R3: a repeated miss on an adding card names exactly what their total left out
    // (v6.7 V1′, main on director15 c6 stuck 48: "Tumhare jod mein 7 m nahi juda" reads their method — a guess about what they did:
    // never said)
    const miss = null; void missingPieces;
    const unit = String(item?.answer ?? "").match(/\d\s*([a-zA-Z]+)\s*$/)?.[1] ?? "";
    const missS = miss ? (() => { const xs = miss.map((n) => `${n}${unit ? ` ${unit}` : ""}`); const list = xs.length > 1 ? `${xs.slice(0, -1).join(", ")} ${lang === "english" ? "and" : "aur"} ${xs.at(-1)}` : xs[0];
      return lang === "english" ? `Your total leaves out ${list}.` : `Tumhare jod mein ${list} nahi juda.`; })() : null;
    if (missS) { ss = ss.filter((x) => !/chhoot|left out|miss|bhool/i.test(x)); guard.missingNamed = miss; }
    // v6 R3: a picture they asked for is described by code from the board it sends; her own lines that point at the screen,
    // ask a question of their own, or carry a number go (the card is the one question)
    // (Studio's alternate view, main/Studio on director8 c5-t02: when the live card's board was already up, a second view of the
    // same numbers is drawn and flagged; her words then say it is the same numbers in the new view. A board code cannot describe
    // still gets an acknowledgement: a picture ask is never ignored, and the beat and card stay)
    const visualAsk = (state.lastMove?.request === "visual" || !!state.lastMove?.visual) && state.lastMove?.visual !== "game";
    // (dc-r7-held-board, mechanism c: on a held turn the picture line is Studio's, built from the view it draws beside the held board —
    // turn.js lastMove.altLine; null: nothing is drawn beside it, and no line of hers promises a picture)
    const heldPic = visualAsk && state.lastMove && Object.prototype.hasOwnProperty.call(state.lastMove, "altLine");
    const alt = visualAsk ? (heldPic ? (state.lastMove.altLine ? state.lastMove.altView ?? "held" : null) : state.lastMove?.altView ?? null) : null;
    const ALT_WORD = { parts: ["patti", "bars"], bars: ["patti", "bars"], line: ["sankhya rekha", "a number line"], groups: ["groups", "groups"], round: ["gol", "a circle"] };
    // (dc-r8-director23 C: Learning's authored caption for the view of the board the picture redraws — `viewCaption` beside that board in
    // the script — is said in place of code's line when a view is drawn; code's line, then the quiet line, stay as the fallbacks)
    // (d31, the staged scripts' angle@1, shape@1, compare@1 and measured@1 boards: a board with no second view is redrawn alone — its own
    // authored viewCaption, written against that board, is the picture's line; before, nothing was said and the picture request got the
    // question alone: dry stuck c6-ch07-t01 18)
    const upBoard = state?.heldUp?.board ?? state.lastMove?.scriptBeat?.board ?? null;
    const noSecond = visualAsk && !alt && !!upBoard && !(() => { try { return altCall(upBoard); } catch { return null; } })();
    // (Brain 048 G5: a card's authored pictureBoard is drawn alone and its pictureCaption is the picture's one line — state.js pictureKindOf)
    const pictureCap = visualAsk && state.lastMove?.pictureCaption ? String(state.lastMove.pictureCaption) : null;
    const authoredCap = pictureCap ?? (visualAsk && ((heldPic ? !!state.lastMove.altLine : !!alt) || noSecond) ? viewCaptionOf(kit, state, lang, { drawn: viewKindOf(alt) }) : null);
    if (authoredCap) guard.viewCaption = true;
    const asked = !visualAsk ? null
      : authoredCap ? authoredCap
      : heldPic ? (state.lastMove.altLine ? picLine(state.lastMove.altLine, lang) : null)
      : alt ? (() => { const w = ALT_WORD[alt.view ?? alt] ?? ALT_WORD.parts; const nums = [...new Set(Array.isArray(alt?.labels) && alt.labels.length ? alt.labels.map(String) : JSON.stringify(state.lastMove?.scriptBeat?.board ?? {}).match(/\d+\/\d+/g) ?? [])].filter((n) => !item?.answer || !String(item.answer).includes(n)).slice(0, 3);
        // (Studio: a bar card's second view is a number line: "0 se 1 ki sankhya rekha, 8 barabar gaps, nishaan 1/8 par")
        // (Studio wholes@1: a compare card's two wholes drawn, "whole1 3 unequal parts · whole2 3 equal parts", named by code)
        if ((alt.view ?? alt) === "wholes" && Array.isArray(alt.wholes) && alt.wholes.length) {
          const bp = state.lastMove?.scriptBeat?.board?.params ?? {};
          const names = alt.names ?? [bp.left?.title, bp.right?.title].filter((x) => typeof x === "string" && x.trim());
          // (v6.6 F1′, main on director14: "1 wala ke 4 barabar tukde" is code-speak: the wholes are named in words)
          const ORD = lang === "english" ? ["the first", "the second", "the third"] : ["pehle wale", "doosre wale", "teesre wale"];
          const one = (w, i) => { const n = names[i] ?? ORD[i] ?? (lang === "english" ? `whole ${i + 1}` : `${i + 1} wala`); const sh = w.shaded != null ? (lang === "english" ? `, ${w.shaded} shaded` : `, ${w.shaded} rangin`) : "";
            return lang === "english" ? `${n} in ${w.parts} ${w.equal ? "equal" : "unequal"} pieces${sh}` : `${n} ke ${w.parts} ${w.equal ? "barabar" : "alag-alag"} tukde${sh}`; };
          return lang === "english" ? `Look: ${alt.wholes.map(one).join("; ")}.` : `Dekho: ${alt.wholes.map(one).join("; ")}.`;
        }
        // (Studio director12 S4: a count-key card's smaller case — never "yahi", it is another strip — and a bar card's circle)
        if ((alt.view ?? alt) === "example" && alt.parts) { const f = alt.labels?.[0] ?? `1/${alt.parts}`;
          return lang === "english" ? `Look at a smaller case: a strip in ${alt.parts} equal parts, one part is ${f}.` : `Ek chhota udaharan dekho: ek patti ${alt.parts} barabar hisson mein, ek hissa ${f}.`; }
        if ((alt.view ?? alt) === "round") return lang === "english" ? `Look, the same whole as a circle${alt.parts ? `, in ${alt.parts} equal parts` : ""}${alt.shaded ? `, ${alt.shaded} shaded` : ""}${nums.length ? ` (${nums.join(", ")})` : ""}.`
          : `Dekho, wahi poora ab gol${alt.parts ? `, ${alt.parts} barabar hisse` : ""}${alt.shaded ? `, ${alt.shaded} rangin` : ""}${nums.length ? ` (${nums.join(", ")})` : ""}.`;
        if ((alt.view ?? alt) === "line") return lang === "english" ? `Look, the same on a number line from 0 to 1${alt.gaps ? `, ${alt.gaps} equal gaps` : ""}${nums.length ? `, marked at ${nums.join(" and ")}` : ""}.`
          : `Dekho, yahi 0 se 1 ki sankhya rekha par${alt.gaps ? `, ${alt.gaps} barabar gaps` : ""}${nums.length ? `, nishaan ${nums.join(" aur ")} par` : ""}.`;
        return lang === "english" ? `Look, ${nums.length ? `the same ${nums.join(" and ")}` : "the same numbers"}, now as ${w[1]}.` : `Dekho, ${nums.length ? `yahi ${nums.join(" aur ")}` : "yahi numbers"} ab ${w[0]} par.`; })()
      : boardWords(state.lastMove?.scriptBeat?.board, lang, item?.answer) ?? (lang === "english" ? "Let's see it in a picture." : "Chalo, ise picture mein dekhte hain.");
    // (dc-r8-director25 L2 item 5: the picture's line is recorded as a caption in the seam record)
    if (asked) guard.captionLine = asked;
    // (Brain 048 G6: where the script supplies the picture's line — viewCaption, answerViewCaption, pictureCaption — it is the one line about the
    // picture: no sentence of hers that describes a view (written from the engine's own line for it, "do sankhya rekhayein …") is also said)
    if (asked) { ss = ss.filter((x) => !/(?:screen|board|dekho|yahan|look|see)/i.test(x) && !/[?？]/.test(x) && !/\d/.test(x)).filter((x) => !(authoredCap && (VIEW_WORDS.test(x) || sharesLine(x, state.lastMove?.altLine)))).slice(0, 1); guard.boardWords = true; }
    else if (heldPic) { ss = ss.filter((x) => !/(?:screen|board|dekho|yahan|look|see|picture|tasveer|chitra)/i.test(x)); guard.noPicture = true; }
    const clean = (x) => x && !/[?？]/.test(x) && words(x) <= 14 && !foreignOf(x).length;
    const oneClause = (x) => { const c = String(x).split(/[,;:—–]|\s-\s/)[0]; return dot(words(c) >= 3 ? c : x); };
    // v6.6 V1: her sentences as they stand here — on a scripted turn none of them is said outside the aside reply
    const herK = new Set(modelSaid.flatMap((t) => sentences(t)).map((x) => norm(x).toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, "").trim()));
    // (dc-r8-director25 L2, c5-t01 steady 110, stuck 62, c5-t02 offtopic 42: a guard's rewrite put the fixed carry-on line of a failed
    // draft — "Accha, batane ke liye thanks!" — where her draft was, and it was said as a framing of hers. On a scripted turn those lines
    // are hers too: what is said is the authored parts)
    for (const k of REWRITE_KEYS) herK.add(k);
    let body;
    if (workedLines?.length) {
      // (the model's own words on a code-rendered turn: only a framing sentence, and only when no verdict leads)
      // (v6 R5, director8 c6 T51/T73: "Pehla joda: 24 cm plus 18 cm barabar 42 cm." before the step derived it): her framing on a
      // scripted worked or remediation turn carries no number; the code lines carry them, in order
      // (d29 final, Learning 017's worked examples: an asked step's ask.right — "Haan, gaps; khambe toh bas jagahein hain." — carries no number,
      // so a draft that opens on it was taken as her frame and the line was planned twice: a frame is never one of the code lines)
      // (049 item 2, the dry c6-ch06-t01 offtopic/stuck 20: a frame is never a SENTENCE of an authored part of this turn either — "Baad kinaare
      // par hi lagti hai." is a told step's first sentence, compared against whole lines it was taken as her frame, said first, and the step
      // was no longer said whole)
      const authoredSs = new Set([...workedLines, point, card, state.lastMove?.cardPoint, ...(state.lastMove?.sayFirst ?? [])].filter(Boolean).flatMap((l) => sentences(String(l))).map((x) => authoredKey(x)));
      const frame = !lead && clean(ss[0]) && !/\d/.test(ss[0]) && !RULE_SAID.test(ss[0]) && !workedLines.some((l) => authoredKey(l) === authoredKey(ss[0])) && !authoredSs.has(authoredKey(ss[0])) ? ss[0] : null;
      body = [...(frame ? [frame] : []), ...workedLines.map(norm)];
      // (2.4 J1: a miss verdict and a remediation met with no join — Learning's beforeRemediation joint between them)
      // (dc-r8-director22 J2: always after a miss verdict — hers or code's frame — never only when her own verdict sentence led)
      // (dc-r8-director23 S: the miss → remediation joint is the seam pass's)
    } else if (point && kindNow === "explain" && state.lastMove?.smaller) {
      // v6 R3 (director8: "pata nahi" / "samajh nahi aaya" got the same beat in the same words, 0/4 in c6): the SAME idea
      // smaller: her own new short lines (never her last turn's), else ONE sentence of the authored point, not all of it
      // v6.1 R7/R8 (director9: c5-t01 T27 "chhota denominator wala fraction pehle aata hai", a misconception stated as a rule, came
      // from her own "smaller" lines): the beat's AUTHORED simpler (format 2.3), else ONE sentence of the authored point; never hers
      const simpler = state.lastMove?.simpler ? norm(state.lastMove.simpler) : null;
      const ps = sentences(point).map(norm).filter(Boolean);
      const p1 = ps.find((x) => !saidBefore(x)) ?? ps[0] ?? point;
      // (main's order 1, authoredWhole; O3 on director21: with no simpler left the point is said whole — one sentence of it is a cut part)
      void p1;
      body = simpler ? sentences(simpler).map(norm).filter(Boolean).map(dot) : ps.map(dot);
      guard.smaller = simpler ? "authored" : "point";
    } else if (point && kindNow === "explain") {
      // v6.1 R7: the point is said in its authored words (her paraphrase of it is model-written teaching); one short framing
      // clause of hers may lead in
      // (d29 final, adversarial steady c4 68: her lead-in is never a sentence of the point itself — it was said first, then dropped as a double)
      const pointKs = new Set(sentences(point).map((x) => authoredKey(x)));
      const li = ss.find((x) => clean(x) && !/\d/.test(x) && !RULE_SAID.test(x) && !pointKs.has(authoredKey(x)) && !pointKs.has(authoredKey(oneClause(x)))); body = [...(li ? [oneClause(li)] : []), dot(point)]; guard.pointSaid = true;
    } else if (state.lastMove?.simpler) {
      // v6.1 R8: the live card's authored simpler on "pata nahi" / "samajh nahi aaya" (never a model-written hint)
      body = sentences(norm(state.lastMove.simpler)).map(norm).filter(Boolean).map(dot);
      guard.smaller = "authored";
    } else if (graded && verdict === "not_yet" && !workedLines?.length) {
      // v6.2 H1 (director10: "Upar khaye tukde likho: 3. Neeche kul barabar tukde: 4." over the live card): a hint after a
      // wrong answer is authored or nothing; with no simpler the turn is code's verdict and the card
      body = [];
      if (ss.length) guard.hintDropped = ss.length;
    } else {
      body = ss;
      // v6.3 R7 (main, director11 c4 steady T48: "Dobara check karke dekha: tukde barabar hain aur 1 tukda khaya gaya." — hers,
      // false for the unequal laddoo, said before the next card): on a scripted card turn her own words are framing only; a sentence
      // of hers that carries the lesson (a number, a lesson word, a rule) is model-written teaching and goes
      if (card && state.lastMove?.scriptBeat) {
        const n0 = body.length;
        body = body.filter((x) => !/\d/.test(x) && !LESSON_SAID.test(x) && !RULE_SAID.test(x));
        if (body.length < n0) guard.teachDropped = n0 - body.length;
      }
      // (v6.2, director10 c4 offtopic T29: "Yaad karo: …" re-read the point over the second view a picture ask drew)
      // (v6.4 Q1, main on director12: "Yaad karo: …" recited over the live card ×9: a live card is never under a recital; a bare card
      // turn is the card, framed below when it is said again)
    }
    // d28 guards: the elements code just put in the body from authored text (worked lines, the point said whole as one element, a simpler,
    // its sentences) — by provenance, never by what her draft said; her framing clause and her own sentences are not among them
    const codeBody = new Set(workedLines?.length ? workedLines.map(norm) : point && kindNow === "explain" && state.lastMove?.smaller ? body
      : point && kindNow === "explain" ? [dot(point)] : state.lastMove?.simpler ? body : []);
    // (dc-r8-director27 Brain 042 Q1: the child's answer to the point's quick question — a short yes from the verdict forms, or the quick
    // question's authored `say`; then the card. Nothing of hers rides with it: no why, no hint, no miss verdict naming the answer)
    const quickR = state.lastMove?.quickReply ?? null;
    const quickS = quickR ? (quickR.right ? `${freshOf(FRAMES.right[lang === "english" ? "english" : "hinglish"], state).replace(/[.!?]+$/, "")}.` : quickR.say ? dot(norm(quickR.say)) : null) : null;
    if (quickR && body.length) { guard.quickBodyDropped = body.length; body = []; }
    // (Brain 043 R3: "phir se bolo" at a quick question — the quick question again, nothing else)
    if (state.lastMove?.quickAgain) { body = []; guard.quickAgain = true; }
    // (Brain 042 Q2: an asked step's question said again — "phir se bolo" — is the question alone, nothing of hers)
    if (state.lastMove?.stepAsk?.prompt && !workedLines?.length && !state.lastMove?.splitClose && !state.lastMove?.help) { body = []; }
    const closedA = state.lastMove?.closed?.answer ? norm(state.lastMove.closed.answer) : null;
    const closedW = whyS(state.lastMove?.closed?.why);
    const wd = state.lastMove?.workedDone;
    const wdA = wd?.answer ? joinable(String(wd.answer).replace(/^\s*(?:toh|so)\s+/i, "")) : null, wdW = wd?.why ? joinable(spokenMarks(wd.why, lang), { lower: true }) : null;
    // v6 (director8 c6 stuck T37: "Toh poora jawab: … 28 m …" then "Aur pehle wale sawaal ka jawab 28 m tha" with the same why):
    // a close is said once: the earlier card's close goes when the give-up or the worked answer already says its answer
    const numsIn = (t) => (String(t ?? "").match(/\d+(?:[./]\d+)?/g) ?? []).join(" ");
    const sameAnswer = (a, b) => !!a && !!b && (a === b || (!!numsIn(a) && numsIn(b).split(" ").includes(numsIn(a))));
    const closedS = closedA && !sameAnswer(closedA, gaveA) && !sameAnswer(closedA, wdA) ? (lang === "english" ? (yesNo(closedA) ? `And the earlier question's right answer: ${closedA}${closedW}.` : `And the earlier question's answer was ${closedA}${closedW}.`)
      : yesNo(closedA) ? `Aur pehle wale sawaal ka ${rightWord(closedA) ? "" : "sahi "}jawab: ${closedA}${closedW}.` : `Aur pehle wale sawaal ka jawab ${closedA} tha${closedW}.`) : null;
    if (closedS || closedA) ss = ss.filter((x) => !/^aur pehle wale sawaal|^and the earlier question/i.test(x));
    // (v6.10 R7, main on director18: "Toh poora jawab" after a miss read as if they had it — after a miss the close is said as the answer,
    // never "the full answer")
    const missed = verdict === "not_yet" || graded0?.verdict === "not_yet";
    let doneS = wdA ? (lang === "english" ? `${missed ? "The answer here is" : "So the full answer:"} ${wdA}${wdW ? `, because ${wdW}` : ""}.`
      : `${missed ? "Iska jawab hai" : "Toh poora jawab:"} ${wdA}${wdW ? `, kyunki ${wdW}` : ""}.`) : null;
    // v6.4 T1″ (main, director12: 9 turns "Haan, sahi hai, kyunki … Toh poora jawab: …" on the worked card answered right): one close
    // per worked card. "Toh poora jawab" with its why is the close; the verdict before it is said bare (its own praise kept). With
    // no authored why for the close, the verdict's why is the close and "Toh poora jawab" is not said.
    if (doneS && lead && verdict === "correct") {
      const b = String(lead).split(/(?<![\p{L}])(?:kyunki|because)(?![\p{L}])/iu)[0].replace(/[\s,;:—–-]+$/, "").trim();
      if (b.length < String(lead).replace(/[.!?।]+$/, "").trim().length) {
        if (wdW) { lead = dot(b); guard.oneClose = "worked"; } else { doneS = null; guard.oneClose = "verdict"; }
      }
    }
    // (a worked step with no card ends on a short check-in, never mid-air)
    // v6.1 R9: a check-in only where state.js allowed one (once per beat, on new teaching); else a statement that goes on
    // (v6.2, director10: "Yeh kadam saaf hai?" after something that was no step: a step's check-in names a step only on a worked step)
    // (v6.6 F1′: every code frame is the first form not said in her last 4 turns)
    // (v6.7 R4, main on director15: "Yahan tak theek hai?" ×18 in c5-t01; "Ab agla kadam dekhte hain" straight after the problem): a
    // check-in at most every third turn; after the worked problem, the steps start without a frame
    const CHECKIN_ANY = new RegExp([...BEAT_ASK.hinglish, ...WORKED_ASK.hinglish, ...BEAT_ASK.english, ...WORKED_ASK.english].map((x) => x.replace(/[?]/g, "\\?")).join("|"), "i");
    const checkinLately = [...(state.recent ?? [])].filter((t) => t.who === "teacher").slice(-2).some((t) => CHECKIN_ANY.test(String(t.text ?? "")));
    const afterProblem = state.lastMove?.scriptBeat?.beatId === "worked:problem";
    // (v6.8 R5, main on director16: "Ab agla kadam dekhte hain" after a remediation — its follow-up card comes next, not a step; and the
    // check-in's form rotates over the lesson)
    const afterRem = state.lastMove?.scriptBeat?.kind === "remediation";
    const L0 = lang === "english" ? "english" : "hinglish";
    // (v6.9 R6: after a step that opened on its own step word, no second opener — "Ab agla kadam dekhte hain" is not said)
    // (a line of this turn — her frame "Ab doosra kadam.", a step, a point — already opens on a step word: no second opener; and after an
    // explain point no "next step" at all — there is none, its card comes)
    // (v6.10 R7, main on director18: "Pehla kadam dekho. … Ab agla kadam dekhte hain." — a step label said in this turn is its one opener)
    const STEP_LABEL = /^(?:Pehla kadam dekho|Ab (?:doosra|teesra|agla) kadam|First step|Now the (?:second|third|next) step)\.?$/i;
    const stepOpened = () => (body ?? []).some((x) => STEP_OPENER.test(String(x ?? "").trim()) || STEP_LABEL.test(String(x ?? "").trim())) || STEP_OPENER.test(String(workedLines?.[0] ?? "").trim());
    const goOn = () => (afterProblem ? null : state.lastMove?.checkinOk && !checkinLately ? rotateOf((kindNow === "worked_example" ? WORKED_ASK : beatAsk(kit))[L0], state)
      : afterRem ? freshOf(beatAsk(kit)[L0], state) : stepOpened() || kindNow !== "worked_example" ? null : freshOf(WORKED_GO[L0], state));
    // (dc-r8-second-clarify-shows-not-rewords: a second clarify on one part is the same line again, then the check-in, never the card)
    // (dc-r8-director28 Brain 044 T1: the greeting's simpler wording ends on the greeting's own question, asked again)
    let tail = state.lastMove?.greetAsk ? dot(norm(state.lastMove.greetAsk)) : state.lastMove?.secondClarify || state.lastMove?.workedSimpler || state.lastMove?.stayCheckin ? (guard.checkinTail = rotateOf((kindNow === "worked_example" ? WORKED_ASK : beatAsk(kit))[L0], state)) : card ?? (state.lastMove?.stepAsk?.prompt && !state.lastMove?.splitClose ? (guard.stepAsk = dot(norm(state.lastMove.stepAsk.prompt))) : workedLines?.length && kindNow === "worked_example" ? goOn()
      // (v6.10 R7, main on director18: "Ab aage chalte hain." was left hanging after every bridge — nothing is appended after a bridge;
      // after a give-up's key, a check-in)
      // (Brain 043 R2: a right verdict, or her reply to an aside, said alone before a worked problem ends on an invitation to do it
      // together — the script's workedInvite forms, else code's — never on a check-in)
      : state.lastMove?.splitClose && state.lastMove.workedInvite ? (guard.workedInvite = seamForm(jointOf(kit, "workedInvite", lang)?.length ? jointOf(kit, "workedInvite", lang) : CODE_SEAM_FORMS.workedInvite[lang === "english" ? "english" : "hinglish"], state, "workedInvite"))
      : state.lastMove?.splitClose ? (state.lastMove.gaveCheck ? rotateOf(beatAsk(kit)[lang === "english" ? "english" : "hinglish"], state) : null)
      // (v6.3 R2, main on director11: "Ab agla kadam dekhte hain." and then the same beat's card: the teaching half of a split turn
      // is followed by ITS card, so it says a question on this comes, never a next step)
      : state.lastMove?.splitTeach && state.lastMove?.quick?.prompt ? (guard.quickAsk = dot(norm(state.lastMove.quick.prompt)))
      // (Brain 042 Q2: a segment of a worked example ends on its asked step's question, never on a step check-in)
      : state.lastMove?.stepAsk?.prompt && !state.lastMove?.splitClose ? (guard.stepAsk = dot(norm(state.lastMove.stepAsk.prompt)))
      : state.lastMove?.splitTeach ? (state.lastMove?.checkinOk ? goOn() : freshOf(beatAsk(kit)[lang === "english" ? "english" : "hinglish"], state)) : null);
    // (v6 R5: the first half of a split turn says the closures only: none of her own teaching)
    if (state.lastMove?.splitClose) body = [];
    // v6.4 Q1 (main, director12: "mujhe khud try karne do", "sawaal kya hai?", "phir se bolo", an unclear reply each got a recital
    // before the card): a turn that answered nothing re-poses ONLY the card — no teaching, no recap, none of her lines
    const NON_ANSWER = new Set(["selftry", "repeat", "unclear", "off_format", "which"]);
    if (card && NON_ANSWER.has(String(state.lastMove?.request ?? "")) && !graded && !state.lastMove?.smaller) { if (body.length) guard.reposeOnly = body.length; body = []; }
    // v6.4 R3: a card said again word for word gets a frame ("Phir se dekho:"), never the same words with nothing new
    const prevHas = (c) => { const k = norm(c).toLowerCase(); return herPrev.includes(k) || (state.ctx?.lang === "hindi" && inHindiWords(herPrev).toLowerCase().includes(k)); };
    const codeLines = [];
    // v6.8 A4: the reply to her aside question gets one code line (never a verdict), then the card she had not said
    // (v6.9 A5, main on director17: said only to a reply about the aside — never to "40 cm", "phir se bolo", "drawing karke samjhao" —
    // and on every such reply, a card waiting or not)
    if (state.lastMove?.asideAck) {
      // (A6: one neutral joint unless the turn already opens on one; the body — the unit's next part — is never replaced)
      // (v6.11 J2: after their answer to her return, her one sentence on it when it holds, else the neutral joint)
      // (it is the aside's reply — the one sentence of hers a scripted turn keeps, V1 — so it rides with the aside, before the teaching)
      if (j2Line) { aside.unshift(j2Line); guard.returnReplyLine = j2Line;
        // (2.4 J1, main on director21: the aside reply set against a card with no join — Learning's afterAside joint, or afterAiLine when her
        // last turn was the AI line, between her reply and the lesson)
        // (dc-r8-director23 S: that joint is the seam pass's) 
        }
      else if (!lead) {
        const a = freshOf(jointOf(kit, "asideResume", lang) ?? ASIDE_RESUME[lang === "english" ? "english" : "hinglish"], state); body = [a, ...body]; codeLines.push(a); guard.asideResumeLine = a; }
      if (state.lastMove?.returnReply) guard.returnReply = j2Line ? "hers" : "joint";
      guard.asideResume = true;
    }
    // (d31 046 follow-up, the adversarial probe on the dry stuck c4-ch01-t02 18: a picture turn's caption leads its card — code's "again"
    // frame is not put before it, as her real line, whose draft had a lead, never had it; the frame came only with a draft that had none)
    // (J1, main on director21: backTo fired 0 times in 33 returns to an earlier card — a card asked before, not on her last turn, comes
    // back with the script's backTo joint; a card asked again at once keeps code's frame)
    // (J2: one joint per seam — a park or an aside line already leads into the card; backTo is not stacked on it)
    else if (card && !lead && !body.length && !aside.length && !(herPrev && prevHas(card)) && cameBack && state.lastMove?.request !== "selftry" && jointOf(kit, "backTo", lang)) { guard.reposeFrame = true; /* (dc-r8-director23 S: backTo is the seam pass's) */ }
    else if (card && !lead && !body.length && !aside.length && !state.lastMove?.hindiForm && ((herPrev && prevHas(card)) || posedBefore) && state.lastMove?.request !== "visual") { body = state.lastMove?.request === "selftry" ? tryFirstLead(kit, lang, state, guard) : [freshOf(FRAMES.again[lang === "english" ? "english" : "hinglish"], state)]; codeLines.push(...body); guard.reposeFrame = true; }
    // (v6.6 F1′: asked to try first, the card is said with an invitation even the first time)
    else if (card && !lead && !body.length && state.lastMove?.request === "selftry") { body = tryFirstLead(kit, lang, state, guard); codeLines.push(...body); guard.reposeFrame = "selftry"; }
    // (dc-r8-director28 Brain 044 T7: "let me try" at an asked step — the try-first line, then the step's question again; no step is skipped)
    // (d37 RULING-H item 15: the step's question is not said after it — the go-ahead alone; the step stays asked, unsaid, as a card held for the try)
    else if (!card && state.lastMove?.stepAgain && state.lastMove?.stepAsk?.prompt) { body = tryFirstLead(kit, lang, state, guard).map((x) => x.replace(/\s*[—–-]\s*$/, ".")); codeLines.push(...body); guard.reposeFrame = "selftry"; if (tail && tail === guard.stepAsk) { tail = null; guard.stepAsk = undefined; guard.cardHeldForTry = true; } }
    // v6.5 B1 (main, director13 c5-t02 offtopic 4: "2/5 aur 2/3 mein kaunsa bada hai?" with no card): in a scripted lesson, a turn
    // with no card asks no question of hers — only code's own check-in may ask
    // (the worked example's own authored question is code's, not hers: a code-rendered turn keeps it)
    // (v6.8 V1″, main on director16 rj-r7-question-drop-on-authored-text: "Neeche ka 4? Patti ke 4 barabar tukde." — a rhetorical
    // question written into an authored point — was dropped and the point lost in 8 lessons: only HER questions go)
    const authoredText0 = [point, ...(workedLines ?? []), state.lastMove?.simpler, state.lastMove?.cardPoint, ...(state.lastMove?.sayFirst ?? [])].filter(Boolean).map((x) => norm(x)).join(" ");
    const authored0 = (x) => !!authoredText0 && authoredText0.includes(norm(x).replace(/[.!?।]+$/, ""));
    if (!card && !workedLines?.length && kindNow !== "worked_example" && scriptFor(kit)?.script) { const n0 = body.length; body = body.filter((x) => !/[?？]/.test(x) || authored0(x)); if (body.length < n0) guard.cardlessQ = n0 - body.length; }
    // v6.5 P3 (main, director13: "Isi line ke neeche …" and "Aisi hi … sankhya rekha" said over Studio's bars, 6 contradictions): a
    // picture turn drawn as a second view is that view's page alone — its one line and a short pointer, no card. The card stays
    // live and is re-posed on its own board on the next turn (the child's reply there re-poses it, as any non-answer does)
    // (Studio, director13 P3 shape: one turn of two pages — the second view under its own line, then the card's own board under
    // the card's words; brain/propose.js pages it from guard.parts.alt)
    if (alt && asked && card && !graded) { body = [asked]; guard.altOnly = true; guard.altLine = asked; }
    // v6.10 P6 (main on director18): a picture asked and no view built — one honest sentence that a second picture is not there for
    // this one, then the live part again on the board that is up; never a description of a view that was not drawn
    // (dc-r8-director29 Brain 045 P1: on a scripted lesson the board is redrawn alone and she says help's own words on it — the keyed card's
    // why where the walk named it — never a line about a picture that is not drawn)
    else if (heldPic && !asked && !graded && scriptFor(kit)?.script) { if (state.lastMove?.pictureWords) { body = [norm(state.lastMove.pictureWords), ...body.filter((x) => norm(x) !== norm(state.lastMove.pictureWords))]; guard.pictureWords = true; } }
    else if (heldPic && !asked && !graded) { const np = rotateOf(NO_PICTURE[lang === "english" ? "english" : "hinglish"], state); body = [np, ...body.filter((x) => norm(x) !== norm(np))]; guard.noPictureLine = np; }
    // d28 guards (director28a live: steady c5-t02 row 2, steady c4 row 106 — the point was dropped as "hers"): the body's authored elements
    // are known here (codeBody, by provenance), before any pass that reads her draft. Such an element (the point, said whole as ONE element;
    // a simpler; a worked line) is code's, never hers, whatever her draft said; and they are the turn's authored plan
    const isAuthoredEl = (x) => codeBody.has(x);
    const planBody = body.filter(isAuthoredEl);
    // v5 B5: a turn is at most about 60 words, except a worked step: her own sentences go first (from the end), never the
    // verdict, a closure, authored text or the card
    const MAX_WORDS = state.ctx?.plainWords ? 45 : 60;
    const total = () => words([lead, ...aside, gaveS, doneS, closedS, ...(state.lastMove?.sayFirst ?? []), ...body, tail].filter(Boolean).join(" "));
    const own = body === ss && !(point && kindNow === "explain") ? body : null;
    if (!workedLines?.length && total() > MAX_WORDS) {
      if (own) { while (own.length && total() > MAX_WORDS) own.pop(); guard.trimmed = true; }
      // (d28 guards: her own elements go; an authored one — the point, or the simpler said in its place — stays)
      else if (point && kindNow === "explain" && body.some((x) => !isAuthoredEl(x))) { body = body.filter(isAuthoredEl); if (!body.length) body = [dot(point)]; guard.trimmed = true; }
      if (total() > MAX_WORDS && aside.length > 1) { aside.splice(1); guard.trimmed = true; }
    }
    // v5 B4: the authored bridge (and the hook's interest line) at a skill change, said by code unless her lines carry it
    // v6: a bridge with no board of its own never sends their eyes to the screen ("Wahi 8 laddoo dekho:" over another board)
    const unpointed = (x) => (state.lastMove?.bridgeBeat?.board ? x : norm(String(x).replace(/\s*\b(?:screen|board)\s+(?:par|pe)\b/gi, "").replace(/\s+dekho\b(?=\s*[:,.]|\s)/gi, "").replace(/\s+([:,.])/g, "$1")));
    // (v6.7 V1′, main on director15: the hook is authored only — her words never stand in for it, and none follow it; her copy of
    // it is dropped as hers, the authored line is said)
    // (P1: the parts a return's turn held back are authored and said as written — never "unpointed" — after her reply to the child)
    const heldK0 = new Set((state.lastMove?.heldSaid ?? []).map((x) => norm(dot(x)).toLowerCase()));
    // (d32 step 0, staged c4-ch01-t02 row 4 ×4: the hook "Ludo board ke kone dekho." lost its "dekho" — a hook sends their eyes to a thing in
    // their world; it is unpointed only where it points at the screen)
    const first = (state.lastMove?.sayFirst ?? []).map(dot).map((x) => (heldK0.has(norm(x).toLowerCase()) || (state.lastMove?.hookSaid && !pointsAtScreen(x)) ? x : unpointed(x)));
    // v6 (main, director8 hand judges: 10 / 4 / 45 firm contradictions, the checker saw 1 / 0 / 0): everything about the card
    // they just answered is said FIRST and together (the verdict with its reason, a give-up, the worked answer), so it is one
    // segment on THAT card's board; then a missed card's close (its own board); then the bridge (its own segment); then a parked
    // aside, the teaching and the card. The parts' texts ride on guard.parts (brain/propose.js places the segments from them).
    if (asked && !guard.altOnly) body = [asked, ...body.filter((x) => !/(?:screen|board)\s+(?:par|pe)|on the screen/i.test(x))];
    // v6 R5 (director8: "Yeh hexagon hai. Yeh hexagon hai."; 24 c5-t02 turns asked two questions): a sentence is said once
    // (the card's own sentences win), and with a card or a check-in to end on, no other question of hers is asked
    const keyS = (x) => norm(x).toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, "").trim();
    const seenS = new Set((tail ? sentences(tail) : []).map(keyS));
    const once = (xs) => xs.filter(Boolean).map(norm).filter((x) => { const kk = keyS(x); if (!kk || seenS.has(kk)) { if (kk) guard.dupDropped = (guard.dupDropped ?? 0) + 1; return false; } seenS.add(kk); return true; });
    // (v6.3 W1, main on director11 c5-t02 steady T65: a worked example poses its question before "Diya hai …"; an authored worked
    // line keeps its question — "Kisne kam cake khaya?" was dropped as a second question)
    const authoredQ = new Set([...(workedLines ?? []), ...(point ? [point, dot(point), ...sentences(point)] : []), ...(state.lastMove?.simpler ? [state.lastMove.simpler, dot(state.lastMove.simpler)] : []), ...(state.lastMove?.simpler ? sentences(state.lastMove.simpler) : []), ...(state.lastMove?.cardPoint ? sentences(state.lastMove.cardPoint) : []), ...(state.lastMove?.heldSaid ?? []).flatMap((x) => [x, dot(x), ...sentences(x)])].map(norm));
    const noQ = (xs) => (tail ? xs.filter((x) => { const q = /[?？]/.test(x) && !authoredQ.has(norm(x)); if (q) guard.secondQuestion = (guard.secondQuestion ?? 0) + 1; return !q; }) : xs);
    // v6.1 (main's split policy B: "first trim HER own words"): a scripted turn over the word cap loses her own sentences in the
    // body (lead-ins, framings, her lines) before anything authored or code's is touched
    {
      const capW = state.ctx?.plainWords ? 45 : 60;
      const authoredS = new Set([...(point ? sentences(point) : []), ...(workedLines ?? []), ...(state.lastMove?.simpler ? sentences(state.lastMove.simpler) : []),
        ...(state.lastMove?.cardPoint ? [state.lastMove.cardPoint] : []), ...(state.lastMove?.heldSaid ?? [])].map((x) => norm(x).toLowerCase().replace(/[.!?\u0964]+$/, "")));
      const total = [lead, ack, missS, gaveS, doneS, closedS, ...first, ...aside, ...body, tail].filter(Boolean).join(" ").split(/\s+/).filter(Boolean).length;
      if (total > capW) {
        const mineOnly = (x) => !authoredS.has(norm(x).toLowerCase().replace(/[.!?\u0964]+$/, "")) && ![...authoredS].some((a) => a && norm(x).toLowerCase().includes(a));
        // (P1: her reply to the child's answer to a return is no lead-in of hers to trim)
        const kept = body.filter((x) => !mineOnly(x) || (!!guard.asideResumeLine && x === guard.asideResumeLine));
        if (kept.length && kept.length < body.length) { guard.trimmedHers = body.length - kept.length; body = kept; }
      }
    }
    // v6.2 T1 (main, director10 c4 stuck T15: chocolate, roti and cakes in one turn): at most one close per turn: the worked close,
    // else a give-up, else a missed card's close (a stale one is dropped, never stacked)
    let [g2, d2, c2] = [gaveS, doneS, closedS];
    // (to-brain 054 C1 — director36 c5-t01 stuck 42, c6 stuck 42: an own step's key after misses or the cap is the step's own — its key with
    // its `why`, as a card's key is said — never the worked example's answer in its place, and no "Toh poora jawab" after it: the give-up
    // of the your-step and the worked close in one turn keep the give-up)
    if (d2 && g2) { guard.closeDropped = (guard.closeDropped ?? 0) + 1; guard.ownKey = true; d2 = null; if (c2) { c2 = null; guard.closeDropped += 1; } }
    if (d2) { if (g2) guard.closeDropped = (guard.closeDropped ?? 0) + 1; if (c2) guard.closeDropped = (guard.closeDropped ?? 0) + 1; g2 = null; c2 = null;
      // (d32 step 0, staged c4-ch01-t02 stuck 42: a wrong answer to the worked example's yes-or-no step, given up — the worked close
      // replaced "Nahi, <why>." and the miss had no "Nahi": the close opens on the miss word in place of "Iska jawab hai")
      if (guard.ynFact && missed) d2 = d2.replace(/^(?:Iska jawab hai|The answer here is)\s+/, lang === "english" ? "No, " : "Nahi, "); }
    else if (g2 && c2) { c2 = null; guard.closeDropped = (guard.closeDropped ?? 0) + 1; }
    // v6.2 T2 (director10 c5-t01 ×5, c4 ×2): each why is said once — not again in this turn, nor straight after her last turn said it
    {
      const usedWhy = [];
      const keyW = (w) => String(w ?? "").toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
      // (dc-r8-director20 L2: asked again after a key — "samajh nahi aaya", "pata nahi" — the why is the answer, said again by design)
      const prevW = (state.lastMove?.gaveCheck && state.lastMove?.smaller) || state.lastMove?.secondClarify ? "" : keyW(herPrev);
      const once1 = (x) => {
        if (!x) return x;
        const m = /,\s*(?:kyunki|because)\s+([^.!?\u0964]+)([.!?\u0964]?)\s*$/iu.exec(x);
        if (!m) return x;
        const k = keyW(m[1]);
        // (v6.8 R5, main on director16 c6 steady 72, offtopic 22, c5-t01 steady 80: "Haan, sahi hai. Dekho, <why>. Toh poora jawab: …, kyunki
        // <why>." — the verdict's own why already said it)
        const leadW = x !== lead && lead ? keyW(lead) : "";
        if (k && (usedWhy.includes(k) || (prevW && prevW.includes(k)) || (leadW && leadW.includes(k)))) { guard.whyOnce = (guard.whyOnce ?? 0) + 1; return `${x.slice(0, m.index)}${m[2] || "."}`; }
        usedWhy.push(k);
        return x;
      };
      lead = once1(lead); g2 = once1(g2); d2 = once1(d2); c2 = once1(c2);
    }
    // (director10 steady c4 T46, Studio: "Toh poora jawab: barfi ka 2/3 …" rode on the then-card's 3/4 grid) a worked answer that
    // closes another card than the one just answered (its close is the worked beat's, state.js closedBeat) is said with that close,
    // on the worked board, never on the answered card's
    // v6.6 V1 (clause 2, main on director14): on a scripted turn her framing is the authored line plus one code frame — a sentence
    // that is only hers (a framing, a lead-in, a read of their method, a question of her own) is not said; the model writes only
    // the aside reply. B1′: no question outside the card or the aside ("Apna tareeka batao", "7 marks se 8 gaps kaise pata chala?")
    {
      const authoredK = new Set([...(point ? sentences(point) : []), ...(workedLines ?? []), ...(state.lastMove?.simpler ? sentences(state.lastMove.simpler) : []),
        ...(state.lastMove?.cardPoint ? sentences(state.lastMove.cardPoint) : []), ...(card ? sentences(card) : []), ...(asked ? [asked] : []), ...(missS ? [missS] : []),
        ...(state.lastMove?.sayFirst ?? []).flatMap((x) => [x, ...sentences(x)]), ...codeLines].map(keyS));
      const n0 = body.length;
      // (v6.8 V1″, main on director16 c4/c6 stuck 2 and steering 2, c5-t02 steering 2: her copy after the hook survived — a later
      // pass (an opener, a dash, a register word) had reworded her sentence, so its exact key was not in herK. Hers is matched by
      // words too; and a hook turn says the authored hook and code's lines only)
      const herW = [...herK].map((k) => new Set(k.split(" ").filter(Boolean)));
      const hersLoose = (x) => { const w = keyS(x).split(" ").filter(Boolean); if (w.length < 3) return false;
        return herW.some((h) => w.filter((t) => h.has(t)).length >= Math.ceil(w.length * 0.7)); };
      const hookTurn = kindNow === "hook" && (state.lastMove?.sayFirst ?? []).length > 0;
      // (d28 guards: an element code put in from an authored source is never matched against her draft — her near-copy of the point's
      // first sentence covered 70% of the whole point's words, and the point went as hers, c5-t02 steady 2; her rewording of it, c4 steady 106)
      body = body.filter((x) => authoredK.has(keyS(x)) || isAuthoredEl(x) || (!hookTurn && !herK.has(keyS(x)) && !hersLoose(x)));
      if (body.length < n0) guard.hersDropped = n0 - body.length;
      // (v6.4 R3 after the drop: a card left bare and said before still gets its frame)
      if (card && !lead && !body.length && !aside.length && !guard.reposeFrame && !state.lastMove?.hindiForm && ((herPrev && prevHas(card)) || posedBefore)) {
        const back = !(herPrev && prevHas(card)) && cameBack && !aside.length ? jointOf(kit, "backTo", lang) : null;
        // (dc-r8-director23 S: a return's backTo is the seam pass's; code's "again" frame only when there is none)
        body = back ? [] : [freshOf(FRAMES.again[lang === "english" ? "english" : "hinglish"], state)]; guard.reposeFrame = true; }
    }
    const doneApart = !!d2 && state.lastMove?.closedBeat?.beatId === "worked" && state.lastMove?.closeBeat?.beatId !== "worked";
    const prevPart = once([lead, ...noQ([ack, missS, g2, doneApart ? null : d2].filter(Boolean))]);
    const closedP = once([doneApart ? d2 : null, c2]);
    first.splice(0, first.length, ...once(first));
    // v6.6 A2: asked her own taste this turn — the honest line now, ending on its one question to them (never dropped for the card's)
    // (to-brain 054 D3: her first AI line asks nothing the child told — after they answered her question what they like in it, "batting sabse
    // achhi lagti hai" to a return, the line's told form: dry offtopic c6-ch07-t01 48, returnAsksAgain)
    const tasteN = state.lastMove?.tasteAsked?.n ?? honestN(state);
    const honestLine = state.lastMove?.tasteAsked?.topic ? honestTasteLine(state.lastMove.tasteAsked.topic, lang, tasteN, herLines(state), !!toldOf(state.lastMove.tasteAsked.topic, null, state) || (tasteN <= 1 && likeToldBefore(state)), !!state.lastMove.tasteAsked.alone, state.lastMove.tasteAsked.named ?? null) : null;
    if (honestLine) guard.honestNow = true;
    // (with the honest line said now, no other line of hers about being an AI or her taste rides beside it)
    // (the return line itself — the honest line ends on its question to them — is never cut as a second question)
    const retQ = guard.returnLine && /[?？]/.test(guard.returnLine) && aside.includes(guard.returnLine) ? guard.returnLine : null;
    // v6.7 A3: an aside said again, already on the list, gets one line (no promise, nothing of hers)
    // (P1: an aside said again after its return was returned already — one plain line, no promise of a later talk)
    // (dc-r8-director24 A3, main's 035 — c6 offtopic 24, 32, c5-t02 offtopic 32: a second or third aside, its return already had, got a
    // bare "Achha." / "Theek hai."; it gets a reply in the child's words — the kind's reply form with a noun she said — else the plain ack)
    // (dc-r8-director25 L2: a return said on this turn is the turn — no "noted" line beside it)
    const againLine = !honestLine && !(ret?.topic && guard.returnLine) && state.lastMove?.asideAgain?.topic ? (state.lastMove.asideAgain.returned ? (againInHerWords(childText, state.lastMove.asideAgain.topic, lang, state) ?? freshOf(NEUTRAL_ACK[lang === "english" ? "english" : "hinglish"], state))
      : asideAgainLine(state.lastMove.asideAgain.topic, lang, state, kit)) : null;
    if (againLine) { guard.asideAgain = true; guard.againLine = againLine; }
    // (dc-r8-director20 R1 rule 3: a sad aside gets one sad line of Learning's, no park and no question; the lesson goes on)
    const sadLine = !honestLine && !againLine && state.lastMove?.sadAside ? asideSadLine({ lang, n: state.turn ?? 0 }) : null;
    if (sadLine) guard.sadAside = true;
    const asideP = once([...(honestLine ? [honestLine] : []), ...(againLine ? [againLine] : []), ...(sadLine ? [sadLine] : []), ...(retQ ? [retQ] : []), ...noQ(aside.filter((x) => x !== retQ).filter((x) => x === guard.returnLine || !(TASTE_CLAIM.test(x) || DENIES_AI.test(x) || (honestLine && /(?<![\p{L}])ai(?![\p{L}])/iu.test(x)))))]);
    let heldNow = [];
    if (heldK0.size) {
      const h = first.filter((x) => heldK0.has(norm(x).toLowerCase()));
      if (h.length) { first.splice(0, first.length, ...first.filter((x) => !h.includes(x))); body = [...h, ...body.filter((x) => !h.some((y) => keyS(y) === keyS(x)))]; heldNow = h; }
    }
    // (O1/O2, main on director21 c4 offtopic 34→36: the worked problem a return held back ends on its question, and the one-question
    // rule dropped it — the next turn began at step 1. A held part is said whole, its question with it)
    // (already counted once while it stood first: added as it is, never dropped as its own copy)
    body = [...heldNow, ...once(noQ(body.filter((x) => !heldNow.includes(x))))];
    // (dc-r8-director24 L: a card held for the next turn is said whole there — none of its sentences is said on this one)
    { const heldCard = state.splitHold?.ui?.ask?.text ? sentences(String(state.splitHold.ui.ask.text)).map((x) => norm(x).toLowerCase()) : [];
      if (heldCard.length && !card) { const n0 = body.length; body = body.map((x) => sentences(x).filter((y) => !heldCard.includes(norm(y).toLowerCase())).join(" ")).filter((x) => norm(x)); if (body.length !== n0) guard.heldCardLeadDropped = true; } }
    // v6.7 A3 (main, director15: the honest line buried by the next card in the same breath): an aside question ends her turn — it is
    // said last, and the card waits (still live, re-posed on the next turn)
    // (v6.10 T2, main on director18 c6 offtopic 18: an aside during a worked step was answered AFTER the step — the aside comes first; on a
    // worked step it is answered without a question back, and the step follows)
    const stepNow = kindNow === "worked_example" && body.length > 0;
    // (the honest reply to a question about her taste only — a parked aside's return is its question, kept whole and last)
    if (stepNow && honestLine && asideP.length && /[?？]\s*$/.test(asideP.at(-1)) && sentences(asideP.at(-1)).some((x) => !/[?？]\s*$/.test(norm(x)))) {
      const ss = sentences(asideP.at(-1)).map(norm).filter((x) => x && !/[?？]\s*$/.test(x));
      asideP.splice(asideP.length - 1, 1, ...ss);
      guard.asideFirst = true;
    }
    // (d28 fix F1, steady c4 64: "Ab ek cheez ki jagah … Achha, toh tumhe batting sabse achha lagta hai." — her reply to the child's answer
    // to a return rode with the aside, after the parts the return's turn held back (a bridge said first, a point or a segment), so the
    // child heard the lesson go on and then their own answer acknowledged. The reply to their line is the first thing said in the turn,
    // whatever is released with it; it is no aside question, so it is taken out before the turn's end is read)
    const replyP = [];
    {
      const rl = guard.returnReplyLine ?? (state.lastMove?.returnReply && guard.asideResumeLine ? guard.asideResumeLine : null);
      if (rl) {
        const k = keyS(rl);
        const ia = asideP.findIndex((x) => keyS(x) === k);
        if (ia >= 0) replyP.push(...asideP.splice(ia, 1));
        else { const ib = body.findIndex((x) => keyS(x) === k); if (ib >= 0) replyP.push(...body.splice(ib, 1)); }
        if (replyP.length) guard.replyFirst = true;
      }
      // (d38 RULING-A7 P3: the cap's turn at a return — state.js returnFifthOf, the move's capReturn: her line about the side-topic (the AI
      // line, the said-again line, the park) is said first, then the told answer or C1's help, as her reply is)
      if (state.lastMove?.capReturn && !replyP.length) { const lead0 = asideP.filter((x) => !/[?？]\s*$/.test(norm(x))); if (lead0.length) { replyP.push(...lead0); asideP.splice(0, asideP.length, ...asideP.filter((x) => !lead0.includes(x))); guard.replyFirst = true; } }
    }
    // (v6.11 G2, main on director19: a return asked the child about their aside and posed a card in the same turn — a return ends her turn)
    const asideQ = asideP.length && (/[?？]\s*$/.test(asideP.at(-1)) || (!!guard.returnLine && asideP.includes(guard.returnLine))) && !graded0?.ungraded ? true : false;
    // (and a re-pose frame never rides on an aside answer: with the card held it goes)
    if (asideQ && guard.reposeFrame) { body = body.filter((x) => !REPOSE_FRAME.test(x)); guard.reposeFrame = false; }
    if (asideQ) guard.asideEnd = true;
    if (asideQ && tail) { guard.cardHeld = true; tail = null; }
    // S1 (dc-r8-director20, fault 7: the whole card said again after every hint — 23 times in c5-t01): with help said this turn (a
    // simpler, a hint, a picture line, a miss's close) on a card said whole in one of her last two turns, she asks only its question —
    // the card's own ask where Learning marked one, else its last sentence
    if (tail && tail === card && kindNow !== "safeguard") {
      const NON_ANSWER = new Set(["selftry", "repeat", "unclear", "off_format", "which"]);
      const cardSs = sentences(card).map(norm).filter(Boolean);
      const last2 = [...(state.recent ?? [])].filter((t) => t.who === "teacher").slice(-2).map((t) => norm(t.text).toLowerCase());
      // (help: an authored simpler or hint, or a wrong answer's verdict — never a frame, a non-answer's re-pose or a picture turn, whose
      // card keeps its own page, v6.5 P3)
      const helped = (!!state.lastMove?.simpler || (graded && verdict === "not_yet")) && !guard.altOnly && !NON_ANSWER.has(String(state.lastMove?.request ?? "")) && state.lastMove?.request !== "visual";
      // (2.4 S2, main on director21: Learning's reask — the question alone with its givens named — where the last sentence cannot stand
      // alone; after the second miss the whole card is said)
      // (Brain 049 B1: the card's Hindi form is this turn's question, said as it is — never replaced by the card's reask; the staged
      // c4-ch01-t02's dry offtopic 36 said the reask after the switch line)
      const askMark = state.lastMove?.hindiForm ? null : rawCardOf(kit, item)?.reask ?? item?.scriptCheck?.ask ?? item?.scriptThen?.ask ?? item?.scriptAsk?.askLine ?? null;
      // (a reask's {friend} slot is filled as the card's is — state.js friendly)
      // (dc-r8-director23 harness: a one-sentence card with no reask is asked by the clause after its colon when that clause is a question
      // of its own — "…ruka: woh 0 se kitne kilometre par hai?")
      const tailQ = (() => { if (askMark || cardSs.length >= 2) return null; const c0 = norm(card); const m = c0.split(/[:;]\s+/).at(-1) ?? ""; return m !== c0 && /[?？]$/.test(m) && m.split(/\s+/).length >= 3 ? m.charAt(0).toUpperCase() + m.slice(1) : null; })();
      // (d31 046 follow-up, rule 1 — dry steady c4-ch05-t01 16, c6-ch07-t01 6: the card's last sentence alone is never said; it can need
      // givens no longer said, or ask about another figure than the help's. A card of two or more sentences with no reask is said whole)
      const q = askMark ? norm(fillFriend(typeof askMark === "string" ? askMark : (lang === "english" ? askMark.en : askMark.hi) ?? "", state.ctx?.firstName ?? "")) : tailQ ?? (cardSs.length >= 2 ? null : cardSs.at(-1));
      // (main's 034, c4 steering 34: two give-ups at a check-in got the hint, then the hint again with the whole card — a give-up is no wrong
      // answer: "after the second miss the whole card" reads wrong answers only)
      const giveUpNow = /(?<![\p{L}])(?:pata\s+nahi|nahi\s+pata|aap\s+(?:hi\s+)?batao|tum\s+batao|i\s+(?:don'?t|do\s+not)\s+know)(?![\p{L}])/iu.test(String(childText ?? ""));
      // (dc-r8-director25 H4: help's turn asks the question alone however many misses came before — the count decides nothing)
      const missedTwice = (state.misses?.[item?.id] ?? 0) >= 2 && !giveUpNow && !state.lastMove?.help;
      const saidIn2 = last2.some((t) => t.includes(norm(card).toLowerCase()));
      // (dc-r8-director22 W: a card said in her last two turns is not said again unless the child asks for it — "phir se bolo", "sawaal kya
      // hai?" — or it is a picture turn (its card keeps its own page, P3), or the second miss is past: the question alone, after any turn)
      const rqNow = String(state.lastMove?.request ?? "");
      // (main's 034, c4 steering 34: a give-up at a check-in is turned into a "repeat" by the walk to bring the card — the child asked for
      // nothing; she asks for the card only in her own words)
      const askedForIt = ["repeat", "which"].includes(rqNow) && /(?<![\p{L}])(?:phir\s+se|fir\s+se|dobara|repeat|kya\s+bola|kya\s+kaha|sawaal\s+kya|kaunsa\s+sawaal|which|again)(?![\p{L}])/iu.test(String(childText ?? ""));
      // (d37 RULING-H item 15: every reply to a try-first at a card the child has heard is the go-ahead alone — whatever her turn before ended
      // on and however many misses came before; was: card said in her last two turns and fewer than two misses, else the card's question,
      // which the wait and invitation passes below turned into a short ask or an invitation after the go-ahead)
      if (rqNow === "selftry" && (saidIn2 || posedBefore || saidBeforeNow)) {
        // (W: "ruko, main khud karti hoon" — a short go-ahead, and she waits; the card stays live, unsaid)
        tail = null; guard.cardHeldForTry = true;
        body = body.map((x) => x.replace(/\s*[—–-]\s*$/, ".")).filter((x) => !REPOSE_FRAME.test(x));
      // (a Hindi request keeps S1 as it was: the question alone only after help said in Hindi; with none, the card in Hindi is its new words)
      // (dc-r8-director23 C, settling 032's question: a picture turn says the caption, then the card's question alone — never the whole
      // card; after the second miss the card is said whole)
      } else if ((cardSs.length >= 2 || ((askMark || tailQ) && norm(q) !== norm(card))) && q && rqNow === "visual" && !missedTwice && (saidIn2 || posedBefore)) {
        tail = q; guard.cardQuestionOnly = true;
        body = body.filter((x) => !REPOSE_FRAME.test(x));
      // (dc-r8-director23 harness, c5-t01 steady 10, stuck 14, steering 10: a one-sentence card with Learning's reask is asked by its reask too)
      // (dc-r8-director27 P6.6, c5-t02 steady 110: a return to a one-sentence card — "Toh zyada kisne khaya, Farhan ne ya Isha ne?", turns
      // after its problem — says Learning's reask, the question with its givens named, never the bare question with no referent)
      } else if (askMark && cardSs.length < 2 && norm(q) !== norm(card) && guard.seamInfo?.cameBack && !saidIn2 && !missedTwice && rqNow !== "visual" && !guard.altOnly) {
        tail = q; guard.cardQuestionOnly = true;
        body = body.filter((x) => !REPOSE_FRAME.test(x));
      } else if ((cardSs.length >= 2 || ((askMark || tailQ) && norm(q) !== norm(card))) && q && saidIn2 && !missedTwice && !askedForIt && rqNow !== "visual" && !guard.altOnly && (helped || (giveUpNow && body.length > 0) || (rqNow !== "language" && (!NON_ANSWER.has(rqNow) || rqNow === "unclear" || rqNow === "off_format")))) {
        tail = q; guard.cardQuestionOnly = true;
        body = body.filter((x) => !REPOSE_FRAME.test(x));
      }
    }
    // P1 (dc-r8-director20: c4 offtopic 30, c5-t02 steady 50 — a return said with the next point or a worked step): a return is a turn
    // of its own. The close of the card just answered stays; the lesson's authored parts wait, and the walk says them first next turn
    // (guard.bodyHeld → the state's bodyUnsaid → that move's sayFirst)
    // (O7, main on director21 c5-t02 offtopic 22, steady 46, c6 steady 42, c4 stuck 42: the AI line came after four sentences of teaching —
    // her answer to the child's question comes first: the teaching it would follow waits for the next turn, as a return's does)
    // (dc-r8-director30 Brain 046 Q3: a return said in the turn that holds its card — after the held part, its question ending the turn)
    if (asideQ && !state.lastMove?.returned?.last && ((honestLine && asideP.includes(honestLine)) || (!honestLine && guard.returnLine && asideP.includes(guard.returnLine)))) {
      const isA = authoredSentence(state, card, kit);
      // (to-brain 053 B6: a bridge the walk put with a close split off for its return — state.js returnApart, d31 046 follow-up — is said with
      // that close, never held into her reply's turn, where with the point and its card it ran past 75: dry offtopic c4-ch05-t01 44, 82 words)
      const bridgeK0 = state.lastMove?.bridgeSaid && !(state.lastMove.splitClose && state.lastMove.returned) ? unpointed(dot(state.lastMove.bridgeSaid)) : null;
      const held = [...first.filter((x) => x === bridgeK0), ...body].filter((x) => sentences(x).some((y) => isA(y)));
      if (held.length) {
        guard.bodyHeld = held.map(norm);
        body = [];
        if (bridgeK0) first.splice(0, first.length, ...first.filter((x) => x !== bridgeK0));
      }
    }
    // (dc-r8-director22 J2: the seam between a miss verdict and its remediation always has its joint — placed here, after every pass that
    // filters the body, so none of them can drop it)

    // (dc-r8-director25 L2: no turn ends with nothing for the child to answer while the lesson goes on — a turn with no card, no
    // question and no aside question to end on ends on a check-in, its form rotated; a card left for them to try is theirs to answer)
    // (a "go on" frame — "Ab agla kadam dekhte hain." — asks nothing: the check-in takes its place; a replay of a recorded run says what
    // that run's turn shape was)
    const l2Live = l2On() && !!scriptFor(kit)?.script && !scriptFor(kit)?.script?.recordedRun;
    if (l2Live && tail && tail !== card && !guard.cardQuestionOnly && !/[?？]\s*$/.test(norm(tail)) && !asideQ && scriptFor(kit)?.script && !["wrap", "safeguard", "break", "teachback"].includes(String(kindNow ?? ""))) tail = null;
    if (l2Live && !tail && !asideQ && !guard.cardHeldForTry && !["wrap", "safeguard", "break", "teachback"].includes(String(kindNow ?? ""))) {
      const lastS = [...replyP, ...prevPart, ...closedP, ...first, ...asideP, ...body].filter((x) => norm(x)).at(-1);
      if (lastS && !/[?？]\s*$/.test(norm(lastS))) { tail = rotateOf((kindNow === "worked_example" ? WORKED_ASK : beatAsk(kit))[L0], state); guard.l2Checkin = true; }
    }
    // (054 close item 1: A(ii)'s first turn after two requests at the greeting never ends on a "samajh aaya" check-in)
    if (state.lastMove?.startApart && tail && tail !== card) { const xs = (kindNow === "worked_example" ? WORKED_ASK : beatAsk(kit))[L0]; if (xs.includes(tail)) { const t2 = notAskingUnderstood(tail, xs); if (guard.checkinTail === tail) guard.checkinTail = t2; tail = t2; } }
    // (to-brain 049 B6.1, main's ruling of 2026-11-23: a right verdict split from the point it led into — the walk's noFit "vpc" — ends on the
    // go-on joint the walk chose, a statement (state.js splitLongOnce, help.js goOnPlain), never on a check-in: after a right answer she gives
    // the reason and goes on. The one place besides the yourTurn invitation where a statement tail stands)
    if (l2Live && !!state.lastMove?.noFit && state.lastMove?.vpcGoOn && !asideQ && !["wrap", "safeguard", "break", "teachback"].includes(String(kindNow ?? ""))) {
      tail = dot(norm(state.lastMove.vpcGoOn)); guard.vpcGoOn = tail; guard.l2Checkin = false;
    }
    // (Brain 044 Small, director28 c4 steady 84/86, offtopic 50/52, c5-t01 steering 52/54: a second miss in a row got a new hint and then
    // the same question word for word as the turn before — the question said in her last turn is not said again straight after a miss:
    // a short ask for their answer takes its place, the script's own `missAgainAsk` joint where it has one, else code's)
    if (tail && graded && verdict === "not_yet" && !asideQ && scriptFor(kit)?.script && !scriptFor(kit)?.script?.recordedRun
      && (tail === card || guard.cardQuestionOnly || (guard.stepAsk && tail === guard.stepAsk))) {
      const lastQ = (t) => sentences(norm(t)).map(norm).filter(Boolean).at(-1) ?? "";
      const prevT = [...(state.recent ?? [])].filter((t) => t.who === "teacher").at(-1);
      const tq = lastQ(tail);
      // (dc-r8-director29 Brain 045 P6 — c5-t01 stuck 64, 70, offtopic 30: the short ask only where her turn before ended on the card's question
      // and this turn's help is about the card's own figure; after help about another figure (seams.js otherFigureOf) the card's own re-ask
      // follows it — Learning's reask, else its question — never "Ab phir se socho, jawab kya hoga?")
      // (dc-r8-director30 Brain 046 Q5, c5-t02 steering 10: help said from another wording of the part — a remediation's sayAlt, a point's
      // pointAlt, a problem's problemAlt — is about another figure, a pizza for a card about two strings, whatever numbers it names)
      // (Brain 047 R2: by the kind of help — the card's own hint or easier wording, straight before it; director31 c4 stuck 18, steering 30;
      // c4-ch01-t02 steady 86, stuck 44, 60, offtopic 56, steering 52; c5-t02 steering 16; c6 stuck 74, steering 20; c5-t03 steering 14,
      // offtopic 14)
      const shortHere = shortAskOk(state, kit, item);
      if (!shortHere) guard.shortAskBarred = true;
      const prevQ = prevT ? lastQ(prevT.text) : "";
      if (prevT && /[?？]$/.test(tq) && keyS(prevQ) === keyS(tq) && shortHere) {
        const short = norm(freshOf(jointsAt(kit, "missAgainAsk", lang, state) ?? MISS_AGAIN_ASK[lang === "english" ? "english" : "hinglish"], state));
        guard.reaskShort = { part: tail === card || guard.cardQuestionOnly ? "card" : "stepAsk", text: short, by: jointsAt(kit, "missAgainAsk", lang, state) ? "authored" : "code" };
        tail = short;
      }
    }
    // (dc-r8-director30 Brain 046 Q5: no re-ask sentence is said in two turns running — c5-t01 stuck 68 to 72 said Learning's reask three turns
    // running, c4 steering 12 to 16 the whole card. Where the question this turn ends on is the one her turn before ended on, the walk takes the
    // next of the card's forms that differs: Learning's reask, the short ask (only after help about the card's own figure, said this turn), the
    // card's last question clause; with none that differs, as before. The card's Hindi form is not in this rotation)
    // (Brain 047 R1: a card posed for the first time is said whole — director31 steady c4-ch01-t02 34 took its re-ask because the card before
    // ended on the same sentence)
    if (tail && card && kindNow !== "safeguard" && !asideQ && !state.lastMove?.hindiForm && String(state.lastMove?.request ?? "") !== "language" && scriptFor(kit)?.script && !scriptFor(kit)?.script?.recordedRun
      && (posedBefore || saidBeforeNow || onLastTurn) && (tail === card || guard.cardQuestionOnly || guard.reaskShort)) {
      const lastQ = (t) => sentences(norm(t)).map(norm).filter(Boolean).at(-1) ?? "";
      const prevT = [...(state.recent ?? [])].filter((t) => t.who === "teacher").at(-1);
      // (Brain 049 B4: after her invitation turn — joints.yourTurn, no question — the question said before it is the one not to say again)
      const prevQ = state.lastMove?.askNot ? norm(state.lastMove.askNot) : prevT ? lastQ(prevT.text) : "";
      if (prevQ && /[?？]$/.test(prevQ) && keyS(lastQ(tail)) === keyS(prevQ)) {
        const am = rawCardOf(kit, item)?.reask ?? item?.scriptCheck?.ask ?? item?.scriptThen?.ask ?? item?.scriptAsk?.askLine ?? null;
        const reask = am ? norm(fillFriend(typeof am === "string" ? am : (lang === "english" ? am.en : am.hi) ?? "", state.ctx?.firstName ?? "")) : null;
        const cs = sentences(card).map(norm).filter(Boolean);
        const c0 = cs.at(-1) ?? "", m0 = c0.split(/[:;]\s+/).at(-1) ?? "";
        // (d31, the staged c6-ch07-t01's dry stuck 62: a card of one sentence is its own last question clause — after its reask, it is what
        // differs; before, nothing differed and the reask was said again)
        // (d31 046 follow-up, rule 1 — dry steady c6-ch07-t01 6, c5-ch02-t03 10, 84, c6-ch06-t01 90: the last question clause alone dangles or
        // needs givens no longer said. The rotation's two self-contained forms are Learning's reask and the whole card as written; only a
        // one-sentence card with no reask keeps its clause after a colon, as before)
        const clause = cs.length < 2 && !reask && m0 !== c0 && /[?？]$/.test(m0) && m0.split(/\s+/).length >= 3 ? m0.charAt(0).toUpperCase() + m0.slice(1) : null;
        // (Brain 049 B4: a card that asks by an imperative — "… order mein lagao.", "… bhinn batao jiska neeche 14 ho." — is said whole too: with
        // its reask said last, the whole card is the form that differs; dry stuck c5-t02 48, the staged c6-ch07-t03's stuck 74)
        const whole = cs.length >= 1 ? card : null;
        const helpNow = body.filter((x) => norm(x) !== norm(card)).join(" ");
        // (the short ask asks for the answer to the question on the table — never after help about another figure, P6)
        // (rule 2, dry steady c4-ch01-t02 14, c4-ch05-t01 14, stuck c4-ch01-t02 16: a request to hear the question — "sawaal kya hai?",
        // "phir se bolo" — gets the question, never the short ask; with no other form that differs, the card is said again as it is)
        const askedQ = ["repeat", "which"].includes(String(state.lastMove?.request ?? "")) && HEAR_Q.test(String(childText ?? ""));
        // (to-brain 051 C4: the short ask only after help that followed an answer — after a clarify or a give-up with no answer, the question
        // itself: director33 c5-t01 offtopic 24, "phir se socho" to a child who had not answered)
        // (to-brain 056, c4-maths-ch05-t01 pw-own-3 38: and only where her turn before ended on the card's question — after her invitation turn
        // (askNot) the question was not said, so the short ask stands for nothing: P6's own condition, as at the first short ask above)
        const shortOk = !askedQ && !state.lastMove?.askNot && graded && verdict === "not_yet" && shortAskOk(state, kit, item); void helpNow;
        const shortT = shortOk ? norm(freshOf(jointsAt(kit, "missAgainAsk", lang, state) ?? MISS_AGAIN_ASK[lang === "english" ? "english" : "hinglish"], state)) : null;
        const pick = [["reask", reask], ["short", shortT], ["whole", whole], ["clause", clause]].find(([k, t]) => t && (/[?？]$/.test(lastQ(t)) || k === "whole") && keyS(lastQ(t)) !== keyS(prevQ));
        if (pick) {
          const [k, t] = pick;
          tail = t; guard.reaskRotated = k;
          if (k === "short") { guard.reaskShort = { part: "card", text: t, by: jointsAt(kit, "missAgainAsk", lang, state) ? "authored" : "code" }; guard.cardQuestionOnly = false; }
          else if (k === "whole") { guard.cardQuestionOnly = false; guard.reaskShort = undefined; }
          else { guard.cardQuestionOnly = true; guard.reaskShort = undefined; }
          body = body.filter((x) => !REPOSE_FRAME.test(x));
        } else if (askedQ && guard.reaskShort && tail === guard.reaskShort.text) {
          // (a short ask set before this pass — a miss's — is no answer to a request to hear the question: the card as it is)
          tail = card; guard.reaskShort = undefined; guard.cardQuestionOnly = false; guard.reaskRotated = "whole";
        }
      }
    }
    // (to-brain 053 B2: after try-first or a bare yes at a question just said, she waits — the short ask in the question's place, never the
    // question whole again (question-run.js yourTurnPass marks the turn waitShort); the go-ahead to try stays before it. The short ask is not
    // the card: no "Toh sawaal yeh hai." before it — it is recorded as her own line, kind reaskShort)
    if (state.lastMove?.waitShort && !state.lastMove?.yourTurn && tail && !asideQ && (tail === card || guard.cardQuestionOnly || (guard.stepAsk && tail === guard.stepAsk) || /[?？]\s*$/.test(norm(tail)))) {
      const short = norm(freshOf(jointsAt(kit, "missAgainAsk", lang, state) ?? MISS_AGAIN_ASK[lang === "english" ? "english" : "hinglish"], state));
      guard.reaskShort = { part: "aside", text: short, by: jointsAt(kit, "missAgainAsk", lang, state) ? "authored" : "code", wait: true };
      tail = short; guard.cardQuestionOnly = false; guard.stepAsk = undefined; guard.waitShort = true; body = body.filter((x) => !REPOSE_FRAME.test(x));
    }
    // (to-brain 054 B3: the wait's second turn says the question's own `reask` in the question's place — a hearing (question-run.js
    // yourTurnPass marks the turn waitReask); the go-ahead to try stays before it)
    if (state.lastMove?.waitReask && !state.lastMove?.yourTurn && tail && !asideQ && (tail === card || guard.cardQuestionOnly || (guard.stepAsk && tail === guard.stepAsk) || /[?？]\s*$/.test(norm(tail)))) {
      const t = norm(fillFriend(state.lastMove.waitReask, state.ctx?.firstName ?? ""));
      if (guard.stepAsk && tail === guard.stepAsk) guard.stepAsk = t; else guard.cardQuestionOnly = true;
      tail = t; guard.reaskShort = undefined; guard.waitReask = t; body = body.filter((x) => !REPOSE_FRAME.test(x));
    }
    // (Brain 049 B4: the third of her turns running at one question ends on the script's invitation — the walk's yourTurn, state.js /
    // question-run.js — in place of the question; what the turn says before it stays)
    // (to-brain 051 C4: whatever form the question takes — a card that asks by an imperative, a short ask, an asked step; a Hindi request's
    // form is said, then the invitation: the child asked for it)
    if (state.lastMove?.yourTurn && tail && (/[?？]\s*$/.test(norm(tail)) || tail === card || guard.cardQuestionOnly || (guard.stepAsk && tail === guard.stepAsk) || (guard.reaskShort && tail === guard.reaskShort.text)) && !asideQ) {
      if (state.lastMove?.hindiForm && tail === card) { body = [...body, tail]; guard.hindiFormSaid = tail; }
      tail = dot(norm(state.lastMove.yourTurn)); guard.yourTurn = tail; guard.cardQuestionOnly = false; guard.reaskShort = undefined; body = body.filter((x) => !REPOSE_FRAME.test(x));
    }
    // (to-brain 052 B4: the third turn running at one question or later that parks an aside or replies to one ends on the walk's pointed
    // invitation — answerFirst — in place of the question; what the turn says before it stays)
    if (state.lastMove?.answerFirst && !state.lastMove?.yourTurn && tail && (/[?？]\s*$/.test(norm(tail)) || tail === card || guard.cardQuestionOnly || (guard.stepAsk && tail === guard.stepAsk) || (guard.reaskShort && tail === guard.reaskShort.text)) && !asideQ) {
      tail = dot(norm(state.lastMove.answerFirst)); guard.answerFirst = tail; guard.cardQuestionOnly = false; guard.reaskShort = undefined; body = body.filter((x) => !REPOSE_FRAME.test(x));
    }
    const assembled = (asideQ ? [...replyP, ...prevPart, ...closedP, ...first, ...(quickS ? [quickS] : []), ...body, ...asideP] : [...replyP, ...prevPart, ...closedP, ...first, ...asideP, ...(quickS ? [quickS] : []), ...body, tail]).filter(Boolean).map(norm).join(" ").replace(/\s+/g, " ").trim();
    if (assembled && assembled !== norm(reply)) { reply = assembled; guard.assembled = true; }
    // v6.6 V1: nothing authored or code's left to say — her draft is never the line in its place: the beat's own authored line
    // (else her sentences that ask nothing and carry no number)
    else if (!assembled) {
      const fb = contentFallback(state, kit, lang);
      const plain = sentences(reply).map(norm).filter((x) => x && !/[?？]/.test(x) && !/\d/.test(x));
      const r0 = fb ? norm(fb) : plain.join(" ");
      if (r0 && r0 !== norm(reply)) { reply = r0; guard.emptyAssembly = fb ? "authored" : "plain"; }
    }
    // v6.6 P4 (main, director14: 16 of 17 paging contradictions were a late pass rewriting the line and the planner's text search
    // failing): the line as its ORDERED PARTS, each named for its board (brain/propose.js pages from this list; every later pass's
    // edit is carried onto it word by word, brain/lineParts.js alignParts)
    if (assembled) {
      const bridgeK = state.lastMove?.bridgeSaid ? unpointed(dot(state.lastMove.bridgeSaid)) : null;
      const simplerK0 = state.lastMove?.simpler ? new Set(sentences(norm(state.lastMove.simpler)).map(keyS)) : null;
      // (d29 final, offtopic c4 46: a skill's bridge said as a held part — after her answer to the child's AI question held it — is a bridge,
      // owning no page (Brain 044 T4): the next point's board comes in at the point's first word)
      const bridgeTextK = new Set((scriptFor(kit)?.script?.skills ?? []).map((sk) => sk.bridgeToNext ? saidIn(sk.bridgeToNext, lang) : null).filter(Boolean).map((t) => keyS(norm(dot(t)))));
      // (Brain 044 T8: an asked step's confirmation — its ask.right — is recorded as what it is, not as a point)
      // (dc-r8-director29 Brain 045 P7: a told worked step is recorded as what it is, not as a point — c4 stuck 36; c5-t01 steady 24, 50, 76)
      // (the worked problem said alone — its own beat, no problemLines — is the problem, never a told step: the seam before it is beforeWorked)
      const stepToldK = kindNow === "worked_example" && workedLines?.length && !(state.lastMove?.scriptBeat?.beatId === "worked:problem" && !state.lastMove?.problemLines) ? new Set(workedLines.slice(state.lastMove?.problemLines ?? 0).map((x) => keyS(norm(x)))) : null;
      const stepOkK = state.lastMove?.stepReply?.right && state.lastMove.stepReply.line ? keyS(norm(dot(state.lastMove.stepReply.line))) : null;
      // (to-brain 052 A2: a told step's line carries its resultBoard — brain/propose.js pages there from its first word)
      const stepBoardK = stepToldK && state.lastMove?.stepBoards?.length ? new Map(state.lastMove.stepBoards.map((b) => [keyS(norm(b.line)), b.board])) : null;
      const hookK = state.lastMove?.hookSaid ? new Set((state.lastMove.sayFirst ?? []).filter((x) => !state.lastMove.helpJoint?.form || keyS(x) !== keyS(state.lastMove.helpJoint.form)).map((x) => keyS(norm(dot(x))))) : null;
      guard.lineParts = cleanParts([
        // (d28 fix F1: her reply to the child's answer to a return leads the turn — an aside part, the board waits for her first unit part)
        { part: "aside", text: replyP.join(" ") },
        { part: "close", text: prevPart.join(" ") },
        { part: "closed", text: closedP.join(" ") },
        // (Brain 044 T4: the hook said before its first point leads into it — it owns no page, kind "hook")
        ...first.map((x) => ({ part: x === bridgeK ? "bridge" : "close", text: x, ...(hookK?.has(keyS(x)) ? { kind: "hook" } : {}) })),
        ...(asideQ ? [] : [{ part: "aside", text: asideP.join(" ") }]),
        // (Brain 042 Q1: the answer to the quick question — no board of its own: the point's stays up until the card's first word)
        ...(quickS ? [{ part: "quickReply", text: quickS, kind: quickR.right ? "quickYes" : "quickSay" }] : []),
        // (main, with Studio's seam: the neutral joint after an aside reply is an aside part — the board waits for her first unit part)
        ...body.map((x) => guard.hindiFormSaid && x === guard.hindiFormSaid ? { part: "card", text: x } : ({ ...(hookK?.has(keyS(x)) ? { kind: "hook" } : stepOkK && keyS(x) === stepOkK ? { kind: "stepConfirm" } : stepToldK?.has(keyS(x)) ? { kind: "workedStep", ...(stepBoardK?.get(keyS(x)) ? { board: stepBoardK.get(keyS(x)) } : {}) } : {}), part: bridgeTextK.has(keyS(x)) ? "bridge" : heldNow.includes(x) ? "held" : guard.altOnly && x === asked ? "alt" : guard.asideResumeLine && x === guard.asideResumeLine ? "aside" : simplerK0?.has(keyS(x)) ? "simpler" : "body", text: x })),
        // (v6.11 G2: a closing split's check-in is no unit part — the board up stays under it)
        { part: tail && guard.reaskShort && tail === guard.reaskShort.text ? guard.reaskShort.part : tail && (tail === card || guard.cardQuestionOnly) ? "card" : tail && guard.quickAsk && tail === guard.quickAsk ? "quick" : tail && guard.stepAsk && tail === guard.stepAsk ? "stepAsk" : state.lastMove?.splitClose || guard.l2Checkin || (guard.checkinTail && tail === guard.checkinTail) || (guard.yourTurn && tail === guard.yourTurn) || (guard.answerFirst && tail === guard.answerFirst) || (guard.vpcGoOn && tail === guard.vpcGoOn) ? "aside" : "body", text: tail ?? "", ...(tail && guard.quickAsk && tail === guard.quickAsk ? { kind: "quickAsk" } : tail && guard.reaskShort && tail === guard.reaskShort.text ? { kind: "reaskShort" } : tail && guard.stepAsk && tail === guard.stepAsk ? { kind: "stepAsk" } : tail && guard.yourTurn && tail === guard.yourTurn ? { kind: "yourTurn" } : tail && guard.answerFirst && tail === guard.answerFirst ? { kind: "answerFirst" } : {}) },
        ...(asideQ ? [{ part: "aside", text: asideP.join(" ") }] : []),
      ]);
      if (joinParts(guard.lineParts) !== norm(reply)) guard.lineParts = alignParts(guard.lineParts, reply);
    }
    // v6 R4: Hindi asked for: her spoken words in Hindi from here on (the card and the beat's must-say words stay)
    const hindiOn = state.ctx?.lang === "hindi" && !!state.ctx?.langPinned;
    const keepW = (state.lastMove?.mustSay ?? []).flatMap((m) => (typeof m === "object" && m ? [m.hi, m.en] : [m]));
    // (Studio's patch 025, director20 c6: "Is triangle ki …" turned into "tribhuj" where the script says "triangle" — the script's own word for
    // a term is never swapped, Studio's picture line included)
    // (dc-r8-director25 L2, c5-t01 steady: "Is sawaal ka sahi jawab: ek nishaan, kyunki … wahi ek mark" — a key said in Hindi mode keeps the
    // card's own words, as its authored why does)
    const keyW = [state.lastMove?.gave?.answer, state.lastMove?.closed?.answer, state.lastMove?.workedDone?.answer].filter((x) => typeof x === "string" && x.trim());
    const keepAll = [...keepW, ...keyW, ...scriptOwnTerms(kit)];
    const hw0 = (x) => (hindiOn && x ? inHindiWords(x, { keep: keepAll, card }) : x);
    // (main on integration 51: no word pass over authored text — the page parts and the card's copy are kept as the spoken line is)
    const spansNow = hindiOn ? authoredSpans(state, card, kit) : null;
    const hw = (x) => (hindiOn && x ? outsideAuthored(x, spansNow(x), hw0) : x);
    // (dc-r8-director20 W1: an authored sentence keeps its words in Hindi mode too — its Hindi form is the script's own; only her
    // own sentences are turned into Hindi words)
    // (main on integration 51: by span, not by sentence — a why after code's "Bilkul sahi, kyunki" is still the script's)
    if (hindiOn) { const h = hw(reply); if (h !== reply) { reply = h; guard.hindiWords = true; } }
    // v6.5 F1 (director13 c4 steady 52: "Sahi—, kyunki"): a dash left before a comma goes
    { const r0 = reply.replace(/\s*[—–]\s*,/g, ",").replace(/\s*[—–]\s*(?=[.!?])/g, ""); if (r0 !== reply) { reply = r0; guard.dashFixed = true; } }
    // (v6.9 R6, main on director17: authored lines are never re-inflected — v6.8's "1, jitna tukda … liya" rewrite is gone)
    // v6.4 L1 (main, director12: c6 0/4, c5-t01 "Zaroor." and the same Hinglish): on a scripted turn the assembly is built from her
    // sentences, so code's switch acknowledgement (the repair above) never reached it — c4's 4/4 were her own words. A language
    // request's turn opens with code's acknowledgement in place of a bare filler of hers ("Zaroor.", "Theek hai.")
    // (dc-r8-director20 L4: no promise of a change she cannot make — when what follows is the simpler she just said, no switch line)
    if (state.lastMove?.request === "language" && kindNow !== "safeguard" && state.lastMove?.noLangAck) {
      const ss0 = sentences(reply).map(norm).filter(Boolean);
      const kept = ss0.filter((x) => !/(?<![\p{L}])(?:hindi|english|angrezi)\s+mein\s+(?:bol|samjha|keh)/iu.test(x) && !/^(?:zaroor|bilkul|theek\s+hai|achha|haan)[\s,!.]*$/i.test(x));
      if (kept.length && kept.length < ss0.length) { reply = kept.join(" "); guard.langAckDropped = true; }
    } else if (state.lastMove?.request === "language" && kindNow !== "safeguard") {
      const ss0 = sentences(reply).map(norm).filter(Boolean);
      const filler = (x) => /^(?:zaroor|bilkul|theek\s+hai|thik\s+hai|achha|acha|haan|okay|ok|sure)[\s,!.]*$/i.test(x);
      while (ss0.length > 1 && filler(ss0[0])) ss0.shift();
      const named0 = /\b(?:hindi|english|angrezi)\b|हिंदी|हिन्दी/i.test(ss0[0] ?? "");
      // (dc-r8-director24 H3, main's 037 item 3: nothing unsaid left — the same part again in Hindi words; her switch line says so plainly
      // and promises nothing else)
      const same = !!state.lastMove?.hindiSame && lang !== "english";
      if (same && named0) ss0.shift();
      const named = !same && named0;
      // (RULING-G item 4, d37: the held card asked in its Hindi form after her reply's point turn — the card's board is not the board up — keeps
      // the switch line as the turn's lead part (an "aside", the 045 P2 lead), so the board up stays under it and the card's board comes in at
      // the card's first word; elsewhere the line is no part, as built)
      const hindiLeadOf = (q) => (state.lastMove?.heldHindi ? [{ part: "aside", text: q.text }] : []);
      const ack = named ? [] : [same ? HINDI_SAME : freshOf(jointsAt(kit, "hindiSwitch", lang, state) ?? LANG_ACK[lang === "english" ? "english" : "hindi"], state)];
      const r2 = [...ack, ...ss0].join(" ").replace(/\s+/g, " ").trim();
      if (r2 !== reply) {
        reply = r2; guard.langAck = true;
        // (dc-r8-director29 Brain 045 P2, c5-t01 stuck 8: the easier-words line is a lead — its own part, owning no page — so the help's page
        // starts at the help's first word, never at the line's)
        if (ack.length && guard.lineParts?.length && !guard.lineParts.some((q) => norm(q.text) === norm(ack[0]))) {
          guard.lineParts = alignParts([{ part: "aside", text: ack[0] }, ...guard.lineParts], reply);
          if (guard.parts) guard.parts = { ...guard.parts, list: guard.lineParts };
        }
        // (Brain 046 Q2: the card's Hindi form asked after the easier-words line, with no wording between — the line is the turn's lead, said
        // once by the seam pass as its hindiSwitch joint; never a part of the card's point)
        else if (ack.length && guard.lineParts?.length && state.lastMove?.hindiForm && guard.lineParts.some((q) => q.part === "body" && norm(q.text) === norm(ack[0]))) {
          guard.lineParts = guard.lineParts.flatMap((q) => (q.part === "body" && norm(q.text) === norm(ack[0]) ? hindiLeadOf(q) : [q]));
          if (guard.parts) guard.parts = { ...guard.parts, list: guard.lineParts };
        }
      }
      // (d32 step 0, dry stuck c4-ch05-t01 8: Learning 020's switch line names Hindi — "Haan, ise Hindi mein bolti hoon." — so it is read as
      // already said and no ack is added; the line the turn opens on is still the turn's lead, never a part of the card's point)
      if (named && state.lastMove?.hindiForm && guard.lineParts?.some((q) => q.part === "body" && norm(q.text) === norm(ss0[0] ?? ""))) {
        guard.lineParts = guard.lineParts.flatMap((q) => (q.part === "body" && norm(q.text) === norm(ss0[0] ?? "") ? hindiLeadOf(q) : [q]));
        if (guard.parts) guard.parts = { ...guard.parts, list: guard.lineParts };
      }
    }
    // v6.2 H4 (main, director10 c4 ×10: "Ab in dono numbers se bhinn likho. Ab in dono numbers se bhinn likho."): a sentence is said
    // once, after the Hindi words too (two that differed only by "fraction" / "bhinn" are one); a copy in the card is the one kept
    {
      const kS = (x) => norm(x).toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim();
      const cardT = card ? kS(hw(card)) : "";
      const all = sentences(reply).map(norm).filter(Boolean);
      const out = [];
      all.forEach((x, i) => {
        const k = kS(x);
        const later = all.slice(i + 1).some((y) => kS(y) === k);
        if (k.length > 10 && (out.some((y) => kS(y) === k) || (later && cardT.includes(k)))) { guard.dupDropped = (guard.dupDropped ?? 0) + 1; return; }
        // v6.4 P2 (main, director12: "Riya.", "Ke paas zyada hai." left by a strip): a sentence that is only her name, or opens on a
        // postposition, is a fragment, never said
        const fnm = String(state.ctx?.firstName ?? "").trim().split(/\s+/)[0];
        if ((fnm && new RegExp(`^${fnm}[.!,]?$`, "i").test(x.trim())) || /^(?:ke|ki|ka|se|mein|ko|ne)\s/i.test(x.trim())) { guard.fragmentDropped = (guard.fragmentDropped ?? 0) + 1; return; }
        out.push(x);
      });
      const r2 = out.join(" ").replace(/\s+/g, " ").trim();
      if (r2 && r2 !== reply) reply = r2;
    }
    const bridgeS = state.lastMove?.bridgeSaid ? first.find((x) => x === unpointed(dot(state.lastMove.bridgeSaid))) ?? null : null;
    // v6.3 P1 (main, director11: a remediation's simpler said over the follow-up card's board): the authored simpler said this turn
    // is a part of its own, so it pages on the board its words describe (state.js simplerBeat)
    const simplerK = state.lastMove?.simpler ? new Set(sentences(norm(state.lastMove.simpler)).map(keyS)) : null;
    const simplerP = simplerK ? body.filter((x) => simplerK.has(keyS(x))) : [];
    guard.parts = { ...(prevPart.length ? { prev: hw(prevPart.join(" ")) } : {}), ...(closedP.length ? { closed: hw(closedP.join(" ")) } : {}), ...(bridgeS ? { bridge: hw(norm(bridgeS)) } : {}),
      ...(lead ? { verdict: hw(norm(lead)) } : {}), ...(simplerP.length ? { simpler: hw(simplerP.join(" ")) } : {}), ...(guard.altLine ? { alt: hw(norm(guard.altLine)) } : {}) };
    // v6.5 P2′ (main, director13 c4 steady 56/60, offtopic 56): a card whose own page Studio would refuse is not said over the page
    // before it ("Kya yeh chhota tukda cake ka ek-chauthaai hai?" over c2's 1/3 bar). The card part is dropped and logged; it stays
    // live, and is posed alone next turn (a one-page turn, which Studio draws or keeps on its own)
    if (card && reply.includes(card)) {
      const cut = reply.slice(0, reply.lastIndexOf(card)).trim();
      // (each check its own pick id: Studio's picks are module-level, keyed by intent id)
      if (cut && cardPageRefused({ lessonId: `say-${state.ctx?.sessionId ?? "x"}-${++CARD_CHECKS}`, turn: state.turn ?? 0, next: state, kit, item,
        line: { text: reply, parts: { ...guard.parts, ...(guard.lineParts ? { list: alignParts(guard.lineParts, reply) } : {}) } } })) {
        guard.cardPageDropped = { itemId: state.activeItemId ?? null, board: state.lastMove?.cardBeat?.board?.template ?? null };
        reply = cut;
      }
    }
    // d28 guards: the turn's authored plan, in the assembly's order — what is said first (a hook, a bridge), the quick question's authored
    // say, the body's authored elements as the walk chose them (before any pass read her draft), an authored caption, the card or the
    // quick question or the asked step. What the walk itself withholds — a part held for the next turn after a return, a card held behind
    // an aside question or for the child's own try, a card whose page was refused — is not in it
    {
      const heldOut = new Set((guard.bodyHeld ?? []).map((x) => authoredKey(x)));
      const heldCardK = state.splitHold?.ui?.ask?.text && !card ? sentences(String(state.splitHold.ui.ask.text)).map(authoredKey) : [];
      const pb = [...heldNow, ...planBody.filter((x) => !heldNow.some((h) => keyS(h) === keyS(x)))]
        .filter((x) => !heldOut.has(authoredKey(x)))
        .map((x) => (heldCardK.length ? sentences(x).filter((y) => !heldCardK.includes(authoredKey(y))).join(" ") : x)).filter((x) => norm(x));
      const tailAuthored = tail && !guard.cardPageDropped && !(guard.reaskShort && tail === guard.reaskShort.text) && (tail === card || guard.cardQuestionOnly || (guard.quickAsk && tail === guard.quickAsk) || (guard.stepAsk && tail === guard.stepAsk)) ? tail : null;
      guard[PLAN] = [
        // (a help joint rides in sayFirst — state.js helpJoint — and is the seam pass's to rotate: a joint form, not a part)
        ...first.filter((x) => !state.lastMove?.helpJoint?.form || keyS(x) !== keyS(state.lastMove.helpJoint.form)).map((x) => ({ part: x === bridgeS ? "bridge" : "close", text: x })),
        ...(quickS && quickR && !quickR.right ? [{ part: "quickReply", text: quickS }] : []),
        ...(guard.viewCaption && asked ? [{ part: guard.altOnly ? "alt" : "body", text: asked }] : []),
        ...pb.map((x) => ({ part: heldNow.includes(x) ? "held" : "body", text: x })),
        ...(tailAuthored ? [{ part: tailAuthored === card || guard.cardQuestionOnly ? "card" : guard.quickAsk && tailAuthored === guard.quickAsk ? "quick" : "stepAsk", text: tailAuthored }] : []),
      ].filter((p) => norm(p.text));
    }
  }
  // v6.2 H4 (director10 c4 offtopic T23, a break move: "Bilkul, no sahi hai: …"): on any move, a right answer is never confirmed by
  // saying their English word back
  if (answeredNow && verdict === "correct" && lang !== "english" && !clause.sent) {
    const r0 = String(reply).replace(/^((?:\p{L}+,\s*)?)(?:no|yes)\s+(sahi\s+hai)/iu, (m, a, b) => `${a}${b}`);
    if (r0 !== reply) { reply = r0; guard.echoVerdict = true; }
  }
  // v6.5 K2 (main, director13 c4 stuck 46: a break move said "Nahi, kyunki teenon tukde barabar nahi hain … Ab batao: aadha kab hota
  // hai?"): a break the child did not ask for, in a scripted lesson, teaches nothing and asks no lesson question — only the offer
  // (a break that also graded their answer keeps its verdict: only a break where they answered nothing is plain)
  if (!clause.sent && verdict !== "correct" && verdict !== "not_yet" && state.lastMove?.kind === "break" && !state.lastMove?.request && scriptFor(kit)?.script) {
    const offer = (x) => /(?<![\p{L}])(?:ruk\w*|break|band|aage\s+badh\w*|jaari|continue|stop|rest|aaram)(?![\p{L}])/iu.test(x);
    const ssb = sentences(reply).map((x) => String(x).trim()).filter(Boolean);
    const retW = String(state.lastMove?.returned?.topic ?? "").toLowerCase().match(/\p{L}{4,}/u)?.[0] ?? null;
    const isRet = (x) => !!retW && x.toLowerCase().includes(retW) && !/[?？]/.test(x);
    const kept = ssb.filter((x) => isRet(x) || (!/\d/.test(x) && !LESSON_SAID.test(x) && !RULE_SAID.test(x) && (!/[?？]/.test(x) || offer(x))));
    // (v6.5 A1: an aside returned at the break is said there, before the offer)
    const r1 = kept.length && kept.some(offer) ? kept.join(" ") : [...kept.filter(isRet), BREAK_OFFER[lang === "english" ? "english" : "hinglish"]].join(" ");
    if (r1 !== reply) { reply = r1; guard.breakPlain = true; }
  }
  // v6.5 A1: a return due on a turn the scripted assembly did not build (a break, a stop — the latest boundary there is) is said
  // here, before anything else: the honest line when they asked her taste (F2), else her own line that passes returnLineOk
  {
    const ret = state.lastMove?.returned;
    if (!clause.sent && ret?.topic && !guard.returnSaid && !guard.returnHeld && !guard.returnMissed) {
      const said0 = ret.said ?? "";
      // (v6.7 A3: code's line, as on an assembled turn — the honest line or one question about their thing)
      const sad = !ASKS_TASTE.test(said0) && (isSadAside(said0) || isSadAside(ret.topic));
      const line = ASKS_TASTE.test(said0) ? honestTasteLine(ret.topic, lang, honestN(state), herLines(state), !!toldOf(ret.topic, null, state), false, !!tasteNamedIn(said0)) : sad ? asideSadLine({ lang, n: state.turn ?? 0 }) : returnQuestion(ret.topic, lang, state, { said: toldNowOf(ret, state, childText), kit });
      if (line) { if (!String(reply).includes(line)) reply = `${line} ${reply}`.trim(); guard.returnSaid = true; if (sad) guard.returnSad = true; else guard.returnLine = line; } else guard.returnMissed = true;
    }
  }
  // v6.5 A1 (main, director13: "Virat ke cover drive kaafi mashhoor hai" ×4 on cards, c5-t02 steady 46/50, c6 offtopic 8, stuck 38):
  // on every turn, a sentence of hers about an aside's topic that is a fact — not to the child, no lesson words, not something they
  // just said — goes (a return or a reaction speaks to them; code's honest line does too)
  if (!clause.sent) {
    const topicW = [...new Set([...(state.later ?? []).map((e) => String(e.topic ?? "").toLowerCase().match(/\p{L}{4,}/u)?.[0]), "cricket", "virat", "kohli", "sixer", "dhoni"].filter(Boolean))];
    const canned = (x) => { const t = x.toLowerCase(); const w = topicW.find((k) => new RegExp(`(?<![\\p{L}])${k}`, "iu").test(t));
      // (their own word said back is no exemption — "Virat ke cover drive … mashhoor" answered "aapko Virat pasand hai?"; the park's
      // promise is kept, and so is a line spoken to them)
      const nm = (y) => String(y ?? "").replace(/\s+/g, " ").trim().toLowerCase().replace(/[.!?]+$/, "");
      // (dc-r8-director26 A4, c4 offtopic 20, 32: her reply to an aside said again is two sentences — "Oh, sixer. Achha." — and its first,
      // naming the aside's word, went as a fact about the aside, leaving a bare "Achha."; each sentence of her reply line is hers)
      const isRet = (!!guard.returnLine && nm(x) === nm(guard.returnLine)) || (!!guard.againLine && (nm(x) === nm(guard.againLine) || sentences(guard.againLine).some((y) => nm(y) === nm(x)))) || (!!guard.returnReplyLine && (nm(x) === nm(guard.returnReplyLine) || nm(guard.returnReplyLine).includes(nm(x))));
      return !!w && !isRet && !PROMISE_SAID.test(x) && !/(?<![\p{L}])(?:ke\s+baad|baad\s+mein|karenge|yaad\s+rahega|later)(?![\p{L}])/iu.test(x)
        && !/(?<![\p{L}])(?:tum|tumne|tumhe|tumhari|tumhara|tumko|you|your|ai)(?![\p{L}])/iu.test(x) && !LESSON_SAID.test(x) && !/\d/.test(x); };
    const ssc = sentences(reply).map((x) => String(x).trim()).filter(Boolean);
    // (main's order 1, the authoredWhole predicate: c5-t01's authored hook "Cricket ki pitch socho." went as an aside fact — an
    // authored sentence is never one)
    const authoredS = authoredSentence(state, ui?.ask?.text ?? null, kit);
    const kept = ssc.filter((x) => !canned(x) || authoredS(x));
    if (kept.length && kept.length < ssc.length) { reply = kept.join(" "); guard.cannedDropped = ssc.length - kept.length; }
    // (an aside parked THIS turn whose only mention was such a sentence is still said: code's promise, as when her words leave it out)
    const parkedNow = (state.later ?? []).find((e) => e.at === state.turn && e.servedAt == null && e.share);
    const pk = parkedNow ? String(parkedNow.topic ?? "").toLowerCase().match(/\p{L}{4,}/u)?.[0] : null;
    if (pk && guard.cannedDropped && !new RegExp(`(?<![\\p{L}])${pk}`, "iu").test(reply) && state.lastMove?.kind !== "safeguard") {
      reply = `${freshOf(parkAckOf(state, lang, kit).map((f) => f(parkedNow.topic)), state)} ${reply}`.trim(); guard.parkRestored = true;
    }
  }
  // v6.5 F2 (main's ruling, director13): on any path, a sentence of hers claiming a taste or an experience of her own, or saying she is
  // not an AI, goes (never her whole line); code's honest line says "meri apni koi pasand nahi" and is kept
  if (!clause.sent) {
    const ss2 = sentences(reply).map((x) => String(x).trim()).filter(Boolean);
    const kept = ss2.filter((x) => !(TASTE_CLAIM.test(x) || DENIES_AI.test(x)));
    if (kept.length && kept.length < ss2.length) { reply = kept.join(" "); guard.tasteDropped = ss2.length - kept.length; }
  }
  // v6.5 F1: a frame form that opens her line — hers or code's, on any path — is never the one said in her last 4 turns (a
  // streamed first clause is never changed)
  if (!clause.sent) {
    const L0 = lang === "english" ? "english" : "hinglish";
    for (const fam of [FRAMES.notRight[L0], FRAMES.right[L0], FRAMES.again[L0]]) {
      const used = fam.find((f) => String(reply).toLowerCase().startsWith(f.toLowerCase().replace(/[.!?:]+$/, "")));
      if (!used) continue;
      // (only a form she said in her last 4 turns is swapped: an opening that is not a repeat stays as it is)
      const recentT = [...(state?.recent ?? [])].filter((t) => t.who === "teacher").slice(-4).map((t) => String(t.text ?? "").toLowerCase());
      const head = used.toLowerCase().replace(/[.!?:]+$/, "");
      const fresh = recentT.some((t) => t.includes(head)) ? freshOf(fam, state) : used;
      if (fresh !== used) { reply = fresh.replace(/[.!?:]+$/, "") + String(reply).slice(used.replace(/[.!?:]+$/, "").length); guard.frameFresh = true; }
      break;
    }
  }
  // round 7 A5: a sent clause is never withdrawn (see streamAsk); the lock's fallback passes every guard
  if (clause.sent && !String(reply).replace(/\s+/g, " ").trim().startsWith(clause.sent.s1)) { reply = clause.sent.fallback; guard.clauseFallback = true; }
  // v6.11 G2 (main on director19: "Pehle yeh kinaara naap lete hain. Pehle yeh kinaara naap lete hain."): no sentence twice in one turn
  { const seen = new Set(); const ss = sentences(reply).map((x) => String(x ?? "").replace(/\s+/g, " ").trim()).filter(Boolean);
    const kept = ss.filter((x) => { const k = x.toLowerCase().replace(/[^\p{L}\p{N}/ ]+/gu, " ").replace(/\s+/g, " ").trim(); if (k.split(" ").length >= 3 && seen.has(k)) return false; seen.add(k); return true; });
    if (kept.length < ss.length) { reply = kept.join(" "); guard.doubleDropped = ss.length - kept.length; } }
  // v6.11 G2 (main on director19: "line … rekha", "Square … varg", "group … samooh" in one turn): one word per turn — the card's, else Hindi
  { const card = String(ui?.ask?.text ?? "");
    const at = card ? reply.lastIndexOf(card) : -1;
    let head = at >= 0 ? reply.slice(0, at) : reply; const tail = at >= 0 ? reply.slice(at) : "";
    // (dc-r8-director20 W1: "4 barabar tukdon the", "sankhya line", "varg ki chaaron" — code never swaps a word inside a sentence a
    // person wrote. Only her own sentences are rewritten; an authored sentence keeps its words, and Learning keeps one term per idea)
    // (main on integration 51: by span — an authored why after code's frame is the script's word for word)
    const spansOf = authoredSpans(state, card, kit);
    for (const t of TWIN_WORDS) {
      // ("question mark" is punctuation, not a mark on a line)
      const alt = (xs) => xs.map((x) => x.replace(/\s+/g, "\\s+")).join("|");
      const reEn = new RegExp(`(?<![\\p{L}])(?<!question\\s)(${alt(t.en)})(?![\\p{L}])`, "giu"), reHi = new RegExp(`(?<![\\p{L}])(${alt(t.hi)})(?![\\p{L}])`, "giu");
      if (!(reEn.test(head + tail) && reHi.test(head + tail))) continue;
      reEn.lastIndex = 0; reHi.lastIndex = 0;
      // (the word the teaching itself uses wins: the card's, else the authored point's — never one word of an authored sentence swapped
      // into the other language, "upar 6, bhuja mein 4" — v6.10 R7)
      const src = [card, point, state.lastMove?.simpler, state.lastMove?.cardPoint].filter((x) => typeof x === "string").join(" ");
      const enIn = (x) => new RegExp(`(?<![\\p{L}])(?<!question\\s)(${alt(t.en)})(?![\\p{L}])`, "iu").test(x);
      const hiIn = (x) => new RegExp(`(?<![\\p{L}])(${alt(t.hi)})(?![\\p{L}])`, "iu").test(x);
      const cardEn = enIn(card) || (!hiIn(card) && enIn(src));
      // (the plural keeps its number: the i-th form maps to the other side's i-th, else its first)
      const to = (m, from, into) => { const k = from.findIndex((x) => x.toLowerCase() === m.toLowerCase().replace(/\s+/g, " ")); return into[Math.min(Math.max(k, 0), into.length - 1)]; };
      // (the card's own English word wins as the card says it — "slice", not the list's first "piece" — a plural Hindi word taking
      // its plural when the list has one)
      const cardW = cardEn ? String(src).match(new RegExp(`(?<![\\p{L}])(?<!question\\s)(${alt(t.en)})(?![\\p{L}])`, "iu"))?.[1]?.toLowerCase() : null;
      const enOf = (m) => { const plural = t.hi0.findIndex((x) => x.toLowerCase() === m.toLowerCase()) > 0;
        const pl = cardW && !/s$/.test(cardW) && t.en0.includes(`${cardW}s`) ? `${cardW}s` : cardW;
        return cardW ? (plural ? pl : cardW) : to(m, t.hi0, t.en0); };
      const h0 = head;
      head = outsideAuthored(head, spansOf(head), (x0) => { const x = cardEn ? x0.replace(reHi, (m) => enOf(m)) : x0.replace(reEn, (m) => to(m, t.en0, t.hi0)); reEn.lastIndex = 0; reHi.lastIndex = 0; return x; });
      if (head !== h0) guard.twinsOne = true;
    }
    if (guard.twinsOne) reply = (head + " " + tail).replace(/\s+/g, " ").trim(); }
  // v6.6 P4: the parts follow every edit above, word by word; the page plan reads them (guard.parts.list)
  if (guard.lineParts) { guard.lineParts = alignParts(guard.lineParts, reply); if (guard.parts) guard.parts = { ...guard.parts, list: guard.lineParts }; }
  // (main on director21 c4 steering 66, c5-t02 offtopic 72: "Buttons: aage badhein …" said aloud — the screen's controls are never named;
  // the choices are said as choices)
  { const r0 = reply.replace(/(^|[.!?]\s+)?(?<![\p{L}])(?:buttons?|button\s+(?:dabao|dabaiye))(?:\s+(?:mein|me)\s+se)?(?:\s+(?:chun|chuno|choose)(?:\s+lo)?)?\s*[:—-]\s*(\p{L})?/giu,
      (m, lead, c) => `${lead ?? ""}${c ? (lead != null ? c.toUpperCase() : c) : ""}`);
    if (r0 !== reply) { reply = r0; guard.buttonsDropped = true; if (guard.lineParts) { guard.lineParts = alignParts(guard.lineParts, reply); if (guard.parts) guard.parts = { ...guard.parts, list: guard.lineParts }; } } }
  // The final words, checked once more (debug and the evals read it): what reached the child.
  const final = problems(reply).filter((p) => p !== "long" || words(reply) > max);
  if (final.length) guard.final = final;
  if (clauseOn) guard.clause = clause.sent ? { sent: true, s1Ms: clause.sent.ms } : { sent: false, ...(clause.why ? { why: clause.why } : {}) };
  if (early) {
    const kept = early.locked ? String(reply).trim().startsWith(early.s1) : false;
    guard.early = { mode: firstSentenceMode(), locked: early.locked, ...(early.why ? { why: early.why } : {}), ...(early.locked ? { kept, lockedMs: early.ms } : {}),
      finalMs: Math.round(performance.now() - replyT0) };
  }
  // The floor families of what will actually be said (the cascade speaks exactly this): [] after the guard, unless
  // even the fixed line broke a rule. The caller turns a non-empty list into the next correction and an incident.
  const floor = final.includes("floor") ? floorOf(reply) : [];
  return { reply, guard, ...(floor.length ? { floor } : {}) };
}

/**
 * p5-interaction: the reply with every question but its LAST lead question and the pinned one dropped, ending on the pinned
 * question (the fallback when the strict one-question fix would leave only the bare question). Exported for tests.
 */
/**
 * p5-interaction: the reply with the cut marks of the repairs tidied (conversation/guards.js tidy) and, when it ends on
 * the pinned question, every lead sentence that is that question again dropped (a copy, a re-wording, a second form of a
 * blanked question: owner-2 s1 t6 "Khaali jagah bhariye: 2/5 is ___ the middle. Khaali jagah bhariye: Check: …"). The
 * question itself is verified content and is kept byte for byte. Exported for tests.
 */
/**
 * ship5 integration: the rung's kit hint (verified content) as a lead with its QUESTION sentences dropped, or "" when
 * nothing is left, it states the key, or it is a teacher's shape note. Exported for tests.
 */
export function hintStatements(item, hintLevel) {
  const h = stripRungLabel(String(item?.hints?.[(hintLevel ?? 1) - 1] ?? "")).replace(/\s+/g, " ").trim();
  if (!h || revealsAnswer(h, item) || hintShapeWords(h)) return "";
  // round 3: a kit hint with no closing stop ran into the question ("…as places they live What are microbes…?", base-head-1)
  const out = sentences(h).map((x) => x.trim()).filter((x) => x && !/[?？]/.test(x)).map((x) => (/[.!।…]$/.test(x) ? x : `${x}.`)).join(" ").trim();
  // it opens her turn: a capital first letter ("look at the step just before…" came out lower-case)
  return out ? out[0].toUpperCase() + out.slice(1) : "";
}

export function keepLastLeadQuestion(reply, ask) {
  const r = String(reply ?? "").split(String(ask ?? "")).join(" ");
  const ss = sentences(r).map((x) => x.trim()).filter(Boolean);
  const qi = ss.map((x) => /[?？]/.test(x)).lastIndexOf(true);
  const lead = ss.filter((x, i) => !/[?？]/.test(x) || i === qi).join(" ");
  return `${leadWithoutQuestion(lead, ask) || lead} ${String(ask ?? "").trim()}`.replace(/\s{2,}/g, " ").trim();
}

export function tidyAround(reply, ask) {
  const r = String(reply ?? "").trim();
  if (ask && r.endsWith(String(ask).trim())) {
    const lead = leadWithoutQuestion(r.slice(0, r.length - String(ask).trim().length), ask);
    return `${tidy(lead)} ${String(ask).trim()}`.replace(/\s{2,}/g, " ").trim();
  }
  return tidy(r);
}

/** p5-interaction: does a reply to a RIGHT answer confirm it in its first two sentences (agreement / praise of the answer)? */
// round 3 (conversation; base-head-1): "Kabir, haan, 1 player bach jaata hai" and "Aarav, aapne … bilkul sahi groups se
// banaya" were caught as NOT confirming (the name before "haan"; "sahi" not right before a listed verb) and rewritten
// (~1-2 s each). A confirmation word in a statement among the first two sentences counts; a negated one never does. This is
// a quality check on a turn after a RIGHT answer (no truth guard is loosened: praise / deny keep their own predicates).
const CONFIRM_WORD = /(?<![\p{L}])(?:bilkul|sahi|correct(?:ly)?|right|haan|haa+n?|yes|yep|exactly|ekdam|sha+ba+sh|well\s+done|perfect|great|badhiya|zabardast|theek\s+(?:kaha|bataya|socha|pakda))(?![\p{L}])(?!\s+(?:nahi|nahin|not|hai\s+kya))|सही|बिल्कुल|हाँ|शाबाश/iu;
function confirmsFirst(t) {
  const head = sentences(t).slice(0, 2).join(" ");
  if (praiseProblem(head, "not_yet") === "praise") return true;
  return p5Flag("R3CONV") && sentences(t).slice(0, 2).some((x) => !/[?？]/.test(x) && CONFIRM_WORD.test(x));
}

/** Imperatives to write / type → the spoken form (her own words only; the pinned question at the end is kept). Exported for tests. */
const WRITE_TO_SAY = [
  [/\blikh\s+(?:kar|ke)\s+(?:bhejo|batao|dikhao)\b/gi, "bolkar batao"], [/\blikh\s+(?:kar|ke)\s+(?:bhejiye|bataiye|dikhaiye)\b/gi, "bolkar bataiye"],
  [/\blikh\s+do\b/gi, "bata do"], [/\blikh\s+dijiye\b/gi, "bata dijiye"], [/\blikhiye\b/gi, "bataiye"], [/\blikho\b/gi, "batao"],
  // round 5 (owner 2026-10-14, phone, voice-first: "homework type karke bhejo" twice): the forms the first list missed
  [/\btype\s+kar\s*ke\s+(?:bhejo|bhej\s+do|batao|send\s+karo|dikhao)\b/gi, "bolkar batao"], [/\btype\s+kar\s*ke\s+(?:bhejiye|bataiye|dikhaiye)\b/gi, "bolkar bataiye"],
  [/\blikh\s*(?:kar|ke)\s*(?:bhejo|batao|dikhao)\b/gi, "bolkar batao"], [/\blikh\s*(?:kar|ke)\s*(?:bhejiye|bataiye|dikhaiye)\b/gi, "bolkar bataiye"],
  [/\b(?:type|message)\s+(?:karna|karein|karenge|karo\s+na)\b/gi, "bolna"], [/\bmessage\s+(?:karo|kar\s+do|bhejo)\b/gi, "bolo"],
  [/टाइप\s*(?:करके|कर\s*के)\s*(?:भेजो|बताओ|भेज\s*दो)/g, "बोलकर बताओ"], [/टाइप\s*(?:करो|कर\s*दो)/g, "बोलो"], [/लिख\s*(?:कर|के)\s*(?:भेजो|बताओ)/g, "बोलकर बताओ"],
  [/\btype\s+(?:it\s+)?(?:and\s+send(?:\s+it)?|it\s+in|in\s+the\s+chat)\b/gi, "say it"],
  [/\btype\s+(?:karo|kar\s+do)\b/gi, "bolo"], [/\btype\s+(?:kijiye|kariye|kar\s+dijiye)\b/gi, "boliye"],
  [/\b(?:write|type)\s+(?:it|that|this|your\s+answer|the\s+answer)(?:\s+down)?\b/gi, "say it"], [/\bwrite\s+down\b/gi, "say"],
  // round 5 (QA D20, session-first intake: "homework ka question bhejo" n=2/2 to a voice-first class 4 child): they say it
  [/\b(question|sawaal|sawal|swaal|prashn|homework)\s+bhej\s*(?:o|do|dijiye)\b/gi, (m) => `${m.split(/\s+/)[0]} bolo`], [/(सवाल|प्रश्न|होमवर्क)\s*भेजो/g, (m) => `${m.split(/\s+/)[0].replace("भेजो", "")} बोलो`],
  // round 5 (main, owner-5-visual V3.child_draws on the voice lane: after "animation dikhao na" she told the CHILD to draw
  // it): no drawing pad exists in the lesson, so on a spoken lane the child pictures it and says it, never draws it
  [/\b(?:draw|drawing|chitra|picture)\s+(?:bana\s*)?(?:kar|ke|bana)\s*(?:ke|kar)?\s+(?:dikhao|batao|bhejo)\b/gi, "bolkar batao"],
  [/\b(?:bana|banaa)\s*(?:kar|ke)\s+(?:dikhao|bhejo)\b/gi, "bolkar batao"],
  [/\b(?:draw|drawing|sketch)\s+(?:karo|kar\s+lo|kar\s+do|banao)\b/gi, "mann mein socho"], [/\b(?:draw|drawing|sketch)\s+(?:kijiye|kariye|banaiye)\b/gi, "mann mein sochiye"],
  [/\b(?:chitra|tasveer|picture)\s+banao\b/gi, "tasveer socho"], [/\b(?:copy|kaagaz|kagaz|notebook)\s+(?:par|pe|mein)\s+bana(?:o|kar)\b/gi, "mann mein socho"],
  [/(?:ड्रॉ|ड्रा|चित्र)\s*(?:करो|बनाओ)/g, "मन में सोचो"], [/बना\s*(?:कर|के)\s*(?:दिखाओ|भेजो)/g, "बोलकर बताओ"],
  [/\bdraw\s+(it|this|that)\s+and\s+show\s+me\b/gi, (m) => m.replace(/draw/i, "picture").replace(/show/i, "tell")],
  [/\b(?:can\s+you\s+|now\s+|please\s+)?draw\s+(?:it|this|that|a|an|the|one)\b/gi, (m) => m.replace(/draw/i, "picture")],
];
export function speakNotWrite(reply, askEnd = null) {
  const r = String(reply ?? "");
  const ask = askEnd ? String(askEnd).trim() : "";
  const cut = ask && r.trim().endsWith(ask) ? r.trim().length - ask.length : r.length;
  let lead = r.slice(0, cut);
  for (const [re, to] of WRITE_TO_SAY) lead = lead.replace(re, (m) => { const t = typeof to === "function" ? to(m) : to; return /^\p{Lu}/u.test(m) ? t[0].toUpperCase() + t.slice(1) : t; });
  return lead + r.slice(cut);
}

// ───────────── r4-latency: the first TTS sentence, locked early (TAXILA_TTS_FIRST_SENTENCE) ─────────────

/**
 * PURE. round 7 A5: the first sentence of a draft still being streamed, once it is closed: an end mark (. ! ? । …) followed by
 * a space and more text, the same ends server/voice/sentences.js splits on (never "3.5", "Rs. 5", an initial). null until then.
 */
export function firstClosedSentence(text) {
  const t = String(text ?? "").replace(/\s+/g, " ").replace(/^ /, "");
  for (const m of t.matchAll(/([.!?।॥…]+["'”’)\]]*) (?=\S)/g)) {
    const word = t.slice(0, m.index).split(" ").pop() ?? "";
    if (m[1] === "." && (/^(rs|dr|mr|mrs|ms|no|st|vs|etc|e\.g|i\.e)$/i.test(word) || /^[A-Z]$/.test(word))) continue;
    return t.slice(0, m.index + m[1].length).trim();
  }
  return null;
}
/** round 7 A5: the streamed, clause-guarded reply (on unless TAXILA_R7_CLAUSE_STREAM=off; only a client that asks streams). */
export const clauseStreamOn = (env = process.env) => !/^(off|0|false)$/i.test(String(env.TAXILA_R7_CLAUSE_STREAM ?? ""));
/** off (default) | shadow (lock decided and logged on guard.early; behaviour unchanged). The live mode is not built yet. */
export const firstSentenceMode = (env = process.env) => (/^shadow$/i.test(String(env.TAXILA_TTS_FIRST_SENTENCE ?? "")) ? "shadow" : "off");

/** The guards a single sentence can fail on its own (truth, safety, register, screen, script). The rest judge the whole
 *  turn's shape (ask, flat, drift, twoq, long, bare, nowhy, noconfirm) and are checked on `s1 + the question` instead. */
export const PER_SENTENCE = new Set(["floor", "harmtalk", "forget", "praise", "deny", "claim", "quiz", "invented", "corrects", "screen", "parts", "register", "stage", "uiword", "cantshow", "notheard", "bracket", "negates", "gameclaim", "affirms",
  "leak", "units", "math", "script", "thinkq", "wrap", "same"]);

/**
 * PURE (given the turn's own `problems`). Lock the draft's first TTS sentence (server/voice/sentences.js splitSentences,
 * the same split the speech parts use) when ALL hold: a spoken lane; not a closing / check-in / forget-after-safety / why /
 * thinking / break / diagnostic turn; a pinned kit question; the draft has more than one sentence; s1 asks nothing and
 * names nothing on the screen or in the UI; s1 fails no per-sentence guard; on a right answer s1 confirms it; and the
 * minimal turn joinAsk(s1, question) fails no guard at all (so a final reply that starts with s1 always exists).
 * @returns {{ locked: true, s1: string, fallback: string, ms: number } | { locked: false, why: string }}
 */
export function lockFirstSentence({ reply, s1: closed = null, askEnd, problems, closing, spoken, confirmNeeded, t0 = performance.now() }) {
  const no = (why) => ({ locked: false, why });
  if (!spoken) return no("text_lane");
  if (closing) return no("turn_kind");
  if (!askEnd) return no("no_pinned_question");
  // round 7 A5: a streamed draft hands its first CLOSED sentence (firstClosedSentence), the rest still being written
  const parts = closed ? [closed] : splitSentences(String(reply ?? "").trim());
  if (!closed && parts.length < 2) return no("one_sentence");
  const s1 = parts[0].trim();
  if (/[?？]/.test(s1)) return no("s1_asks");
  if (SCREEN_SENTENCE.test(s1) || namesUiPart(s1)) return no("s1_screen");
  if (words(s1) < 2) return no("s1_short");
  const own = problems(s1).filter((p) => PER_SENTENCE.has(p));
  if (own.length) return no(`s1_${own[0]}`);
  if (confirmNeeded && !confirmsFirst(s1)) return no("s1_noconfirm");
  const fallback = joinAsk(s1, askEnd);
  if (!fallback.startsWith(s1)) return no("join");
  const whole = problems(fallback);
  if (whole.length) return no(`min_${whole[0]}`);
  return { locked: true, s1, fallback, ms: Math.round(performance.now() - t0) };
}

// ───────────── round 5 (14.4, main; open-r143-affirm-on-no-answer): no affirmation that approves what nobody said ─────────────
// Sim lab p30 @f444f064 #6: the child tapped "No — insects have six legs…" (graded right) and her reply opened "Yes, Pihu—
// earthworm has no legs": a bare Yes before a negative fact agrees with the opposite of what the child said. And an
// opener of agreement on a not-yet / partly-right answer, or on no input at all, approves an answer that was not given.
// (a) not_yet / partial verdict, or truly empty input (no words, no tap): the leading affirmation goes, the rest stands.
// (b) a right answer that itself opens with No / nahi / नहीं: a bare Yes / Haan opener becomes "Right" / "Sahi" / "सही"
// (agreeing with the child), never a Yes before their No. Ungraded / unverified / attempt turns are left alone (main: 175
// mostly-fine openers on 14.2 when they were in). PURE.
const AFFIRM = "(?:ji\\s+haan|yes|yeah|yep|haa+n?|han|bilkul(?:\\s+sahi)?|ekdam\\s+sahi|sahi(?:\\s+(?:hai|kaha|jawab|baat))?|right|correct|exactly|sha+ba+sh|very\\s+good|well\\s+done|great|हाँ|हां|बिल्कुल(?:\\s+सही)?|सही|शाबाश)";
const YES_ONLY = /^(?:ji\s+haan|yes|yeah|yep|haa+n?|han|हाँ|हां)$/iu;
const NO_FIRST = /^\s*(?:no|nope|nahi|nahin|nhi|na|नहीं|ना)(?![\p{L}])/iu;
const escapeRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function affirmOpenerFix(reply, { verdict = null, empty = false, answer = "", name = null, lang = "hinglish" } = {}) {
  const text = String(reply ?? "");
  const lead = name ? `(?:${escapeRe(name)}\\s*[,،—–-]?\\s*)?` : "";
  if (verdict === "not_yet" || verdict === "partial" || empty) {
    const m = text.match(new RegExp(`^\\s*(${lead})((?:${AFFIRM}(?![\\p{L}-])\\s*[,!.।—–-]*\\s*)+)`, "iu"));
    if (!m) return { text, fix: null };
    const rest = text.slice(m[0].length).trim();
    if (!rest) return { text, fix: null };
    const named = m[1] ? `${m[1].trim().replace(/[,،—–-]+$/, "")}, ` : "";
    const body = named ? rest : rest[0].toUpperCase() + rest.slice(1);
    return { text: `${named}${body}`, fix: "strip" };
  }
  if (verdict === "correct" && NO_FIRST.test(String(answer ?? ""))) {
    const m = text.match(new RegExp(`^(\\s*)(${AFFIRM})(?![\\p{L}])`, "iu"));
    if (!m || !YES_ONLY.test(m[2])) return { text, fix: null };
    const word = /[ऀ-ॿ]/.test(m[2]) ? "सही" : lang === "english" ? "Right" : "Sahi";
    return { text: `${m[1]}${word}${text.slice(m[0].length)}`, fix: "polarity" };
  }
  return { text, fix: null };
}
