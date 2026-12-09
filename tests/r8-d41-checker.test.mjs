// Round d41 order SK (docs/design/round7/rounds/d41/ORDER-checker.md): the checker rules round d39's readers applied by hand.
// Each rule on a failing example built from its source row (the row as it stood when the reader found it, written into today's
// script) and a passing one (the script as it is today, or the row cured). Then the gate: every D41_SEEN row still fires, the nine
// live and worked scripts pass d41Errors, a row taken off the list fails, a listed row the rule no longer fires on fails.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { remediationCardValueHits, wrongIsNextKeyHits, answerLabelHits, remediationBarsUnsaidHits, remediationWordNumberHits, captionViewOf,
  d30Errors, d41Errors, d41Hits, d41ReportLines, D41_SEEN, numbersSaid, numberWordsSaid, fractionsNamed, keyValueOf, walkCards, routedCards, askingNumberHits, deadCaptionLines, askingReadLines, canonFormHits } from "../scripts/lesson-scripts/check.mjs";
import { scriptBoardSpoken, scriptLineSays, altCall } from "../server/stagecraft/board-first.js";

const LIVE = ["c4-maths-ch05-t01", "c5-maths-ch02-t01", "c5-maths-ch02-t02", "c5-maths-ch02-t03", "c6-maths-ch06-t01", "c6-maths-ch07-t01"];
const WORKED = ["c4-maths-ch01-t02", "c4-maths-ch06-t01", "c6-maths-ch07-t03"];
const load = (d, t) => JSON.parse(readFileSync(new URL(`../data/${d}/${t}.json`, import.meta.url), "utf8"));
const script = (t) => load(LIVE.includes(t) ? "lesson-scripts" : "lesson-scripts-staged", t);
const ats = (hits) => [...new Set(hits.map((h) => h.at))];

// ---- the readings the rules share
test("d41: number words are numbers — 'do' only before a thing counted, 'ek' and 'aadha' only for rule 4's counts", () => {
  assert.deepEqual([...numbersSaid("ribbon ko do gaps mein kaatna ho toh ek chalk ka mark; teen gaps mein do marks")].sort(), ["2", "3"]);
  assert.deepEqual([...numbersSaid("Hisse phir mila do toh pehli patti ban jaati hai.")], []);
  assert.deepEqual([...numbersSaid("bata do ki kitne hain")], []);
  assert.deepEqual([...numbersSaid("the two angles add to 180, the other two at the ends")].sort(), ["180"]);
  assert.deepEqual([...numberWordsSaid("8 gap aur nau bachche")], ["9"]);
  assert.deepEqual([...numbersSaid("ek hissa rangeen, aadhi patti", { ek: true })].sort(), ["1", "1/2"]);
  assert.deepEqual([...numbersSaid("naunva gap", { ordinals: true })], ["9"]);
  assert.deepEqual([...fractionsNamed("Pehli patti mein 12 mein se 9 rangeen, doosri mein chaar mein se teen.")].sort(), ["3/4", "9/12"]);
  assert.deepEqual([...fractionsNamed("kul 3 se 6, rangeen 2 se 4")], []);
  assert.equal(keyValueOf("7 dost"), "7");
  assert.equal(keyValueOf("aath dost"), "8");
  assert.equal(keyValueOf("3/8 litre"), "3/8");
  assert.equal(keyValueOf("paanch bata teen"), null);
  assert.equal(keyValueOf("5 tihaai"), null);
  assert.equal(keyValueOf("ten twelfths"), null);
  assert.equal(keyValueOf("2 se guna"), null);
  assert.equal(keyValueOf("kam"), null);
});

