// Round d41, order ST (docs/design/round7/rounds/d41/ORDER-templates.md): four boards the d39 reads could not draw, each a
// parameter of an existing template, drawn only with ops the client already draws through the same geometry
// (shared/whiteboard.js), its second view decided in altCall, its parameters ranged in the checker.
//   1. equal-groups@1 `heap`: N things in one heap, no groups (the c4 pencil worked example).
//   2. wholes@1 `shadeAt`: which pieces of a whole are coloured, by place (the middle piece of three, c6-ch07-t01).
//   3. shape@1 `oval` with no written radii (c4-ch01-t02's egg: the labels answered the card).
//   4. number-line-scale@1 `spans`: the count of spaces written on the span between two ticks, not on the end mark (c4-ch06-t01).
//   5. lines@1 cross `straight`: the straight angle on line 1, written 180° (main's item 5, S7's Q3, c7-ch05-t01).
// Every drawing is true of its parameters; out-of-range parameters are refused; the checker's figure rules run on a script
// that uses it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { expand } from "../server/forge/explainer/templates.js";
import { resolveBoardRef, certifyBoardRef } from "../server/forge/explainer/board-ref.js";
import { altCall } from "../server/stagecraft/board-first.js";
import { drawnCounts } from "../server/studio/qa/semantics.js";
import { boardWords } from "../server/brain/board-words.js";
import { LIMITS, braceGeometry, opGeometry } from "../shared/whiteboard.js";
import { BOARD_WORDS, ownWordsOf, SPAN_COUNT_WORDS } from "../server/forge/explainer/templates.js";
import { pictureTurn } from "../server/stagecraft/board-first.js";
/** Her picture line over a held board's second view (the picture turn's own caption). */
const viewLine = (ref) => pictureTurn({ intent: { intentId: "d41", lessonId: "d41", kind: "whiteboard", style: { band: "B3" }, boardRef: ref,
  scriptBeat: { kind: "check", ownBoard: true, answers: [] }, held: { board: ref, unit: "u" }, request: { kind: "show" } }, line: { text: "" }, mode: "fresh" })?.line ?? "";
import * as C from "../scripts/lesson-scripts/check.mjs";

const ok = (call) => { const x = expand(call); assert.ok(x.ok, `${JSON.stringify(call)}: ${x.errors.join()}`); assert.ok(x.script.ops.length <= LIMITS.maxOps, `${x.script.ops.length} ops`); return x; };
const refused = (call, why) => { const x = expand(call); assert.equal(x.ok, false, `${JSON.stringify(call)} drew`); if (why) assert.ok(x.errors.some((e) => e.startsWith(why)), `${JSON.stringify(call)}: ${x.errors.join()}`); };
const texts = (sc) => sc.ops.filter((o) => o.op === "text" || o.op === "label").map((o) => String(o.text));
const inBoard = (sc) => sc.ops.every((o) => !o.c || (o.c[0] - (o.r ?? 0) >= 0 && o.c[0] + (o.r ?? 0) <= sc.board.w && o.c[1] - (o.r ?? 0) >= 0 && o.c[1] + (o.r ?? 0) <= sc.board.h));
/** The checker's error lines a script gains when one of its boards is replaced (structure, boards and captions, all in memory). */
/** A live script, else a staged one (read as the checker reads them). */
const scriptAt = (topic) => { const live = new URL(`../data/lesson-scripts/${topic}.json`, import.meta.url);
  return JSON.parse(readFileSync(existsSync(live) ? live : new URL(`../data/lesson-scripts-staged/${topic}.json`, import.meta.url), "utf8")); };
async function errorsGained(topic, edit) {
  const kit = C.kitTopic(topic);
  const all = async (s) => [...C.structureErrors(s, kit), ...(await C.boardErrors(s, kit)).errors, ...C.d30Errors(s)];
  const before = await all(scriptAt(topic));
  const s = scriptAt(topic);
  edit(s);
  return (await all(s)).filter((e) => !before.includes(e));
}

// ───────────────────────────── 1. a heap ─────────────────────────────

