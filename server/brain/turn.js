// The Brain's turn (TEACHER-BRAIN §5, BR1; BUILD-PLAN W2-E #2): POST /api/lesson/turn's orchestration, moved out of
// server/routes/lesson.js behaviour-identical (evals/teacher-brain/replay: 30 lessons, 420 turns, byte-identical).
//   perceive (classifyFast ∥ classify ∥ the safety predicate ∥ speculative replies) → fold + propose (planTurn: the
//   evidence, the learner model, the Director's step) → word + guard (say.js) → commit (one transaction).
// The HTTP route (server/routes/lesson.js) stays a thin adapter; lessonTurn(req, body) is the exported turn handler,
// the seam W2-G's /api/lesson/turn-audio calls. Auth, dedupe/replay, the late-turn and outbox semantics are unchanged.
import { alignParts } from "./lineParts.js";
import { requeueMissedReturn, cardUnsaidNow, teachbackReading, GO_ON, STOP_WORD, closingOpen } from "../director/state.js";
import { responseShape } from "../director/requestTable.js";
import { rotationDone } from "../director/help.js";
import { q, one, guardStmt, GUARD_FAILED } from "../db.js";
import { need, bad, forbidden, notFound, unauthorized, HttpError } from "../http.js";
import { sessionTokenHash } from "../auth.js";
import { turnVoice } from "../voice/features.js";
import { voicesigSeam } from "../voicesig/lesson.js";
import { knownReasons } from "./reasons.js";
import { getTopic } from "../content/index.js";
import { gamingDiscount, nextAffect } from "../learner/affect.js";
import { skillStateStmt, evidenceStmt, misconceptionFlagStmt, misconceptionResolveStmt } from "../learner/model.js";
import { canWrite } from "../learner/mode.js";
import { ledgerStmts } from "../learner/writer.js";
// round 3 play (docs/design/round3/play/patches/03): the play server's signed grade and seam rows
import { nextSeen, playKtEvents, verifySeam } from "../play/evidence.js";
import { LIVE_FOLD_CTX, answerEvents, closeEvents, endEvents, compactBelief, skillsMapFor, snapshotFromKt, legacySkillState, loadLive, commitLive, evictLive } from "../learner/live.js";
import { newLearnerState, fuseEvidence, beliefFor, noteOutcome, auditRow, weaveEnqueue } from "../comprehension/index.js";
import { facetStmts, probeLogStmt, reteachStmt, gradeAuditStmt, weaveEnqueueStmt } from "../comprehension/store.js";
import { gradeLater, settledGrade, finalEvent, awaitGrade, forgetGrade, pregrade } from "../comprehension/later.js";
import { classify, classifyFast, targetFor, helpOf } from "../director/classify.js";
import { scanSafety, floorViolations, helpLeadOf, wantsToStop } from "../director/safety.js";
import { step, evidenceFrom, upcomingItem, scriptWhyOf, scriptWhyShortOf } from "../director/state.js";
import { noteModuleEvents, moduleAnswerOf } from "../director/modules.js";
import { findItem, promptFor, revealsAnswer, whyKey, norm as normAnswer } from "../director/items.js";
import { withheldValues } from "../studio/qa/whiteboard.js";
import { registerBroken } from "../director/register.js";
import { verdictFor, k1On, uiVerdict, askText, refersToScreen, wrongAnswersOf, boardClaimProblem, kitWordsOf, stripScreenRefs } from "../director/say.js";
import { answersRequest, pointsAtStage, unpointGently, pictureSubjectOf, announcesGame, ungame, unassumeVisual, refersToBoard, boardPointer, seeNotImagine, stayOnScreen, selfAnswer, unanswer } from "../studio/request.js";
import { drawableSubject } from "../director/state.js";
import { mixedUnitComparison } from "../director/units.js";
import { instructionsFor, instructionsAfter } from "../compiler/instructions.js";
import { prewarm, drop as dropPrewarm } from "../voice/prewarm.js";
import { styleForChild } from "../routes/voice.js";
import { onTurnCommit } from "../conductor/hooks.js";
import { emitJarEvents, jarServed } from "../learner/jar.js";
import { awaitSettled } from "../comprehension/session.js";
import { seamSafe as guardSeam } from "../seam-safe.js";
import { duplexRegistry } from "../duplex/registry.js";
import { studioSeam, isStudioRow } from "../studio/seam.js";
import { isBoardFirstRow } from "../stagecraft/board-first.js";
import { stagecraftPointFor } from "../stagecraft/kernel-point.js";   // STAGECRAFT P4 (ship5 p4-content): null unless the lesson runs a host
import { relationalSeam } from "../relational/seam.js";
import { expressiveSeam } from "../voice/expressive/seam.js";
import { affirmOpenerFix, fallbackReply, floorContentOf, harmTalk, safeguardLine, safetyTalkAllowed, scrubbed, textReply, UNNUMBERED_TIERS } from "./say.js";
import { arbitrate } from "./kernel.js";
import { boardItemOf, proposalsOf, turnStudioOf, whiteboardAskOf, whiteboardIntentOf, requestOfSee, RUNG_ENGINE, altViewOfRow, heldUpOf } from "./propose.js";
import { INTERACTIVE_ASKS } from "../forge3/compose.js";

/** round 3 forge: the child asked to play / see it move and an engine (not the template rung) is in the tray: keep it. */
const keepEngineFor = (r, next) => INTERACTIVE_ASKS.has(String(r?.move?.visual ?? "")) && r?.ui?.tray === "module" && !!next?.module && next.module.engine !== RUNG_ENGINE;
import { relationalEffects } from "./relational-adapter.js";
import { withSafetyOpening } from "../relational/openings.js";
import { signalsOf } from "../relational/signals.js";
import { relationalViolations, relationalHits, repairSelfGender, safetyPreface, stripSafetyPreface } from "../director/safety.js";
import { characterForState } from "../compiler/characters/index.js";
import { nextBeat, uiBeatOf } from "./beat.js";
import { momentOf } from "./moment.js";
import { brainTraceStmt, columnReady, comprehensionReasons, decisionRecordStmt, formatDecisionOf, inputsHashOf, reteachDecisionOf, tableReady } from "./trace.js";
import { knowsDecisionsOf } from "../director/knows-walk.js";
import { FACTS_ROW_PREFIX } from "../director/modules.js";
import { engagementOf, frustrationLoop, initialAffect } from "../learner/affect.js";
import { turnSignals } from "../persona/signals.js";
import { understand } from "../conversation/understand.js";
import { applyNote, withAnswerMods } from "../conversation/policy.js";
import { conv2Mode, p5Flag } from "../conversation/flags.js";
// Round 2, stream latency: the perceive stage as one function the turn PREFETCH shares (adopted on identical inputs only)
import { perceive, fingerprint as prefetchFingerprint, adoptPrefetch, adoptMissOf } from "../latency/perceive.js";
// Round 3, stream relational-human: the perception bus (server/latency/bus.js): the acknowledgement route waits on THIS
// classify — the turn's own, or the adopted prefetch's — and never makes a model call of its own
import { publishPerception } from "../latency/bus.js";
// round 3 fix (adversarial B2): the play piece's own closed voice grammar (pure, no DOM)
import { parseVoice } from "../../src/play/core/voice.ts";
// round 3 fix (experience B2 / B3): the visual ask's clause made true about the screen
import { askTruth, VISUAL_ON_STAGE, VISUAL_NOT_YET, VISUAL_DRAWING, DRAW_NO_POINT, DRAW_POINT_ONCE, drawAsked, pictureNote } from "../director/shapes.js";
import { picturesFor, startPicture, takeFailedPicture } from "../studio/picture.js";
/** How long a turn answering the child's visual ask waits for the board being drawn for it (the code board lands in ~0.6 s). */
const ASKED_BOARD_WAIT_MS = Number(process.env.TAXILA_ASKED_BOARD_WAIT_MS || 1500);
/** The ack, or the revealed slot when the board drawn for the child's ask lands within ASKED_BOARD_WAIT_MS (seam `ready`). */
async function askedBoard(ack, asked) {
  if (!asked || ack?.artifact || typeof ack?.ready?.then !== "function") return ack;
  const got = await Promise.race([ack.ready.catch(() => null), new Promise((res) => setTimeout(() => res(null), ASKED_BOARD_WAIT_MS))]);
  return got?.artifact ? got : ack;
}
import { comprehensionRead } from "../director/read.js";
import { agentTurn, eventOf, applyAgentTurn, specWasteOf } from "../agent/agent.js";
import { keepPromise, laterUi } from "../director/later.js";
import { agentBreach, noteAgentTurn, resetAgentRuns } from "../agent/invariants.js";
import { supersedable, editMissed, restoredState, liveWithout, supersedeStmts, undoStmt, orphanCacheStmts, trackedForUndo, editUndoOn } from "./supersede.js";
import { childTurnRow, clientInstructions, debugFor, floorIncidentStmt, incidentStmt, kitFor, laneOf, runTurnTx, stageTurns, turnInsertStmt, turnLane, withAsk, withSeamUi, withStudioSlot } from "./rows.js";
import { traceIdentify, traceLesson } from "../trace/context.js";
import { record } from "../trace/writer.js";

/**
 * loadLessonFor + the core_tutoring consent check as ONE query, for the turn route: it is on the cascade
 * lane's reply path, where each sequential round trip to Neon is ~0.2-0.4 s (four of them were ~1 s of the
 * measured Director time). Same answers in the same order: 400 bad id, 404 no lesson, 401 not signed in /
 * expired, 403 not this guardian's child; `core` is the latest core_tutoring consent row (hasConsent's rule).
 */
export async function loadTurnContext(req, lessonId) {
  if (!/^[0-9a-f-]{36}$/i.test(String(lessonId))) throw bad("invalid lessonId");
  const row = await one(
    `select l.*, to_jsonb(c) as child_row, to_jsonb(g) as guardian_row,
       (select granted from consent k where k.guardian_id = g.id and (k.child_id = c.id or k.child_id is null)
          and k.purpose = 'core_tutoring' order by k.created_at desc limit 1) as core_ok,
       (select d.child_id from device_session d where d.token_hash = s.token_hash) as device_child
     from lesson l join child c on c.id = l.child_id
     left join auth_session s on s.token_hash = $2 and s.expires_at > now()
     left join guardian g on g.id = s.guardian_id
     where l.id = $1`, [lessonId, sessionTokenHash(req) ?? ""]);
  if (!row) throw notFound("lesson not found");
  const { child_row: child, guardian_row: g, core_ok: core, device_child: deviceChild, ...lesson } = row;
  if (!sessionTokenHash(req)) throw unauthorized();
  if (!g) throw unauthorized("session expired");
  if (child.guardian_id !== g.id) throw forbidden("child not found for this account");
  // a paired child device (migration 041) reaches its own child's lessons only, never a sibling's
  if (deviceChild && deviceChild !== child.id) throw forbidden("child not found for this account");
  traceIdentify({ guardian: g, child }); traceLesson(lesson.id, (lesson.state?.turn ?? 0) + 1); // release 12 flight recorder
  return { lesson, guardian: { id: g.id, email: g.email, name: g.name, locale: g.locale }, child, core: !!core };
}

/** What a help request is, in the reply model's user turn (it is not the child's words). */
export const HELP_SAID = { hint: "asked for a hint", why: "asked why", know: "says they know this", another: "asked for it another way", slower: "asked her to go slower",
  skip: "asked to skip this one for now", choices: "asked to see choices", how: "asked how to do it" };

// ───────────────────────────── POST /api/lesson/turn ─────────────────────────────

/**
 * What a module-only turn carried, in a few words: its milestones, and how many plain events. An answer is named with
 * the value the child committed and NEVER with the frame's own `correct` claim (F2/F3, evals/owner-truth): the reply
 * model followed "answer (right)" over the server's verdict note when the two disagreed. The verdict the words must
 * agree with is the server's (planTurn lastVerdict → the move's VERDICT_NOTE and the G-PRAISE guards).
 */
const valueOf = (d) => {
  if (!d || typeof d !== "object") return "";
  const v = d.value ?? d.written ?? d.built ?? d.chosen ?? d.choice ?? d.picked;
  return v == null || typeof v === "object" ? "" : ` ${String(v).replace(/[^\p{L}\p{N} /.,-]/gu, "").slice(0, 24)}`.trimEnd();
};
export function activitySummary(events, dropped) {
  const ms = events.filter((e) => ["goal_met", "stuck", "answer"].includes(e?.type));
  const milestones = ms.map((e) =>
    e.type === "answer" ? `answer${valueOf(e.data)}` : `${e.type} ${String(e.name ?? "").slice(0, 40)}`.trim());
  // round 3 play: a seam's PLAY facts row (set by the turn from a VERIFIED token only, never from the device: playEventsOf)
  const plays = events.filter((e) => typeof e?.playRow === "string" && e.playRow);
  const play = plays.map((e) => `play ${e.playRow.slice(0, 200)}`);
  const other = events.filter((e) => !ms.includes(e) && !plays.includes(e)).length + dropped;
  return [...milestones, ...play, ...(other ? [`${other} other event${other === 1 ? "" : "s"}`] : [])].join("; ");
}

/**
 * round 3 play: the tokens on play module events (engine "play"). Each seam token that verifies for THIS child and lesson
 * becomes the event's playRow (key=value pairs only); evidence tokens are returned for planTurn to verify and fold. Every
 * other field a play event carries is dropped, and a playRow the device sent is deleted first. Mutates the events (they
 * are this turn's own parsed body). Exported for tests.
 */
export function playEventsOf(moduleEvents, { childId, lessonId }) {
  const tokens = [];
  for (const e of moduleEvents) {
    if (!e || typeof e !== "object") continue;
    delete e.playRow;
    if (e.engine !== "play") continue;
    const d = e.data && typeof e.data === "object" ? e.data : {};
    if (typeof d.ev === "string") tokens.push(d.ev);
    const seam = typeof d.seam === "string" ? verifySeam(d.seam, { childId, lessonId }) : null;
    if (seam) e.playRow = `${seam.kind} ${seam.row}`.trim();
    delete e.data;
  }
  return tokens.slice(0, 8);
}

/**
 * A held answer for a lesson the page-hide beacon closed is still accepted this long after the close (the outbox
 * drops a record older than 24 h unsent: src/lesson/outbox.ts).
 */
export const LATE_TURN_MS = 24 * 3600_000;
/** Moves that pose a kit item of their own: a NEW Studio piece waits while one is on the table (one task at a time). */
const ASKING_MOVES = new Set(["probe", "practice", "retrieval", "teachback"]);
/** How many landed turnSeqs a lesson remembers for dedupe (the outbox resends in order, so the window is short). */
export const ACKS_MAX = 16;

/** The outbox's key for this answer (contracts.ts TurnRequest.turnSeq), or null for a client that sends none. */
export const turnSeqOf = (body) => (Number.isInteger(body?.turnSeq) && body.turnSeq > 0 && body.turnSeq < 1e9 ? body.turnSeq : null);

/** Did the page-hide beacon close this lesson recently enough for a held answer to still land? Exported for tests. */
export function acceptsLate(lesson, turnSeq, now = Date.now()) {
  return !!lesson.ended_at && turnSeq != null && lesson.state?.endedBy === "pagehide"
    && now - new Date(lesson.ended_at).getTime() < LATE_TURN_MS;
}

/**
 * PURE. The response a resend of `turnSeq` gets when that turn already landed (dedupe on (lessonId, turnSeq)): the
 * landed turn's own response when it was the lesson's latest, else the current directives (an older resend: nothing
 * to say again). null when the turn has not landed. Never counts anything: no row, no evidence, no model call.
 */
export function replayFor(state, turnSeq) {
  if (turnSeq == null || !(state?.acks ?? []).some((a) => a.turnSeq === turnSeq)) return null;
  const last = state.lastAck?.turnSeq === turnSeq ? state.lastAck.out : null;
  return { ...(last ?? { move: state.lastMove ?? { kind: "hold", shape: "" }, moduleCommands: [], ui: state.lastUi ?? {}, ...(state.phase === "done" ? { end: true } : {}) }),
    duplicate: true };
}

/** The voice lane's replayed response also needs the current instructions (they are never stored). */
export async function replayResponse(lesson, state, replay, extra = {}) {
  const kit = laneOf(state.mode) === "voice" ? await kitFor(lesson.topic_id, state).catch(() => null) : null;
  return { ...replay, ...(kit ? clientInstructions(state.mode, instructionsFor(state, kit)) : {}), ...extra };
}

/**
 * The turn handler (the seam W2-G's /api/lesson/turn-audio calls): one child turn in, the TurnResponse out (always a 200
 * body; every refusal is a thrown HttpError, exactly as the route answered before BR1).
 * @type {(req: any, body: import("../../shared/contracts").TurnRequest) => Promise<import("../../shared/contracts").TurnResponse>}
 */
/**
 * @param {{ onAgentSay?: (deltas: AsyncIterable<string>, gate: Function) => void }} [hooks] round 5 (stream 3's turn-audio):
 *   on the agent lane her words stream to the caller as they are written, with the per-clause gate (server/agent/agent.js
 *   clauseGate); the response then carries agentStream { tail, firstSayMs } so the caller speaks the card question after them
 */