// ---- rule 1
test("d41 rule 1: s3 rem[1] of c6-ch07-t03 as the reread found it (9/12 and 3/4, said and drawn) fails; as it is today it passes", () => {
  const s = script("c6-maths-ch07-t03"), r = s.skills[2].remediation[1];
  assert.deepEqual(remediationCardValueHits(s).filter((h) => h.at.startsWith("c6-maths-ch07-t03-s3/remediation[1]")), []);
  r.say = { hi: "Pehli patti mein 12 mein se 9 rangeen, doosri mein 4 mein se 3. Numbers alag, par rang dono mein ek hi jagah tak hai. Isliye rang ki tulna karo: dono ko lowest terms mein lao.", en: "x" };
  r.sayAlt = { hi: "9/12 ke upar aur neeche ko 3 se bhaag do: 9 ÷ 3 = 3, 12 ÷ 3 = 4, toh 3/4. Numbers chhote ho gaye, par bhinn utna hi raha.", en: "x" };
  r.board = { template: "fraction-bars@1", params: { bars: [{ parts: 12, shade: 9, label: "" }, { parts: 4, shade: 3, label: "" }] } };
  const h = remediationCardValueHits(s).filter((x) => x.at.startsWith("c6-maths-ch07-t03-s3/remediation[1]"));
  const got = h.map((x) => `${x.at.split("]").at(-1)} ${x.how} ${x.value}`).sort();
  assert.deepEqual(got, [".board draws 3/4", ".board draws 9/12", ".say names 3/4", ".say names 9/12", ".sayAlt names 3/4", ".sayAlt names 9/12"]);
  assert.ok(h.some((x) => x.value === "9/12" && x.from === "c6-maths-ch07-t03-s3/e3"), "9/12 from e3, which routes to it");
  assert.ok(h.some((x) => x.value === "3/4" && /remediation\[1\]\.then/.test(x.from)), "3/4, the follow-up card's 6/8 and 15/20 in lowest terms");
  assert.ok(d41Errors(s).some((e) => /s3\/remediation\[1\]\.say: names 9\/12.*\(round d41 rule 1\)$/.test(e)));
});
test("d41 rule 1: routed cards are compile.js's lookup — the skill's cards whose targets is the remediation's", () => {
  const s = script("c6-maths-ch07-t03"), k = s.skills[2];
  const r = routedCards(k, 1).map((x) => x.at.split("/")[1]);
  assert.ok(r.includes("e3") && r.includes("remediation[1].then"), r.join());
  for (const id of r.filter((x) => !x.startsWith("remediation"))) {
    const c = [...k.explain.map((b) => b.ask), ...k.checks].find((x) => x && (x.id === id || k.explain.some((b) => b.id === id && b.ask === x)));
    assert.equal(c?.targets, k.remediation[1].targets, id);
  }
  // (a fraction the skill's points teach is the lesson: a routed card's prompt fraction found in them is not read; its key always is)
  const t = script("c6-maths-ch07-t01");
  assert.deepEqual(remediationCardValueHits(t).filter((h) => h.at.startsWith("c6-maths-ch07-t01-s1/")), []);
});