test("heap: N things in one heap — N dots, no group container, no sum; the title as written; the same heap every time", () => {
  for (const N of [2, 7, 15, 24, 40]) {
    const x = ok({ template: "equal-groups@1", heap: N });
    const dots = x.script.ops.filter((o) => o.op === "circle");
    assert.equal(dots.length, N, `${N} things drawn`);
    assert.equal(x.script.ops.filter((o) => ["ellipse", "rect", "numwork", "line", "move"].includes(o.op)).length, 0, "no groups, no sum, no dealing");
    assert.deepEqual(texts(x.script), [], "nothing written without a title");
    // no two things touch (each is seen as one), all inside the board
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) assert.ok(Math.hypot(dots[i].c[0] - dots[j].c[0], dots[i].c[1] - dots[j].c[1]) >= dots[i].r * 2 + 2, `${N}: dots ${i} and ${j} touch`);
    assert.ok(inBoard(x.script), `${N}: inside the board`);
    assert.equal(x.facts.counts.heap, N);
    assert.equal(x.facts.counts.groups, undefined);
    // the gate's own reading of the board: things, and no groups among them
    assert.deepEqual(drawnCounts(x.script.ops).groups, []);
    assert.equal(drawnCounts(x.script.ops).families.find((f) => f.kind === "dot")?.n, N);
    assert.deepEqual(x.script, expand({ template: "equal-groups@1", heap: N }).script, "the same every time");
  }
  const t = ok({ template: "equal-groups@1", heap: 15, title: "15 pencil" });
  assert.deepEqual(texts(t.script), ["15 pencil"]);
  // the title sits above the heap
  const title = t.script.ops.find((o) => o.op === "text"), dots = t.script.ops.filter((o) => o.op === "circle"), top = Math.min(...dots.map((o) => o.c[1] - o.r));
  assert.ok(title.at[1] + 14 < top && top - title.at[1] < 50, "the title is over the heap, clear of it, with no empty band between");
  // the heap is centred across the board (review C5)
  for (const N of [2, 15, 40]) { const d = ok({ template: "equal-groups@1", heap: N }).script.ops; const xs = d.map((o) => o.c[0]);
    assert.ok(Math.abs((Math.min(...xs) + Math.max(...xs)) / 2 - 200) < 0.6, `${N}: centred`); }
  assert.equal(t.facts.onScreen.shape, "drawing", "Brain's screen shape for a heap is a drawing, never groups");
});

test("heap: refused out of range and with any groups' parameter", () => {
  for (const heap of [0, 1, 41, 100, 2.5, "15", null]) refused({ template: "equal-groups@1", heap }, "heap_range");
  for (const extra of [{ groups: 3 }, { each: 5 }, { sizes: [5, 5, 5] }, { as: "rows" }, { hideResult: true }, { showSum: false }, { equalTo: { groups: 3, each: 5 } }])
    refused({ template: "equal-groups@1", heap: 15, ...extra }, "heap_with_groups");
  refused({ template: "equal-groups@1", heap: 15, title: "x".repeat(40) }, "groups_title");
  // its title names this heap: no other number, no groups, no sum (review B1)
  for (const title of ["12 pencil", "3 groups of 5", "15 = 3 × 5", "5 samooh", "3 x 5"]) {
    refused({ template: "equal-groups@1", heap: 15, title }, "heap_title");
    assert.equal(C.rangeOk({ template: "equal-groups@1", params: { heap: 15, title } }), false, title);
  }
  for (const title of ["15 pencil", "pencil", "box mein pencil"]) assert.equal(C.rangeOk({ template: "equal-groups@1", params: { heap: 15, title } }), true, title);
  // the groups' own forms draw exactly as before (pinned in full by the snapshot tests of the live scripts)
  assert.ok(ok({ template: "equal-groups@1", groups: 3, each: 5 }).facts.counts.groups === 3);
});

test("heap: a board ref that resolves and certifies against her line; no second view (any rows or grid of the same things would group them)", async () => {
  const ref = { template: "equal-groups@1", params: { heap: 15, title: "15 pencil" } };
  assert.equal(resolveBoardRef(ref).ok, true);
  const cert = await certifyBoardRef(ref, { line: "Dekho, yeh 15 pencil hain, abhi kisi group mein nahi." });
  assert.ok(cert.ok, JSON.stringify(cert));
  assert.equal(altCall(ref, {}), null);
  assert.equal(C.viewOf(ref), null);
  assert.equal(C.boardKind(ref), "figure", "a heap is no grid: a caption naming a grid over it is refused");
});