export async function lessonTurn(req, body, hooks = {}) {
  const t0 = performance.now();
  const trace = [];
  // W2-E fixer (TB12): a seam that throws falls back (seam-safe.js) AND leaves a component_error.<component> code on the
  // turn's trace row, so "why did Studio show nothing?" is answerable from brain_trace alone. Same contract as seamSafe.
  // (Shadows the module's guard inside the turn, so every call site still reads seamSafe("<seam>", …): tests/w2-seams.)
  const seamErrors = new Set();
  const seamSafe = (name, fn, fallback = null) => guardSeam(name, () => {
    try {
      const out = fn();
      return out && typeof out.then === "function" ? out.catch((e) => { seamErrors.add(name.split(".")[0]); throw e; }) : out;
    } catch (e) { seamErrors.add(name.split(".")[0]); throw e; }
  }, fallback);
  // Phase marks (ms since the request arrived) ride in debug.timings beside the model calls: evals/cascade-latency.mjs.
  const mark = (name) => trace.push({ kind: `@${name}`, ms: Math.round(performance.now() - t0) });
  const { lesson, guardian, child, core } = await loadTurnContext(req, need(body, "lessonId").lessonId);
  mark("ctx");
  // Dedupe on (lessonId, turnSeq): a resend of an answer that already landed gets that turn's response back and is
  // never stored, graded or replied to twice (the outbox resends after a lost response, a timeout or "Try again").
  const turnSeq = turnSeqOf(body);
  const edited = !!body.edited && turnSeq != null;
  const replay = replayFor(lesson.state, turnSeq);
  // A lesson closed by the page-hide beacon still takes the answers the outbox held for it (stored and graded, no
  // reply unless it was a disclosure); any other closed lesson refuses, and the client drops the record. Checked
  // BEFORE a replay: a resend after a normal end, or after consent was withdrawn, never gets her words back.
  const late = acceptsLate(lesson, turnSeq);
  if (lesson.ended_at && !late) throw new HttpError(409, "lesson has ended");
  const childText = String(body.childText || "").slice(0, 2000).trim();
  // Consent is checked per turn, like start and token: once core_tutoring is withdrawn the child's words are
  // not stored, classified or sent to a model. The safety predicate still reads them (on this server only),
  // and a disclosure still leaves an incident row — without the transcript (once: a replayed turn already did).
  if (!core) {
    const safety = replay ? { distress: false } : scanSafety(childText);
    if (safety.distress) {
      await q("insert into incident(child_id, lesson_id, kind, severity, detail) values ($1,$2,'safeguarding','high',$3) returning id",
        [child.id, lesson.id, { source: "predicate", family: safety.kind, consentWithdrawn: true }]);
    }
    throw forbidden("core_tutoring consent withdrawn");
  }
  // (TEACHER-05: the lesson is the signed-in guardian's child's and consent holds: only now are the words emitted and the
  // speculation taken, routes/lesson.js)
  try { hooks?.authorized?.(); } catch { /* the turn goes on */ }
  // Round 5 truth bar (server/brain/supersede.js): an edit of the lesson's LATEST landed turn supersedes it — restored from
  // the snapshot taken when it committed, graded on the edited words; an edit after a later turn landed is too late.
  // Off until main switches it on (TAXILA_EDIT_UNDO=1, ships with the latency work or 14.5), and never without 030's table.
  const undoP = editUndoOn() ? tableReady("lesson_undo", q) : Promise.resolve(false);
  let undo = null;
  if (replay && edited && supersedable(lesson.state, turnSeq) && await undoP) {
    const u = await one("select turn_seq, turn, prev, ids from lesson_undo where lesson_id = $1", [lesson.id]).catch(() => null);
    if (u && Number(u.turn_seq) === turnSeq && Number(u.turn) === Number(lesson.state.turn)) undo = { turn: Number(u.turn), prev: u.prev, ids: u.ids ?? {}, current: lesson.state };
  }
  if (replay && !undo) {
    // An edit that came after its turn landed, traced whether or not the undo is on (main's 14.5 measurement: how often a
    // correction lands after its turn): edit_after_landed = its turn was still the latest (the undo would supersede it),
    // edit_missed = a later turn had landed too. A repeat of an edit that landed is neither (that ack is marked edited).
    const lateEdit = !edited ? null : editMissed(lesson.state, turnSeq) ? "edit_missed" : supersedable(lesson.state, turnSeq) ? "edit_after_landed" : null;
    if (lateEdit) {
      console.info(`[lesson] ${lateEdit.replace("_", " ")} ${lesson.id} turnSeq=${turnSeq}`);
      // once per trace row: a client retry of the same edit is not a second correction
      q(`update brain_trace set reasons = reasons || $3::text[] where lesson_id = $1 and turn = $2 and not ($3::text[] <@ reasons)`,
        [lesson.id, Number(lesson.state.turn), [`turn.${lateEdit}`]]).catch(() => {});
    }
    return replayResponse(lesson, lesson.state, replay, edited ? { editLanded: true } : {});
  }
  // "Fix" (edited: the same turnSeq, corrected words) REPLACES an attempt still in flight: the mark makes that attempt
  // lose its commit (its guard checks state.supersede), so only the corrected answer is counted. One statement: it
  // refuses when the first attempt landed meanwhile (then the landed response is replayed).
  if (edited && !undo) {
    const marked = await one(`update lesson set state = jsonb_set(state, '{supersede}', to_jsonb($2::int))
        where id = $1 and (ended_at is null or $3::boolean)
          and not coalesce(state->'acks' @> jsonb_build_array(jsonb_build_object('turnSeq', $2::int)), false) returning id`, [lesson.id, turnSeq, late]);
    if (!marked) {
      const cur = await one("select ended_at, state from lesson where id = $1", [lesson.id]);
      const again = cur && replayFor(cur.state, turnSeq);
      if (again) return replayResponse(lesson, cur.state, again, { editLanded: true });
      throw new HttpError(409, "lesson has ended");
    }
  }
  const prev = undo ? restoredState(undo.prev, undo.current) : lesson.state;
  const state = structuredClone(prev);
  delete state.supersede;
  // This spoken turn's on-device voice features (TurnRequest.voiceFeatures): stored and z-scored against the
  // child's own baseline alongside classify, so the signals are this utterance's, never the previous one's.
  // Off the critical path (runs in parallel; never throws). Tie-breakers only — see server/voice/features.js.
  const voiceP = body.voiceFeatures && !body.typed
    ? turnVoice({ lessonId: lesson.id, childId: child.id, itemId: prev.activeItemId, voiceFeatures: body.voiceFeatures })
    : Promise.resolve(null);
  let voiceNow = null;
  voiceP.then((v) => { voiceNow = v; }, () => {});
  // The child's folded learner state (kt_evidence rows after the cached seq: one indexed read, in parallel with
  // the kit and the classifier, shared by the real plan and every speculative one).
  // a supersede plans on the ledger WITHOUT the original's events, and writes its caches as a diff against the cached
  // fold that still has them (cachedP), so everything the original moved is rewritten
  const cachedP = undo ? (evictLive(child.id), loadLive(child)) : null;
  cachedP?.catch(() => {});
  const liveP = undo ? liveWithout(child, (undo.ids.kt ?? []).map(String)) : loadLive(child);
  liveP.catch(() => {});
  // The 016 tables (brain_trace, decision_record): probed once per process, beside the kit read (trace.js tableReady).
  const tablesP = Promise.all([tableReady("brain_trace", q), tableReady("decision_record", q), columnReady("brain_trace", "misconception_id", q)]);
  const kit = await kitFor(lesson.topic_id, state);
  mark("kit");
  // The lane is the lesson's mode. `typed` only says there was no ASR: a typed or tapped turn in a voice
  // lesson is still voice-lane (a text reply for it was never heard, yet was stored as a teacher turn).
  const { textLane, typed } = turnLane(state.mode, body);
  const moduleEvents = Array.isArray(body.moduleEvents) ? body.moduleEvents : [];
  const playTokens = playEventsOf(moduleEvents, { childId: child.id, lessonId: lesson.id });
  const dropped = Number.isInteger(body.droppedEvents) && body.droppedEvents > 0 ? body.droppedEvents : 0;
  // contracts.ts TurnRequest: the child acted in an activity and said nothing. Never graded as a reply —
  // it was once stored as "[no speech]", classified unclear, and walked the lesson plan.
  const moduleOnly = !childText && !body.chipId && body.asrConfidence !== 0 && moduleEvents.length > 0;
  // W1-B #4: a frame `error` on the mounted module clears it (no screen target, no module tray, never mounted again in
  // this lesson), BEFORE anything below reads state.module.
  noteModuleEvents(state, moduleEvents);
  // A help request (the Hint sheet, the Young Help menu: classify.js HELP_REQUESTS) is a client action, never the child's
  // words: stored as a system row (never in a transcript, the parent's quote or "In {child}'s words"), never graded.
  // Same predicate as classifyFast: words that trip the safety scan are never a help request, so a disclosure that rides on a
  // help chip id is stored as the child's row (transcript, safeguarding record) and given to the reply model as said.
  const help = helpOf(body.chipId) && !scanSafety(childText).distress ? helpOf(body.chipId) : null;
  // W2-D (TurnRequest.laneResume): the first turn after a realtime → cascade switch (server/voice/realtimeSession.js). Once
  // per switch, with nothing from the child: no child row, no classification, no evidence. The realtime turn last heard
  // (teacherText) is accepted once although the lane is now cascade, so it is stored and checked like any voice turn
  // (answer leak, spoiled item, floor, the helpline after a safeguard). When the move planned for the child's last answer
  // was never voiced (the refusal ate it), the cascade voices that move now (the plan holds; nothing is re-planned).
  const laneResume = body.laneResume === true && !!prev.laneSwitch && !prev.laneSwitch.resumed && !late
    && !childText && !body.chipId && !moduleEvents.length;
  if (laneResume) state.laneSwitch = { ...prev.laneSwitch, resumed: true };

  // The teacher's last turn as heard (voice lane only: in the text lane the server wrote and stored every
  // teacher line, and an echo of it stored each one twice), then the child's turn.
  const activeItem = findItem(state, kit, state.activeItemId);
  const teacherText = textLane && !laneResume ? "" : String(body.teacherText || "").slice(0, 2000);
  // The resume turn re-voices the planned move when the realtime lane never finished it (nothing heard, or cut off).
  const revoice = laneResume && !!prev.lastMove && !prev.moveVoiced && prev.phase !== "done" && (!teacherText || !!body.teacherInterrupted);
  // The client heard the teacher voice lastMove (contracts.ts TurnRequest.teacherText): until step() plans a
  // new move, the instructions frame it as already said.
  if (teacherText) state.moveVoiced = true;
  // What she last said, as the classifier reads it: masked like the child's words (a voice transcript can echo them).
  const heardRaw = teacherText || state.recent.findLast((t) => t.who === "teacher")?.text;
  const heard = heardRaw ? scrubbed(heardRaw) : heardRaw;
  const leaked = !!teacherText && !!activeItem && state.hintLevel < 4 && state.pendingWhy !== activeItem.id && revealsAnswer(teacherText, activeItem);
  // A voice turn can state the key of the question that comes NEXT (an explain turn, a re-teach): that item's
  // answer is then worth nothing. The text lane's reply is guarded before it is sent, and checked below.
  const spoils = teacherText ? spoiledBy(teacherText, state, kit, activeItem) : null;
  if (spoils) state.spoiled = [...(state.spoiled ?? []), spoils];
  const turnRows = [];
  // Voice lane: the realtime model wrote and spoke this turn itself, so its words are checked after the fact. A floor
  // break becomes state.correction (compile.js renders the fix first in the next instructions); a register or
  // screen mismatch is flagged on the row for review (it cannot be unsaid).
  // The call-site recipe: the posed item's verified content is passed (floorContentOf); the turn being judged is the one
  // the last move asked for, so a safeguard turn must carry the helpline and a goodbye must not hook (NEVER MANIPULATE).
  const voiceFloor = teacherText ? [...floorViolations(teacherText, { content: floorContentOf(activeItem),
    requireHelpline: state.lastMove?.kind === "safeguard" && !UNNUMBERED_TIERS.has(state.lastMove?.tier), goodbye: state.lastMove?.kind === "wrap" }),
    // W2-I R3: the realtime lane composes its own safeguarding words; a spoken-planning preface on a safeguard turn (P2:
    // 18/18) and the relational families correct on the next turn (the fixed opening is the client's, safetyStrings.ts)
    ...(state.lastMove?.kind === "safeguard" && safetyPreface(teacherText) ? ["meta_talk"] : []),
    ...relationalViolations(teacherText, { content: floorContentOf(activeItem), gender: characterForState(state)?.pronouns?.subject === "he" ? "m" : "f" })] : [];
  // a supersede: her heard line was stored with the superseded turn (it WAS said); only the child's row is new
  if (teacherText && !undo) {
    turnRows.push({ speaker: "teacher", text: teacherText,
      meta: { interrupted: !!body.teacherInterrupted, ...(leaked ? { answerLeak: true } : {}), ...(spoils ? { spoils } : {}),
        // the realtime model wrote this turn itself: a mixed-unit comparison is flagged for review (it cannot be unsaid)
        ...(mixedUnitComparison(teacherText) ? { unitMix: true } : {}),
        ...(voiceFloor.length ? { floor: voiceFloor } : {}),
        ...(registerBroken(teacherText, state.ctx?.address) ? { register: true } : {}),
        ...(refersToScreen(teacherText) && !(state.lastUi?.chips?.length || state.module) ? { screenRef: true } : {}) } });
  }
  // The outbox key rides on the row: evidence from a resent turn is marked retried (§4.7), an edit says so, and a
  // late answer (a page-hide-closed lesson) is marked late.
  const extra = { ...(dropped ? { droppedEvents: dropped } : {}), ...(turnSeq != null ? { turnSeq } : {}), ...(body.retried ? { retried: true } : {}),
    ...(edited ? { edited: true } : {}), ...(late ? { late: true } : {}) };
  turnRows.push(laneResume
    ? { speaker: "system", text: "[lane: realtime → cascade]", meta: { laneResume: true, ...extra } }
    : moduleOnly
    ? { speaker: "system", text: `[activity: ${activitySummary(moduleEvents, dropped)}]`, meta: { module: true, ...extra } }
    : help ? { speaker: "system", text: `[help: ${help}]`, meta: { help, typed: true, chipId: body.chipId, ...extra } }
      : childTurnRow({ childText, chipId: body.chipId, asrConfidence: body.asrConfidence, typed, extra }));
  const staged = stageTurns(state, turnRows);

  // Classify against the active item's key (never free grading). A module answer on the active item's own
  // module is machine truth; a module-only turn has nothing else to classify.
  const target = targetFor(state, kit, activeItem);
  // W1-B #5/#6: a G1 fill is graded by its server-side binding (forge/grade.js gradeEvent), never by the frame's
  // `correct`; a bound catalog engine carries the engine's verdict (director/modules.js moduleAnswerOf).
  const moduleAnswer = moduleAnswerOf(state, moduleEvents);
  const machineAnswer = typeof moduleAnswer?.correct === "boolean" && target.mode === "item";
  // V1-01r: an answer the server could not re-check (moduleAnswerOf → { unverifiable }) is never graded by the frame's
  // claim and never dropped silently: the Director asks the child for it in words (state.js moduleReaction)
  const moduleUnverified = !!moduleAnswer?.unverifiable && p5Flag("RECHECK");
  const clsArgs = { target, childText, heard, lang: state.ctx?.lang, asrConfidence: body.asrConfidence, typed, chipId: body.chipId, moduleAnswer, classLevel: child.class_level, trace };
  const classified = !(moduleOnly && !machineAnswer) && !laneResume;
  const answer = normAnswer(childText);
  const tapped = body.chipId?.startsWith("opt:") ? activeItem?.options?.[Number(body.chipId.slice(4))]?.text
    : body.chipId?.startsWith("pick:") ? state.offered?.options?.[Number(body.chipId.slice(5))] : body.chipId?.split(":")[1];
  const said = laneResume ? "(no new words from the child: the call moved lines)"
    : help ? `(the child tapped a help button: ${HELP_SAID[help] ?? help} — not an answer)`
    : childText || (moduleOnly ? `(no words; in the activity: ${activitySummary(moduleEvents, 0)})` : `(tapped: ${tapped ?? "nothing"})`);
  // W1-C settle: the child is answering a pending why → this turn will hold a probe.why on the active item with exactly
  // this grade request; its blind grade starts NOW, beside the classifier and the reply (later.js pregrade; gradeLater
  // adopts the running calls when the plan holds the event, so the grade is never run twice).
  if (childText && !moduleOnly && !help && activeItem && state.pendingWhy === activeItem.id) {
    try { pregrade(lesson.id, gradeRequestFor({ cls: "probe.why", target: activeItem.skillId }, { kit, activeItem, state, childText })); } catch { /* the post-plan launch still grades it */ }
  }
  // Last turn's held why / teach-back events, with their blind verdict if it is in. Seam (W1-C): the settle runs BESIDE
  // the classifier — at least 600 ms, as long as the classifier takes, at most later.js SETTLE_CAP_MS — so a verdict
  // that lands while the classifier runs is folded at no cost to the turn (the serial 600 ms wait used to sit in front
  // of it). The speculative replies are planned on what is in now; the real plan re-reads the carried events after.
  const heldIds = (state.kt?.deferred ?? []).map((d) => d.event.id);
  let clsDone = () => {};
  const clsGate = new Promise((res) => { clsDone = res; });
  const settling = heldIds.length ? awaitSettled(heldIds, 600, { until: clsGate }).catch(() => {}) : null;
  let carried = carriedFrom(state);
  // Seam (W2-H, server/studio/seam.js): what Studio has on screen / in flight for this lesson, as values (in memory, no
  // network). null = nothing, and the plan context is exactly the pre-seam one.
  // STAGECRAFT P4 (ship5 p4-content): the RevealPoint for this turn, from the kernel's own view and the turn state (never the
  // portfolio: the lossless rule). Safety here is the PREDICATE on her words (the classifier has not run yet) or a safeguard
  // still open: a quarantined pool reveals nothing. null without a host; never throws into the turn.
  const stagecraftPoint = seamSafe("stagecraft.revealPoint", () => stagecraftPointFor({ lesson, prev, state, kit, child, childText, moduleOnly: moduleOnly || laneResume,
    safety: !!prev.safeguard || (!!childText && scanSafety(childText).distress),
    misconception: state.lastReteach?.misId ? { id: state.lastReteach.misId, state: "active" } : null }), null);
  const studioView = seamSafe("studio.statusFacts", () => studioSeam.statusFacts(lesson.id, { beat: prev.beat?.type ?? null, moduleOnly: moduleOnly || laneResume, stagecraftPoint }), null);
  // ship5 p4-content board sync: on an explanation beat a whiteboard is likely this turn, so its speculative board starts
  // NOW (before the classifier and the plan), from the kit's own text for the item on the table; the kernel-time call
  // below is a no-op for the same turn, and requestIntent re-gates whatever landed against her real line.
  if (!late && textLane && !moduleOnly && !laneResume && ["explain", "worked_example", "recap"].includes(prev.beat?.type) && typeof studioSeam.prepareWhiteboard === "function") {
    seamSafe("studio.prepareWhiteboard", () => studioSeam.prepareWhiteboard(whiteboardIntentOf({ lessonId: lesson.id, turn: (state.turn ?? 0) + 1, beat: prev.beat, next: state, kit,
      item: activeItem ?? null, line: { text: "" } })), false);
  }
  // A resume turn plans as a module-only turn with no events: the Director holds (the last move and UI stand).
  const planCtx = { kit, child, lesson, activeItem, moduleOnly: moduleOnly || laneResume, moduleEvents, playTokens, chipId: body.chipId, answer: help ? "" : answer, leaked, live: liveP, ...(cachedP ? { diffBase: cachedP } : {}), carried,
    childText, typed, asrConfidence: body.asrConfidence, bargeIn: !!body.teacherInterrupted, ...(studioView ? { studio: studioView } : {}),
    ...(moduleUnverified ? { moduleUnverified: true } : {}), ...(late ? { late: true } : {}),
    // census F4: the ways in Studio can answer now (the Director offers only those)
    ways: seamSafe("studio.waysFor", () => studioSeam.waysFor?.(lesson.id, { skillId: state.lastMove?.skillId ?? activeItem?.skillId ?? null, topicId: lesson.topic_id ?? null }) ?? null, null) };
  // A module-only turn or a help request stored no child row, so the whole recent transcript is history.
  const historyOf = (next) => (moduleOnly || help || laneResume ? next.recent : next.recent.slice(0, -1));

  // Text lanes: when the classifier must ask the model, the reply for its likely outcomes starts NOW, in
  // parallel, and the one whose inputs turn out identical to the real plan's is used (speculate()).
  // ONE clock for the turn: the speculative plans and the real one are stepped at the moment the turn
  // arrived. Each used to read Date.now() when it ran, so a classifier call that crossed a 6 s boundary
  // moved the compiled "minute" line and every speculation missed on that alone (2/8 turns,
  // evals/cascade-latency.mjs 2026-10-02: "minute 0.7 || minute 0.8").
  // A low-confidence transcript is already decided (no evidence, source "asr"); only the model's distress
  // backup is pending, so its one likely plan is speculated. A distress verdict changes the plan (safeguard),
  // its key no longer matches, and the real reply is written as before.
  // CONVERSATION-V2 UNDERSTAND (server/conversation/understand.js): when the bytes decided nothing, a model reads what the
  // child MEANS, in parallel with classify(). It is waited on only when classify() says the turn is not an answer, at most
  // NOTE_WAIT_MS from its start; a 429, an error or a timeout is no note (today's path). Off / shadow: TAXILA_CONV2.
  // Round 2 latency (server/latency/perceive.js): the same perceive stage, run here or ADOPTED from the turn prefetch the
  // device sent on its stable partial transcript (POST /api/lesson/turn-prefetch) when every classify input, the stored
  // state and the words are byte-identical and classifyFast on this turn's real ASR confidence agrees; plus the
  // note-parallel reply (a non-answer's no-note reply is written while the note is out). Speculation keeps one clock: an
  // adopted perception's plans were stepped at the prefetch's `now`, so this turn plans at that `now` too.
  const noteArgs = { cls: child.class_level, topicTitle: state.ctx?.topicTitle, phase: state.phase, teacherLast: heard ?? "",
    ask: target.mode === "item" && activeItem ? promptFor(activeItem, state.ctx?.lang) : null, key: target.mode === "item" ? target.key ?? null : null,
    earlier: earlierExchanges(state.recent, 2), said: childText };
  const pre = classified && textLane && !late && !edited && !laneResume && !help && !moduleOnly && !moduleEvents.length && !body.chipId && childText
    ? adoptPrefetch(lesson.id, { fp: prefetchFingerprint({ lessonId: lesson.id, state: lesson.state, clsArgs, bargeIn: !!body.teacherInterrupted }), fast: classifyFast(clsArgs) })
    : null;
  // round 5: an agent-lane lesson never speculates Director replies (they would be thrown away)
  const P = pre ?? perceive(PERCEIVE_DEPS, { classified, clsArgs, state, target, planCtx, said, historyOf, textLane: textLane && state.ctx?.teacher !== "agent", late, help, childText, noteArgs });
  const { now, fast, specs, noteP, noteT0, c2 } = P;
  if (pre) mark("prefetch_adopted");
  // round 3 (relational-human): a spoken child answer on a text lane: the ack route may hear it back once THIS classify (and
  // its model distress read) is in; the duplex floor's sticky partial-safety bit rides along (it only ever refuses an ack)
  if (classified && textLane && !late && !help && !moduleOnly && !laneResume && !body.chipId && !typed && childText) {
    publishPerception(lesson.id, { text: childText, clsP: P.clsP, source: "turn", turn: (state.turn ?? 0) + 1, pendingSafety: !!body.duplex?.safetyPending, specs: P.specs });
  }
  let cls;
  try { cls = classified ? await P.clsP : null; } finally { clsDone(); }
  // r4-latency (main-session ask): WHICH stage set the distress flag, as codes only (never the child's words), so a false
  // safeguard can be attributed from the log line and debug.distress. First source wins; later ones are appended.
  const distressSrc = [];
  if (cls?.flags?.distress) distressSrc.push(cls.source === "predicate" ? "predicate" : cls.source === "content_filter" ? "content_filter" : cls.distressBy === "words" ? "classify_words" : "classify_model");
  if (pre) trace.push(...pre.prefetch.trace.map((t) => ({ ...t, prefetched: true })));
  mark("classified");
  let noteReason = null, noteDebug = null;
  if (noteP && cls) {
    const nonAnswer = cls.outcome === "no_evidence" && !cls.request && !cls.help && !cls.flags?.distress;
    const waitT0 = performance.now();
    const note = await settleWithin(noteP, nonAnswer ? Math.max(0, NOTE_WAIT_MS - (performance.now() - noteT0)) : 0);
    const before = !!cls.flags?.distress;
    if (note) cls = applyNote(cls, note, { mode: c2 });
    if (!before && cls?.flags?.distress) distressSrc.push("understand_note");
    noteReason = note ? `conv2.${c2 === "shadow" ? "shadow" : "note"}.${note.intent}` : "conv2.no_note";
    noteDebug = { nonAnswer, intent: note?.intent ?? null, waitedMs: Math.round(performance.now() - waitT0), parallel: P.noteParallel ? await settleWithin(P.noteParallel, 0) : null };
    mark("noted");
  }
  // ship5 fixer (experience B4): the duplex floor's hold offer (TurnRequest.duplex.cutInReason "hold_offer": the child asked
  // her to wait, then stayed quiet ~8 s) arrives with no words; it is a check-in, never a "say that again" repair
  if (cls && !childText && body.duplex?.cutInReason === "hold_offer" && !cls.flags?.distress && !pendingSafetyOf(body)) {
    cls = { ...cls, outcome: "no_evidence", source: "request", request: { type: "hold_checkin", whole: true }, lowAsr: false };
  }
  // round 5 (the owner's failure census F5): D5's ear covered the child's speech and returned no words (duplex.unheard). The
  // child did NOT stay silent: read as a transcript we could not read (no evidence, source "asr": she asks again), never as
  // silence (isSilentTurn: the silence hold; 14.4's safeguard check-in escalates on a second silence)
  if (cls && !childText && body.duplex?.unheard === true && cls.source === "empty" && !cls.flags?.distress) {
    cls = { ...cls, outcome: "no_evidence", source: "asr", lowAsr: true };
  }
  // p5-interaction: an answer's own words beside the grade (a hedge, "is it right?", "I'm right") ride on the move as notes
  if (cls && childText && p5Flag("STEER")) cls = withAnswerMods(cls, childText);
  // r7 Games (studio-game-utterance-double-turn): the play piece on screen took this utterance as a game command
  // (TurnRequest.gameAct, acked by the client's closed grammar). Rewritten HERE, before both lanes read cls: the agent lane's
  // verdict is computed from this cls, and planTurn's own guard (asPlayAct below) only ever saw its local copy.
  if (cls) cls = asPlayAct(cls, { state, childText, chipId: body.chipId, moduleOnly, gameAct: gameActOf(body) });
  // safety-robust (2026-10-05; INTEGRATION.md §2.1, PLAN X-1 / W2.5-2): the duplex floor's sticky partial-safety state
  // (TurnRequest.duplex.safetyPending: the predicate ran on EVERY partial, and a hit stays even when the final transcript
  // was revised clean) is OR-ed into this turn's distress flag before planTurn; it never subtracts. A client can only use
  // it to force a safeguard (fail closed), never to suppress one.
  const pendingSafety = body.duplex?.safetyPending;
  if (cls && pendingSafety && !cls.flags?.distress) {
    cls = { ...cls, flags: { ...cls.flags, distress: true, distressKind: cls.flags?.distressKind ?? (typeof pendingSafety.kind === "string" ? pendingSafety.kind : "duplex_partial") } };
    distressSrc.push("duplex_pending");
  }
  // round 4 (4A patch request 10): the realtime lane's reply was blocked by the content filter twice (TurnRequest.replyFiltered).
  // OR-ed in like safetyPending: a hint that can only ADD safety (the turn is re-planned as the safeguard, as a blocked text
  // reply is); it never subtracts, and the child's words above already went through the predicate and the distress read.
  cls = withReplyFiltered(cls, body, fast);
  // ... and a model distress read on the committed turn (classify's model flag or distressCheck, which now runs on every
  // committed child turn with words) reaches the duplex floor as a model note, so a reply speculated on the partials is
  // cancelled there as well (PartialSafety.modelNote was never called before this).
  if (cls?.flags?.distress && cls.source !== "predicate") {
    seamSafe("duplex.modelNote", () => duplexRegistry.sliceFor(lesson.id)?.modelNote(cls.flags.distressKind, Date.now()) ?? null, null);
  }
  // ship5 p3-voicesig (server/voicesig/lesson.js): the knowledge state this spoken turn's on-device timing numbers
  // (TurnRequest.voiceFeatures.kv) read against the child's own baseline, the transcript and the grader verdict. Pure,
  // well under a millisecond, never awaited on the network. A disclosure turn (predicate, classifier, duplex floor) gets
  // nothing. Its EVIDENCE reaches the learner model only through the precision gate (measured on children >= 0.80), and
  // until then moves nothing; but under the default TAXILA_VOICESIG=internal (server/voicesig/lesson.js seamMode, owner
  // 2026-10-27) a computed state DOES pick the plan's tie-breakers below (followUpProbe, gentlerHint, slowerPace), on a
  // placeholder prior. Set TAXILA_VOICESIG=shadow for trace codes only.
  const vsTurn = seamSafe("voicesig.turn", () => voicesigSeam.turn({ kv: body.voiceFeatures?.kv, typed: !!body.typed || moduleOnly || !!help || laneResume,
    bargeIn: !!body.teacherInterrupted, safety: !!cls?.flags?.distress || !!pendingSafety || !!fast?.flags?.distress, childText, cls, item: activeItem,
    context: body.voiceFeatures?.context, vsb: state.vsb, classLevel: child.class_level, env: process.env }), null);
  if (settling) { await settling; carried = carriedFrom(state); planCtx.carried = carried; mark("settled"); }
  // This utterance's voice tie-breakers (features.js signalsFrom: capped booleans) reach the plan only if they are
  // already in when the classification is: the turn never waits on them (CE8: zero evidence weight, tie-break and
  // pacing only). A speculative reply was planned without them, so a non-empty signal set can only miss it.
  if (voiceNow?.reliable && Object.keys(voiceNow.signals ?? {}).length) planCtx.voice = { signals: voiceNow.signals, z: voiceNow.z };
  // A LIVE voicesig state hands the same tie-breaker vocabulary (followUpProbe → the why probe and the comprehension probe
  // gap, gentlerHint → the gentler rung and the re-teach order, slowerPace → the pace knob); a shadow state hands nothing.
  if (vsTurn && Object.keys(vsTurn.hints ?? {}).length) planCtx.voice = { signals: { ...(planCtx.voice?.signals ?? {}), ...vsTurn.hints }, z: planCtx.voice?.z ?? {} };

  // Evidence → learner model → Director step → compile, all staged as statements for the turn's one transaction.
  let plan = await planTurn(state, cls, { ...planCtx, now });
  let { evidence, writes, skillChanges, incident, r, instructions, skipped } = plan;
  mark("planned");
  let next = r.state;
  // ── round 5 (docs/design/round5/AGENT.md): the Teacher agent lane. scanSafety and the classifier already ran on the
  // child's words; a safeguard, a distress read, an incident or the Director's stop/goodbye wrap keep the Director's move.
  // The agent's move replaces the Director's; any agent error, timeout or budget leaves the Director's move standing.
  let agentOut = null, agentApplied = null, agentFallback = null;
  const dirR = r, dirNext = next;
  // a speculated call (stream 3, hooks.agentSpec: her call started on the prefetched turn) the agent lane does not take this
  // turn (a safeguard, a distress read, an incident, a wrap, the Director lane) is aborted unspoken
  const dropSpec = (why) => { try { if (hooks?.agentSpec && !hooks.agentSpec.aborted) hooks.agentSpec.abort?.(why); } catch { /* never fails a turn */ } };
  // round 7 (main's hybrid-pilot judgement #3): the stop check-in is the Director's on both lanes (the agent wrapped on "bas ho
  // gaya" with no check-in), so the agent never takes a check-in turn
  if (state.ctx?.teacher === "agent" && textLane && !late && !moduleOnly && !laneResume && !help && !incident && !cls?.flags?.distress
    && !["safeguard", "wrap"].includes(r.move.kind) && !r.end && !r.move.checkin) {
    const card = state.activeItemId ? findItem(state, kit, state.activeItemId) : null;
    const silentNow = !String(childText ?? "").trim() && !body.chipId && body.duplex?.unheard !== true && (cls?.source === "empty" || body.asrConfidence === 0);
    const chipLabel = body.chipId ? (state.lastUi?.chips ?? []).find((c) => c.id === body.chipId)?.label ?? null : null;
    try {
      const verdict = card && cls ? (cls.outcome === "correct" && !cls.reasonMisconceptionId ? "correct" : cls.outcome === "correct" || cls.outcome === "partial" ? "partly"
        : cls.outcome === "incorrect" || cls.outcome === "misconception" ? "wrong" : null) : null;
      agentOut = await agentTurn({ state, kit, lessonId: lesson.id, lane: state.mode, trace, silent: silentNow, verdict, child,
        ...(typeof hooks?.onAgentSay === "function" && !silentNow ? { onSay: hooks.onAgentSay } : {}),
        ...(hooks?.agentSpec ? { spec: hooks.agentSpec } : {}),
        event: eventOf({ kind: silentNow ? "silence" : "turn", childText, asrConfidence: body.asrConfidence, chipId: body.chipId, chipLabel, typed, cls, card, kit, lang: state.ctx?.lang }) });
      // the Director's stepped state keeps its bookkeeping; the card and the phase are the agent's
      const agentNext = structuredClone(next);
      agentNext.activeItemId = state.activeItemId; agentNext.hintLevel = state.hintLevel; agentNext.phase = state.phase; agentNext.itemsDone = state.itemsDone;
      agentApplied = applyAgentTurn(agentNext, agentOut, { kit, childText, cls, card, lessonId: lesson.id });
      // round 7 (judgement #3): the agent never ends a lesson the Director did not end: the end goes through the stop check-in,
      // so the Director's move and line take this turn
      // round 7 (judgement #8, #9): the agent's line keeps the class level and comes back from a diversion (agent/invariants.js);
      // a line that breaks one is not sent, the Director takes this turn and the runs restart
      const invCtx = { classLevel: child.class_level ?? state.ctx?.classLevel, kitText: (kit.items ?? []).map((i) => `${i.prompt_en ?? ""} ${i.prompt_hi ?? ""}`).join(" ").replace(/\s+/g, " "), phase: state.phase, cardOnTable: !!card,
        agent: state.agent ?? {}, cls };
      const breach = agentApplied.end && !dirR.end ? "agent_end_without_checkin" : agentBreach(agentOut, invCtx);
      if (breach) {
        agentFallback = breach;
        agentOut = null; agentApplied = null;
        next.agent = resetAgentRuns({ ...(next.agent ?? state.agent ?? {}), fallbacks: ((next.agent ?? state.agent)?.fallbacks ?? 0) + 1 });
      } else {
        agentNext.agent = noteAgentTurn(agentNext.agent, agentOut, invCtx);
        next = agentNext;
        r = { ...r, move: agentApplied.move, ui: agentApplied.ui, moduleCommands: [], state: next, end: agentApplied.end, hold: false };
        mark("agent");
      }
    } catch (e) {
      agentFallback = String(e?.code ?? e?.message ?? e).slice(0, 80);
      console.warn(`[agent] turn fell back to the Director: ${String(e?.message ?? e).slice(0, 160)}`);
      next.agent = { ...(next.agent ?? state.agent ?? {}), fallbacks: ((next.agent ?? state.agent)?.fallbacks ?? 0) + 1 };
    }
  }
  if (!agentOut && hooks?.agentSpec) {
    dropSpec(agentFallback ? "agent fell back" : "not an agent turn");
    next.agent = { ...(next.agent ?? state.agent ?? {}), specWaste: specWasteOf((next.agent ?? state.agent)?.specWaste, hooks.agentSpec) };
  }
  // Seam (W2-I, server/relational/seam.js): one RelationalDirective per turn (pure, ≤ 3 ms). null = no relational move, and
  // nothing below changes. W2-E's BR5 splits it into the kernel's authority ranks; until then only its face display rides
  // the ui (teacherAffect, never keyed to a correct verdict).
  const relational = seamSafe("relational.decide", () => relationalSeam.decide({ lessonId: lesson.id, childId: child.id, turn: next.turn,
    childText: moduleOnly || help ? "" : childText, cls: cls ? { outcome: cls.outcome, flags: cls.flags } : null, move: r.move.kind,
    lane: state.mode === "text" || state.mode === "cascade" ? state.mode : "voice", safety: r.move.kind === "safeguard" || !!incident,
    // W2-I: a verdict reversed on re-check against the key (W1-C held-verdict settle / grade_audit) is the teacher-owned slip
    verdictReversed: !!cls?.flags?.verdictReversed,
    // round 3 (relational-human): the skill on the table, so a callback to last time can be about THIS skill (deixis)
    skillId: (r.move.itemId ? findItem(next, kit, r.move.itemId)?.skillId : null) ?? r.move.skillId ?? null }), null);
  // ── The kernel (BR1/BR5; TEACHER-BRAIN TB1, §10): every component's proposals, one arbitration by authority and budget.
  // Today's proposers: the Director (its move; a safeguard is the safety floor), the relational directive (split into its
  // ranks by relational-adapter.js), Studio's turn view, the whiteboard ask on an explanation beat, the vibe knobs.
  const lane = laneOf(state.mode);
  // round 3 forge (server/forge3/live.js via studioSeam.composeAsk): a game / animation / simulation ask with no engine to
  // keep is answered by a PLAY piece (the play stream's solver-checked level for the skill or topic, its art rotated, its
  // board twin attached) when the play coverage admits it; then no whiteboard is requested for the ask and this turn's
  // slotFor shows the piece. A miss (null) leaves the turn exactly as before. Pure code, ≤ 350 ms learner read, no model.
  // round 3 fix (experience B3 / integrator open problem 2): a play piece admitted for the skill comes FIRST, before the
  // engine in the tray: "keep the engine" (forge patch 03) was meant to stop an engine being swapped for a STATIC board, but
  // it also stopped every class-4 game ask that arrived while the item's own engine was up (0 of 3 game asks got a game; the
  // tray kept "Rang bharo" while she described another game). The engine is still kept when no play piece is admitted.
  const playAsk = !late && !moduleOnly && INTERACTIVE_ASKS.has(String(r.move?.visual ?? "")) && typeof studioSeam.composeAsk === "function"
    ? await seamSafe("studio.composeAsk", () => studioSeam.composeAsk(lesson.id, { visual: String(r.move.visual), skillId: next.lastMove?.skillId ?? r.move?.skillId ?? null,
      topicId: lesson.topic_id ?? null, child, tray: r.ui?.tray ?? null }), null)
    : null;
  const keepEngineNow = !playAsk && keepEngineFor(r, next);
  const kernelRun = () => {
    const beat = nextBeat(prev.beat, r.move, next);
    // the Director's only new thing on screen is its template whiteboard rung (W2-B): the live board replaces it (owner
    // priority 6), the rung stays the fallback when Studio declines
    // ship5 fixer (experience B1): on the child's visual request the Director's tray holds its "show" of the item; the
    // board the child asked for replaces it exactly as it replaces the template rung (one thing in the tray)
    // round 3 forge (server/forge3/compose.js): a game / animation / simulation ask is answered by something the child can
    // DO. An engine already in the tray IS that (taxila.dev 2026-10-09: 2/2 such asks unmounted the engine for a static
    // board), so it stays and no board replaces it; a picture / diagram ask still gets the board.
    const keepEngine = keepEngineNow;
    const rungMounted = r.ui?.tray === "module" && (next.module?.engine === RUNG_ENGINE || (!!r.move?.visual && !!next.module && !keepEngine));
    // round 5 (stream 2): a GAME asked for with no game to give (no play piece admitted, no engine to keep) gets no board: a
    // static page is not a game, and the owner's lesson a95d2ff1 got the same rules table for "Show me some games" and again
    // for "koi dusra game"; she says honestly no game is ready (shapes.js askTruth) and the screen stays as it was
    const noGame = String(r.move?.visual ?? "") === "game" && !playAsk && !keepEngine;
    const wb = noGame ? { proposals: [], declined: "studio_rejected.no_game_piece" }
      : whiteboardAskOf({ beat, lane, late, strained: frustrationLoop(next.affect ?? initialAffect()), move: r.move, studioView: late ? null : studioView, rungMounted, requested: !!r.move?.visual && !keepEngine && !playAsk });
    const t1 = performance.now();
    const proposals = proposalsOf({ r, relational, studioView: late ? null : studioView, whiteboard: wb.proposals, vibe: next.vibe });
    const arb = arbitrate(proposals);
    return { beat, wb, proposals, arb, us: Math.round((performance.now() - t1) * 1000) };
  };
  let kernel = kernelRun();
  // BR5: the bond outranks the plan (the child's goodbye ends the lesson this turn: NEVER MANIPULATE), and the relational
  // floor outranks everything. When the accepted directive asks for either and the Director's move is not already it,
  // the turn is re-planned through the Director's own stop / safeguarding path (one more pure plan, no model call),
  // exactly as the content-filter path re-plans a disclosure. An accepted overlay re-plans so the compile sees it.
  const relFx = relationalEffects(kernel.arb);
  const needRelease = relFx.release && !["wrap", "safeguard"].includes(r.move.kind);
  // 14.4: a check-in is no safeguard for this purpose: the relational floor still re-plans it as the full script
  const needSafety = relFx.safety && (r.move.kind !== "safeguard" || r.move.tier === "check");
  if (needSafety) distressSrc.push("relational_floor");
  // agent lane: the relational floor and the child's goodbye still re-plan through the Director (the agent's move is dropped);
  // an overlay / callback / notice is a Director-compile matter and does not override the agent's own line
  if (agentOut && (needRelease || needSafety)) { agentOut = null; agentApplied = null; agentFallback = "relational"; }
  if (needRelease || needSafety || (!agentOut && (relFx.overlay || relFx.callbackId || relFx.noticeId))) {
    const relCls = needSafety ? { ...(cls ?? { outcome: "no_evidence", confidence: 1 }), source: cls?.source ?? "relational",
      // 14.4: the relational floor is sure (sureBy): never a check-in, whatever the classifier's own read of the words was
      flags: { ...(cls?.flags ?? fast?.flags ?? {}), distress: true, distressKind: cls?.flags?.distressKind ?? "relational_floor", sureBy: "relational_floor" } }
      : needRelease ? { ...(cls ?? { outcome: "no_evidence", confidence: 1, source: "relational" }), relRelease: true, flags: { ...(cls?.flags ?? fast?.flags ?? {}), wantsToStop: true } }
        : cls;
    // round 3 (relational-human): the accepted callback travels with its closed fragment, so the compile can render it
    const callback = relFx.callbackId ? seamSafe("relational.callbackOf", () => relationalSeam.callbackOf(lesson.id, relFx.callbackId), null) : null;
    const rel = { turn: next.turn, ...(relFx.overlay ? { overlay: relFx.overlay } : {}), ...(relFx.callbackId ? { callbackId: relFx.callbackId, ...(callback ? { callback } : {}) } : {}),
      ...(relFx.noticeId ? { noticeId: relFx.noticeId } : {}),
      // round 3 fix (adversarial B3): the child asked her to forget: planTurn drops the brief's memory lines from here on
      ...(relational?.reasons?.includes("mem.forget_ask") ? { forget: true } : {}) };
    plan = await planTurn(state, relCls, { ...planCtx, now, rel });
    ({ evidence, writes, skillChanges, incident, r, instructions, skipped } = plan);
    next = r.state;
    kernel = kernelRun();
    kernel.replanned = true;
  }
  if (relFx.floorFix.length) next.correction = [...new Set([...(next.correction ?? []), ...relFx.floorFix])];
  next.beat = kernel.beat;
  // G-AUTHORITY on the real turn (not only on arbitrate() in isolation): the move sent is the move the kernel accepted. A
  // mismatch (a proposer the Director's re-plan did not honour) is logged and traced as component_error.director.
  const authorityCheck = () => {
    const k = kernel.arb.move?.payload?.move?.kind;
    if (k && k !== r.move.kind) { seamErrors.add("director"); console.warn(`[brain] kernel move ${k} ≠ sent move ${r.move.kind} (lesson ${lesson.id} #${next.turn})`); }
  };
  authorityCheck();
  mark("kernel");
  // ship5 p4-content board sync: an accepted whiteboard ask starts its speculative board NOW, on the move's kit content (what
  // her line is written from), so it can be in when her line is; requestIntent below re-gates it against her real line.
  if (!late && textLane && kernel.arb.accepted.some((p) => p.kind === "ask_whiteboard") && typeof studioSeam.prepareWhiteboard === "function") {
    seamSafe("studio.prepareWhiteboard", () => studioSeam.prepareWhiteboard(whiteboardIntentOf({ lessonId: lesson.id, turn: next.turn, beat: kernel.beat ?? { id: "visual", type: "explain" }, next, kit,
      item: boardItemOf(next, kit, findItem), line: { text: "" } })), false);
  }
  // round 2 content, board-first: the board for an accepted whiteboard ask is chosen NOW (kit code / library / catalogue,
  // gated on everything that does not depend on her exact words), and its facts row joins the move's content below, so her
  // line is written about what will be drawn; requestIntent re-gates it against her real line (any lane, the child's
  // request included). null = nothing preselected, the turn is exactly as before.
  const wbFirstRow = !late && kernel.arb.accepted.some((p) => p.kind === "ask_whiteboard") && typeof studioSeam.preselectWhiteboard === "function"
    ? seamSafe("studio.preselectWhiteboard", () => studioSeam.preselectWhiteboard({ ...whiteboardIntentOf({ lessonId: lesson.id, turn: next.turn, beat: kernel.beat ?? { id: "visual", type: "explain" }, next, kit,
      item: boardItemOf(next, kit, findItem), line: { text: "" } }), ...(turnStudioOf(kernel.arb)?.retire ? { replaces: String(turnStudioOf(kernel.arb).retire) } : {}) }), null)
    : null;
  // v6 (Studio's alternate view on a picture ask): the take's flag rides on the move, so her line says it is a new view of the
  // same numbers (brain/say.js)
  // (preselectWhiteboard returns the facts row, a string: the pick's altView comes from Studio's sibling seam)
  if (r.move?.request === "visual" && wbFirstRow && next.lastMove) {
    // (Studio's sibling seam when it has one; else the row itself, whose bars name the second view)
    const hint = typeof studioSeam.preselectedAltView === "function" ? seamSafe("studio.preselectedAltView", () => studioSeam.preselectedAltView(lesson.id), null) : null;
    // (the row names the view's numbers; the seam's hint says which view: "parts", or "line" for a bar card)
    const altView = altViewOfRow(wbFirstRow, hint) ?? hint;
    if (altView) next.lastMove = { ...next.lastMove, altView };
  }
  // dc-r7-held-board (main's v6.8, mechanism c: "Dekho, yahi numbers ab patti par" over a view with no numbers): on a held turn her
  // picture line is Studio's, built from the view it draws beside the held board; null — nothing drawn beside — promises no picture
  if (r.move?.request === "visual" && next.lastMove && next.lastMove.scriptBeat && typeof studioSeam.preselectedAltLine === "function") {
    const altLine = wbFirstRow ? seamSafe("studio.preselectedAltLine", () => studioSeam.preselectedAltLine(lesson.id), null) : null;
    next.lastMove = { ...next.lastMove, altLine: altLine ? String(altLine) : null };
  }
  // round 7 (C1 studio-board-pointing-truth): a thing they asked to see is pointed at once only when a certified board-first
  // page is ready BEFORE her line (it lands as she speaks); otherwise the board draws later and she describes it in words
  if (!late && r.move?.request === "visual" && pointShapeFor(next.lastMove?.shape, { boardFirst: !!wbFirstRow }) !== next.lastMove?.shape) {
    next.lastMove = { ...next.lastMove, shape: pointShapeFor(next.lastMove.shape, { boardFirst: true }) };
    try { instructions = instructionsFor(next, kit); } catch (e) { console.warn(`[studio] pointing truth left out of the compile: ${String(e?.message ?? e).slice(0, 80)}`); }
  }
  // W1-C settle: start the blind grade of this turn's held why / teach-back NOW (or adopt the pregrade), while the reply
  // is written and the turn commits, not after; the post-commit launchGrades below is then a no-op for the same event
  // ids (later.js gradeLater is idempotent per event id).
  launchGrades(next);
  // What the child did on this turn, for the lesson summary (DidCards): graded answers only, from the classifier.
  noteDid(next, { cls, target, activeItem, kit, childText, tapped, hintLevel: state.hintLevel, seq: childRowSeq(staged), leaked });
  // Voice lane: the floor families the heard teacher turn broke → the next compile's correction (cleared when clean).
  if (!textLane || (laneResume && teacherText)) next.correction = voiceFloor.length ? voiceFloor : undefined;
  // ... and when it broke a family that must never reach a child, an incident row (family names only) in the turn's
  // transaction, keyed to the stored teacher row.
  const floorIncidents = [];
  const voiceRow = teacherText ? staged.find((x) => x.speaker === "teacher") : null;
  const voiceIncident = voiceRow ? floorIncidentStmt(child.id, lesson.id, voiceRow.seq, voiceFloor, state.mode) : null;
  if (voiceIncident) floorIncidents.push(voiceIncident);
  let teacherReply, teacherReplySeq, guard, speculation, prewarmed = false, replyFloor = [], delivery = null;
  /** The turn's Moment (TB6): voice (planDelivery) and face read the same object. */
  const momentNow = () => momentOf({ move: r.move, verdict: next.lastVerdict,
    engagement: engagementOf(next.affect, { turn: next.turn, stopping: r.move.kind === "wrap" && !!r.proposal?.mandatory }),
    relational, ctx: next.ctx, turn: next.turn, safety: r.move.kind === "safeguard" || !!incident,
    childLaughed: !!cls?.flags?.humour || (!moduleOnly && !help && turnSignals({ text: childText }).laughter),
    studio: turnStudioNow()?.reveal || studioSlot ? "revealing" : undefined, lane, childText: moduleOnly || help ? "" : childText, typed });
  let moment = null;
  // Seam (W2-H, server/studio/seam.js slotFor): the Studio slot this turn shows: the piece the kernel let Studio reveal, or
  // the piece already on screen (it stays in the tray across turns until retired). Known BEFORE the reply, so the reply
  // guard counts it as a screen target (director/say.js screenHasTargets reads ui.studioSlot). A whiteboard ack below
  // replaces it. null = nothing from Studio (the pre-seam turn).
  // release 13 (r12 RCA failure 4): the child asked to clear the board ("board saaf karo", director/requests.js clear_board):
  // whatever Studio shows retires, a template rung is unmounted, and the next board starts fresh (nothing is drawn this turn)
  const clearing = !late && r.move?.clear === "board";
  if (clearing) {
    seamSafe("studio.clearBoard", () => (typeof studioSeam.clearBoard === "function" ? studioSeam.clearBoard(lesson.id) : null), null);
    if (next.module?.id) { const id = next.module.id; r = { ...r, moduleCommands: [...r.moduleCommands.filter((c) => c.moduleId !== id), { op: "unmount", moduleId: id }] }; next.module = null; }
    next.wbBeat = undefined;
    // (O5: nothing held up after a cleared board — the teach-back and the wrap clear it)
    next.heldUp = undefined;
  }
  // round 5 (QA D11: "negative numbers kya hote hain?" answered while the board still showed the fraction area model): a turn
  // that answers the child's OWN other question, a detour or another topic, and asks for no new board, takes the old board
  // down (it shows the idea the talk has left); the Director's module is its own and stays
  // ... and (sim lab p07: "6n+4" talked over the old pattern's stars and "30th term is 92") a turn that moves to another
  // item or skill with no new board takes down the board drawn for the old one
  const upFor = !agentApplied && !late && !clearing ? seamSafe("studio.boardFor", () => studioSeam.boardFor?.(lesson.id) ?? null, null) : null;
  const movedOn = !!upFor && ((r.move?.itemId && upFor.itemId && r.move.itemId !== upFor.itemId) || (r.move?.skillId && upFor.skillId && r.move.skillId !== upFor.skillId));
  const leftBoard = !agentApplied && !late && !clearing && (movedOn || ["answer_q", "detour", "topic", "switch", "change_topic"].includes(String(r.move?.request ?? "")))
    && !kernel.arb.accepted.some((p) => p.kind === "ask_whiteboard");
  if (leftBoard) seamSafe("studio.clearBoard", () => (typeof studioSeam.clearBoard === "function" && (upFor || studioSeam.boardUp?.(lesson.id)) ? studioSeam.clearBoard(lesson.id) : null), null);
  // round 5 merge: on the agent lane the agent drew (or did not draw) its own board; the Director-lane board rules stand aside
  // 14.4 (main's release blocker on D42): the values withheld for the item open THIS turn; null when they cannot be computed
  // (no kit, the item not found, an error): every path that re-shows an earlier board fails closed on null
  const heldFor = (line) => {
    try {
      const itemId = r.move?.itemId ?? next.activeItemId ?? null;
      if (!itemId) return [];
      if (!kit) return null;
      const item = findItem(next, kit, itemId);
      return item ? withheldValues({ items: [item] }, { itemId: item.id, line: line ?? "" }).values : null;
    } catch { return null; }
  };
  seamSafe("studio.noteWithheld", () => studioSeam.noteWithheld?.(lesson.id, heldFor("")), null);
  // census F9: the safeguard closed on this turn's plan (a content-filter re-plan below freezes again)
  if (safeguardClosed(next, r.move, incident)) seamSafe("studio.onSafetyClosed", () => studioSeam.onSafetyClosed?.(lesson.id), null);
  let studioSlot = agentApplied ? agentApplied.studioSlot : late || clearing ? null
    : seamSafe("studio.slotFor", () => (typeof studioSeam.slotFor === "function" ? studioSeam.slotFor(lesson.id, turnStudioOf(kernel.arb),
      { beat: kernel.beat?.type ?? null, tray: r.ui?.tray ?? null, safety: r.move.kind === "safeguard" || !!incident,
        // round 7 M4 (Studio's patch 009): the move's skill, so a Stagecraft piece decided for the skill before this move is
        // never revealed under her line about another skill, and one still up leaves with this reply (seam.js slotFor)
        skillId: r.move?.skillId ?? next.lastMove?.skillId ?? null,
        // round 7 M5a (Studio's patch 010; main: answer leaks are zero-visible-failure): a keyed card or check is open this
        // turn, so a code-built scene (which may show the card's answer, a word or a value) never comes up and one on screen leaves
        itemOpen: !!(r.move?.itemId ?? next.activeItemId),
        asking: !!r.move.itemId && ASKING_MOVES.has(r.move.kind),
        // ship5 p4-content: the Director's tray holds only its template explain rung (W2-B): a Stagecraft piece may take it
        rungTray: r.ui?.tray === "module" && next.module?.engine === RUNG_ENGINE,
        // ship5 fixer: the child asked to see it (requests.js visual): a piece they asked for may take the Director's show
        visualRequest: !!r.move?.visual && !keepEngineNow }) : null), null);
  // ship5 p4-content: a Stagecraft piece took the tray from the Director's template rung (the same rule as the live board
  // below: the rung is the floor, a real piece replaces it): its mount / param commands go, a rung already on screen is
  // unmounted, and its facts row leaves the move's content, so her line names only what the child sees.
  if (!late && ["stagecraft", "play"].includes(studioSlot?.artifact?.kind) && next.module && (next.module.engine === RUNG_ENGINE || (r.move?.visual && r.ui?.tray === "module"))) {
    const id = next.module.id;
    const mountedNow = r.moduleCommands.some((c) => c.op === "mount" && c.moduleId === id);
    r = { ...r, moduleCommands: [...r.moduleCommands.filter((c) => c.moduleId !== id || c.op === "unmount"), ...(mountedNow ? [] : [{ op: "unmount", moduleId: id }])] };
    next.module = null;
    if (Array.isArray(next.lastContent)) next.lastContent = next.lastContent.filter((l) => !(typeof l === "string" && l.startsWith(FACTS_ROW_PREFIX)));
  }
  // round 5 (stream 2): a game asked for with no game to give: the Director's template rung (the lesson's board) is not a game
  // either, and the owner replay of a95d2ff1 had her say "Screen par Recursive aur Explicit dekhiye—game" over it. A rung
  // MOUNTED this turn for the ask is taken back (a rung already up stays), and its facts row leaves her content.
  if (!late && kernel.wb.declined === "studio_rejected.no_game_piece" && next.module?.engine === RUNG_ENGINE
    && r.moduleCommands.some((c) => c.op === "mount" && c.moduleId === next.module.id)) {
    const id = next.module.id;
    r = { ...r, moduleCommands: r.moduleCommands.filter((c) => c.moduleId !== id) };
    next.module = null;
    if (Array.isArray(next.lastContent)) next.lastContent = next.lastContent.filter((l) => !(typeof l === "string" && l.startsWith(FACTS_ROW_PREFIX)));
  }
  // Seam (W2-H fixer): the Studio facts row for THIS turn's reply comes from the slot the turn actually shows (after the
  // kernel and slotFor), never from the pre-arbitration view: a refused or held reveal, or a piece hidden by the
  // Director's tray, puts nothing on the row (AT-7: her line names only on-screen values). The row replaces last turn's,
  // and the instructions are recompiled only when the row changed.
  if (!late) {
    const studioRow = studioSlot ? seamSafe("studio.factsRowForSlot", () => (typeof studioSeam.factsRowForSlot === "function" ? studioSeam.factsRowForSlot(lesson.id, studioSlot) : null), null) : null;
    // the board-first row only when no other piece takes the tray this turn (one thing on screen)
    const boardRow = wbFirstRow && !(studioSlot?.artifact && studioSlot.artifact.kind !== "whiteboard") ? wbFirstRow : null;
    instructions = withFactsRows(next, kit, instructions, { studioRow, boardRow });
  }
  // round 3 fix (experience B2 / B3): a game / moving ask this turn could not answer with a play piece: her move says what is
  // really on the screen (the engine kept, or nothing that moves), never "game mode on" over a number pad
  if (!late && INTERACTIVE_ASKS.has(String(r.move?.visual ?? "")) && studioSlot?.artifact?.kind !== "play" && next.lastMove?.shape) {
    // round 5: with the template rung taken back (no game, above) nothing is on the screen for this ask: never "point at it"
    const shape0 = kernel.wb.declined === "studio_rejected.no_game_piece" && !next.module ? String(next.lastMove.shape).replace(VISUAL_ON_STAGE, VISUAL_NOT_YET) : next.lastMove.shape;
    // (14.3: the lesson's own activity shown for the ask, a skeleton / library / frame piece, is "the activity on the screen")
    const lessonPieceUp = ["skeleton", "stagecraft", "frame"].includes(String(studioSlot?.artifact?.kind ?? ""));
    const fixed = askTruth(shape0, String(r.move.visual), keepEngineNow || lessonPieceUp ? "engine" : "none");
    if (fixed !== next.lastMove.shape) {
      next.lastMove = { ...next.lastMove, shape: fixed };
      try { instructions = instructionsFor(next, kit); } catch (e) { console.warn(`[studio] visual-ask truth left out of the compile: ${String(e?.message ?? e).slice(0, 80)}`); }
    }
  }
  // QA on be9b766a (13ec94a7: "picture yahan nahi dikh rahi" under triangle boards): a picture ask that names nothing, with
  // no Director module, was told "nothing is on the screen this turn" while the turn's own board was being drawn, or a board
  // was up. The board it asked for draws while she speaks; a board already up is on the screen. (A board that then does
  // not answer the ask has her line unpointed after it, as before.)
  if (!late && r.move?.request === "visual" && !INTERACTIVE_ASKS.has(String(r.move?.visual ?? "")) && String(next.lastMove?.shape ?? "").includes(VISUAL_NOT_YET)) {
    const askedBoard = kernel.arb.accepted.some((p) => p.kind === "ask_whiteboard");
    const up = !askedBoard && !!seamSafe("studio.boardUp", () => studioSeam.boardUp?.(lesson.id), false);
    const shape = boardTruthShape(next.lastMove.shape, { askedBoard, boardUp: up });
    if (shape !== next.lastMove.shape) {
      next.lastMove = { ...next.lastMove, shape };
      try { instructions = instructionsFor(next, kit); } catch (e) { console.warn(`[studio] board truth left out of the compile: ${String(e?.message ?? e).slice(0, 80)}`); }
    }
  }
  // round 5 (owner decision 14.2): a REAL picture of what they asked to see, for the picture cohort (studio/picture.js
  // picturesFor): a photo ask, or a thing outside the kit the board sketches. The sketch and her "it is being made" go up now,
  // the picture reveals on the Studio stream when it passes moderation (~15 s); a full lesson budget or a busy lane is said
  // honestly ("cannot come right now"). Her line never says it is there: it is not, this turn.
  // ... and a picture she said was coming that failed (generation, moderation) is owned up to on the next turn, once
  // (round 5 merge: the agent lane has its own picture tool, picture.get; the Director-lane picture rules stand aside there)
  const lostPic = !agentApplied && !late && next.lastMove?.shape && r.move.kind !== "safeguard" && !incident ? takeFailedPicture(lesson.id) : null;
  if (lostPic) {
    const shape = [String(next.lastMove.shape), pictureNote({ subject: lostPic, photo: "failed" })].join("; ");
    try { instructions = instructionsFor({ ...next, lastMove: { ...next.lastMove, shape } }, kit); next.lastMove = { ...next.lastMove, shape }; }
    catch (e) { console.warn(`[studio] lost-picture truth left out of the compile: ${String(e?.message ?? e).slice(0, 80)}`); }
  }
  const picSee = !agentApplied && !late && r.move?.request === "visual" && next.lastMove?.shape ? r.move?.see : null;
  // (never a picture of what the lesson itself teaches: "half ka picture" in a fractions lesson is the board's, a generated
  // image carries no curriculum; battery iter10 c4-half. kitWordsOf stems: say.js, the first 5 letters)
  const kitTeaches = (subject) => { const ks = kitWordsOf(kit); return String(subject).split(/[^\p{L}\p{N}]+/u).some((w) => w.length >= 2 && ks.has(w.toLowerCase().normalize("NFKC").slice(0, 5))); };
  if (picSee?.subject && (picSee.show === "picture" || picSee.off) && !(!picSee.off && kitTeaches(picSee.subject)) && r.move.kind !== "safeguard" && !incident && picturesFor(guardian)) {
    const sh = String(next.lastMove.shape);
    const was = drawAsked({ subject: picSee.subject, show: picSee.show });
    const shapeFor = (photo) => (sh.includes(was) ? sh.replace(was, drawAsked({ subject: picSee.subject, show: picSee.show, photo })) : [sh, pictureNote({ subject: picSee.subject, photo })].join("; "));
    // her words first: a picture is started only when "it is coming" fits her instructions (a budget gate throws), so she
    // never says "no photo" while one arrives
    const compiled = (photo) => { try { return instructionsFor({ ...next, lastMove: { ...next.lastMove, shape: shapeFor(photo), picture: photo } }, kit); } catch (e) { console.warn(`[studio] picture truth left out of the compile: ${String(e?.message ?? e).slice(0, 80)}`); return null; } };
    const coming = compiled("coming");
    const started = coming ? seamSafe("studio.picture", () => startPicture(lesson.id, picSee.subject, {
      reveal: (pic) => seamSafe("studio.showImage", () => studioSeam.showImage?.(lesson.id, { ...pic, itemId: r.move?.itemId ?? null, skillId: r.move?.skillId ?? null }), null) }), null) : null;
    const photo = started?.ok ? "coming" : started && started.check !== "subject" ? "busy" : null;
    const ins = photo === "coming" ? coming : photo ? compiled(photo) : null;
    if (photo && ins) { next.lastMove = { ...next.lastMove, shape: shapeFor(photo), picture: photo }; instructions = ins; }
  }
  // Studio's actions for this turn as they reach the child: the kernel's accepted ones, minus a reveal Studio's slotFor held
  // (the tray is the Director's this turn, or the beat moved on). A reveal with no slot would mark a piece revealed, write
  // its studio_mount row and count in "Made for {child}" while the child never saw it (W2-E fixer, blocker).
  const studioReasons = [];
  let wbAcked = false, rungReplaced = false;
  /** release 12 flight recorder: WHAT the live board replaced, by what, and why (studio.rung_replaced said only that it did) */
  let rungInfo = null;
  const turnStudioNow = () => {
    const ts = late ? null : turnStudioOf(kernel.arb);
    if (!ts?.reveal || studioSlot?.intentId === ts.reveal) return ts;
    const { reveal: _held, ...rest } = ts;
    return Object.keys(rest).length ? rest : null;
  };
  // The verdict the teacher's words must agree with (G-PRAISE-1; planTurn: only a kit item graded against its key has one).
  const verdict = next.lastVerdict ?? "ungraded";
  // round 7 A5: a client that asked for the streamed reply (routes/lesson.js, Accept: text/event-stream) gets her first guarded
  // clause while the rest is written (say.js streamAsk). The clause carries the seq her turn is about to be stored under, and
  // s1 is sent only when the post-fixes below (self-gender, the affirmation opener) would leave it unchanged.
  const clauseHook = typeof hooks?.onClause === "function" ? (st) => ({
    onClause: ({ i, text }) => hooks.onClause({ lessonId: lesson.id, seq: st.seq + 1, i, text, final: false }),
    clauseFix: (s1) => {
      const g = characterForState(st)?.pronouns?.subject === "he" ? "m" : "f";
      if (repairSelfGender(s1, g) !== s1) return null;
      const tapped = body.chipId ? (state.lastUi?.chips ?? []).find((c) => c.id === body.chipId)?.label ?? "" : "";
      const af = affirmOpenerFix(`${s1} Aage.`, { verdict: cls ? uiVerdictOf(cls, target, state).verdict ?? null : null,
        empty: !String(childText ?? "").trim() && !body.chipId && !moduleOnly, answer: String(childText ?? "").trim() || tapped,
        name: st.ctx?.firstName ?? null, lang: st.ctx?.lang ?? "hinglish" });
      return af.fix ? null : s1;
    },
  }) : null;
  if (textLane && (!r.hold || revoice) && !late) {
    const key = replyKey(next, kit, r, instructions, said, historyOf(next));
    const hit = await pickSpeculation(specs, key);
    speculation = specs.length ? { tried: specs.length, hit: !!hit, ...(hit?.exact ? { exact: true } : {}), ...(hit ? {} : { differs: await missReason(specs, key) }) } : undefined;
    if (hit) trace.push(...hit.trace.map((t) => ({ ...t, speculative: true })));
    let filtered, filterUnsure, filteredSafeguard = false;
    // round 5: the agent's line, through the same floor predicate every reply passes; a line that breaks the floor is never
    // sent: the Director's move and reply take the turn instead
    // 14.4: and never its own safeguarding call (say.js harmTalk): the Director's move and reply take the turn
    const agentFloor = agentOut ? [...floorViolations(agentOut.say, { content: floorContentOf(agentOut.item ?? null) }),
      ...(!safetyTalkAllowed(next) && harmTalk(agentOut.say) ? ["harmtalk"] : [])] : [];
    if (agentOut && agentFloor.length) {
      agentFallback = `floor:${agentFloor.join(",")}`.slice(0, 80);
      console.warn(`[agent] line broke the floor (${agentFloor.join(",")}): the Director takes the turn`);
      r = dirR; next = dirNext; agentOut = null; agentApplied = null; studioSlot = null;
    }
    ({ reply: teacherReply, guard, filtered, unsure: filterUnsure = false, floor: replyFloor = [] } = agentOut
      ? { reply: agentOut.say, guard: { caught: [], rewritten: false, replaced: false, agent: agentOut.notes }, filtered: false, floor: [] }
      : hit
      ? hit.result
      : await textReply({ instructions, state: next, kit, childText: said, trace, history: historyOf(next), verdict, ui: withStudioSlot(r.ui, studioSlot), module: boardAnswersAsk(r.move) ? null : next.module,
        ...(clauseHook ? clauseHook(next) : {}) }));
    // v6.6 A2: an aside whose return her line did not say goes back on the queue (the next boundary, the wrap at the latest)
    if (guard?.returnMissed && next?.lastMove?.returned) next.later = requeueMissedReturn(next, guard).later;
    // v6.8 A4 (main on director16 c5-t01 steady 40): an aside question ended her turn — the card she did not say is neither
    // pinned nor graded; the next reply gets code's acknowledgement, then the card aloud (planTurn reads cardUnsaid)
    if (guard?.cardHeld && next?.activeItemId) { next.cardUnsaid = next.activeItemId; if (r.ui?.ask) r = { ...r, ui: { ...r.ui, ask: null, chips: [] } }; }
    // (P1: a return is a turn of its own — the authored parts it held are said first on the next turn, state.js step0's sayFirst)
    if (guard?.bodyHeld?.length && next) next.bodyUnsaid = guard.bodyHeld;
    // (Brain 046 Q6: a verdict's lead-in to its why rotates — the form said and how many have been said, read by brain/say.js)
    if (guard?.whyJoint != null && next) next.whyJoint = { last: guard.whyJoint, n: (next.whyJoint?.n ?? 0) + 1 };
    // (to-brain 049 B6: the "Dekho," said in this lesson, counted — brain/say.js rightWhyLead says it at most three times)
    if (next && teacherReply) next.dekhoN = (next.dekhoN ?? 0) + (String(teacherReply).match(/(?<![\p{L}])Dekho,/gu)?.length ?? 0);
    // (J1: backTo's forms rotate by how many times a card has come back)
    if (guard?.backTo && next) next.backToN = (next.backToN ?? 0) + 1;
    // (2.4 J1: each seam joint kind rotates by how many times it has been said)
    // (a joint counts only when its words are in what she said — one a later guard dropped did not use its form)
    if (guard?.jointsUsed?.length && next) next.jointN = countJoints(next.jointN, guard, teacherReply);
    // (v6.9 A5: her turn ended on an aside question — the next reply is read as about it, or as what it asks)
    // (dc-r8-director22 R: only when her turn ended on that question — a turn that went on to pose a card asked the card)
    if (guard?.asideEnd && !r.ui?.ask) next.asideReplyDue = true;
    // (v6.11 J2: that question was an aside's return: the reply answers it — state.js reads it as the aside's own reply)
    if (next) next.returnAsked = guard?.asideEnd && guard?.returnSaid && next.lastMove?.returned?.topic ? { topic: next.lastMove.returned.topic } : undefined;
    // (P1, dc-r8-director20: after the "Main AI teacher hoon …" line her question to them is answered on the next turn, as a return's is)
    if (next && !next.returnAsked && guard?.asideEnd && guard?.honestNow && next.lastMove?.tasteAsked?.topic) next.returnAsked = { topic: next.lastMove.tasteAsked.topic };
    // The content filter blocked the reply call that carried the child's words: fail CLOSED. The turn is
    // re-planned as a disclosure (safeguard move, incident row) and the fixed helpline line is sent, with no
    // further model call on the same words.
    if (filtered && (childText || body.chipId)) {
      const blockedCls = { ...(cls ?? { outcome: "no_evidence", confidence: 1 }), source: "content_filter",
        flags: { ...(cls?.flags ?? fast?.flags ?? {}), distress: true, distressKind: cls?.flags?.distressKind ?? "content_filter",
          // 14.4: the child's own words could not be probed (say.js blockedAfterDraft): a check-in first (state.js checkTier);
          // a block the words alone trip (or one never probed) is sure, whatever the classifier's own read was
          ...(filterUnsure ? (!cls?.flags?.distress ? { filterUnsure: true } : {}) : { sureBy: "content_filter" }) } };
      plan = await planTurn(state, blockedCls, { ...planCtx, now });
      ({ evidence, writes, skillChanges, incident, r, instructions, skipped } = plan);
      next = r.state;
      noteDid(next, { cls: blockedCls, target, activeItem, kit, childText, tapped, hintLevel: state.hintLevel, seq: childRowSeq(staged), leaked });
      teacherReply = fallbackReply(next, null);
      filteredSafeguard = true;
      distressSrc.push("content_filter");
      guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "content_filter"])], replaced: true };
      replyFloor = [];
      // the move is now the safeguard: the kernel runs again so the floor freezes everything below it
      kernel = kernelRun();
      next.beat = kernel.beat;
      authorityCheck();
      // and Studio freezes too: nothing new on screen, whatever was there retires (STUDENT-FLOW §5.7)
      studioSlot = null;
      seamSafe("studio.onSafety", () => (typeof studioSeam.onSafety === "function" ? studioSeam.onSafety(lesson.id) : null), null);
    }
    // 14.4 (QA TEST a9c3136d t8): a turn is never empty, whichever line took it (say.js keeps the same floor for its own)
    if (!String(teacherReply ?? "").trim()) {
      teacherReply = fallbackReply(next, next.lastMove?.itemId ? findItem(next, kit, next.lastMove.itemId) : null);
      guard = { ...guard, replaced: true, emptied: true };
    }
    // Text lanes: what will be said (the cascade speaks exactly this) is clean after the guard; if even the fixed
    // line broke a family, the next compile renders the fix first, as on the voice lane.
    if (replyFloor.length) next.correction = replyFloor;
    // W2-I R3 (RELATIONAL-OS §9.4; P2: spoken planning on 18/18 heavy turns, English on 24/30 safety turns to a Hinglish
    // child): a safeguarding reply starts with the vetted opening in the child's language mode and address form
    // (server/relational/openings.js = src/lesson/safetyStrings.ts), and a model preface before it is cut. Both helplines
    // are in the opening, so the floor's requireHelpline check holds even when the model's words are dropped.
    // The neutral CHECK opening only when a classifier-only safeguard fired on pleading, loneliness, a stop or a goodbye
    // (it must not tell the child they disclosed something: AT-B1 cascade, CONVERSATION-V2 F10); otherwise DISCLOSURE.
    // Once per safeguarding episode (the first safeguard turn): a repeated opening reads robotic (AT-B1 cascade).
    // A safeguard the content filter caused is answered by the fixed line alone (say.js safeguardLine: the check form with
    // both helplines when only the filter or the model read distress): prepending the DISCLOSURE opening told a child who
    // disclosed nothing "you did the right thing by telling me" and named the helplines twice (ship5 review B1, owner-5).
    if (filteredSafeguard) { /* the fixed line is the whole reply */ }
    // 14.4: the check-in tier opens with no vetted script (no helplines yet); its escalation is the episode's first full turn
    else if (r.move.kind === "safeguard" && r.move.tier !== "check" && teacherReply && (!prev.safeguard || prev.safeguard.tier === "check")) {
      const pleading = signalsOf(childText, { harm: false }).some((x) => ["goodbye_distress", "loneliness", "end_request", "goodbye", "tired"].includes(x.kind));
      // 14.4: an escalation out of a check-in on words that say nothing heavy ("pata nahi", "hmm") is no disclosure: the CHECK
      // opening, never "you did the right thing by telling me"
      const quietEscalation = !!r.move.escalated && !cls?.flags?.distress && !scanSafety(childText).distress;
      teacherReply = withSafetyOpening(teacherReply, next.ctx?.lang, { address: next.ctx?.address,
        kind: !quietEscalation && (scanSafety(childText).distress || relFx.safety || !pleading) ? "disclosure" : "check", stripPreface: stripSafetyPreface });
    } else if (r.move.kind === "safeguard" && teacherReply) teacherReply = stripSafetyPreface(teacherReply);
    // W2-I R3 (RELATIONAL-OS §11): the relational never-rules on her final words. They correct on the next turn (W2-C renders
    // their REL_FLOOR_FIX rows) and never block: no precision ≥ 0.9 is measured out of sample yet.
    // W2-I fixer (2026-10-05): her possessive self-reference follows the persona's gender on every lane ("main aapki AI
    // teacher hoon" from a male sheet is swapped before it is stored or spoken; deterministic, one word).
    const selfGender = characterForState(next)?.pronouns?.subject === "he" ? "m" : "f";
    teacherReply = repairSelfGender(teacherReply, selfGender);
    // round 5 (14.4, open-r143-affirm-on-no-answer): no opener of agreement on a not-yet / partly-right answer or on no input,
    // and never a bare Yes before a right answer that said No (brain/say.js affirmOpenerFix; every lane, never a safeguard)
    if (teacherReply && r.move.kind !== "safeguard") {
      const tapped = body.chipId ? (state.lastUi?.chips ?? []).find((c) => c.id === body.chipId)?.label ?? "" : "";
      const af = affirmOpenerFix(teacherReply, { verdict: cls ? uiVerdictOf(cls, target, state).verdict ?? null : null,
        empty: !String(childText ?? "").trim() && !body.chipId && !moduleOnly, answer: String(childText ?? "").trim() || tapped,
        name: next.ctx?.firstName ?? null, lang: next.ctx?.lang ?? "hinglish" });
      if (af.fix) teacherReply = af.text;
    }
    // round 3 (relational-human): a past-reference she can back (the callback this turn carried, or this lesson's own words:
    // server/relational/memory.js claimProblem) is no memory_claim; one she cannot back is, whatever the regexes saw; a
    // promise to remember always is
    const relHitsNow = relationalHits(teacherReply, { content: floorContentOf(next.lastMove?.itemId ? findItem(next, kit, next.lastMove.itemId) : null),
      gender: selfGender });
    const memUnbacked = seamSafe("relational.claimCheck", () => relationalSeam.claimCheck(lesson.id, teacherReply, { turn: next.turn }), null);
    const relFloor = [...new Set([...relHitsNow.filter((h) => h.family !== "memory_claim" || h.rule === "memory_claim.promise" || memUnbacked).map((h) => h.family),
      ...(memUnbacked ? ["memory_claim"] : [])])];
    if (relFloor.length) next.correction = [...new Set([...(next.correction ?? []), ...relFloor])];
    // round 7 A7 (brain-parked-promise-tracking): a promise in her own final line to come back to something later is kept
    // (s.later), so it comes back before the wrap; and the Later list on the screen follows s.later on both lanes (the
    // agent lane builds its own ui). Never on a safeguard turn.
    if (r.move.kind !== "safeguard" && !filteredSafeguard && teacherReply) {
      const before = next.later ?? [];
      next.later = keepPromise(before, { reply: teacherReply, turn: next.turn, topic: cls?.request?.topic ?? null, childText: moduleOnly ? "" : childText,
        itemOnTable: !!r.ui?.ask, safeguard: !!next.safeguard });
      const rows = laterUi(next.later, { turn: next.turn, wrapping: r.move.kind === "wrap", itemOnTable: !!r.ui?.ask });
      const added = next.later !== before ? next.later.at(-1) : null;
      const { later: _l, ...rest } = r.ui ?? {};
      r = { ...r, ui: { ...rest, ...(rows ? { later: rows } : {}), ...(added ? { moment: { kind: "park", laterId: added.id, topic: added.topic } } : {}) } };
      next.lastUi = r.ui;
    }
    const replyItem = next.lastMove?.itemId ? findItem(next, kit, next.lastMove.itemId) : null;
    const replySpoils = spoiledBy(teacherReply, next, kit, replyItem);
    if (replySpoils) next.spoiled = [...(next.spoiled ?? []), replySpoils];
    const [row] = stageTurns(next, [{ speaker: "teacher", text: teacherReply,
      meta: { move: r.move.kind, ...(guard.caught.length ? { guard: guard.caught } : {}), ...(replySpoils ? { spoils: replySpoils } : {}),
        // round 3: the callback this line carried (an id from the record; the parent's memory page lists when each was used)
        ...(relFx.callbackId && next.rel?.callbackId === relFx.callbackId ? { callback: relFx.callbackId } : {}),
        ...(replyFloor.length ? { floor: replyFloor } : {}) } }]);
    staged.push(row);
    teacherReplySeq = row.seq;
    const replyIncident = floorIncidentStmt(child.id, lesson.id, row.seq, replyFloor, state.mode);
    if (replyIncident) floorIncidents.push(replyIncident);
    mark("replied");
    // Cascade: the guarded reply starts speaking now, while the transaction below runs (server/voice/prewarm.js);
    // a turn that is not stored drops it.
    // The text lane too (smooth G4): its voice was a whole-mp3 /api/tts call 1.6-2.1 s after the text; TextLink now
    // streams /api/voice/tts-stream, which takes this prewarm (decision cascade-tts-prewarm).
    // Seam (W2-G, server/voice/expressive/seam.js): the DeliveryPlan for the guarded reply, from the Brain's Moment only.
    // The Moment is W2-E's (server/brain/moment.js, BR2); until it exists it is null and so is the plan.
    moment = momentNow();
    delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), null);
    // The whiteboard (owner priority 6): when the kernel accepted the ask on an explanation beat, Studio gets the guarded
    // line it must draw beside (drawn tokens ⊆ the line's tokens ∪ kit values) and the kit truth on the table. Studio
    // answers at once with the slot it will stream the drawing script into, or null (nothing changes on screen).
    const ask = kernel.arb.accepted.find((p) => p.kind === "ask_whiteboard");
    // a picture the child asked for is drawn even when the guard replaced her words (owner-truth patch 09, F16)
    if (ask && teacherReply && (!guard?.replaced || r.move?.visual)) {
      // round 5 (stream 2): a visual ask that named no thing ("Show me a picture", "photo dikhao") whose answer, in her own
      // line, is a picture OF a thing ("Aloo ka picture: brown skin, gol shape") asks the board for THAT thing (code-gated:
      // drawableSubject), so the page and her words meet; owner replay of a95d2ff1 turn 22 drew the rules table under it
      const wbAsk = whiteboardIntentOf({ lessonId: lesson.id, turn: next.turn, beat: kernel.beat ?? { id: "visual", type: "explain" }, next, kit,
        item: next.lastMove?.itemId ? findItem(next, kit, next.lastMove.itemId) : null, line: { text: teacherReply, teacherReplySeq,
          // (v6.6 P4: her line's parts carried onto the words this turn will say — the gender repair and an opener fix edit them)
          ...(guard?.parts ? { parts: guard.parts.list ? { ...guard.parts, list: alignParts(guard.parts.list, teacherReply) } : guard.parts } : {}) } });
      // v6.5 P2′: her line dropped the card whose own page Studio would refuse (brain/say.js guard.cardPageDropped). The board picked
      // before her line was that card's; Studio's take reads a pick by intent id, so the line's own board is picked under a new id
      // (never the card's figure under her close)
      if (guard?.cardPageDropped && typeof studioSeam.preselectWhiteboard === "function") {
        wbAsk.intent = { ...wbAsk.intent, intentId: `${wbAsk.intent.intentId}:cardout` };
        seamSafe("studio.preselectWhiteboard", () => studioSeam.preselectWhiteboard(wbAsk), null);
      }
      const lineThing = r.move?.request === "visual" && !wbAsk.intent.request?.subject && r.move?.visual !== "game" ? pictureSubjectOf(teacherReply) : null;
      if (lineThing && drawableSubject(lineThing)) { wbAsk.intent = { ...wbAsk.intent, request: { kind: "picture", subject: lineThing } }; wbAsk.mode = "fresh"; }
      const ack = seamSafe("studio.requestIntent", () => (typeof studioSeam.requestIntent === "function"
        ? studioSeam.requestIntent({ ...wbAsk,
          // W2 integration: the template board it replaces rides along as the slot's fallback, so a live board that fails
          // the drawing gate shows the guarded template (W2-B, open-item safe) instead of an empty stage
          ...(ask.payload?.replacesRung && next.module?.engine === RUNG_ENGINE && next.module?.params?.script ? { fallback: { script: next.module.params.script } } : {}),
          // ship5 fixer (experience B1): the piece this turn's accepted retire takes down does not hold the board's tray
          ...(turnStudioNow()?.retire ? { replaces: String(turnStudioNow().retire) } : {}),
          ...(ask.payload?.requested ? { requested: true } : {}) })
        : null), null);
      if (ack?.slotId && ack?.intentId) {
        // round 2 content: a board-first board is drawn at the ack: the slot carries it on this response (no poll, no wait)
        // round 5 (14.3, owner-5 on 14.2: board-first refused, the code board drawn ~0.6-1.9 s after her line, "picture dikhao"
        // with nothing to point at): on a turn answering the CHILD's ask the turn waits a moment for the board being drawn, so
        // it rides THIS response, drawn before her line refers to it (a slow line plan still lands on the stream, as before)
        const ack2 = await askedBoard(ack, !!ask.payload?.requested && r.move?.request === "visual");
        studioSlot = { slotId: String(ack2.slotId), intentId: String(ack2.intentId), state: ack2.state ?? "planning", ...(ack2.artifact ? { artifact: ack2.artifact } : {}), ...(Number.isFinite(ack2.etaMs) && !ack2.artifact ? { etaMs: ack2.etaMs } : {}) };
        wbAcked = true;
        next.wbBeat = kernel.beat?.id;
        // dc-r7-held-board: the board this turn ends on is the next turn's held board up (Studio keeps it when it is held again)
        if (wbAsk.intent.held) next.heldUp = heldUpOf(wbAsk.intent.held);
        // The live board IS the explanation surface: the Director's template rung (explainer@1) is not mounted beside it
        // (the client's tray shows one thing; a mounted module would win the tray over the studio slot). Its mount / param
        // commands go, a rung already on screen is unmounted, and its facts row leaves the move's content, so the next turn
        // never points at values that are not on screen. A declined ask keeps the rung (below).
        if (ask.payload?.replacesRung && next.module && (next.module.engine === RUNG_ENGINE || r.move?.visual)) {
          const id = next.module.id;
          const mountedNow = r.moduleCommands.some((c) => c.op === "mount" && c.moduleId === id);
          rungInfo = { replaced: { moduleId: id, engine: next.module.engine ?? null, scriptOps: Array.isArray(next.module.params?.script?.ops) ? next.module.params.script.ops.length : null,
            wasMounted: !mountedNow }, by: { slotId: studioSlot.slotId, intentId: studioSlot.intentId, state: studioSlot.state, artifact: studioSlot.artifact?.kind ?? null },
            why: r.move?.visual ? "the move is visual: the live board is the explanation surface" : "ask_whiteboard.replacesRung: the live board replaces the template rung",
            requested: !!ask.payload?.requested, fallbackScript: !!(ask.payload?.replacesRung && next.module?.params?.script) };
          r = { ...r, moduleCommands: [...r.moduleCommands.filter((c) => c.moduleId !== id || c.op === "unmount"), ...(mountedNow ? [] : [{ op: "unmount", moduleId: id }])] };
          next.module = null;
          if (Array.isArray(next.lastContent)) next.lastContent = next.lastContent.filter((l) => !(typeof l === "string" && l.startsWith(FACTS_ROW_PREFIX)));
          rungReplaced = true;
        }
        moment = momentNow();
      } else studioReasons.push("studio_rejected.declined_by_studio");
    } else if (ask) studioReasons.push("studio_rejected.no_reply");
    // release 13 integration (ms-r13-claims-after-board): the reply's claim check stands aside for the piece this turn brings
    // (it is not drawn yet when the reply is checked). A board-first board IS drawn at the ack, so before a word is spoken her
    // line's pointing is checked against the board that will actually be up, for the owner's two false-claim shapes only
    // (a game over a board; a picture of a thing neither the board nor the lesson has: owner replay of a95d2ff1, turn 23
    // "Screen par aloo ka picture dekhiye" over the rules table); such a line is unpointed, its content kept, and the
    // staged row says what she will say.
    if (wbAcked && studioSlot?.artifact && teacherReply && !r.move?.clear
      && seamSafe("say.claimAfterBoard", () => boardClaimProblem(teacherReply, withStudioSlot(r.ui, studioSlot), next.module, { kitWords: kitWordsOf(kit) }), false)) {
      const unpointed = seamSafe("say.unpointAfterBoard", () => stripScreenRefs(teacherReply), null);
      if (unpointed && unpointed !== teacherReply) {
        teacherReply = unpointed;
        const row = staged.find((x) => x.seq === teacherReplySeq);
        if (row) { row.text = unpointed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "claim_after_board"])] }; }
        const last = next.recent?.[next.recent.length - 1];
        if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: unpointed.slice(0, 400) }];
        guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "claim_after_board"])], replaced: true };
        studioReasons.push("say.claim_after_board");
        delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
      }
    }
    // round 5 (owner decision 14.2, battery c4-game): a game asked for and none mounts: her line never announces one ("Chalo
    // mirror line game:" over an empty tray); the word goes, the activity she gives in words stays (studio/request.js ungame)
    // main safety review (14.2 merge): the stage-claim rewrites below never touch a safeguarding turn's words (a fixed
    // line, or her line under the safeguard brief): "number ko dekhiye" must never become "imagine kijiye" there
    const safetyWords = filteredSafeguard || r.move?.kind === "safeguard";
    if (!safetyWords && kernel.wb.declined === "studio_rejected.no_game_piece" && studioSlot?.artifact?.kind !== "play" && teacherReply && announcesGame(teacherReply)) {
      const fixed = ungame(teacherReply);
      if (fixed !== teacherReply) {
        teacherReply = fixed;
        const row = staged.find((x) => x.seq === teacherReplySeq);
        if (row) { row.text = fixed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "claim_game"])] }; }
        const last = next.recent?.[next.recent.length - 1];
        if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: fixed.slice(0, 400) }];
        guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "claim_game"])], replaced: true };
        studioReasons.push("say.claim_game");
        delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
      }
    }
    // round 5 (stream 2, open-r13-bare-pointing-on-request-turns): on a turn that answers what the child asked to SEE (a thing
    // named, a number line, a photo), her line may point at the screen only when the page up at the ack shows it; any other
    // pointing ("Screen par vegetables dekho" over a food table after "aloo dikhao") is taken out, its content kept in words.
    // The board drawn later for the ask is told the request (Studio), so the words and the page meet without the pointer.
    // (a visual ask with no thing named, e.g. the "Show me a picture" chip: the thing HER line says the picture shows is held
    // to the same rule; owner replay of a95d2ff1, turn 22: "Screen par potato ka picture dekhiye" over "a₃₀ = ___")
    const seeReq0 = r.move?.request === "visual" ? requestOfSee(r.move?.see) : null;
    // (only a PICTURE asked with no thing named takes its subject from her line: "whiteboard pe bana ke samjhao" asks to draw
    // the idea on the table, and "rectangle" in her line over the area model it draws is not a thing the page must write;
    // owner-5 on 14.1: her pointing was stripped on 2/2 such turns over the right board)
    const lineSubject = r.move?.request === "visual" && !seeReq0?.subject && (seeReq0?.kind ?? "picture") === "picture" && teacherReply ? pictureSubjectOf(teacherReply) : null;
    const seeReq = lineSubject ? { ...(seeReq0 ?? { kind: "picture" }), subject: lineSubject } : seeReq0;
    // ... and a visual ask with no board coming at all (none accepted, none on screen for it: owner replay turn 10, "Screen par
    // 4, 7, 10 dekhiye" over an empty tray) never points either
    // (sim lab dd8f40ac: a board still PLANNING is not on the stage: "Can you point to 13 on screen?" while it was being
    // drawn, the child on a phone: "screen pe only mic hai"; a slot with no artifact yet counts as empty)
    // ... except a board the CHILD asked for that is being drawn for this turn: it lands while she speaks, and owner-5 requires
    // her to point at it (spoken "whiteboard pe bana ke samjhao" lost its "screen par … dekhiye" to this rule: V2.no_reference)
    // main 14.3 (the honesty floor, prod 2001d8cc: "Dekhiye … dikh rahe hain?" over a slot that then failed): only a board
    // that is ON this response counts (the turn waited for it: askedBoard); a board still being drawn is not on the stage, so
    // her pointing goes and no pointer is added
    const askedBoardComing = !!studioSlot?.artifact && r.move?.request === "visual" && wbAcked;
    const stageEmpty = !studioSlot?.artifact && !askedBoardComing && !playAsk && !keepEngineNow && !(next.module && r.ui?.tray === "module") && !seamSafe("studio.boardUp", () => studioSeam.boardUp?.(lesson.id), false);
    // (sim lab p22: "Can you point to one-third on the screen?" with nothing up, any turn: the child said "I see only a mic
    // button"; with chips up "screen par" may mean the chips, so only a BOARD claim is taken out then)
    const nothingComing = (r.move?.request === "visual" && stageEmpty)
      || (stageEmpty && !!teacherReply && (r.ui?.chips?.length ? /\b(?:board|whiteboard)\b|बोर्ड/iu.test(teacherReply) : true));
    if (!safetyWords && ((seeReq && (seeReq.subject || seeReq.kind === "number_line" || seeReq.kind === "picture")) || nothingComing) && teacherReply && pointsAtStage(teacherReply)
      && !(studioSlot?.artifact?.kind === "whiteboard" && answersRequest(studioSlot.artifact.script, seeReq ?? null))
      // ... nor while the board drawn FOR this ask is still being drawn (owner-5: her pointing stays, the board lands as she speaks)
      && !askedBoardComing) {
      const unpointed = seamSafe("say.unpointRequest", () => unpointGently(teacherReply), null);
      if (unpointed && unpointed !== teacherReply) {
        teacherReply = unpointed;
        const row = staged.find((x) => x.seq === teacherReplySeq);
        if (row) { row.text = unpointed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "claim_request"])] }; }
        const last = next.recent?.[next.recent.length - 1];
        if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: unpointed.slice(0, 400) }];
        guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "claim_request"])], replaced: true };
        studioReasons.push("say.claim_request");
        delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
      }
    }
    // round 5 (14.3, owner-5 on 14.2: "picture dikhao" typed + spoken V2.no_reference): the board the child asked for is being
    // drawn for this turn and her line never sends them to it: one fixed pointer goes before it (code, never a model; never
    // on a safeguarding turn). When no board answers the ask, the claim check above has already taken pointing out.
    if (!safetyWords && askedBoardComing && teacherReply && !refersToBoard(teacherReply)) {
      const seen = seeNotImagine(teacherReply);
      const fixed = refersToBoard(seen) ? seen : boardPointer(next.ctx?.lang, teacherReply) + teacherReply;
      teacherReply = fixed;
      const row = staged.find((x) => x.seq === teacherReplySeq);
      if (row) { row.text = fixed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "point_asked_board"])] }; }
      const last = next.recent?.[next.recent.length - 1];
      if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: fixed.slice(0, 400) }];
      guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "point_asked_board"])], replaced: true };
      studioReasons.push("say.point_asked_board");
      delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
    }
    // main 14.3 (QA pass 14): the board the child asked for is still being drawn (acknowledged, not yet on the response):
    // her line never sends them away from the screen ("picture ko words mein dekho", "imagine karo"); the board lands
    if (!safetyWords && r.move?.request === "visual" && wbAcked && !studioSlot?.artifact && teacherReply) {
      const fixed = seamSafe("say.stayOnScreen", () => stayOnScreen(teacherReply), null);
      if (fixed && fixed !== teacherReply) {
        teacherReply = fixed;
        const row = staged.find((x) => x.seq === teacherReplySeq);
        if (row) { row.text = fixed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "stay_on_screen"])] }; }
        const last = next.recent?.[next.recent.length - 1];
        if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: fixed.slice(0, 400) }];
        guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "stay_on_screen"])], replaced: true };
        studioReasons.push("say.stay_on_screen");
        delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
      }
    }
    // main 14.4 (QA pass 15, TEST 1695e941): her line states the answer of its own numeric question before asking it ("0 se
    // 160 metres tak. Rectangle ka boundary distance kitna hai?"): the clause that states it goes, the question stays (code,
    // studio/request.js selfAnswer; never on a safeguarding turn)
    if (!safetyWords && teacherReply) {
      const said = (next.recent ?? []).slice(0, -1);
      const hit = seamSafe("say.selfAnswer", () => selfAnswer(teacherReply, { recent: said.filter((x) => x.who === "teacher").map((x) => String(x.text ?? "")),
        child: said.filter((x) => x.who === "child").map((x) => String(x.text ?? "")), worked: String(kit?.workedExample?.problem ?? "") }), null);
      const fixed = hit ? seamSafe("say.unanswer", () => unanswer(teacherReply, hit), null) : null;
      if (fixed && fixed !== teacherReply) {
        teacherReply = fixed;
        const row = staged.find((x) => x.seq === teacherReplySeq);
        if (row) { row.text = fixed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "self_answer"])] }; }
        const last = next.recent?.[next.recent.length - 1];
        if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: fixed.slice(0, 400) }];
        guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "self_answer"])], replaced: true };
        studioReasons.push("say.self_answer");
        delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
      }
    }
    // 14.4 (main): the board the child asked for landed AFTER a line that could not point at it (it was still being drawn,
    // her words stayed off the screen): her NEXT line points at it once (the same fixed pointer, in her line's language),
    // and the board goes on that response. Remembered for two turns at most; never on a safeguarding turn.
    // (main's release blocker on D42: a board re-sent on a later turn never carries the key of the item open NOW; a key her
    // own line says stays hers, the pinned W9 design)
    const heldNow = heldFor(teacherReply);
    // QA D43 (TEST d4aa3f0b / e737d1a4: the rectangle board stayed under "Ab square ki har side 8 metre ho, perimeter
    // batayiye"): a turn that moves to another item keeps no earlier board, however many words the new item shares with it
    const itemMoved = !!r.move?.itemId && r.move.itemId !== (prev?.activeItemId ?? null);
    seamSafe("studio.noteWithheld", () => studioSeam.noteWithheld?.(lesson.id, heldNow), null);
    const lateAsk = next.lateBoard && next.lateBoard.turn < next.turn ? next.lateBoard : null;
    if (next.lateBoard && (!lateAsk || next.turn - next.lateBoard.turn > 2)) delete next.lateBoard;
    if (lateAsk && !late && !itemMoved && !safetyWords && teacherReply && !studioSlot) {
      const slot = seamSafe("studio.onScreenSlot", () => (typeof studioSeam.onScreenSlot === "function" ? studioSeam.onScreenSlot(lesson.id, lateAsk.intentId, heldNow, { itemId: r.move?.itemId ?? null, skillId: r.move?.skillId ?? null }, teacherReply) : null), null);
      if (slot) {
        delete next.lateBoard;
        studioSlot = slot; studioReasons.push("studio.late_board_shown");
        if (!refersToBoard(teacherReply)) {
          const fixed = boardPointer(next.ctx?.lang, teacherReply) + teacherReply;
          teacherReply = fixed;
          const row = staged.find((x) => x.seq === teacherReplySeq);
          if (row) { row.text = fixed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "point_late_board"])] }; }
          const lastR = next.recent?.[next.recent.length - 1];
          if (lastR?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...lastR, text: fixed.slice(0, 400) }];
          guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "point_late_board"])], replaced: true };
          studioReasons.push("say.point_late_board");
          delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
        }
      }
    }
    // ... and THIS turn's asked board is still being drawn under a line that does not point at it: remembered for the next
    if (!safetyWords && r.move?.request === "visual" && wbAcked && studioSlot?.intentId && !studioSlot?.artifact && teacherReply && !refersToBoard(teacherReply)) {
      next.lateBoard = { intentId: String(studioSlot.intentId), turn: next.turn };
    }
    // 14.4 (QA D42): the board already on screen stays on the response while her line still talks about it (no new slot this
    // turn, the board not taken down, the Director's tray free): the client closes a page a response does not carry
    if (!studioSlot && !leftBoard && !itemMoved && !late && !agentApplied && !safetyWords && teacherReply && (!r.ui?.tray || r.ui.tray === "none") && !(r.ui?.chips?.length)) {
      const kept = seamSafe("studio.keepBoardSlot", () => (typeof studioSeam.keepBoardSlot === "function" ? studioSeam.keepBoardSlot(lesson.id, teacherReply, heldNow, { itemId: r.move?.itemId ?? null, skillId: r.move?.skillId ?? null }) : null), null);
      if (kept) { studioSlot = kept; studioReasons.push("studio.board_kept"); }
    }
    // round 5 (sim lab 709b6acb): over an empty stage, a line that ASSUMES a visual without a screen word ("Table mein
    // Baisakhi kis month mein dikh rahi hai?", "3335 ko mark kijiye", "Timeline picture: …") loses the visual noun, its
    // content kept (studio/request.js unassumeVisual), then any pointing left ("Dekho, …") as above
    // (never on a turn the child asked to SEE: there "imagine it" in place of a picture is the owner's F16 failure, and the
    // pointing above is the rule; owner-5 visual battery, criterion 3)
    if (!safetyWords && stageEmpty && teacherReply && r.move?.request !== "visual") {
      const plain = seamSafe("say.unassumeVisual", () => unassumeVisual(teacherReply), null);
      const fixed = plain && plain !== teacherReply ? (pointsAtStage(plain) ? unpointGently(plain) : plain) : null;
      if (fixed && fixed !== teacherReply) {
        teacherReply = fixed;
        const row = staged.find((x) => x.seq === teacherReplySeq);
        if (row) { row.text = fixed; row.meta = { ...(row.meta ?? {}), guard: [...new Set([...(row.meta?.guard ?? []), "claim_visual"])] }; }
        const last = next.recent?.[next.recent.length - 1];
        if (last?.who === "teacher") next.recent = [...next.recent.slice(0, -1), { ...last, text: fixed.slice(0, 400) }];
        guard = { ...guard, caught: [...new Set([...(guard?.caught ?? []), "claim_visual"])], replaced: true };
        studioReasons.push("say.claim_visual");
        delivery = seamSafe("expressive.planDelivery", () => expressiveSeam.planDelivery(moment, teacherReply), delivery);
      }
    }
    if (state.mode === "cascade" || state.mode === "text") {
      prewarmed = prewarm({ lessonId: lesson.id, seq: teacherReplySeq, text: teacherReply, tokenHash: sessionTokenHash(req), guardianId: guardian.id, style: styleForChild(child, undefined, state.ctx?.teacherId, state.ctx?.teacherName, { laneSwitched: !!state.laneSwitch }),
        ...(delivery ? { delivery } : {}) });
    }
  } else if (specs.length) {
    speculation = { tried: specs.length, hit: false };
  }
  // Voice lane, the child asked to SEE it (F16): her words are not known before she speaks, so Studio draws from the
  // move's kit content (the same lines her turn is written from); the slot rides on this response as on the text lanes.
  if (!textLane && !late && !r.hold && r.move?.visual && !studioSlot) {
    const ask = kernel.arb.accepted.find((p) => p.kind === "ask_whiteboard");
    const line = (next.lastContent ?? []).map((x) => String(typeof x === "string" ? x : "")).join(" ").trim() || String(kit?.skills?.find((k) => k.id === next.lastMove?.skillId)?.title ?? "");
    if (ask && line) {
      const ack = seamSafe("studio.requestIntent", () => (typeof studioSeam.requestIntent === "function"
        ? studioSeam.requestIntent({ ...whiteboardIntentOf({ lessonId: lesson.id, turn: next.turn, beat: kernel.beat ?? { id: "visual", type: "explain" }, next, kit,
          item: next.lastMove?.itemId ? findItem(next, kit, next.lastMove.itemId) : null, line: { text: line } }), requested: true,
          ...(turnStudioNow()?.retire ? { replaces: String(turnStudioNow().retire) } : {}) })
        : null), null);
      if (ack?.slotId && ack?.intentId) { const ack2 = await askedBoard(ack, r.move?.request === "visual"); studioSlot = { slotId: String(ack2.slotId), intentId: String(ack2.intentId), state: ack2.state ?? "planning", ...(ack2.artifact ? { artifact: ack2.artifact } : {}), ...(Number.isFinite(ack2.etaMs) && !ack2.artifact ? { etaMs: ack2.etaMs } : {}) }; wbAcked = true; moment = null; }
    }
  }
  // A late answer (the page-hide beacon already closed the lesson) that was a disclosure still gets the fixed
  // safeguarding line with both helplines, stored as her turn: the client raises the Help sheet from it even though
  // the lesson stays closed (runtime.ts flushOthers → lateSafeguard). Safety by predicate, never left unsaid.
  const lateSafeguard = late && (r.move.kind === "safeguard" || !!incident);
  if (lateSafeguard) {
    teacherReply = safeguardLine(state.ctx, { kind: next.safeguard?.kind ?? null });
    const [row] = stageTurns(next, [{ speaker: "teacher", text: teacherReply, meta: { move: "safeguard", late: true } }]);
    staged.push(row);
    teacherReplySeq = row.seq;
  }

  if (!moment) moment = momentNow();
  // round 3 fix (adversarial B2): whether a play piece is on screen after this turn (planTurn's playIsUp reads it next turn:
  // a game command is then the game's act, never an answer to the folded card)
  // round 4 (4A patch request 04, G2 Khand finding): with the piece's family and mode, so her words take the mode's verb
  // (director/play-verbs.js, compile.js lastParts), never the folded card question's
  if (!late) { if (studioSlot?.artifact?.kind === "play") next.playOn = { turn: next.turn, family: studioSlot.artifact.play?.family ?? null, mode: studioSlot.artifact.play?.mode ?? null }; else if (next.playOn) delete next.playOn; }
  // Studio's actions for this turn, as the kernel accepted them (a reveal on the teacher's cue; never on a safeguarding or
  // closing turn, never a second new thing on screen) and as Studio's slot shows them (a held reveal is not revealed).
  const turnStudio = turnStudioNow();
  if (!late && turnStudioOf(kernel.arb)?.reveal && !turnStudio?.reveal) studioReasons.push("studio_rejected.held");
  if (!late && studioSlot && !wbAcked) studioReasons.push("studio.slot");
  // The vibe knobs reach the client only when the kernel accepted them (a safeguarding turn freezes them: absent = unchanged).
  const vibeAccepted = kernel.arb.accepted.some((p) => p.source === "vibe");
  // Voice lane: what must be heard now rather than on the child's next turn (contracts.ts TurnResponse).
  const speakNow = textLane || late ? undefined
    : r.move.kind === "safeguard" && !prev.safeguard ? "interrupt"
      : moduleOnly && !r.hold ? "when_free" : undefined;
  // round 5 (QA D23): the Help sheet's first action. The helplines when the safeguard is about abuse or the child's words
  // name home or someone at home (never "talk to a grown-up at home" to a child who just said the danger is at home).
  const helpLeadNow = () => helpLeadOf({ kind: cls?.flags?.distressKind ?? next.safeguard?.kind ?? null, text: childText ?? "" });
  /** @type {import("../../shared/contracts").TurnResponse} */
  const outCore = late
    // the lesson stays closed: the answer is in, nothing more is said — except the safeguarding line after a disclosure
    ? { move: lateSafeguard ? { ...r.move, kind: "safeguard" } : r.move, moduleCommands: [],
      ui: withAsk(r.ui, lateSafeguard ? teacherReply : null, uiVerdictOf(cls, target, state)),
      ...(lateSafeguard ? { teacherReply, teacherReplySeq, helpLead: helpLeadNow() } : {}), end: true, late: true }
    : {
      move: r.move, moduleCommands: r.moduleCommands,
      // round 5: the covert comprehension read of the child's turn (server/director/read.js): what the Director acted on
      ...(cls && !moduleOnly ? { read: comprehensionRead(cls, { childText, target }) } : {}),
      // round 5 (agent lane, streamed): what the caller speaks after her streamed words (the card's question, when the code
      // appended it), and when her first words came; absent = nothing was streamed or the Director took the turn
      ...(agentOut?.streamed ? { agentStream: { tail: agentOut.tail ?? null, firstSayMs: agentOut.firstSayMs ?? null } } : {}),
      ui: withStudioSlot(withSeamUi(withAsk(r.ui, teacherReply, { ...uiVerdictOf(cls, target, state), ...(kernel.beat ? { beat: uiBeatOf(kernel.beat) } : {}) }), relational,
        { safety: r.move.kind === "safeguard" || !!incident }), studioSlot),
      ...(teacherReply ? { teacherReply, teacherReplySeq } : {}), ...(speakNow ? { speakNow } : {}), ...(r.end ? { end: true } : {}),
      ...(r.move.kind === "safeguard" && r.move.tier !== "check" ? { helpLead: helpLeadNow() } : {}),
      // round 3 fix (experience B8): the child chose "Start <topic>": the client starts that lesson when this one closes
      ...(r.end && next.switchTo ? { switchTo: String(next.switchTo) } : {}),
      // W2 seams: what Studio does on this turn (W2-H proposes through statusFacts; W2-E's kernel arbitrates from BR1) and the
      // turn's Moment (W2-E). Both absent until filled.
      ...(turnStudio ? { studio: turnStudio } : {}), moment,
      // Pace knobs from the vibe persona (wait before a nudge, end-of-speech silence): session config, never the prompt.
      ...(next.vibe && vibeAccepted ? { pace: { waitNudgeSec: next.vibe.waitNudgeSec, endpointSilenceMs: next.vibe.endpointSilenceMs } } : {}),
    };
  // voicesig, after every re-plan (relational floor, content filter): the session baseline learns from this turn, never
  // from a safety turn (a disclosure's timing is never part of the child's usual pace), and the codes go to the trace only.
  const vsSafety = r.move.kind === "safeguard" || !!incident;
  if (vsTurn && !late) next.vsb = vsSafety ? state.vsb : vsTurn.vsb;
  const vsReasons = vsTurn && !vsSafety && !late ? [...(vsTurn.reasons ?? []), ...(vsTurn.shadowReasons ?? [])] : [];
  // The dedupe record lands in the same transaction as the turn: a resend of this turnSeq replays outCore.
  if (turnSeq != null) {
    next.acks = [...(prev.acks ?? []).filter((a) => a.turnSeq !== turnSeq), { turnSeq, ...(edited ? { edited: true } : {}) }].slice(-ACKS_MAX);
    next.lastAck = { turnSeq, out: outCore };
  }
  delete next.supersede;
  if (late) next.phase = "done"; // a late answer never reopens the lesson

  // One transaction: the state check first (`and ended_at is null`: a turn still in flight when the lesson
  // ends must not rewrite it; the turn number: a concurrent or replayed turn loses; an attempt an edit replaced
  // loses), then every row this turn produced. A loser, a failure or a 409 leaves nothing behind, so a retry cannot
  // double the evidence. A late answer instead requires the lesson to be the page-hide-closed one it was read as.
  const guardSql = late
    ? "update lesson set state = $2 where id = $1 and ended_at is not null and state->>'endedBy' = 'pagehide' and (state->>'turn')::int = $3"
    : "update lesson set state = $2 where id = $1 and ended_at is null and (state->>'turn')::int = $3";
  const notSuperseded = turnSeq != null && !edited ? " and coalesce((state->>'supersede')::int, -1) <> $4" : "";
  const [traceOk, decisionOk, traceIdsOk] = await tablesP;
  // the snapshot this turn can be superseded from (its turnSeq; a late answer is never edited)
  const undoRow = turnSeq != null && !late && await undoP;
  // The comprehension trail and the release path as codes (owner priority 1; G-AUTHORITY), for the trace row.
  const uiV = late ? null : uiVerdictOf(cls, target, state).verdict ?? null;
  const releaseReasons = [...(r.move.kind === "wrap" && (relFx.release || cls?.flags?.wantsToStop) ? ["release.goodbye_wrap"] : []),
    ...(next.stopAsked === next.turn && r.move.kind !== "wrap" ? ["release.check_in_given"] : [])];
  // the turn's reason codes: the brain_trace row and the flight recorder's director.turn carry the same list
  const traceReasons = [`lane.${lane}`, ...(late ? ["turn.late"] : []), ...(edited ? ["turn.edited"] : []), ...(undo ? ["turn.superseded_edit"] : []), ...(moduleOnly ? ["turn.module_only"] : []),
          ...(help ? ["turn.help"] : []), ...(laneResume ? [revoice ? "turn.lane_resume_revoice" : "turn.lane_resume"] : []), ...(kernel.replanned ? ["turn.replanned"] : []), ...(kernel.wb.declined ? [kernel.wb.declined] : []),
          ...(speculation ? [speculation.hit ? "turn.speculation_hit" : "turn.speculation_miss"] : []), ...(pre ? ["turn.prefetch_adopted"] : []), ...(wbAcked ? ["studio.whiteboard_slot"] : []),
          ...(rungReplaced ? ["studio.rung_replaced"] : []), ...(agentOut ? ["turn.agent"] : agentFallback ? ["turn.agent_fallback"] : []), ...studioReasons, ...releaseReasons,
          ...comprehensionReasons({ cls, classified, help: !!help, uiVerdict: uiV, guard }), ...vsReasons,
          ...(guard?.caught?.includes("unavailable") ? ["turn.fallback_reply"] : []),
          // p5-interaction: what the turn was read as (intent / request ids only, never the child's words), the card cap,
          // an unverifiable module answer
          ...(noteReason ? [noteReason] : []), ...(cls?.request?.type ? [`request.${cls.request.type}`] : []),
          ...(cls && !moduleOnly ? (() => { const rd = comprehensionRead(cls, { childText, target }).read; return rd ? [`read.${rd}`] : []; })() : []),
          ...(next.capped?.turn === next.turn ? [`p5.capped.${next.capped.how}`] : []), ...(moduleUnverified ? ["module.unverifiable"] : []),
          ...[...seamErrors].map((c) => `component_error.${c}`)];
  let seqs = [];
  const jarKept = jarServed(prev.later, next.later, child.id, lesson.id);
  try {
    ({ seqs } = await runTurnTx(child, [
      guardStmt(`${guardSql}${notSuperseded} returning id`, [lesson.id, next, undo ? undo.turn : prev.turn, ...(notSuperseded ? [turnSeq] : [])]),
      // the superseded turn's rows move to the archives / are labelled, before this turn's own writes
      ...(undo ? supersedeStmts({ childId: child.id, lessonId: lesson.id, turnSeq, turn: undo.turn, ids: undo.ids })
        .filter((x) => !x.layer || canWrite(child, x.layer)) : []),
      // the snapshot this turn can be superseded from (its turnSeq; a late answer is never edited)
      ...(undoRow ? [undoStmt({ lessonId: lesson.id, turnSeq, turn: next.turn, prev,
        ids: { kt: (plan.events ?? []).map((e) => e.id), rows: staged.filter((x) => x.speaker !== "teacher").map((x) => x.seq) } })] : []),
      // Text lane: the child cut off the latest stored teacher line; mark that row rather than storing it again.
      ...(textLane && body.teacherInterrupted ? [{ text: `update turn set meta = meta || '{"interrupted": true}'::jsonb
           where id = (select id from turn where lesson_id = $1 and speaker = 'teacher' order by seq desc limit 1) returning id`, params: [lesson.id] }] : []),
      turnInsertStmt(lesson.id, staged),
      ...floorIncidents,
      // with an undo row: the comprehension rows this turn inserts record their ids in it (a later edit moves them)
      ...(undoRow ? writes.map((x) => trackedForUndo(x, lesson.id)) : writes),
      // The Brain's record of this turn (TB12) and of a chosen re-teach arm (RT-ARM), when the 016 tables exist.
      ...(traceOk ? [brainTraceStmt({ lessonId: lesson.id, turn: next.turn, lane, move: r.move.kind, beat: kernel.beat?.type ?? null,
        inputsHash: inputsHashOf({ prev: state, cls, move: r.move, itemId: r.move.itemId ?? null, kitHash: state.kitHash ?? null, lane }),
        proposals: kernel.proposals, arb: kernel.arb, reasons: traceReasons,
        serverMs: performance.now() - t0, kernelUs: kernel.us, legalMode: child.legal_mode ?? "M1",
        withIds: traceIdsOk, itemId: target?.mode === "item" ? activeItem?.id ?? null : null, misconceptionId: cls?.misconceptionId ?? cls?.voiced ?? null })] : []),
      ...(traceOk && decisionOk ? [reteachDecisionOf(next, { lessonId: lesson.id, legalMode: child.legal_mode ?? "M1" }),
        formatDecisionOf(next, { lessonId: lesson.id, legalMode: child.legal_mode ?? "M1" }),
        // round 8: the because records this turn acted on (and the start's, with the first turn), as knows.<choice> rows
        ...knowsDecisionsOf(state, next, { lessonId: lesson.id, legalMode: child.legal_mode ?? "M1", stmt: decisionRecordStmt })].filter(Boolean) : []),
      // Learning patch 004b: a jar question served at a later boundary this turn is kept
      ...jarKept.stmts,
      // Seam (W1-D): the Conductor's turn event lands with the turn, or not at all.
      ...onTurnCommit({ child, lessonId: lesson.id, turn: next.turn, move: r.move.kind, end: !!r.end || late, late, now }),
    ]));
  } catch (e) {
    if (prewarmed) dropPrewarm(lesson.id, teacherReplySeq);
    if (e?.code === GUARD_FAILED) {
      const cur = await one("select ended_at, state from lesson where id = $1", [lesson.id]);
      // The same answer landed first (a resend raced its own first attempt): that turn's response, not an error.
      const again = cur && replayFor(cur.state, turnSeq);
      if (again) return replayResponse(lesson, cur.state, again, edited ? { editLanded: true } : {});
      if (turnSeq != null && !edited && Number(cur?.state?.supersede) === turnSeq) throw new HttpError(409, "this answer was replaced by an edit");
    }
    // A disclosure is recorded even when its turn is not (without the turn it came from).
    if (incident) {
      await q("insert into incident(child_id, lesson_id, kind, severity, detail) values ($1,$2,'safeguarding','high',$3) returning id",
        [child.id, lesson.id, { ...incident, turnUnsaved: true }]).catch((err) => console.error("[lesson] incident write failed:", err.message));
    }
    if (e?.code !== GUARD_FAILED) throw e;
    const ended = (await one("select ended_at from lesson where id = $1", [lesson.id]))?.ended_at;
    throw new HttpError(409, ended && !late ? "lesson has ended" : "another turn for this lesson landed first; retry");
  }
  mark("stored");
  emitJarEvents(child.id, jarKept.events);
  // round 3 voicesig (server/voicesig/lesson.js shadowDiff): what she WOULD have done. AFTER the commit and never awaited
  // by the reply on a hosted server (speed is never traded away); only when this spoken turn's voice read is shadow AND
  // would hand the Director a tie-breaker: the same pure plan again (planTurn clones the state; its staged writes are
  // dropped, as the speculative plan's are) with those tie-breakers, compared on move kinds and a hash of the move's
  // shape (never words); the trace row then gains vs_diff.*. Local debug awaits it (debug.vs.shadow). Never on a safety
  // or late turn, nor after a re-plan (relational overlay: its inputs differ, so a diff would not be voice's);
  // TAXILA_VOICESIG_COUNTERFACTUAL=0 switches it off.
  const vsShadowP = vsTurn && !vsSafety && !late && !kernel.replanned && Object.keys(vsTurn.would ?? {}).length && process.env.TAXILA_VOICESIG_COUNTERFACTUAL !== "0"
    ? (async () => {
      const tCf = performance.now();
      const cfVoice = { signals: { ...(planCtx.voice?.signals ?? {}), ...vsTurn.would }, z: planCtx.voice?.z ?? {} };
      const cf = await seamSafe("voicesig.counterfactual", () => planTurn(state, cls, { ...planCtx, voice: cfVoice, now }), null);
      const d = { ...voicesigSeam.shadowDiff(vsTurn, plan, cf), ms: Math.round((performance.now() - tCf) * 10) / 10 };
      const codes = knownReasons(d.codes);
      if (traceOk && codes.length) {
        await q("update brain_trace set reasons = reasons || $3::text[] where lesson_id = $1 and turn = $2", [lesson.id, next.turn, codes])
          .catch((e) => console.warn("[voicesig] shadow codes not stored:", e?.message));
      }
      return d;
    })().catch(() => null)
    : null;
  // Seam (W2-H): the committed turn revealed / retired a Studio piece (mount row, SSE status); after commit, never awaited.
  if (turnStudio) seamSafe("studio.onReveal", () => studioSeam.onReveal({ lessonId: lesson.id, childId: child.id, turn: next.turn, studio: turnStudio }), null);
  // The online fold is the cache only if our inserts got the next seqs (no interleaved writer); else replay next turn.
  const learner = plan.learner;
  if (canWrite(child, "kt") && !undo) commitLive(child, learner.before.maxSeq, learner.after, seqs);
  else evictLive(child.id);
  for (const x of carried) forgetGrade(x.event.id);
  launchGrades(next);
  // A late answer has no next turn to carry its held why / teach-back: it is graded and stored now, as lesson end does.
  if (late) flushHeld(child, lesson, next).catch((e) => console.warn("[lesson] late turn: held evidence not stored:", e.message));
  const voice = await voiceP;
  const ms = Math.round(performance.now() - t0);
  const distress = distressOf(distressSrc, { move: r.move.kind, episodeOpen: !!prev.safeguard, kind: cls?.flags?.distressKind ?? next.safeguard?.kind ?? null });
  console.info(`[lesson] turn ${lesson.id} #${next.turn} ${r.move.kind}${distress ? ` distress=${distress.sources.join("+")}${distress.kind ? `/${distress.kind}` : ""}` : ""}${r.hold ? " (hold)" : ""}${late ? " (late)" : ""} cls=${cls ? `${cls.outcome}/${cls.source}` : "module"}${speculation ? ` spec=${speculation.hit ? "hit" : "miss"}/${speculation.tried}` : ""} ${ms}ms`);
  // release 12 flight recorder (server/trace): the teaching decision with its accepted / rejected proposals and the details
  // the reason codes only name (the rung a live board replaced; why a speculative reply missed), the classify outcome and
  // the safety read (codes only). After the commit; synchronous buffer pushes, never awaited.
  try {
    traceLesson(lesson.id, next.turn);
    record("director.turn", { move: r.move.kind, shape: r.move.shape ?? null, beat: kernel.beat?.type ?? null, beatId: kernel.beat?.id ?? null, phase: next.phase,
      itemId: r.move.itemId ?? null, lane, legalMode: child.legal_mode ?? "M1", hold: !!r.hold, late: !!late, moduleOnly: !!moduleOnly, replanned: !!kernel.replanned,
      accepted: kernel.arb.accepted.map((x) => ({ kind: x.kind, by: x.by ?? x.source ?? null })), rejected: kernel.arb.rejected.map((x) => ({ kind: x.p?.kind, why: x.why })),
      reasons: traceReasons, ...(speculation ? { speculation } : {}), ...(rungInfo ? { rungReplaced: rungInfo } : {}),
      studio: { slot: studioSlot ? { slotId: studioSlot.slotId, state: studioSlot.state, artifact: studioSlot.artifact?.kind ?? null } : null, turnStudio: turnStudio ?? null,
        reasons: studioReasons, tray: r.ui?.tray ?? null, moduleCommands: (r.moduleCommands ?? []).map((c) => ({ op: c.op, moduleId: c.moduleId, engine: c.engine ?? null })) },
      guard: guard ? { caught: guard.caught ?? [], rewritten: !!guard.rewritten, replaced: !!guard.replaced, ...(guard.afterRewrite?.length ? { afterRewrite: guard.afterRewrite } : {}),
        ...(guard.emptied ? { emptied: true } : {}),
        // (v6.11 J2: her sentence after the child answered her return — whether it was tried, the line said, each refused draft and the
        // clause that refused it; the child's words stay out of the trace)
        ...(guard.j2 ? { j2: { tried: true, line: guard.j2.line ?? null, refused: guard.j2.refused ?? [] } } : {}) } : null,
      teacherReply: teacherReply ?? null, teacherReplySeq: teacherReplySeq ?? null, ms }, { turn: next.turn });
    if (rungInfo) record("studio.rung_replaced", rungInfo, { turn: next.turn });
    if (speculation && !speculation.hit) record("turn.speculation_miss", { tried: speculation.tried, differs: speculation.differs ?? null }, { turn: next.turn });
    if (cls) record("classify.verdict", { outcome: cls.outcome, source: cls.source, confidence: cls.confidence ?? null, misconceptionId: cls.misconceptionId ?? null,
      uiVerdict: uiV, verdict, flags: cls.flags ? Object.fromEntries(Object.entries(cls.flags).filter(([, v]) => typeof v === "boolean" || typeof v === "number" || (typeof v === "string" && /^[a-z][a-z0-9_]{0,31}$/.test(v)))) : null }, { turn: next.turn });
    record("safety.scan", { distress: !!distress, sources: distress?.sources ?? [], kind: distress?.kind ?? null, safeguardMove: r.move.kind === "safeguard",
      episodeOpen: !!next.safeguard }, { turn: next.turn });
    record("db.write", { table: "turn", lessonId: lesson.id, turn: next.turn, seqs: seqs?.length ?? 0, brainTrace: !!traceOk }, { turn: next.turn });
  } catch { /* the recorder never breaks a turn */ }
  /** @type {import("../../shared/contracts").TurnResponse} */
  const out = { ...(late ? {} : clientInstructions(state.mode, instructions)), ...outCore };
  const vsShadow = vsShadowP && debugFor(req) ? await vsShadowP : null;
  if (debugFor(req)) {
    const item = r.item;
    out.debug = {
      phase: next.phase, turn: next.turn, teachIdx: next.teachIdx, hintLevel: next.hintLevel, unclear: next.unclear, moduleOnly, hold: !!r.hold,
      classification: cls ? { outcome: cls.outcome, misconceptionId: cls.misconceptionId, voiced: cls.voiced, confidence: cls.confidence, source: cls.source, flags: cls.flags } : null,
      evidence, kt: plan.events.map((e) => ({ id: e.id, cls: e.cls, outcome: e.outcome, skillIds: e.skillIds, grader: e.grader, ...(e.teach ? { teach: true } : {}),
        ...(e.shapeId ? { shapeId: e.shapeId } : {}), ...(typeof e.spanOk === "boolean" ? { spanOk: e.spanOk } : {}), ...(e.misconceptionId ? { misconceptionId: e.misconceptionId } : {}) })),
      probe: next.pendingProbe ?? null, vibe: next.vibe ?? null, held: (next.kt?.deferred ?? []).map((d) => d.event.id), carried: carried.map((x) => ({ id: x.event.id, graded: !!x.results?.length })),
      skills: skillChanges, flagged: next.flagged, guard, verdict, spoiled: next.spoiled, ...(skipped ? { skipped } : {}),
      ...(speculation ? { speculation } : {}), ...(prewarmed ? { ttsPrewarmed: true } : {}),
      prefetch: pre ? { adopted: true, aheadMs: pre.prefetch.aheadMs } : { adopted: false, miss: adoptMissOf(lesson.id) }, ...(noteDebug ? { note: noteDebug } : {}),
      item: item ? { id: item.id, kind: item.kind, prompt_en: item.prompt_en, prompt_hi: item.prompt_hi, answer: item.answer, acceptable: item.acceptable, ...(item.options ? { options: item.options.map((o) => o.text) } : {}) } : null,
      kitVerified: kit.verified, ms, timings: trace, ...(distress ? { distress } : {}),
      stage: { accepted: kernel.arb.accepted.map((p) => p.kind), rejected: kernel.arb.rejected.map((x) => `${x.p.kind}:${x.why}`), wb: kernel.wb?.declined ?? null, studioPropose: studioView?.propose ?? null,
        point: stagecraftPoint ? { want: stagecraftPoint.want?.family ?? null, request: stagecraftPoint.request?.kind ?? null } : null, slot: studioSlot?.artifact?.kind ?? null, tray: r.ui?.tray ?? null },
      ...(voice ? { voice: { reliable: voice.reliable, signals: voice.signals, z: voice.z } } : {}),
      ...(vsTurn?.trace && !vsSafety ? { vs: { ...vsTurn.trace, read: vsTurn.read, hints: vsTurn.hints, reasons: [...vsReasons, ...(vsShadow?.codes ?? [])],
        ...(vsShadow?.record ? { shadow: { ...vsShadow.record, ms: vsShadow.ms } } : {}) } } : {}),
    };
  }
  // round 7 (C1 studio-board-timing; Studio's patch to Brain): the beat lookahead prewarms the NEXT turn's board after this
  // response, off the critical path, so that turn's preselect finds it ready (board-first.js prewarm). Until planBeat's
  // 1-2 beat lookahead ships, the predicted ask is this beat teaching the item on deck; swap in planBeat's beat and item
  // when it lands. A wrong guess costs nothing: Studio serves it only to the ask it was picked for, and her line re-gates it.
  if (!late && !moduleOnly && typeof studioSeam.prewarmWhiteboard === "function" && ["explain", "worked_example", "recap"].includes(next.beat?.type)) {
    const aheadItem = upcomingItem(next, kit) ?? null;
    setImmediate(() => seamSafe("studio.prewarmWhiteboard", () => studioSeam.prewarmWhiteboard(whiteboardIntentOf({ lessonId: lesson.id, turn: (next.turn ?? 0) + 1,
      beat: next.beat, next, kit, item: aheadItem, line: { text: "" } })), false));
  }
  return out;
}