// ---- rule 2
test("d41 rule 2: c6-ch07-t01's own step naming '7 dost' before c1 (key 7) fails; with 8 dost, as today, it passes", () => {
  const s = script("c6-maths-ch07-t01");
  assert.deepEqual(wrongIsNextKeyHits(s).filter((h) => h.at === "c6-maths-ch07-t01-s2/workedExample.yourStep"), []);
  s.skills[1].workedExample.yourStep.wrongIfMis = ["7 dost", "7 doston mein", "saat dost", "7"];
  const h = wrongIsNextKeyHits(s).filter((x) => x.at === "c6-maths-ch07-t01-s2/workedExample.yourStep");
  assert.equal(h.length, 1);
  assert.equal(h[0].wrong, "7");
  assert.equal(h[0].next, "c6-maths-ch07-t01-s2/c1");
  assert.ok(d41Errors(s).some((e) => /s2\/workedExample\.yourStep: its named wrong answer "7 dost" is c6-maths-ch07-t01-s2\/c1's key .*\(round d41 rule 2\)$/.test(e)));
});
test("d41 rule 2: another unit is another quantity; word options and asked steps name no value; the next card is the walk's", () => {
  const s = script("c4-maths-ch06-t01");
  // (c3's wrong "4 centimetre" against the closing question's "4 ribbon": no hit)
  assert.deepEqual(wrongIsNextKeyHits(s).filter((h) => h.at === "c4-maths-ch06-t01-s3/c3"), []);
  const w = walkCards(s);
  assert.equal(w.at(-1).at, "teachback");
  const t = script("c4-maths-ch01-t02");
  assert.deepEqual(wrongIsNextKeyHits(t), [], "kam / zyada / barabar are options, not values");
  const u = script("c5-maths-ch02-t01");
  assert.deepEqual(wrongIsNextKeyHits(u).filter((h) => h.at.includes("steps[")), [], "an asked step's wrongIfMis is never read (to-brain 052 B3)");
});

// ---- rule 3
test("d41 rule 3: c5-ch02-t03 s3 rem[1].then's answer board titled '2/7 = 4/14' over seven parts fails; titled '2/7' it passes", () => {
  const s = script("c5-maths-ch02-t03"), th = s.skills[2].remediation[1].then;
  th.answerBoard = { template: "wholes@1", params: { wholes: [{ parts: 7, shade: 2, title: "2/7 = 4/14" }] } };
  const h = answerLabelHits(s).filter((x) => x.at.startsWith("skills[2].remediation[1].then"));
  assert.deepEqual(h.map((x) => [x.at, x.fraction, x.parts]), [["skills[2].remediation[1].then.answerBoard.params.wholes[0].title", "4/14", 7]]);
  th.answerBoard.params.wholes[0].title = "2/7";
  assert.deepEqual(answerLabelHits(s).filter((x) => x.at.startsWith("skills[2].remediation[1].then")), []);
  // (a label whose parts another whole of the board draws names what is drawn)
  th.answerBoard = { template: "wholes@1", params: { wholes: [{ parts: 4, shade: 1, title: "1/4 = 2/8" }, { parts: 8, shade: 2, title: "2/8" }] } };
  assert.deepEqual(answerLabelHits(s).filter((x) => x.at.startsWith("skills[2].remediation[1].then")), []);
});

// ---- rule 4
test("d41 rule 4: c6-ch07-t03 s1 rem[0]'s say as the reader heard it passes SC2 over unlabelled bars, and fails here; today's say passes", () => {
  const s = script("c6-maths-ch07-t03"), r = s.skills[0].remediation[0];
  assert.deepEqual(remediationBarsUnsaidHits(s).filter((h) => h.at === "c6-maths-ch07-t03-s1/remediation[0].say"), []);
  const old = "Chahe kaato ya milao, har hissa badalta hai: kul hisse bhi, rangeen hisse bhi. Isliye dono ginti ek saath badalti hain.";
  const ask = { intent: { boardRef: r.board, scriptBeat: { kind: "remediation" } }, line: { text: old } };
  assert.equal(scriptBoardSpoken(ask), true, "SC2 passes any line over bars that write no number (the gap)");
  r.say = { hi: old, en: "x" };
  const h = remediationBarsUnsaidHits(s).filter((x) => x.at === "c6-maths-ch07-t03-s1/remediation[0].say");
  assert.deepEqual(h.map((x) => x.missing), [["2/3", "4/6"]]);
  // (the two counts said, or the part left uncoloured, name a drawing too; SC2's own reading, shared)
  r.say.hi = "Pehli patti mein 3 hisse, 2 rangeen. Doosri mein 6 hisse aur 2 khaali.";
  assert.deepEqual(remediationBarsUnsaidHits(s).filter((x) => x.at === "c6-maths-ch07-t03-s1/remediation[0].say"), []);
  assert.equal(scriptLineSays("12 mein se 9", ["9/12"]), true);
  assert.equal(scriptLineSays("9 hi", ["9/12"]), false);
});

// ---- rule 5 (main's ruling on SK Q1: the view the walk would hold — altCall's, as pictureTurn lays it out at some band)
test("d41 rule 5: c6-ch07-t01 s1 e2's titled strips — altCall draws circles, pictureTurn lays out no split at any band: its caption is dead text", () => {
  const s = script("c6-maths-ch07-t01"), b = s.skills[0].explain[1];
  assert.deepEqual([b.board.template, b.board.params.as, altCall(b.board)?.view], ["wholes@1", "bar", "wholes"]);
  assert.equal(captionViewOf(b.board), null, "no band lays the circles out beside the strips");
  assert.ok(deadCaptionLines(s).includes("D41 dead text: skills[0].explain[1].viewCaption (the walk lays out no second view for its wholes@1 board at any band, so it is never said)"));
  // (018 A.1 stands as written, tests/r8-learning-director29: a kind the held strips are not is still refused there)
  b.viewCaption = { hi: "Board par dono pattiyan ek number line par aa gayi hain.", en: "On the board the strips are on a number line." };
  assert.ok(d30Errors(s).some((e) => /skills\[0\]\.explain\[1\]\.viewCaption: names a line, but the view drawn is none over a strip board/.test(e)));
});
test("d41 rule 5: where the walk lays a view out, the caption is held against that view; a board altCall draws nothing for is no dead text", () => {
  const s = script("c5-maths-ch02-t02"), we = s.skills[0].workedExample;
  assert.equal(captionViewOf(we.board).kind, "circle");
  we.viewCaption = { hi: "Yahan dono chocolate ki jagah 0 se 1 ki number line hai.", en: "Here the chocolates are a number line." };
  assert.ok(d30Errors(s).some((e) => /skills\[0\]\.workedExample\.viewCaption: names a line, but the view drawn is a circle \(wholes\)/.test(e)));
  // (c6-ch06-t01's area grids and compare tables have no second view: their captions are said over the board alone, say.js noSecond)
  const c6 = script("c6-maths-ch06-t01");
  assert.deepEqual(deadCaptionLines(c6), ["D41 dead text: skills[2].explain[2].viewCaption (the walk lays out no second view for its measured@1 board at any band, so it is never said)"]);
  // (the seven dead captions of the nine live and worked scripts, listed in REPORT.md)
  assert.equal([...LIVE, ...WORKED].flatMap((t) => deadCaptionLines(script(t))).length, 7);
});

// ---- rule 6
test("d41 rule 6: c5-ch02-t01 s1 rem[0].simpler's 'do gaps … teen gaps' is read as 2 and 3; without them it passes", () => {
  const s = script("c5-maths-ch02-t01"), r = s.skills[0].remediation[0];
  const h = remediationWordNumberHits(s).filter((x) => x.at === "c5-maths-ch02-t01-s1/remediation[0].simpler");
  assert.deepEqual(h.map((x) => [x.lang, x.numbers.sort()]), [["hi", ["2", "3"]], ["en", ["2", "3"]]]);
  r.simpler = { hi: "Ribbon ke dono sire pehle se 0 aur 1 hain; chalk sirf andar ke kinaaron par lagti hai.", en: "Both ends of the ribbon are already 0 and 1; chalk goes only on the inside edges." };
  assert.deepEqual(remediationWordNumberHits(s).filter((x) => x.at === "c5-maths-ch02-t01-s1/remediation[0].simpler"), []);
  // (a number its say gives, as a digit or an ordinal, is a given)
  r.say = { hi: `${r.say.hi} Teesra mark bhi wahi.`, en: r.say.en };
  r.simpler = { hi: "Teen gaps ke liye socho.", en: "Think of 3 gaps." };
  assert.deepEqual(remediationWordNumberHits(s).filter((x) => x.at === "c5-maths-ch02-t01-s1/remediation[0].simpler"), []);
});

// ---- the gate
test("d41 gate: every D41_SEEN row fires today and is skipped; the nine live and worked scripts pass d41Errors", () => {
  for (const t of [...LIVE, ...WORKED]) assert.deepEqual(d41Errors(script(t)), [], t);
  for (const x of D41_SEEN) {
    assert.ok([...LIVE, ...WORKED].includes(x.topicId), x.topicId);
    assert.ok(d41Hits(script(x.topicId)).some((h) => h.rule === x.rule && h.at === x.at), `${x.topicId} ${x.at}`);
  }
  assert.ok(d41ReportLines(script("c5-maths-ch02-t03")).every((l) => /^N41 .*\[D41_SEEN: .*\] \(round d41 rule \d\)$|^D41 dead text: /.test(l)));
});
test("d41 gate: a listed row's hit returns when its row leaves the list; a listed row cured is an error", () => {
  const s = script("c5-maths-ch02-t01");
  s.topicId = "c5-maths-ch02-t01-copy";
  assert.ok(d41Errors(s).some((e) => /c5-maths-ch02-t01-s1\/remediation\[0\]\.simpler: says 2, 3 in words.*\(round d41 rule 6\)$/.test(e)));
  const t = script("c5-maths-ch02-t01");
  t.skills[0].remediation[0].simpler = { hi: "Andar ke kinaaron par hi chalk lagti hai.", en: "Chalk goes only on the inside edges." };
  assert.ok(d41Errors(t).some((e) => /^D41_SEEN c5-maths-ch02-t01-s1\/remediation\[0\]\.simpler: listed for rule 6, but the rule no longer fires there/.test(e)));
});

// ---- rule 7
test("d41 rule 7 (R10): c6-ch06-t01's four askings before the R10 rewrite (numbers on the board only) fail; as they are today they pass", () => {
  const s = script("c6-maths-ch06-t01");
  assert.deepEqual(askingNumberHits(s), []);
  const b = s.skills[0].explain[0];
  // (s1 e1 as it stood at 4912d742: the triangle's 4, 5 and 6 cm on the board only)
  b.point = { hi: "Parimap ke liye, is triangle ke ek kone se ungli har bhuja par chalao aur wapas usi kone par lao.", en: "x" };
  b.ask.prompt = { hi: "Ungli wapas aane tak kul kitne cm chali?", en: "x" };
  b.ask.why = { hi: "15 cm mein teeno bhujayein judi hain, 4 + 5 + 6; ungli ka yeh poora chakkar hi parimap hai", en: "x" };
  const h = askingNumberHits(s);
  assert.deepEqual(h.map((x) => [x.at, x.missing.sort()]), [["c6-maths-ch06-t01-s1/e1", ["4", "5", "6"]]]);
  // (a reason that names no side: the key is the sides' sum, so every side is needed — the khet, "29 m")
  b.ask.why = { hi: "15 cm, ungli ka poora chakkar hi parimap hai", en: "x" };
  assert.deepEqual(askingNumberHits(s).map((x) => [x.at, x.missing.sort()]), [["c6-maths-ch06-t01-s1/e1", ["4", "5", "6"]]]);
  // (s1 e2's mustSay "5 cm" names an example, no constant: the triangle's 5 is still asked of the card — cold review B2)
  assert.ok(d41Errors(s).some((e) => /s1\/e1: its measured@1 board writes .*every asking says the numbers its answer needs \(RULINGS R10\) \(round d41 rule 7\)$/.test(e)));
  // (said in the card, as today, it passes)
  b.ask.prompt = { hi: "Is triangle ki bhujayein 4, 5 aur 6 cm hain; ungli wapas aane tak kul kitne cm chali?", en: "x" };
  assert.deepEqual(askingNumberHits(s), []);
});
test("d41 rule 7: a scale's ticks, a numeral to be read, a worked step's result and an enumerated name are not the asking's numbers", () => {
  for (const t of [...LIVE, ...WORKED]) assert.deepEqual(askingNumberHits(script(t)), [], t);
  const s = script("c6-maths-ch07-t03");
  // (s2's worked board writes the 7 its first step works out: the problem states 56 and 3/8, not 7)
  assert.ok(s.skills[1].workedExample.steps.some((x) => /7/.test(`${x.do?.hi} ${x.result}`)));
  assert.deepEqual(askingNumberHits(s).filter((h) => h.at.endsWith("/workedExample")), []);
});

// ---- the cold review's rows (review-cold.md A1, B1, B3)
test("d41 cold review A1: a listed row with a new value is held — the list skips only the values it was seen with", () => {
  const s = script("c5-maths-ch02-t01");
  assert.deepEqual(d41Errors(s), []);
  s.skills[0].remediation[0].simpler.hi += " Aath gaps ho toh saat marks.";
  assert.ok(d41Errors(s).some((e) => /c5-maths-ch02-t01-s1\/remediation\[0\]\.simpler: says .*8.* in words.*\(round d41 rule 6\)$/.test(e)), d41Errors(s).join("\n"));
  const t = script("c6-maths-ch07-t03");
  t.skills[1].explain[0].ask.answerBoard.params.bars[0].label = "6/8";
  assert.ok(d41Errors(t).some((e) => /bars\[0\]\.label: "6\/8" names 6\/8 over 4 parts.*\(round d41 rule 3\)$/.test(e)));
});
test("d41 cold review B1: a named wrong answer's bare forms carry its unit — c6-ch07-t01 s1 e3's '5 cm' / '5' is not the step's '5 hisse'", () => {
  const s = script("c6-maths-ch07-t01");
  assert.deepEqual(s.skills[0].explain[2].ask.wrongAnswers[0].answer, "5 cm");
  assert.ok(s.skills[0].explain[2].ask.wrongAnswers[0].accept.includes("5"));
  assert.deepEqual(wrongIsNextKeyHits(s).filter((h) => h.at === "c6-maths-ch07-t01-s1/e3"), []);
});
test("d41 cold review B3: a label whose parts the drawn parts group into is drawn — '2/3' on 12 parts; '4/14' on 7 is not", () => {
  const s = script("c6-maths-ch07-t03"), e3 = s.skills[1].explain[2].ask.answerBoard;
  assert.deepEqual([e3.params.bars[0].label, e3.params.bars[0].parts], ["2/3", 12]);
  assert.deepEqual(answerLabelHits(s).filter((h) => h.at.startsWith("skills[1].explain[2]")), []);
});

// ---- rule 7 and MAIN-RULINGS M7 (read-aloud and place-value cards)
test("d41 rule 7 (M7): a card that asks how a number on its board is read keeps that number on the board — an R41 info line, never an error", () => {
  const s = script("c6-maths-ch06-t01"), b = s.skills[0].explain[0];
  b.point = { hi: "Board par likha number dekho.", en: "x" };
  b.ask.prompt = { hi: "Board wale number ko words mein kaise padhoge?", en: "x" };
  b.ask.why = { hi: "4, 5 aur 6 milkar 15", en: "x" };
  const h = askingNumberHits(s).filter((x) => x.at === "c6-maths-ch06-t01-s1/e1");
  assert.equal(h.length, 1);
  assert.equal(h[0].read, true);
  assert.deepEqual(d41Errors(s).filter((e) => /s1\/e1: its .* board writes/.test(e)), []);
  assert.ok(askingReadLines(s).some((l) => /^R41 c6-maths-ch06-t01-s1\/e1: a card that asks how a number on its measured@1 board is read or placed/.test(l)));
});

// ---- after the stop: S5 Q5 (c5-maths-ch01-t01 s1's own step, key 1,07,040)
test("d41 S5 Q5: one number reader — a lakh-grouped number is one value, a western one too, a list stays three", async () => {
  const { statedValues, drawnValues, ungroupDigits } = await import("../scripts/lesson-scripts/check.mjs");
  assert.deepEqual(statedValues("ek lakh saat hazaar chaalees numerals mein 1,07,040 hai").map((x) => x.v), ["107040"]);
  assert.deepEqual(statedValues("12,34,567 aur 4,815").map((x) => x.v), ["1234567", "4815"]);
  assert.deepEqual(statedValues("3, 4 aur 5").map((x) => x.v), ["3", "4", "5"]);
  assert.equal(ungroupDigits("1,07,040 aur 3, 4"), "107040 aur 3, 4");
  assert.ok(drawnValues({ template: "place-value@1", params: { value: 107040 } }).nums.has("107040"));
  assert.ok(numbersSaid("1,07,040").has("107040"));
});

// ---- MAIN-RULINGS M11 (S5 Q5): an own step's place-value@1 answer board over a compare@1 word list, value = its key
test("d41 M11: director10 cause #2 accepts a place-value@1 answerBoard of exactly the own step's key over a compare@1 posing board, nothing wider", async () => {
  const { structureErrors, kitTopic } = await import("../scripts/lesson-scripts/check.mjs");
  const base = () => { const s = load("lesson-scripts-staged", "c5-maths-ch01-t01"), y = s.skills[0].workedExample.yourStep;
    y.board = { template: "compare@1", params: { left: { title: "lakh, hazaar", items: ["ek lakh", "saat hazaar"] }, right: { title: "baaki", items: ["chaalees"] } } }; return s; };
  const cause2 = (s) => structureErrors(s, kitTopic("c5-maths-ch01-t01")).filter((e) => /workedExample\.yourStep: its answerBoard poses/.test(e));
  const ok = base(); ok.skills[0].workedExample.yourStep.answerBoard = { template: "place-value@1", params: { value: 107040 } };
  assert.deepEqual(cause2(ok), [], "the numeral laid in its places, value = key 1,07,040");
  const other = base(); other.skills[0].workedExample.yourStep.answerBoard = { template: "place-value@1", params: { value: 170040 } };
  assert.equal(cause2(other).length, 1, "another value is refused");
  const marked = base(); marked.skills[0].workedExample.yourStep.answerBoard = { template: "place-value@1", params: { value: 107040, mark: { place: "thousands" } } };
  assert.equal(cause2(marked).length, 1, "a marked chart is wider than the ruling");
  const pair = base(); pair.skills[0].workedExample.yourStep.answerBoard = { template: "number-line-hop@1", params: { start: 0, hops: [107040] } };
  assert.equal(cause2(pair).length, 1, "any other cross-figure pair is refused");
  const card = base(), e1 = card.skills[0].explain[0];
  e1.ask.board = { template: "compare@1", params: { left: { title: "a", items: ["x"] }, right: { title: "b", items: ["y"] } } };
  e1.ask.answerBoard = { template: "place-value@1", params: { value: Number(String(e1.ask.key).replace(/,/g, "")) || 10000 } };
  assert.ok(structureErrors(card, kitTopic("c5-maths-ch01-t01")).some((e) => /\/e1\.ask: its answerBoard poses place-value@1/.test(e)), "a card is not an own step");
});

// ---- MAIN-RULINGS M12 (S4 Q4): a compare@1 answer board that fills its posing board's "?" slot is the same figure
test("d41 M12: director10 cause #2 reads a compare@1 answer board filling the posing '?' as the same figure, nothing wider", async () => {
  const { structureErrors, kitTopic, filledSlotFigure } = await import("../scripts/lesson-scripts/check.mjs");
  const posing = { template: "compare@1", params: { left: { title: "Friday", items: ["8"] }, right: { title: "Theek neeche", items: ["?"] } } };
  const ans = (right, left = ["8"], title = "Theek neeche") => ({ template: "compare@1", params: { left: { title: "Friday", items: left }, right: { title, items: right } } });
  const at = (s) => structureErrors(s, kitTopic("c4-maths-ch03-t02")).filter((e) => /c4-maths-ch03-t02-s3\/checks\[0\]: its answerBoard poses/.test(e));
  const card = (answerBoard) => { const s = load("lesson-scripts-staged", "c4-maths-ch03-t02"), c = s.skills[2].checks[0]; c.board = structuredClone(posing); c.answerBoard = answerBoard; return s; };
  assert.deepEqual(at(card(ans(["15 tareekh"]))), [], "the slot filled: the same figure");
  assert.equal(at(card(ans(["15 tareekh"], ["9"]))).length, 1, "a non-slot item changed");
  assert.equal(at(card(ans(["15", "22"]))).length, 1, "an item added");
  assert.equal(at(card(ans(["15"], ["8"], "Neeche"))).length, 1, "a title changed");
  assert.equal(at(card({ template: "number-line-scale@1", params: { from: 0, to: 30, step: 5, marks: [{ value: 8 }, { value: 15 }] } })).length, 1, "another figure");
  assert.equal(filledSlotFigure(ans(["Theek neeche 15 tareekh"]), { template: "compare@1", params: { left: { title: "Friday", items: ["8"] }, right: { title: "Theek neeche", items: ["Theek neeche ?"] } } }), true, "an item ending in ? keeps its words");
  assert.equal(filledSlotFigure(ans(["?"]), posing), false, "nothing filled");
});

// ---- MAIN-RULINGS M19 (S5 Q6): the walk's validator judges a list key as a whole list (server/director/script.js wrongIsKey)
test("d41 M19: wrongIfMis equals a list key only when the grader would credit it (the key or an accept form); every other key as before", async () => {
  const { wrongIsKey, validateSkillScriptV2 } = await import("../server/director/script.js");
  assert.equal(wrongIsKey("1, 3, 27", "1, 3, 9, 27"), false, "an honest wrong list");
  assert.equal(wrongIsKey("27, 9, 3, 1", "1, 3, 9, 27", ["27, 9, 3, 1"]), true, "the key's own list reordered, an accept form");
  assert.equal(wrongIsKey("4/5, 4/7, 4/9", "4/9, 4/7, 4/5", ["4/9 4/7 4/5", "4/9 < 4/7 < 4/5"]), false, "an ordering card's reversed list is its mix-up (c5-ch02-t02 s3 c1)");
  assert.equal(wrongIsKey("1, 3, 9, 27", "1, 3, 9, 27"), true);
  assert.equal(wrongIsKey("15", "15 cm"), true, "'15 cm' against '15' still refused");
  assert.equal(wrongIsKey("16", "15 cm"), false);
  assert.equal(wrongIsKey("1,07,040", "1,07,040"), true, "a lakh-grouped key is one number, read as before");
  // (s1 c3 of S5's c5-maths-ch13-t02 as a fixture: the honest list passes the validator, the key's list reordered does not)
  const { kitTopic } = await import("../scripts/lesson-scripts/check.mjs");
  const kit = kitTopic("c5-maths-ch13-t02"), s = load("lesson-scripts-staged", "c5-maths-ch13-t02"), k = s.skills[0];
  const c = k.checks[k.checks.length - 1]; c.key = "1, 3, 9, 27"; c.accept = ["1 3 9 27", "27, 9, 3, 1"];
  const errs = () => { const r = validateSkillScriptV2(k, kit, { classLevel: s.classLevel, version: s.version }); return (Array.isArray(r) ? r : r?.errors ?? []).map(String).filter((e) => /wrongIfMis equals the key/.test(e)); };
  c.wrongIfMis = "1, 3, 27"; assert.deepEqual(errs(), []);
  c.wrongIfMis = "27, 9, 3, 1"; assert.equal(errs().length, 1);
});

// ---- MAIN-RULINGS M20 (S7 G4): forms the grader reads as nothing, or as the question's own phrase with a label letter dropped
test("d41 M20: an empty-canon key or accept form fails (rule 8); a form that drops its label letter into a question phrase fails (rule 9)", () => {
  const s = load("lesson-scripts-staged", "c7-maths-ch02-t01"), e2 = s.skills[2].explain.find((b) => b.id === "e2").ask;
  e2.prompt = { hi: "Kaunsi kahani 200 − 4 × 30 se match karti hai, A ya B?", en: "Which story matches 200 − 4 × 30, A or B?" };
  e2.key = "A"; e2.accept = ["a", "kahani A", "story A", "(a)"];
  const h = canonFormHits(s).filter((x) => x.at.endsWith("/e2"));
  assert.deepEqual(h.filter((x) => x.kind === "empty").map((x) => x.form), ["A", "a", "(a)"]);
  assert.deepEqual(h.filter((x) => x.kind === "lost").map((x) => [x.form, x.phrase]), [["kahani A", "kahani"], ["story A", "story"]]);
  assert.ok(d41Errors(s).some((e) => /e2: its accept form "kahani A" is read as "kahani".*\(round d41 rule 9\)$/.test(e)));
  assert.ok(d41Errors(s).some((e) => /e2: its key "A" is nothing to the grader.*\(round d41 rule 8\)$/.test(e)));
  // (named another way, the forms pass; a filler the grader drops — "B wali" read as "B" — is the same answer, never a hit)
  e2.key = "pehli"; e2.accept = ["pehli kahani", "kahani B wali nahi"]; e2.prompt.hi = "Kaunsi kahani match karti hai, pehli ya doosri?";
  assert.deepEqual(canonFormHits(s).filter((x) => x.at.endsWith("/e2") && x.kind !== "echo"), []);
});