test("heap: the checker's rules — range, figure (the heap dealt out is the same collection), words, and a script that uses it", async () => {
  assert.equal(C.rangeOk({ template: "equal-groups@1", params: { heap: 15 } }), true);
  for (const p of [{ heap: 1 }, { heap: 41 }, { heap: 15, groups: 3, each: 5 }]) assert.equal(C.rangeOk({ template: "equal-groups@1", params: p }), false, JSON.stringify(p));
  assert.equal(C.figureOf({ template: "equal-groups@1", params: { heap: 15 } }), C.figureOf({ template: "equal-groups@1", params: { groups: 3, each: 5 } }));
  assert.notEqual(C.figureOf({ template: "equal-groups@1", params: { heap: 15 } }), C.figureOf({ template: "equal-groups@1", params: { groups: 3, each: 4 } }));
  assert.deepEqual(C.wrongKinds("Board par ek jaal hai", "none", C.boardKind({ template: "equal-groups@1", params: { heap: 15 } })), ["grid"]);
  assert.equal(boardWords({ template: "equal-groups@1", params: { heap: 15 } }), "Screen par 15 cheezon ka ek dher hai, abhi group nahi bane.");
  assert.equal(boardWords({ template: "equal-groups@1", params: { heap: 15 } }, "english", "15"), "On the screen is one heap of things, not yet in groups.", "never the card's key");
  // c4-maths-ch05-t01 s2's pencil worked example, drawn on a heap of 15: the board shows the 15 (no "15" not drawn), not the
  // three groups (the checker still says the "3" and "1/3" of the told step are not on it); out of range, it is refused
  const heap = await errorsGained("c4-maths-ch05-t01", (s) => { s.skills[1].workedExample.board = { template: "equal-groups@1", params: { heap: 15, title: "15 pencil" } }; });
  assert.ok(heap.length >= 1 && heap.every((e) => /Learning 023 rule 1/.test(e) && !/"15"/.test(e)), heap.join("\n"));
  const far = await errorsGained("c4-maths-ch05-t01", (s) => { s.skills[1].workedExample.board = { template: "equal-groups@1", params: { heap: 41 } }; });
  assert.ok(far.some((e) => /params out of range \{"heap":41\}/.test(e)) && far.some((e) => /heap_range/.test(e)), far.join("\n"));
});

// ───────────────────────────── 2. pieces coloured by place ─────────────────────────────

const strip = (x) => { const outline = x.script.ops.find((o) => o.id === "w0"); return { x0: outline.at[0], W: outline.w, fills: x.script.ops.filter((o) => o.op === "rect" && o.fill === "accent") }; };

test("shadeAt: on a strip the coloured pieces are exactly the named places — the middle of three lies between 1/3 and 2/3", () => {
  const mid = ok({ template: "wholes@1", as: "bar", wholes: [{ parts: 3, shadeAt: [1], title: "15 cm" }] });
  const { x0, W, fills } = strip(mid);
  assert.equal(fills.length, 1);
  assert.ok(fills[0].at[0] > x0 + W / 3 && fills[0].at[0] + fills[0].w < x0 + (2 * W) / 3, `the coloured piece spans ${fills[0].at[0]}..${fills[0].at[0] + fills[0].w} of ${x0}..${x0 + W}`);
  // several places, in any order, on equal and unequal wholes
  const five = ok({ template: "wholes@1", as: "bar", wholes: [{ parts: 5, shadeAt: [4, 0, 2] }] });
  const f5 = strip(five);
  assert.deepEqual(f5.fills.map((r) => Math.floor(((r.at[0] + r.w / 2 - f5.x0) / f5.W) * 5)).sort(), [0, 2, 4]);
  const uneq = ok({ template: "wholes@1", as: "bar", wholes: [{ parts: 3, equal: false, shadeAt: [0] }] });
  const fu = strip(uneq);
  assert.ok(Math.abs(fu.fills[0].w + 6 - fu.W / 2) < 1, "an unequal whole's first piece is its half, coloured whole");
  assert.equal(mid.facts.counts.wholes[0].shaded, 1);
  assert.match(mid.facts.onScreen.whole1, /1 shaded, piece 2/);
  // shade: n still colours the first n pieces, exactly as before
  const first = strip(ok({ template: "wholes@1", as: "bar", wholes: [{ parts: 3, shade: 1 }] }));
  assert.ok(first.fills[0].at[0] < first.x0 + first.W / 3);
});

test("shadeAt: on a circle the coloured sectors are the named pieces, clockwise from 12 o'clock", () => {
  const x = ok({ template: "wholes@1", wholes: [{ parts: 3, shadeAt: [1] }, { parts: 4, shadeAt: [0, 3] }] });
  const secs = x.script.ops.filter((o) => o.op === "sector");
  assert.deepEqual(secs.map((o) => [Math.round(o.fromDeg), Math.round(o.toDeg)]), [[120, 240], [0, 90], [270, 360]]);
  assert.deepEqual(x.facts.counts.wholes.map((w) => w.shaded), [1, 2]);
  // the same piece on a circle and on its strip: the piece's place is the same (piece 2 of 3)
  assert.match(x.facts.onScreen.whole1, /piece 2/);
});

test("shadeAt: refused out of range, repeated, empty, or with shade", () => {
  for (const w of [{ parts: 3, shadeAt: [3] }, { parts: 3, shadeAt: [-1] }, { parts: 3, shadeAt: [1, 1] }, { parts: 3, shadeAt: [] }, { parts: 3, shadeAt: [0.5] },
    { parts: 3, shadeAt: 1 }, { parts: 3, shade: 1, shadeAt: [1] }, { parts: 2, shadeAt: [0, 1, 0] }]) {
    refused({ template: "wholes@1", wholes: [w] }, "wholes_shade_at");
    refused({ template: "wholes@1", as: "bar", wholes: [w] }, "wholes_shade_at");
    assert.equal(C.rangeOk({ template: "wholes@1", params: { wholes: [w] } }), false, JSON.stringify(w));
  }
  assert.equal(C.rangeOk({ template: "wholes@1", params: { as: "bar", wholes: [{ parts: 3, shadeAt: [1] }] } }), true);
  // the checker's range is the template's: every live and staged wholes board is in it (tests/r8-live-scripts and --all hold the rest)
  assert.equal(C.rangeOk({ template: "wholes@1", params: { wholes: [{ parts: 3, shade: 1 }, { parts: 3, equal: false }] } }), true);
});