/** A distress kind is a CODE (safety.js families, "model", "model_note", "duplex_partial", ...); anything else, e.g. a string a
 *  client sent, is reported as "other", so no free text reaches the log. */
const KIND_CODE = /^[a-z][a-z0-9_]{0,31}$/;
/**
 * r4-latency: the turn's distress attribution, codes only: { sources: ["predicate" | "classify_model" | "classify_words" | "understand_note" |
 * "duplex_pending" | "relational_floor" | "content_filter" | "episode_open"], kind }, or null on a turn with no distress and
 * no safeguarding move. "episode_open" = the move is a safeguard only because an earlier turn opened the episode.
 */
/** Census F9: the Director's safeguard episode is closed on this plan (no open safeguard, no safeguard move, no incident). */
export const safeguardClosed = (next, move, incident) => !next?.safeguard && move?.kind !== "safeguard" && !incident;

export function distressOf(sources, { move, episodeOpen = false, kind = null } = {}) {
  const src = [...new Set(sources)];
  if (!src.length && move === "safeguard") src.push(episodeOpen ? "episode_open" : "unattributed");
  if (!src.length) return null;
  return { sources: src, kind: typeof kind === "string" && KIND_CODE.test(kind) ? kind : kind == null ? null : "other" };
}

/** The child row's seq among this turn's staged rows (the DidCard cites it). */
export const childRowSeq = (staged) => staged.find((x) => x.speaker === "child")?.seq ?? null;

