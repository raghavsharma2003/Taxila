# Diagnosis: a miss joint that opens on right-verdict words (2026-12-09)

(A read-only diagnosis, written into the repo by main from the agent's text. Nothing was built. Found by a reader in
session S4, `reread-c4-ch03-t01.md` B3.)

**Production can reach it: yes** (code and script at 8354c98, on the code's defaults; production's environment was not
read). **What the child hears:** no error, fallback or silence, and never an opening "Haan, sahi hai". The live turn cuts
the opener: "Nahi hai. [step told] Tumhari baari: …"; or, when "Sahi jawab" was in her last four turns, "Nahi hai." or
"Theek nahi hai.", the step told, "Sahi jawab nahi hai.", the same step told again, the card.

## 1. Reproduced on live c4-maths-ch05-t01
The form goes by count from a per-lesson start: `helpJoint`, `rotationPick` (server/director/help.js:276-313), called at
server/director/state.js:950. Dry drives start at 0, so the second miss says form 1; a live lesson keys on its own id,
so it is its first, second or third miss.

Drive (seek step; "3", 17 × "@key", "3"):
- Row 47, child: "3" (read incorrect), at s3 step 1.
- The walk throws, rc=1 (the opener varies with her last four turns): `authored part lost on a scripted turn
  (c4-maths-ch05-t01-s3:worked): body "Sahi jawab nahi hai. 6 wali ka har tukda 3 wali ke tukde ka aadha hai, isliye ek"
  | said: Haan, bilkul theek nahi hai. 6 wali ka har tukda 3 wali ke tukde ka aadha hai, isliye ek par 2. Tumhari baari:
  3 wali ke 2 tukdon par 6 wali ke kitne tukde aayenge?`
- It fires only when "sahi jawab" is in her last four turns (row 44: "Sahi jawab. 1/4 wala tukda bada…"). Without that,
  row 54 says the form whole, no throw, every gated predicate 0.

## 2. The rewrite
server/brain/say.js:4249-4262 in `textReply0`: "v6.5 F1: a frame form that opens her line — hers or code's, on any path —
is never the one said in her last 4 turns". It tests the reply's start against every `FRAMES` form (say.js:1030) and
swaps through `freshOf` (say.js:936). Commit c771a466a (Brain v6.5 F1). Pinned by tests/r7-brain-v65.test.mjs:120-148,
for the notRight and again families only. It matches a prefix and does not know an authored joint.

## 3. What throws, and the live path
`holdAuthored` (say.js:1576) throws only under `STRICT_AUTHORED` (say.js:1168: node --test, or the dry harness,
evals/hybrid-side-by-side.mjs:84); nothing catches it. In production it warns and puts the lost part back
(`restoreAuthored`, say.js:1188). Same drive, strict off, row 48: "Haan, bilkul theek nahi hai. 6 wali … ek par 2. Sahi
jawab nahi hai. 6 wali … ek par 2." then the card (check-run: doubledSentence 1).

Then server/brain/turn.js:1049-1056 runs `affirmOpenerFix` (say.js:4473-4496): on a not-yet verdict a leading "haan",
"bilkul", "sahi hai" or "sahi jawab" is cut. The garbled opener becomes "Theek nahi hai." or "Nahi hai.", and the
authored form the walk left alone becomes "Nahi hai. 6 wali …". So form 1 never reaches speech whole. The dry harness
skips this step, so no gate sees it. All of it is production code; only the throw is harness-only. Not traced: the
realtime voice lane; the verdict was read from turn.js, not run through the route.

## 4. At 8354c98 (production, release 63)
Every function above, the stepMiss lines and the rotation are identical. The script there has the same `stepMiss[1]`
and an asked step in each of its three skills. No recorded run has said the form.

## 5. Other fields, 6 live and 28 staged scripts
By `FRAMES`: one field, c4-maths-ch05-t01 `joints.stepMiss[1].hi`. No mirror: no `ask.right` opens on a wrong-verdict
opener.

By `affirmOpenerFix`'s wider list (whether these can open a not-yet or empty turn is not traced): "Haan, …" in
`hindiSwitch` of all six live scripts, `asidePark[2]` c5-maths-ch02-t02, `easierWords[2]` c6-maths-ch07-t01,
`wrap.ackHard[1]` c6-maths-ch06-t01; staged: more "Haan,"/"Bilkul," joints, and "Right se…" simpler lines in three
scripts.

## 6. Cures (none built)
(a) Script: `stepMiss[1]` becomes the other scripts' "Yeh jawab nahi hai." Touches the live script. Cures both rewrites.
Named by scripts/lesson-scripts/check.mjs:1400-1412, tests/r8-learning-director28.test.mjs:50,
tests/r8-d38-055gate.test.mjs:258-312.

(b) Checker, check.mjs:1404-1412. One definition: the prefix test of say.js:4253-4254 over `FRAMES` (check.mjs:41),
exported as one function both call, plus `affirmOpenerFix(form, { verdict: "not_yet" }).fix` null. `FRAMES.right` alone
passes "Sahi nahi hai", which production clips.

(c) Walk: say.js:4249-4262 skips an authored sentence (`authoredSentence`, say.js:4232). Ends the throw and the doubled
turn. Alone it leaves production's "Nahi hai." (tests/r144-affirm-opener.test.mjs).

## Main's reading
Low harm (a clipped "Nahi hai." or a step told twice; nothing false is said), but real and on production. (a) and (b)
go into the fix pass on live scripts after round d40 closes; (c), and the fact that the dry harness skips
`affirmOpenerFix` so no gate sees what production says, go to order 057.