test("shadeAt: the second view is the same wholes the other way round, the same places coloured; its caption names the place", () => {
  const ref = { template: "wholes@1", params: { as: "bar", wholes: [{ parts: 3, shadeAt: [1], title: "15 cm" }] } };
  const alt = altCall(ref, {});
  assert.deepEqual(alt, { template: "wholes@1", wholes: [{ parts: 3, shadeAt: [1], title: "15 cm" }], view: "wholes" });
  const secs = ok(alt).script.ops.filter((o) => o.op === "sector");
  assert.deepEqual(secs.map((o) => [Math.round(o.fromDeg), Math.round(o.toDeg)]), [[120, 240]]);
  assert.deepEqual(C.viewOf(ref)?.kind, "circle");
  // the caption names the place on strips (where "doosra" is the second from the left), the count on circles (review B4)
  const onCircles = viewLine(ref);
  assert.ok(/1 rangin/.test(onCircles) && !/doosra/.test(onCircles), onCircles);
  const circ = (shadeAt) => ({ template: "wholes@1", params: { wholes: [{ parts: 3, shadeAt }] } });
  assert.match(viewLine(circ([1])), /doosra tukda rangin/, "the circle's strips view names the place");
  assert.match(viewLine(circ([0, 2])), /pehla aur teesra tukda rangin/);
  const back = altCall({ template: "wholes@1", params: alt }, {});
  assert.equal(back.as, "bar");
  assert.deepEqual(back.wholes, alt.wholes);
});

test("shadeAt: the checker on a script that uses it — c6-ch07-t01's answer strip with its middle piece coloured gains no error, and its numbers are drawn", async () => {
  const at = (s) => s.skills[0].explain[1].ask.answerBoard.params.wholes[2];
  assert.deepEqual(at(C.scriptOf("c6-maths-ch07-t01")), { parts: 3, shade: 1, title: "15 cm: teen 5 cm hisse" }, "the board the reread named (C1)");
  const gained = await errorsGained("c6-maths-ch07-t01", (s) => { const w = at(s); delete w.shade; w.shadeAt = [1]; });
  assert.deepEqual(gained, []);
  const bad = await errorsGained("c6-maths-ch07-t01", (s) => { const w = at(s); w.shadeAt = [1]; });
  assert.ok(bad.some((e) => /params out of range/.test(e)), bad.join("\n"));
  // a coloured piece by place is a coloured piece: the card posed on it shows a shaded whole (answerOnBoard counts it)
  const posed = C.scriptOf("c6-maths-ch07-t01");
  posed.skills[0].explain[1].ask.board = { template: "wholes@1", params: { as: "bar", wholes: [{ parts: 3, shadeAt: [1] }, { parts: 3, shadeAt: [2] }] } };
  assert.ok(C.answerOnBoardErrors(posed).length > C.answerOnBoardErrors(C.scriptOf("c6-maths-ch07-t01")).length);
});

// ───────────────────────────── 3. an oval with no written radii ─────────────────────────────

test("oval with no radii: one closed outline, 3 : 2 across and up, nothing written on it but its name; not a circle", () => {
  for (const params of [{}, { radii: [] }, { name: "anda" }, { name: "anda", centre: "centre" }]) {
    const sc = ok({ template: "shape@1", shape: "oval", ...params }).script;
    const o = sc.ops.find((x) => x.id === "o"), c0 = sc.ops.find((x) => x.id === "ctr").c;
    assert.equal(o.op, "stroke");
    assert.equal(sc.ops.filter((x) => x.op === "circle" && x.r > 10).length, 0, "no circle op");
    assert.equal(sc.ops.filter((x) => /^rad/.test(x.id)).length, 0, "no radius drawn");
    assert.deepEqual(texts(sc).filter((t) => /\d/.test(t)), [], "no length written");
    assert.deepEqual(texts(sc).sort(), [params.centre, params.name].filter(Boolean).sort());
    const xs = o.points.map((p) => p[0] - c0[0]), ys = o.points.map((p) => p[1] - c0[1]);
    const across = (Math.max(...xs) - Math.min(...xs)) / 2, up = (Math.max(...ys) - Math.min(...ys)) / 2;
    assert.ok(Math.abs(across / up - 1.5) < 0.02, `across ${across} : up ${up}`);
    const ds = o.points.map((p) => Math.hypot(p[0] - c0[0], p[1] - c0[1]));
    assert.ok(Math.max(...ds) / Math.min(...ds) > 1.45, "its radius differs round it");
  }
  // one written radius still cannot say which oval; two equal ones are a circle
  refused({ template: "shape@1", shape: "oval", radii: ["3 cm"] }, "oval_radii");
  refused({ template: "shape@1", shape: "oval", radii: ["3 cm", "3 cm"] }, "oval_is_circle");
  // the written forms draw as before
  assert.deepEqual(texts(ok({ template: "shape@1", shape: "oval", radii: ["3 cm", "2 cm"], name: "anda" }).script).sort(), ["2 cm", "3 cm", "anda"]);
});