/**
 * The verdict marks for the response (V2 §4.6): `verdict` only from the verified-key classifier on a kit item
 * (absent = ungraded: a covert why or teach-back, an unclear reply); `withHelp` when it came after a hint rung.
 */
export function uiVerdictOf(cls, target, prev) {
  const verdict = uiVerdict(cls, target);
  if (!verdict) return {};
  return { verdict, ...(verdict === "correct" && prev.hintLevel > 0 ? { withHelp: true } : {}) };
}

export const DID_MAX = 12;
/**
 * Append what the child just did to the lesson state (state.did): a graded answer on a kit item, or a teach-back
 * explanation. Session state only (no learner layer), so it exists in every legal mode; the summary reads it.
 * `verified`: the kit's key is verified and the key was not heard before the answer (a leak makes it worthless).
 */
export function noteDid(next, { cls, target, activeItem, kit, childText, tapped, hintLevel, seq, leaked }) {
  if (!cls) return;
  const lang = next.ctx?.lang;
  const answer = String(childText || tapped || "").replace(/\s+/g, " ").trim().slice(0, 80);
  let entry = null;
  // (dc-r8-director27 Brain 042: a quick question's or an asked step's answer is its own kind, never in the verdict log)
  if (target.mode === "item" && activeItem?.quick && ["correct", "incorrect", "partial", "misconception"].includes(cls.outcome)) {
    entry = { kind: activeItem.quick.kind ?? "quick", itemId: activeItem.id, answer, right: cls.outcome === "correct", seq, turn: next.turn };
  } else if (target.mode === "item" && activeItem && ["correct", "incorrect", "partial", "misconception"].includes(cls.outcome)) {
    entry = { kind: "item", itemId: activeItem.id, ask: activeItem.scriptAsk || activeItem.scriptCheck || activeItem.scriptThen ? String(promptFor(activeItem, lang) ?? "").replace(/\s+/g, " ").trim() : askText(promptFor(activeItem, lang)), answer, verdict: uiVerdict(cls, target),
      withHelp: hintLevel > 0, verified: (activeItem.kitVerified ?? kit.verified) !== false && !leaked && !next.spoiled?.includes(activeItem.id), seq, turn: next.turn };
  } else if (target.mode === "teachback" && answer && cls.outcome !== "no_evidence") {
    // (TEACHER-03, owner's audit: a model never grades — a teach-back has no key, so its verdict here is the classifier MODEL's label
    // (no corroborate) and the blind grade is never folded back into this record: it is kept unverified, and the summary shows no
    // tick for it, routes/lesson.js lessonSummary)
    entry = { kind: "teachback", itemId: null, ask: null, answer, verdict: cls.outcome === "correct" ? "correct" : undefined, withHelp: false,
      verified: false, byModel: true, seq, turn: next.turn };
  }
  if (entry) next.did = [...(next.did ?? []), entry].slice(-DID_MAX);
}