test("oval with no radii: its second view is the radii view — three radii unlabelled, the longest, the shortest and one between", () => {
  const ref = { template: "shape@1", params: { shape: "oval", centre: "centre", name: "anda" } };
  const alt = altCall(ref, {});
  assert.deepEqual(alt, { template: "shape@1", shape: "oval", centre: "centre", name: "anda", threeRadii: true, view: "radii" });
  const sc = ok(alt).script, rads = sc.ops.filter((x) => /^rad\d$/.test(x.id)), o = sc.ops.find((x) => x.id === "o");
  assert.equal(rads.length, 3);
  const L = rads.map((r) => Math.hypot(r.to[0] - r.from[0], r.to[1] - r.from[1]));
  assert.ok(Math.abs(L[0] / L[1] - 1.5) < 0.02 && L[2] < L[0] && L[2] > L[1], `three different lengths ${L}`);
  // the between radius points up-left, clear of the centre's label leader (bottom left)
  assert.ok(rads[2].to[0] < rads[2].from[0] && rads[2].to[1] < rads[2].from[1]);
  for (const r of rads) assert.ok(o.points.some((p) => Math.hypot(p[0] - r.to[0], p[1] - r.to[1]) < 6), "each radius ends on the outline");
  assert.deepEqual(texts(sc).sort(), ["anda", "centre"], "no length written in the view either");
  assert.equal(C.viewOf(ref)?.view, "radii");
});

test("oval with no radii: the checker on a script that uses it — c4-ch01-t02's egg without its 3 cm / 2 cm gains no error", async () => {
  const egg = (s) => s.skills[2].checks[2].board;
  assert.deepEqual(egg(scriptAt("c4-maths-ch01-t02")).params, { shape: "oval", centre: "centre", radii: ["3 cm", "2 cm"], name: "anda" }, "the board the third reader named");
  assert.deepEqual(await errorsGained("c4-maths-ch01-t02", (s) => { delete egg(s).params.radii; }), []);
  const one = await errorsGained("c4-maths-ch01-t02", (s) => { egg(s).params.radii = ["3 cm"]; });
  assert.ok(one.some((e) => /oval_radii/.test(e)), one.join("\n"));
  assert.equal(boardWords({ template: "shape@1", params: { shape: "oval", name: "anda" } }), "Screen par ek anda hai.");
});

// ───────────────────────────── 4. a span label on a scale ─────────────────────────────

const scale = (p) => ({ template: "number-line-scale@1", from: 0, to: 10, step: 1, ...p });
/** The x of a value on the scale, read from its own tick labels (the numwork line's geometry). */
const xOfScale = (sc, v) => { const nl = sc.ops.find((o) => o.op === "numwork"); const [a, b] = nl.range; return nl.at[0] + 12 + ((v - a) / (b - a)) * (nl.w - 24); };

test("span: a brace under the line from tick to tick, its label at the span's middle — on no mark — the count of spaces by default", () => {
  const x = ok(scale({ marks: [{ value: 3, label: "3" }, { value: 9, label: "9" }], spans: [{ from: 3, to: 9 }], lang: "hi" }));
  const sc = x.script, br = sc.ops.find((o) => o.op === "brace"), lab = sc.ops.find((o) => o.id === `${br.id}.l`), nl = sc.ops.find((o) => o.op === "numwork");
  assert.equal(br.side, "down");
  assert.ok(Math.abs(br.from[0] - xOfScale(sc, 3)) < 0.2 && Math.abs(br.to[0] - xOfScale(sc, 9)) < 0.2, "from the 3 tick to the 9 tick");
  assert.ok(br.from[1] > nl.at[1] + 20, "under the line and its numbers");
  assert.equal(lab.text, "6 khaane");
  assert.ok(Math.abs(lab.at[0] - (xOfScale(sc, 3) + xOfScale(sc, 9)) / 2) < 0.5, "the label sits at the span's middle");
  assert.ok(Math.abs(lab.at[0] - xOfScale(sc, 9)) > 40, "not on the end mark");
  // the brace's apex under the label, and the label under the brace
  assert.ok(lab.at[1] > braceGeometry(br).apex[1]);
  assert.match(x.facts.onScreen.span1, /^3 to 9: 6 khaane$/);
  assert.ok(texts(ok(scale({ spans: [{ from: 3, to: 4 }] })).script).includes("1 space"));
  // a scale of 20s: 20 to 60 is 2 spaces, and "40 m" (its length) may be written instead
  assert.ok(texts(ok({ template: "number-line-scale@1", from: 0, to: 100, step: 20, spans: [{ from: 20, to: 60 }] }).script).includes("2 spaces"));
  assert.ok(texts(ok({ template: "number-line-scale@1", from: 0, to: 100, step: 20, spans: [{ from: 20, to: 60, label: "40 m" }] }).script).includes("40 m"));
  // "?" is the asked span: a slot, nothing counted
  const q = ok(scale({ spans: [{ from: 3, to: 9, label: "?" }] })).script;
  const ql = q.ops.find((o) => o.id === "span0.l");
  assert.equal(ql.text, "?");
  assert.equal(ql.ink, "mark");
  assert.ok(!texts(q).some((t) => /\d+ (?:spaces|khaane)/.test(t)));
  // two spans: the second under the first, both readable; the board grows rather than cut one
  const two = ok(scale({ spans: [{ from: 3, to: 9 }, { from: 3, to: 7, label: "4 cm" }] })).script;
  const b1 = two.ops.filter((o) => o.op === "brace")[1];
  assert.ok(b1.from[1] > two.ops.find((o) => o.id === "span0.l").at[1], "the second span under the first's label");
  assert.ok(two.board.h >= Math.max(...two.ops.filter((o) => o.op === "text").map((o) => o.at[1])));
});

test("span: refused out of range, off the ticks, empty, three of them, the same twice, or a number that is not the span's", () => {
  for (const spans of [[], [{ from: 3, to: 3 }], [{ from: 9, to: 3 }], [{ from: 3, to: 11 }], [{ from: -1, to: 3 }], [{ from: 3.5, to: 9 }], {}, [{ from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }], [{ from: 3, to: 9 }, { from: 3, to: 9 }]]) {
    assert.equal(expand(scale({ spans })).ok, false, JSON.stringify(spans));
    assert.equal(C.rangeOk({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, spans } }), false, JSON.stringify(spans));
  }
  refused({ template: "number-line-scale@1", from: 0, to: 100, step: 20, spans: [{ from: 20, to: 50 }] }, "scale_span_range");
  refused(scale({ spans: [{ from: 3, to: 9, label: "9" }] }), "scale_span_label_value");
  refused(scale({ spans: [{ from: 3, to: 9, label: "7 khaane" }] }), "scale_span_label_value");
  refused(scale({ spans: [{ from: 3, to: 9, label: "x".repeat(40) }] }), "scale_span_label");
  // on a scale of 2s each number is read by its word: before khaane / spaces / gaps the count (6), else the length (12) — review A1
  const two = (label) => ({ template: "number-line-scale@1", from: 0, to: 20, step: 2, spans: [{ from: 4, to: 16, label }] });
  for (const label of ["6 khaane", "12 cm", "6 spaces, 12 cm", "12"]) { assert.ok(expand(two(label)).ok, label); assert.equal(C.rangeOk({ template: two(label).template, params: two(label) }), true, label); }
  for (const label of ["12 khaane", "6 cm", "12 spaces", "6"]) { refused(two(label), "scale_span_label_value"); assert.equal(C.rangeOk({ template: two(label).template, params: two(label) }), false, label); }
  // a label too wide for the room at the scale's end is refused by name (review C4)
  refused(scale({ spans: [{ from: 9, to: 10, label: "1 khaana poora yahan" }] }), "scale_span_label_room");
  for (const label of ["9", "7 khaane"]) assert.equal(C.rangeOk({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, spans: [{ from: 3, to: 9, label }] } }), false, label);
  assert.equal(C.rangeOk({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, marks: [{ value: 3 }], spans: [{ from: 3, to: 9, label: "6 cm" }] } }), true);
  // a scale without spans draws as before (every live and staged scale board is pinned by the scripts' own tests)
  assert.equal(ok(scale({ marks: [{ value: 3 }] })).script.ops.filter((o) => o.op === "brace").length, 0);
});