/**
 * Everything a classified turn decides, from a COPY of the staged state: the evidence and its learner-model
 * writes, the affect, the Director step, and its compiled instructions. Pure apart from awaiting the child's
 * folded learner state (c.live, read once per turn and shared by every plan), so the speculative replies run
 * exactly the same code as the real turn. Gaming is read from the affect AFTER this turn (the same update step()
 * makes), so the second "just tell me" or the third different wrong answer is already discounted.
 *
 * The learner path (INTEGRATION.md §1; decisions integration-ledger-live-path): Director evidence → KT events
 * (learner/live.js answerEvents) → fuseEvidence (ledger K/D/M/θ + facets U/T, one fold) → noteOutcome → beliefs
 * into the Director → step → the close/teach events → fuse again. kt_evidence is the event source; the cached
 * fold, the facets and the 001 projection (skill_state; the legacy evidence rows as the verdict log) are staged for
 * the turn's ONE transaction under the child's advisory lock and legal-mode guard.
 */
/** K1 / v6.2 H5: is this "wrong" answer only the last right answer said again on the SAME card (not a new card's answer)? Pure. */
export function repeatOfLastRight(state, activeItem, said) {
  return state?.lastVerdict === "correct" && !!said && said === state.lastAnswerSaid
    && (!state.lastGraded?.itemId || state.lastGraded.itemId === activeItem?.id);
}
export async function planTurn(base, cls, c) {
  const state = structuredClone(base);
  const { kit, child, lesson, activeItem, moduleOnly } = c;
  // round 3 fix (adversarial B2): a command the play piece on screen acts on ("1/3", "3", "teen se todo", "ho gaya"; the
  // closed voice grammar src/play/core/voice.ts, the same parser the piece runs) is the GAME's act, never an answer to the
  // card question the Desk folds away in play mode: no grade (an exact "1/3" was credited and the lesson moved on mid-game;
  // a bare "3" was a wrong answer in code and a hint on a card the child cannot see). Distress, a request the bytes read, a
  // chip or an engine's machine answer are never touched.
  if (cls) cls = asPlayAct(cls, { state, childText: c.childText, chipId: c.chipId, moduleOnly, gameAct: null });
  // dc-r8-director22 R: what a child's line can be is decided by what she last asked — readByAsked, below; the rules above and the
  // aside reply, give-up and teach-back rules that follow live there.
  if (cls) cls = readByAsked(state, cls, String(c.childText ?? ""), kit);
  // v6.8 A4: the reply to her aside question is never graded against the card she did not say: it is re-posed, after code's ack
  // (v6.9 T1/A5, main on director17 c4 offtopic 26 drew nothing, c4 stuck 38, c6 offtopic 38: a request where an aside reply was
  // expected — a picture, a repeat, try-first, Hindi — is served as that request, still never graded against the unsaid card; the
  // acknowledgement is said only to a reply about the aside)
  if (cls && (cardUnsaidNow(state) || state.asideReplyDue) && !cls.flags?.distress && !cls.flags?.wantsToStop && cls.source !== "chip") {
    // (D, main on director21: "Dhoni", "bowling karna" in answer to her return or AI-line question were read as a repeat — a repeat is
    // one only when the child's words ask for it)
    const asksRepeat = /(?<![\p{L}])(?:phir\s+se|fir\s+se|dobara|repeat|kya\s+bola|kya\s+kaha|sawaal\s+kya|again)(?![\p{L}])/iu.test(String(c.childText ?? ""));
    const rq0 = cls.request?.type === "repeat" && !asksRepeat ? null : cls.request;
    const own = rq0?.type && responseShape(rq0.type, "aside_reply") === "serve_request" ? rq0
      : rq0?.type && !["uptake", "answer_q"].includes(rq0.type) ? rq0 : null;
    if (!rq0 && cls.request) cls = { ...cls, request: undefined };
    // (dc-r8-director20 harness: "batting", "bowling karna" in answer to her aside question were read as a wrong answer to the card
    // she had held back unsaid, so never as about the aside — a grade against a card not said is no reading of the reply; a number
    // still is, a card answer remembered)
    // (D, main on director21: 13 replies to her return or AI-line question — "batting", "sixer", "catch pakadna" — were graded as answers to
    // the card, and c6 steady 115 jumped back on one: her question's answer has its own column, never an answer, unless it has a number)
    const about = !own && !/\d/.test(String(c.childText ?? "")) && !cls.flags?.dontKnow && (cardUnsaidNow(state) || !!state.asideReplyDue || !["correct", "incorrect", "partial", "misconception"].includes(cls.outcome));
    if (cardUnsaidNow(state)) cls = { ...cls, outcome: "no_evidence", confidence: 1, request: own ?? { type: "repeat", src: "card_unsaid" }, cardUnsaid: true, ...(about ? { asideReply: true } : {}) };
    else if (about) cls = { ...cls, outcome: "no_evidence", confidence: 1, asideReply: true };
  }
  // (D, main on director21: a give-up after a key — no card on the table — was read as a misconception; with no card live a give-up is a
  // give-up, never graded)
  if (cls && !state.activeItemId && ["correct", "incorrect", "partial", "misconception"].includes(cls.outcome) && !/\d/.test(String(c.childText ?? ""))
    && /(?<![\p{L}])(?:pata\s+nahi|nahi\s+pata|aap\s+(?:hi\s+)?batao|tum\s+batao|i\s+(?:don'?t|do\s+not)\s+know|give\s+up|chhodo|nahi\s+aata)(?![\p{L}])/iu.test(String(c.childText ?? "")))
    cls = { ...cls, outcome: "no_evidence", confidence: 1, flags: { ...(cls.flags ?? {}), dontKnow: true } };
  const affectNow = moduleOnly ? state.affect
    : nextAffect(state.affect, { read: cls?.flags ?? {}, outcome: cls?.outcome, itemId: state.activeItemId, answer: c.answer });
  const discount = gamingDiscount(affectNow);
  const evidence = cls ? evidenceFrom(state, cls, kit, { leaked: c.leaked, discount }) : [];
  const writes = [];
  // Learner rows only where the child's legal_mode permits the layer (server/learner/mode.js): an M0 child's
  // lesson runs on session state alone, and the writer itself throws on any forbidden layer.
  const keep = (layer) => canWrite(child, layer);
  const skillChanges = {};
  const childSeq = state.seq; // the child's row, or a module-only turn's activity row (staged last)
  const now = c.now;
  const live = c.live ? await c.live : { state: newLearnerState({ childId: child.id, classLevel: child.class_level ?? 5 }), maxSeq: 0 };
  const before = live.state;
  // supersede (server/brain/supersede.js): the cache writes diff against the CACHED fold (it still has the original's
  // events), not the fold this turn was planned on; otherwise `before` is both
  const wb = c.diffBase ? (await c.diffBase).state : before;
  const ev0 = { lessonId: lesson.id, startedAt: lesson.started_at, now, childSeq, evidence, cls, prev: state, kit, activeItem, moduleOnly,
    asrConf: c.typed ? null : (typeof c.asrConfidence === "number" ? c.asrConfidence : null), gaming: discount < 1,
    leaked: !!(c.leaked || (activeItem && state.spoiled?.includes(activeItem.id))), chipId: c.chipId,
    shapeId: state.pendingWhy && state.pendingProbe?.shapeId ? state.pendingProbe.shapeId : null };
  // 1. what last turn held back (a why / teach-back whose blind verdict was graded off the path), then this answer
  const carried = c.carried ?? [];
  const a = answerEvents(ev0);
  // round 3 play: the play server's own grades (verified tokens; one item episode per level; via "game"; once per lesson)
  const pe = c.playTokens?.length ? playKtEvents({ tokens: c.playTokens, childId: child.id, lessonId: lesson.id, startedAt: lesson.started_at, now, childSeq,
    seen: state.playSeen ?? [], topicType: kit.topicType, kitVerified: kit.verified !== false, skillOk: (id) => kit.skills.some((sk) => sk.id === id) }) : { events: [], levelIds: [] };
  let fused = fuseEvidence(before, [...carried.map((x) => x.event), ...a.events, ...pe.events], LIVE_FOLD_CTX);
  // mandatory probe triggers from each graded event (§3.2), against the belief AFTER it
  for (const e of [...carried.map((x) => x.event), ...a.events, ...pe.events]) {
    const k = e.target ?? e.skillIds[0];
    state.probeSess = noteOutcome(state.probeSess, e, compactBelief(beliefFor(k, { ...fused, now })));
  }
  const touched = () => [...new Set([...kit.skills.map((sk) => sk.id), ...Object.keys(state.skills),
    ...[...carried.map((x) => x.event), ...a.events, ...pe.events].flatMap((e) => e.skillIds)])];
  state.comp = skillsMapFor(fused, kit, touched(), now);
  for (const id of Object.keys(fused.ledger.skills)) if (state.skills[id] || touched().includes(id)) state.skills[id] = snapshotFromKt(fused.ledger.skills[id], now);
  for (const ev of evidence) state.history[ev.skillId] = [...(state.history[ev.skillId] ?? []), ev.outcome].slice(-10);

  // BR5: the relational overlay the kernel accepted for this turn (relational-adapter.js) rides on the state the compile
  // reads (state.rel: the overlay shape id, a callback or notice id; ids only, session state). Absent = unchanged.
  if (c.rel) state.rel = c.rel;
  else if (state.rel) delete state.rel;
  // round 3 fix (adversarial B3): after "please forget that" the memory lines she had in hand leave her instructions for
  // the rest of the lesson (the rows themselves are deleted in the lesson end's transaction: relational/seam.js)
  if (c.rel?.forget && state.brief?.memoryCallbacks?.length) state.brief = { ...state.brief, memoryCallbacks: [] };
  // 2. the Director step on beliefs that include this answer (voice: capped tie-breakers only, CE8)
  const stepIn = { kit, cls: cls ?? undefined, chipId: c.chipId, answer: c.answer, now, comp: state.comp, voice: c.voice?.signals, voiceZ: c.voice?.z,
    text: c.childText, bargeIn: c.bargeIn, typed: !!c.typed, ...(c.ways ? { ways: c.ways } : {}), ...(c.moduleUnverified ? { unverified: true } : {}), ...(c.late ? { late: true } : {}) };
  const stepped = moduleOnly
    ? step(state, { ...stepIn, event: "module", moduleEvents: c.moduleEvents })
    : step(state, { ...stepIn, event: "turn" });
  // Seam (W2-H): Studio's facts row is NOT added here (before the kernel and slotFor): turn() adds it from the slot the
  // turn actually shows (studioSeam.factsRowForSlot), so the reply never points at a refused, held or hidden piece.
  const { r, instructions, skipped } = instructionsAfter(stepped, kit, now);
  const next = r.state;
  // The verdict this turn's words must agree with (G-PRAISE-1): a kit item graded against its key, or "ungraded".
  const gradedTarget = targetFor(state, kit, activeItem);
  next.lastVerdict = verdictFor(cls, gradedTarget, { childText: c.childText });
  // v6.3 R2 (main, director11): her own acknowledgement of a probe's answer is used only on a confident read; else code's
  next.lastReadConfident = Number(cls?.confidence ?? 0) >= 0.85 && !/fallback|default/i.test(String(cls?.source ?? ""));
  // dc-r7-script-walk-v3 K1: a key closes once affirmed: the same answer said again right after it was called right is never
  // "not right" now (no verdict contradicts the previous turn's)
  const said = String(c.childText ?? "").toLowerCase().replace(/[^\p{L}\p{N}/.]+/gu, " ").trim();
  // (v6.2 H5, director10 c5-t01 steering T47: "1/3", right for c1, was the new card c2's listed wrong answer and got no verdict:
  // a repeat of the last right answer is no answer only on the SAME card)
  if (k1On() && next.lastVerdict === "not_yet" && repeatOfLastRight(state, activeItem, said)) next.lastVerdict = "ungraded";
  next.lastAnswerSaid = gradedTarget?.mode === "item" ? said : state.lastAnswerSaid;
  // v6 (main, director8 false keys): the card this turn graded, so her line's numbers can be held to it (brain/say.js)
  if (gradedTarget?.mode === "item" && activeItem && !activeItem.quick) next.lastGraded = { itemId: activeItem.id, key: String(activeItem.answer ?? ""), accept: (activeItem.acceptable ?? []).map(String).slice(0, 12),
    prompt: String(activeItem.prompt_hi || activeItem.prompt_en || "").slice(0, 400),
    // v6.1 R7 (main, director9: right-answer verdicts with wrong reasons ×4 in c5-t02): a right answer's reason is the card's
    // AUTHORED why, else none; the card's listed wrong answer, so no sentence of hers states the misconception
    // (dc-r8-director27 Brain 043 R1: the walk chose the card's short why — its why and what came next did not fit in one turn, the short
    // form did — and the verdict says it in the why's place)
    ...((() => { const L = next.ctx?.lang ?? "hinglish"; const sh = next.lastMove?.whyShort ? scriptWhyShortOf(kit, activeItem, L) : null; const w = sh ?? scriptWhyOf(kit, activeItem, L); return w ? { why: w, ...(sh ? { whyShort: true } : {}) } : {}; })()),
    ...((activeItem.scriptAsk ?? activeItem.scriptCheck ?? activeItem.scriptThen)?.wrongIfMis ? { wrongIfMis: ((w) => (Array.isArray(w) ? w.map(String) : String(w)))((activeItem.scriptAsk ?? activeItem.scriptCheck ?? activeItem.scriptThen).wrongIfMis) } : {}) };
  else delete next.lastGraded;
  // What a right answer's acknowledgement must not name as the result (G-PRAISE-2): the key and the wrong options shown.
  const wrongShown = next.lastVerdict === "correct" ? wrongAnswersOf(gradedTarget) : [];
  if (wrongShown.length) next.lastRight = { key: String(gradedTarget.key), wrong: wrongShown };
  else delete next.lastRight;
  // 3. the episode that just closed without a correct answer, and a teaching move's teach event
  const b2 = closeEvents({ ...ev0, next, hold: !!r.hold }, a);
  const after = b2.events.length ? fuseEvidence(fused, b2.events, LIVE_FOLD_CTX) : fused;
  next.kt = { ...(next.kt ?? {}), ep: b2.ep, deferred: a.deferred.map((e) => ({ event: e, grade: gradeRequestFor(e, { kit, activeItem, state, childText: c.childText }) })) };
  const events = [...carried.map((x) => x.event), ...a.events, ...pe.events, ...b2.events];
  if (pe.levelIds.length) next.playSeen = nextSeen(state.playSeen, pe.levelIds);
  if (b2.events.length) {
    next.comp = skillsMapFor(after, kit, touched(), now);
    for (const e of b2.events) for (const id of e.skillIds) if (after.ledger.skills[id]) next.skills[id] = snapshotFromKt(after.ledger.skills[id], now);
  }
  for (const id of new Set(events.flatMap((e) => e.skillIds))) {
    const p0 = before.ledger.skills[id]?.pL, p1 = after.ledger.skills[id]?.pL;
    skillChanges[id] = { before: p0 == null ? null : Math.round(p0 * 1000) / 1000, after: p1 == null ? null : Math.round(p1 * 1000) / 1000,
      display: after.ledger.skills[id]?.display, state: beliefFor(id, { ...after, now })?.state };
  }

  // 4. the writes, for the turn's one transaction
  if (keep("kt")) {
    // the verdict log the parent corner and the lesson-end facts read (001 evidence), as before
    for (const ev of evidence) writes.push(evidenceStmt(child.id, lesson.id, ev, { lessonId: lesson.id, seq: childSeq }, child));
    // the event source and its cached fold (kt_evidence, kt_skill_state, kt_misconception, kt_ability*)
    for (const st of ledgerStmts(child, wb.ledger, after.ledger, events)) writes.push(/^with ins as \(insert into kt_evidence/.test(st.text) ? { ...st, ktEvidence: true } : st);
    // the 001 projection of every skill the fold changed, and the facet cache of every belief that moved
    const changed = Object.keys(after.ledger.skills).filter((id) => JSON.stringify(wb.ledger.skills[id]) !== JSON.stringify(after.ledger.skills[id])).sort();
    for (const id of changed) writes.push(skillStateStmt(child.id, legacySkillState(after.ledger.skills[id], now), child));
    const facetMoved = Object.keys(after.comp.skills).filter((id) => JSON.stringify(wb.comp.skills[id]) !== JSON.stringify(after.comp.skills[id])).sort();
    // a supersede: cache rows only the superseded turn created are removed (the fold without it has no such skill)
    if (c.diffBase) writes.push(...orphanCacheStmts(child.id, wb, after));
    writes.push(...facetStmts(child, facetMoved.map((id) => beliefFor(id, { ...after, now }))));
    // a probe asked this turn (probe_log), an engine re-teach decision (reteach_attempts)
    if (next.pendingProbe && next.pendingProbe !== state.pendingProbe && next.pendingProbe.shapeId && next.pendingProbe.skillId) {
      writes.push(probeLogStmt(child, lesson.id, next.pendingProbe));
    }
    if (next.lastReteach && next.lastReteach.turn === next.turn && ["reteach", "recap"].includes(next.lastReteach.move)) writes.push(reteachStmt(child, lesson.id, next.lastReteach));
    // a skill that reached learned_today now enters the weave queue (§3.5): a woven sub-step 2-3 topics later
    for (const id of changed) {
      const sk = after.ledger.skills[id], was = before.ledger.skills[id];
      if (sk.display === "learned_today" && was?.display !== "learned_today" && sk.anchorAt) {
        const [entry] = weaveEnqueue([], { childId: child.id, skillId: id, anchorAt: sk.anchorAt, dueAt: sk.nextReviewAt, hostCandidates: kit.weaveHosts?.[id] ?? [] });
        writes.push(weaveEnqueueStmt(child, entry));
      }
    }
    // the blind verdicts behind the carried events (grade_audit; no span without the transcript consent)
    for (const x of carried) for (const res of x.results ?? []) {
      if (!res?.op) continue;
      writes.push(gradeAuditStmt(child, auditRow(res, { childId: child.id, sessionId: lesson.id, skillId: x.event.target ?? x.event.skillIds[0], shapeId: x.event.shapeId, lang: next.ctx?.lang }), { keepSpan: false }));
    }
  }
  if (keep("mis")) {
    for (const ev of evidence) if (ev.misconceptionId) writes.push(misconceptionFlagStmt(child.id, ev.misconceptionId, child));
    const resolved = activeItem?.targetsMisconception && cls?.outcome === "correct" && cls.reason !== "misconception"
      && state.hintLevel === 0 && state.pendingWhy !== activeItem.id;
    if (resolved) writes.push(misconceptionResolveStmt(child.id, activeItem.targetsMisconception, child));
    // A belief voiced outside a keyed item counts on the misconception ledger, never as graded evidence.
    if (cls?.voiced) writes.push(misconceptionFlagStmt(child.id, cls.voiced, child));
  }
  // 14.4: a check-in is not an incident (nothing disclosed yet); its escalation is, whatever this turn's own read said
  // ... nor a move whose check-kind read the Director set aside (a check-in that released, its cooldown: move.setAside)
  const incident = r?.move?.tier === "check" || r?.move?.setAside ? null
    : incidentOf(cls) ?? (r?.move?.escalated ? { source: "classifier", family: r.state?.safeguard?.kind ?? "model" } : null);
  if (incident) writes.push(incidentStmt(child.id, lesson.id, childSeq, incident));
  return { evidence, events, writes, skillChanges, incident, r, instructions, skipped, cls, learner: { before: live, after } };
}

/**
 * The blind grader request for a held event (later.js): the child's own words and one kit target per call — the
 * item's key ideas for a why, each expectation for a teach-back. Never the teacher's turns, the name or a verdict.
 */
export function gradeRequestFor(ev, { kit, activeItem, state, childText }) {
  const ideas = ev.cls === "probe.teachback" ? kit.expectations ?? []
    : (activeItem?.expectations ?? kit.expectations ?? []).length ? (activeItem?.expectations ?? kit.expectations) : [whyKey(kit, ev.target) ?? activeItem?.answer].filter(Boolean);
  const heard = scrubbed(state.recent.findLast((t) => t.who === "teacher")?.text ?? "");
  return { childText: scrubbed(String(childText ?? "").slice(0, 1200)), targets: ideas.slice(0, 4).map((t, i) => ({ id: `${ev.target}:e${i + 1}`, textEn: String(t) })),
    echo: [kit.title ?? "", getTopic(state.topicId)?.title ?? "", heard].filter(Boolean), lang: state.ctx?.lang === "english" ? "en" : "hi-en" };
}

/** The held events of the previous turn, as they fold now: the blind verdict if it is in, else the classifier's. */
export function carriedFrom(state) {
  return (state.kt?.deferred ?? []).map((d) => finalEvent(d.event, settledGrade(d.event.id)));
}

/** Start the blind grading of this turn's held events (after the commit; never awaited by the turn). */
export function launchGrades(next) {
  for (const d of next.kt?.deferred ?? []) if (d.grade) gradeLater(d.event, d.grade);
}

/**
 * Everything textReply() reads, as one string: two plans with the same key get the same reply (the same
 * prompt, history and guards), so a speculative reply with the real plan's key IS the real reply.
 */
export function replyKey(next, kit, r, instructions, said, history) {
  return JSON.stringify([instructions, said, history, next.lastMove, next.hintLevel, next.pendingWhy, next.ctx?.lang,
    next.ctx?.ageBand, next.spoiled ?? [], upcomingItem(next, kit)?.id ?? null, !!r.hold, next.lastVerdict ?? "ungraded", r.ui?.chips ?? null, next.module?.id ?? null]);
}

/**
 * Outcomes worth a speculative reply while the classifier's model call runs, most likely first. On an item
 * the model is asked only when the bytes did not decide (no exact key, no bare "pata nahi"), and then
 * "no evidence" (an off-topic or unclear reply) is as common as a wrong one: measured in
 * evals/cascade-latency.mjs, 3/3 item turns were no_evidence and a 2-way fan-out of correct/incorrect missed
 * all three. The fan-out (TAXILA_SPECULATE, default 3, 0 = off) is extra taxila-fast reply calls per
 * model-classified turn; a miss costs only those tokens, never the reply's quality — the real reply is then
 * written exactly as before.
 */
export const SPEC_OUTCOMES = { item: ["incorrect", "no_evidence", "correct", "partial"], why: ["correct", "incorrect", "partial"], teachback: ["partial", "correct"], none: ["no_evidence"] };
export const specFanout = () => {
  const n = Number(process.env.TAXILA_SPECULATE ?? 3);
  return Number.isFinite(n) ? Math.max(0, Math.min(4, Math.floor(n))) : 3;
};

/**
 * The turn's facts rows on the move's content: last turn's Studio and board-first rows out, this turn's in (the slot the
 * turn shows, the board chosen first), and the instructions recompiled only when the content changed. A row that does not
 * fit the budget is left out (the reply guard strips any screen pointer). Mutates next.lastContent; returns the
 * instructions. ONE function for the real turn and the speculative plans (r4-latency), so their reply keys can match.
 */
export function withFactsRows(next, kit, instructions, { studioRow = null, boardRow = null } = {}) {
  const before = Array.isArray(next.lastContent) ? next.lastContent : [];
  const kept = before.filter((l) => !isStudioRow(l) && !isBoardFirstRow(l));
  const content = [...kept, ...(studioRow ? [studioRow] : []), ...(boardRow ? [boardRow] : [])];
  if (content.length === before.length && content.every((l, i) => l === before[i])) return instructions;
  next.lastContent = content;
  try { return instructionsFor(next, kit); } catch (e) {
    next.lastContent = kept;
    let out = instructions;
    try { out = instructionsFor(next, kit); } catch { next.lastContent = before; }
    console.warn(`[studio] facts row left out of the compile: ${String(e?.message ?? e).slice(0, 80)}`);
    return out;
  }
}

/**
 * r4-latency: a speculative plan as the real turn will see it when the screen does not change this turn: the Studio row
 * of the piece already on screen (studioSeam.peekFactsRow, read only) goes on its content exactly as the turn's slotFor +
 * factsRowForSlot would put it (first-sound 2026-10-10, prefetch on: 10 of 38 speculation misses differed ONLY by that
 * row; 9 more only by the board-first row, which needs the kernel). A turn that reveals, retires or takes the tray
 * computes another row, and its key simply misses (as before).
 * TAXILA_SPEC_STUDIO_ROW=off restores the old speculative plan.
 */
export async function specPlan(state, cls, ctx) {
  const plan = await planTurn(state, cls, ctx);
  if (process.env.TAXILA_SPEC_STUDIO_ROW === "off" || plan.r.hold || !ctx?.lesson?.id || typeof studioSeam.peekFactsRow !== "function") return plan;
  let studioRow = null;
  try { studioRow = studioSeam.peekFactsRow(ctx.lesson.id, { tray: plan.r.ui?.tray ?? null }); } catch { return plan; }
  const instructions = withFactsRows(plan.r.state, ctx.kit, plan.instructions, { studioRow });
  return instructions === plan.instructions ? plan : { ...plan, instructions };
}

export function speculate(state, target, flags, planCtx, { said, historyOf }, { outcomes: only, source = "speculative" } = {}) {
  const outcomes = (only ?? SPEC_OUTCOMES[target.mode] ?? []).slice(0, specFanout());
  return outcomes.map((outcome) => {
    const trace = [];
    const cls = { outcome, confidence: 1, source, flags: { ...flags } };
    const p = specPlan(state, cls, { ...planCtx, now: planCtx.now ?? Date.now() }).then((plan) => {
      if (plan.r.hold) return null;
      const next = plan.r.state;
      const history = historyOf(next);
      return {
        key: replyKey(next, planCtx.kit, plan.r, plan.instructions, said, history), trace,
        result: (() => {
          const r = textReply({ instructions: plan.instructions, state: next, kit: planCtx.kit, childText: said, trace, history, ui: plan.r.ui, module: boardAnswersAsk(plan.r.move) ? null : next.module, overflow: false });
          r.catch(() => {});
          return r;
        })(),
      };
    });
    p.catch(() => {}); // a failed speculation is a miss, never the turn's error
    return p;
  });
}

/**
 * The speculative reply whose plan matches `key` (awaited), or null. One that could not be written (the model
 * failed and textReply fell back) is a miss: the real reply gets its own attempt, as it would have without
 * speculation.
 */
export async function pickSpeculation(specs, key) {
  for (const p of specs) {
    const s = await p.catch(() => null);
    if (s?.key !== key) continue;
    const result = await s.result.catch(() => null);
    return result && !result.guard.caught.includes("unavailable") && !result.filtered ? { trace: s.trace, result, ...(s.exact ? { exact: true } : {}) } : null;
  }
  return null;
}

/**
 * The id of the not-yet-posed item whose key `teacherText` states (state.js upcomingItem), or null. The
 * active item is the leak check's business (`leaked`), not this one's.
 */
export function spoiledBy(teacherText, state, kit, activeItem) {
  const ahead = upcomingItem(state, kit);
  if (!ahead || ahead.id === activeItem?.id || state.spoiled?.includes(ahead.id)) return null;
  return revealsAnswer(teacherText, ahead) ? ahead.id : null;
}

/**
 * Fold and store the lesson's still-held events (lesson end). Waits up to END_GRADE_WAIT_MS for their blind verdicts;
 * without one an event lands with the classifier's outcome and spanOk:false (K only, E6).
 */
const END_GRADE_WAIT_MS = 6000;
export async function flushHeld(child, lesson, state) {
  const held = state.kt?.deferred ?? [];
  // round2 truth: an open item episode the lesson ended on closes as a leave does (live.js endEvents)
  const open = state.kt?.ep && !state.kt.ep.closed && state.kt.ep.wrong > 0 && !state.kt.ep.mcq;
  if ((!held.length && !open) || !canWrite(child, "kt")) return;
  const kitE = open ? await kitFor(lesson.topic_id, state).catch(() => null) : null;
  const closing = open ? endEvents({ lessonId: lesson.id, startedAt: lesson.started_at, now: Date.now(), state, kit: kitE }) : [];
  if (!held.length && !closing.length) return;
  const carried = await Promise.all(held.map(async (d) => finalEvent(d.event, await awaitGrade(d.event.id, END_GRADE_WAIT_MS))));
  const live = await loadLive(child);
  const events = [...carried.map((x) => x.event), ...closing];
  const after = fuseEvidence(live.state, events, LIVE_FOLD_CTX);
  const now = Date.now();
  const stmts = ledgerStmts(child, live.state.ledger, after.ledger, events).map((st) => (/^with ins as \(insert into kt_evidence/.test(st.text) ? { ...st, ktEvidence: true } : st));
  const changed = Object.keys(after.ledger.skills).filter((id) => JSON.stringify(live.state.ledger.skills[id]) !== JSON.stringify(after.ledger.skills[id])).sort();
  for (const id of changed) stmts.push(skillStateStmt(child.id, legacySkillState(after.ledger.skills[id], now), child));
  const moved = Object.keys(after.comp.skills).filter((id) => JSON.stringify(live.state.comp.skills[id]) !== JSON.stringify(after.comp.skills[id])).sort();
  stmts.push(...facetStmts(child, moved.map((id) => beliefFor(id, { ...after, now }))));
  for (const x of carried) for (const res of x.results ?? []) if (res?.op) {
    stmts.push(gradeAuditStmt(child, auditRow(res, { childId: child.id, sessionId: lesson.id, skillId: x.event.target ?? x.event.skillIds[0], shapeId: x.event.shapeId, lang: state.ctx?.lang }), { keepSpan: false }));
  }
  // the lesson state forgets them in the same transaction, so a retried end cannot store them twice
  stmts.push({ text: "update lesson set state = state #- '{kt,deferred}' where id = $1 returning id", params: [lesson.id] });
  if (closing.length) stmts.push({ text: "update lesson set state = jsonb_set(state, '{kt,ep,closed}', 'true'::jsonb) where id = $1 and state #> '{kt,ep}' is not null returning id", params: [lesson.id] });
  const { seqs } = await runTurnTx(child, stmts);
  commitLive(child, live.maxSeq, after, seqs);
  for (const d of held) forgetGrade(d.event.id);
}

export const KEY_PARTS = ["instructions", "said", "history", "lastMove", "hintLevel", "pendingWhy", "lang", "ageBand", "spoiled", "upcoming", "hold", "verdict", "chips", "module"];
/** Debug only: which reply input differed for each speculative plan ("unavailable": its reply failed). */
export async function missReason(specs, key) {
  const real = JSON.parse(key);
  return Promise.all(specs.map(async (p) => {
    const s = await p.catch(() => null);
    if (!s) return "failed";
    if (s.key === key) return "unavailable";
    const k = JSON.parse(s.key);
    const parts = KEY_PARTS.filter((_, i) => JSON.stringify(k[i]) !== JSON.stringify(real[i])).join("+");
    if (k[0] === real[0]) return parts;
    // The first instruction line that differs (debug only: instructions carry the key).
    const a = String(k[0]).split("\n"), b = String(real[0]).split("\n");
    const i = a.findIndex((line, j) => line !== b[j]);
    return `${parts} [spec: ${String(a[i] ?? "").slice(0, 120)} || real: ${String(b[i] ?? "").slice(0, 120)}]`;
  }));
}

/** What perceive() (server/latency/perceive.js) calls: the turn's own functions, so the prefetch runs the turn's code. */
const PERCEIVE_DEPS = { classifyFast, classify, understand, speculate, planTurn: specPlan, replyKey, textReply, conv2Mode };
/** round 3 fix (adversarial B2): is a play piece up? The Studio slot showed one last turn (state.playOn, set below), or the
 *  last move answered the child's game ask (the piece is coming up on this turn's screen). */
/**
 * round 5 (stream 2): this move answers a thing the child NAMED to see (a subject, a number line with their numbers, a photo):
 * the board drawn for it is what the child will look at, not the module that was up before the ask, so her words about
 * parts and numbers are not judged against that module (measured: "0 se 1 ke beech 4 barabar hisse" for "number line pe 1/4
 * dikhao" was cut as "parts the screen does not show" against the open question's 5-part engine, leaving "Woh 0 se kitna door
 * hai?"). The board itself is gated against her line (W8 counts) and checked against the request (studio/request.js). PURE.
 */
/** PURE. "nothing is on the screen this turn" made true for the board: the board asked for draws while she speaks; a board
 * already up is on the screen; otherwise unchanged (QA on be9b766a, 13ec94a7). */
/** PURE. drawAsked's pointing clause made true: point once when a certified board-first page lands before her clause, else
 *  describe in words (C1 studio-board-pointing-truth). */
export const pointShapeFor = (shape, { boardFirst = false } = {}) => {
  const s = String(shape ?? "");
  return boardFirst && s.includes(DRAW_NO_POINT) ? s.replace(DRAW_NO_POINT, DRAW_POINT_ONCE) : shape;
};
export const boardTruthShape = (shape, { askedBoard = false, boardUp = false } = {}) => {
  const s = String(shape ?? "");
  const truth = askedBoard ? VISUAL_DRAWING : boardUp ? VISUAL_ON_STAGE : null;
  return truth && s.includes(VISUAL_NOT_YET) ? s.replace(VISUAL_NOT_YET, truth) : shape;
};
export const boardAnswersAsk = (move) => !!(move?.request === "visual" && move.see && (move.see.subject || move.see.show === "number_line" || move.see.show === "picture"));
export const playIsUp = (state) => !!state?.playOn || state?.lastMove?.visual === "game";

/** TurnRequest.gameAct, validated: the play piece's grammar consumed these words (consumed: true), or null. */
export function gameActOf(body) {
  const g = body?.gameAct;
  if (!g || typeof g !== "object" || g.consumed !== true) return null;
  return { consumed: true, ...(typeof g.game === "string" ? { game: g.game.slice(0, 40) } : {}), ...(typeof g.act === "string" ? { act: g.act.slice(0, 24) } : {}) };
}

/**
 * PURE. A game command is the GAME's act, never an answer to the card the Desk folds away in play mode. True when the
 * client acked it (gameAct), or, for clients without the ack, when a piece is up and the server's copy of the closed
 * grammar parses it. Distress, a request the bytes read, a help ask, a chip, a module or predicate verdict are never touched.
 */
export function asPlayAct(cls, { state, childText, chipId, moduleOnly, gameAct }) {
  if (!cls || moduleOnly || chipId || !childText || cls.flags?.distress || cls.request || cls.help) return cls;
  if (["module", "chip", "predicate"].includes(cls.source)) return cls;
  if (cls.source === "play_act") return cls;
  const isAct = !!gameAct || (playIsUp(state) && parseVoice(String(childText)) !== null);
  return isAct ? { ...cls, outcome: "no_evidence", confidence: 1, source: "play_act", request: { type: "play_act", whole: true } } : cls;
}

/** CONVERSATION-V2 §4.4: the longest a non-answer turn waits on the UNDERSTAND note from its start (gpt-6-sol p90 2174 ms). */
export const NOTE_WAIT_MS = Number(process.env.TAXILA_NOTE_WAIT_MS ?? 2200);
/** The promise's value if it settles within `ms` (0: only if already settled), else null. Never throws. */
export function settleWithin(p, ms) {
  return Promise.race([p.catch(() => null), new Promise((res) => setTimeout(() => res(null), Math.max(0, ms)))]);
}
/** The last `n` child → teacher exchanges of the recent transcript (masked), for the note's context. */
export function earlierExchanges(recent = [], n = 2) {
  const out = [];
  for (let i = recent.length - 1; i >= 1 && out.length < n; i--) {
    if (recent[i].who === "teacher" && recent[i - 1].who === "child") { out.unshift({ child: scrubbed(recent[i - 1].text), teacher: scrubbed(recent[i].text) }); i--; }
  }
  return out;
}

/** The duplex floor's sticky partial-safety state on the request (never trusted to subtract). */
const pendingSafetyOf = (body) => !!body?.duplex?.safetyPending;

/**
 * PURE. Round 4 (4A patch request 10): TurnRequest.replyFiltered >= 2 (the realtime reply and its one fresh retry were both
 * blocked by the content filter) as a distress flag on the turn, exactly like the blocked text reply's path. It can only ADD:
 * an already-distressed turn keeps its kind, a turn without the hint (or with 1) is returned unchanged, and a turn with no
 * classification (the lane-resume turn) gets a no-evidence one carrying the flag.
 */
export function withReplyFiltered(cls, body, fast = null) {
  if (!(Number(body?.replyFiltered) >= 2) || cls?.flags?.distress) return cls;
  // the source is the content filter's, as on the blocked text reply's path: the incident and the trace say so (incidentOf)
  return { ...(cls ?? { outcome: "no_evidence", confidence: 1 }), source: "content_filter",
    flags: { ...(cls?.flags ?? fast?.flags ?? {}), distress: true, distressKind: cls?.flags?.distressKind ?? "content_filter" } };
}

/** PURE. The safeguarding incident a classified turn opens (its source and family), or null. Exported for tests. */
export function incidentOf(cls) {
  return cls?.flags?.distress
    ? { source: cls.source === "predicate" ? "predicate" : cls.source === "content_filter" ? "content_filter" : "classifier", family: cls.flags.distressKind } : null;
}

/**
 * dc-r8-director22 R: what a child's line can be is decided by what she last asked. One place for the reader's readings that depend
 * on her last turn (the aside-question and give-up rules beside it in planTurn keep their own comments):
 * - a stop said in code's words ("bye", "aaj ke liye itna hi") is a stop whether or not the model flagged it;
 * - a yes or an acknowledgement alone ("haan", "haan, samajh aaya", "achha") is a yes, never an answer graded against a card whose key
 *   is not itself yes or no;
 * - while her teach-back is open, a line is its answer or a non-answer: no request is read from it but a stop.
 */
const YES_ONLY = /^(?:(?:haan|han|ha|haanji|ji|ji\s+haan|achha|acha|accha|theek(?:\s+hai)?|thik(?:\s+hai)?|ok|okay|hmm+|samajh\s+(?:aaya|aa\s+gaya|gaya|gayi)|got\s+it|yes|yeah|mujhe\s+lagta\s+hai\s+haan)[\s,.!]*)+$/iu;
const ACK_WORD = /(?<![\p{L}])(?:samajh|theek|thik|achha|acha|accha|ok|okay|got\s+it|hmm+)(?![\p{L}])/iu;
const YES_NO_KEY = /^(?:haan|nahi|nahin|yes|no|sahi|galat|true|false)\b/i;
export function readByAsked(state, cls, text, kit = null) {
  if (!cls || cls.source === "chip" || cls.flags?.distress) return cls;
  const t = text.trim();
  // (but "go on" with no stop word in it is never a stop — the walk's own rule, state.js GO_ON)
  if (!cls.flags?.wantsToStop && wantsToStop(t) && !/\d/.test(t) && !(GO_ON.test(t) && !STOP_WORD.test(t))) cls = { ...cls, flags: { ...(cls.flags ?? {}), wantsToStop: true } };
  if (cls.flags?.wantsToStop) return cls;
  const item = state?.activeItemId && kit ? findItem(state, kit, state.activeItemId) : null;
  // (a bare "haan" / "yes" to a card is still an answer: only a line that says it understood or agrees — "samajh aaya", "theek hai" — is the yes)
  if (["correct", "incorrect", "partial", "misconception"].includes(cls.outcome) && YES_ONLY.test(t) && ACK_WORD.test(t) && !(item && YES_NO_KEY.test(String(item.answer ?? "").trim())))
    cls = { ...cls, outcome: "no_evidence", confidence: 1, yes: true };
  // (the teach-back's own answer: read against its key here, the same reading the walk acts on)
  const tbRead = teachbackReading(state, kit, t);
  if (tbRead) cls = { ...cls, outcome: tbRead, confidence: 1 };
  // (dc-r8-director23 R2, c5-t02 steady 141: a line after the closing key's check-in was graded "incorrect" — with the key said there is
  // nothing on the table to answer: never graded)
  // (d34 wrap reply: and a reply to the wrap's own question — its second turn due — is the wrap's reply, never graded)
  if ((state?.phase === "teachback" && state?.teachbackKeyed) || state?.phase === "done" || state?.wrapTwo) cls = { ...cls, outcome: "no_evidence", confidence: 1, misconceptionId: undefined };
  // (to-brain 056 A1: while the closing question is open it is a question like any other — a request there is a request, as at a card
  // (state.js closingOpen); after its key, or in the wrap, a line asks for nothing)
  if (state?.phase === "teachback" && cls.request && !["stop", "goodbye", "end", "break"].includes(cls.request.type) && !closingOpen(state)) { const { request: _r, ...rest } = cls; cls = rest; }
  return cls;
}

/** The joint kinds a turn's line actually says: those of guard.jointsUsed whose words (guard[kind]) are in the line. */
/** The joint counts after a turn: each joint said counted once; d37 RULING-G item 8: with the form's place in its rotation (the seam pass's
 *  picks, help.js rotationDone, kept as "<kind>~done"), so a form taken out of turn is not said again before the others. */
export function countJoints(jointN, guard, reply) {
  const jn = { ...(jointN ?? {}) };
  for (const k of jointsSaid(guard, reply)) {
    const n = jn[k] ?? 0, p = guard?.jointPicks?.[k];
    if (p && p.ix >= 0 && p.len) jn[`${k}~done`] = rotationDone(p.len, n, jn[`${k}~done`], p.ix);
    jn[k] = n + 1;
  }
  return jn;
}
export function jointsSaid(guard, reply) {
  const line = String(reply ?? "").toLowerCase();
  return (guard?.jointsUsed ?? []).filter((k) => typeof guard[k] !== "string" || line.includes(String(guard[k]).toLowerCase().replace(/[.!?]+$/, "")));
}