test("span: its words are template words on its own board only, the ref's numbers are drawn and freed, and there is no second view", async () => {
  // (review B2: never on every board — BOARD_WORDS is as before)
  for (const w of ["khaana", "khaane", "space", "spaces"]) assert.ok(!BOARD_WORDS.includes(w), w);
  // (S4 Q5, main M13: the one list of count words — the label's reader and the template's own words — on a scale with a span)
  for (const spans of [[{ from: 3, to: 9 }], [{ from: 3, to: 9, label: "6 chhalaang" }]])
    assert.deepEqual(ownWordsOf({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, spans } }), [...SPAN_COUNT_WORDS]);
  for (const w of ["khaana", "khaane", "space", "spaces", "chhalaang", "chhalaangein", "jump", "jumps"]) assert.ok(SPAN_COUNT_WORDS.includes(w), w);
  for (const r of [{ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1 } }, { template: "compare@1", params: {} }])
    assert.deepEqual(ownWordsOf(r), [], JSON.stringify(r));
  // the default label certifies in either language, over a line that never says "spaces"
  assert.ok((await certifyBoardRef({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, marks: [{ value: 3, label: "3" }, { value: 9, label: "9" }], spans: [{ from: 3, to: 9 }] } }, { line: "Sahi! 3 se 9 tak 6 hain, toh crayon 6 cm lamba hai." })).ok);
  const ref = { template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, marks: [{ value: 3, label: "3" }, { value: 9, label: "9" }], spans: [{ from: 3, to: 9, label: "6 khaane" }] } };
  const cert = await certifyBoardRef(ref, { line: "Sahi! 3 se 9 tak 6 khaane hain, toh crayon 6 cm lamba hai." });
  assert.ok(cert.ok, JSON.stringify(cert));
  // the span label the ref authors must be drawn: a span the template refuses fails the ref, never the screen
  assert.equal((await certifyBoardRef({ ...ref, params: { ...ref.params, spans: [{ from: 3, to: 9, label: "7 khaane" }] } }, { line: "3 se 9 tak" })).ok, false);
  assert.equal(altCall(ref, {}), null);
  assert.equal(C.viewOf(ref), null);
  assert.equal(C.figureOf(ref), C.figureOf({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, marks: [{ value: 3, label: "yahan se" }] } }), "the span is no part of the posed figure: a card posed on the bare scale may close on it");
  assert.equal(boardWords(ref), "Screen par 0 se 10 tak ki line hai; 3 se 9 tak 6 khaane.");
  assert.equal(boardWords(ref, "english", "6"), "On the screen is a number line from 0 to 10.", "never the card's key");
  assert.equal(boardWords({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1 } }), null, "a scale without a span is not described, as before");
  // an asked span is never said with its "?" (review B3)
  assert.equal(boardWords({ template: "number-line-scale@1", params: { from: 0, to: 10, step: 1, spans: [{ from: 3, to: 9, label: "?" }] } }), "Screen par 0 se 10 tak ki line hai.");
});

test("span: the checker on a script that uses it — c4-ch06-t01's crayon answer board with 6 khaane on the span, not on the 9", async () => {
  const ab = (s) => s.skills[0].explain[0].ask.answerBoard;
  assert.deepEqual(ab(scriptAt("c4-maths-ch06-t01")).params.marks, [{ value: 3, label: "3" }, { value: 9, label: "6 khaane" }], "the board the reader named (Pass 6 C)");
  const gained = await errorsGained("c4-maths-ch06-t01", (s) => { ab(s).params.marks = [{ value: 3, label: "3" }, { value: 9, label: "9" }]; ab(s).params.spans = [{ from: 3, to: 9, label: "6 khaane" }]; });
  assert.deepEqual(gained, []);
  const byDefault = await errorsGained("c4-maths-ch06-t01", (s) => { ab(s).params.marks = [{ value: 3, label: "3" }, { value: 9, label: "9" }]; ab(s).params.spans = [{ from: 3, to: 9 }]; });
  assert.deepEqual(byDefault, []);
  const wrong = await errorsGained("c4-maths-ch06-t01", (s) => { ab(s).params.spans = [{ from: 3, to: 9, label: "9 khaane" }]; });
  assert.ok(wrong.some((e) => /params out of range/.test(e)), wrong.join("\n"));
});

// ───────────────────────────── 5. the straight angle on a crossing ─────────────────────────────

test("straight: one arc from line 1's right ray round to its left ray, above it, written 180° clear of the arc and of every label", () => {
  for (let deg = 20; deg <= 160; deg += 7) for (const straight of [true, "?"]) {
    const x = ok({ template: "lines@1", kind: "cross", deg, ends: ["A", "B", "C", "D"], point: "O", angles: [{ at: 1, value: deg }, { at: 2, value: 180 - deg }, { at: 3, value: "?" }], straight });
    const sc = x.script, arc = sc.ops.find((o) => o.id === "straight"), t = sc.ops.find((o) => o.id === "straightT"), l1 = sc.ops.find((o) => o.id === "l1");
    const O = [(l1.from[0] + l1.to[0]) / 2, (l1.from[1] + l1.to[1]) / 2];
    const ds = arc.points.map((p) => Math.hypot(p[0] - O[0], p[1] - O[1]));
    assert.ok(Math.max(...ds) - Math.min(...ds) < 0.5, "a circular arc round the crossing");
    assert.ok(Math.abs(arc.points[0][1] - O[1]) < 0.5 && arc.points[0][0] > O[0] && Math.abs(arc.points.at(-1)[1] - O[1]) < 0.5 && arc.points.at(-1)[0] < O[0], "from the right ray to the left ray");
    assert.ok(arc.points.every((p) => p[1] <= O[1] + 0.5), "above line 1: angles 1 and 2");
    assert.equal(t.text, straight === true ? "180°" : "?");
    const tb = opGeometry(t).box;
    assert.ok(!arc.points.some((p) => p[0] >= tb.x && p[0] <= tb.x + tb.w && p[1] >= tb.y && p[1] <= tb.y + tb.h), `${deg}: the words clear of the arc`);
    assert.ok(tb.y >= 0, `${deg}: inside the board`);
    // every angle label stays inside the arc (they are the parts the straight angle is made of)
    for (const a of sc.ops.filter((o) => /^a\d$/.test(o.id))) assert.ok(Math.hypot(a.at[0] - O[0], a.at[1] - O[1]) < 108, `${deg}: ${a.text} inside the arc`);
    assert.deepEqual(x.facts.counts.angles, straight === true ? [deg, 180 - deg, 180] : [deg, 180 - deg]);
  }
  // without it the crossing draws as before (the live and staged lines boards are pinned by the scripts' own tests)
  assert.equal(ok({ template: "lines@1", kind: "cross", deg: 50, angles: [{ at: 1, value: 50 }] }).script.ops.some((o) => o.id === "straight"), false);
});

test("straight: refused on parallel lines and in any other form; no second view (a crossing has none yet)", () => {
  for (const straight of [false, 180, "180", "yes", null]) refused({ template: "lines@1", kind: "cross", deg: 50, straight }, "lines_straight");
  refused({ template: "lines@1", kind: "parallel", transversal: { deg: 60 }, straight: true }, "lines_straight");
  const ref = { template: "lines@1", params: { kind: "cross", deg: 50, angles: [{ at: 1, value: 50 }, { at: 2, value: 130 }], straight: true } };
  assert.equal(resolveBoardRef(ref).ok, true);
  assert.equal(altCall(ref, {}), null);
  assert.equal(C.viewOf(ref), null);
  assert.equal(C.figureOf(ref), C.figureOf({ template: "lines@1", params: { kind: "cross", deg: 50, angles: [{ at: 1, value: 50 }, { at: 2, value: "?" }] } }), "the straight angle is no part of the posed figure");
});

test("straight: the checker on a script that uses it — c7-ch05-t01 s1 e1's reason states 180 over a board that now draws it", () => {
  const s = scriptAt("c7-maths-ch05-t01"), e1 = (x) => x.skills[0].explain[0].ask;
  assert.match(e1(s).why.hi, /180/);
  const d = (x) => C.d35ReportLines(x).filter((l) => /s1\/e1\.why: states "180"/.test(l));
  assert.equal(d(s).length, 1, "before: 180 is said over a crossing that does not write it");
  e1(s).answerBoard.params.straight = true;
  assert.deepEqual(d(s), []);
});

// ───────────────────────────── after the stop: S4 Q5 (main M13) ─────────────────────────────

test("S4 Q5: a span label counts its spaces as jumps too — chhalaang / chhalaangein / jumps before a number is the count, as khaane", () => {
  const scale2 = (label) => ({ template: "number-line-scale@1", from: 0, to: 20, step: 2, spans: [{ from: 4, to: 16, label }] });
  const scale1 = (label) => ({ template: "number-line-scale@1", from: 0, to: 10, step: 1, spans: [{ from: 3, to: 9, label }] });
  const both = (call, want) => { assert.equal(expand(call).ok, want, `${call.spans[0].label}: expand`); assert.equal(C.rangeOk({ template: call.template, params: call }), want, `${call.spans[0].label}: checker`); };
  for (const l of ["6 chhalaang", "6 chhalaangein", "6 jumps"]) both(scale1(l), true);
  for (const l of ["6 chhalaang", "6 chhalaangein", "6 jumps"]) both(scale2(l), true);
  // a count word before the length is refused: 12 over 6 spaces on a scale of 2s
  for (const l of ["12 chhalaang", "12 chhalaangein", "12 jumps"]) { both(scale2(l), false); refused(scale2(l), "scale_span_label_value"); }
  // a number before any other word is still the length
  for (const l of ["12 cm", "12 m", "12 kadam"]) both(scale2(l), true);
  for (const l of ["6 cm", "6 kadam"]) both(scale2(l), false);
  // the drawn label is the authored one; the default stays "N khaane"
  assert.ok(texts(ok({ ...scale1("6 chhalaang"), lang: "hi" }).script).includes("6 chhalaang"));
  assert.ok(texts(ok({ ...scale1(undefined), spans: [{ from: 3, to: 9 }], lang: "hi" }).script).includes("6 khaane"));
});
