# Fixer: c4-maths-ch06-t01 (staged, to go live), round d39

All six A/B findings are fixed and none is left. Rows are from my `--staged` walk after the fix.

| Finding | Fixed (old → new; row) |
|---|---|
| B s3 c3 room reason | "…chhote kamre mein 3 se 6…" → "kamre mein Papa ke 2 se 12 lambe kadam aate hain, zyaadatar 3 se 6; jitne kadam, lagbhag utne metre" (steady 94, after "lagbhag 10 metre"). I tried every accepted form by hand: 2–12, do–barah, "lagbhag N (metre)", "(lagbhag) 3 se 6 metre", saadhe teen–saadhe nau. All of them are in 2–12. The key and the accept list are unchanged. |
| B "tukda" for four sizes | "tukda" now names only the feeta's 10 cm piece (16 left, all that piece). The other uses changed: "poora metre" or "jitne poore metre nikalte hain" for 100 cm runs; "bhaag" for parts of the scale and for halves; "kati rassi" for the cut rope (in captions, the Hindi form, the told step and 3 board titles); "…centimetre kapda/ribbon aur"; "bahut hi chhoti". |
| B s1 e3 help after "8" | ask.`simpler` → "Socho, pencil 0 ke nishaan par rakhte toh doosra sira 8 par aata. Yahan pencil 0 se 4 aage shuru hoti hai, toh doosra sira bhi 8 se 4 aage aayega." (stuck 24, steering 30, offtopic 24; said over the 4–14 scale; does not name 12) |
| B hook | → "Cricket bat ka grip kitna lamba hai, scale rakhkar dekh sakte hain." (all four children at row 4; first turn 54/75) |
| B `wrap.ack[2]` (R1) | → "Achha, theek hai, maine sun liya." It notes, with no thanks and no praise, and fits any reply (steady 100). |
| B `covered` repeats `did` | wrap: → "Phir dekha ki ungli aur lambe kadam se andaaza kaise lagate hain."; `skills[2].covered`: → "…se andaaze ka tareeka dekha, aur har cheez ki sahi unit." (steady 100, then 102 `did`, now with no echo) |

**C fixed:** rem[0] `say` now opens "Khaane gino, nishaan nahi."; the s3 e3 `simpler` is now in Papa's stride.
**C left:**
- The end-mark count on the s1 answer boards: this is a template matter for Studio.
- The s2 step-1 resultBoard: the step is told.
- thenHelpOtherBoard and offtopic 36: both are the walk's.

**Boards (R5):** I changed one thing only: the right title, "Kata tukda" → "Kati rassi", in the worked example's `board` and both step `resultBoard`s. Templates, parameters and counts are unchanged.

**Re-solved:**
- s3 c3: about 3–6 m, and the reason is true of every accepted answer.
- s1 e3: 12.
- s2 worked example: 2 m 60 cm.
- No key changed.

**Checks:**
- Checker (staged prefix): plain, `--standard` and `--d36` all exit 0. The only differences from before are the hook count (53 → 54) and one P line.
- `--all`: exit 1, only from another fixer's uncommitted c4-maths-ch05-t01.
- Walk: exits 0. check-run: exits 0, every gated predicate 0, pending counts unchanged.
- Live-only board rules: I ran the two loops of `r7-board-ref` on the staged file from scratch, without editing the test. SC2: 4/4 remediation `say`s spoken. director5: 13/13 boards taken, 0 misses.
- Four test files: 56/58 pass. Neither failure is from this script: c5-maths-ch02-t03 rule 10, and picture-turn `measured@1` (live scripts).

**Commits:** 322137b4b (script), c35934128 (report).

**Hear first:** steady 94, stuck 24, steering 30, steady 100–102, the s2 worked example.

## For the walk order
- stuck 24 / steering 30: the help ends "Apna jawab bolo, jaisa bhi lage." and the question is never said. Writing the question into the `simpler` would make offtopic 24 say it twice.
- steady 100: the first wrap turn picks its form by seed. To hear "mushkil" by name, the walk needs forms by kind.
- offtopic 36: ownStepWorkedHelp, followed by a bare "Toh tehni kitni lambi hai?".

## Second pass (second reader's B1, B2, C1, C3; RULINGS R9)
| Finding | Old → new (walk row) |
|---|---|
| B1 room reason (R9) | "kamre mein Papa ke 2 se 12 lambe kadam aate hain, zyaadatar 3 se 6; …" → "ek lamba kadam lagbhag ek metre, toh jitne kadam, lagbhag utne metre; chhota kamra bhi 3 se 6 kadam ka hota hai" (steady 94). Tried by hand after "lagbhag 10 metre", "3 metre", "12 metre": true each time, no range read out, no upper bound, no correction; fits the told key too. |
| B2 the cut 40 cm | "kati (hui) rassi" → "kaati gayi lambai" (the length cut off), in problemAlt, givens, step 1's Hindi form, `told`, the caption and the 3 board titles (`board`, both `resultBoard`s: "Kaati gayi lambai"). "piece" was tried first; the checker refuses English in a Hindi form. Board under steady 58-60: "Rassi 3 metre" beside "Kaati gayi lambai 40 cm". |
| C1 s1 e3 `simpler` | "Socho, pencil 0 ke nishaan…" → "Socho, poore scale par pencil 0 ke nishaan…" (stuck 24, steering 30, offtopic 24) |
| C3 `wrap.covered` | "Phir dekha ki ungli aur lambe kadam se andaaza kaise lagate hain." → "Phir dekha ki ungli lagbhag ek centimetre hai, aur lamba kadam lagbhag ek metre." (steady 100) |

C2 left (unreached lines), C4 the walk's (goodbye forms by kind, already under "For the walk order").

Checks after the second pass:
- Checker (staged prefix) plain, `--standard` and `--d36` all exit 0; the output is as after the first pass except the P line, which now lists "3", "6".
- `--all` exits 0.
- Walk exits 0; check-run exits 0 with every gated predicate 0; pending counts unchanged.
- The board-ref loops on the staged file are unchanged: SC2 4/4, director5 13/13, 0 misses.

Commit: 34c769750 (script), plus this section.

## Third pass (third reader)
| Finding | Old → new (walk row) |
|---|---|
| B room reason, last clause | The first clause is kept exactly. The last clause changes from "chhota kamra bhi 3 se 6 kadam ka hota hai" to "aksar kamre 3 se 6 kadam ke hote hain" (en "rooms are often 3 to 6 strides"). Heard at steady 94, after "lagbhag 10 metre" at 93; 95 is the teach-back answer. I tried it by hand after "2", "3 metre", "lagbhag 10 metre" and "12 metre". Each time it is true, it sets no floor, it does not call the room small, and it does not correct her after "Bilkul sahi". It also fits the told key, "lagbhag 3 se 6 metre". |
| C worked caption says "lambai" twice | "Board par poori rassi ki lambai aur usmein se kaati gayi lambai likhi hai." → "Board par poori rassi aur usmein se kaati gayi lambai likhi hai." (en to match) |

Checks:
- The checker (staged prefix) exits 0 plain, `--standard` and `--d36`. Its output is unchanged except the P line's quoted reason.
- The `--staged` walk exits 0, and check-run exits 0 with every gated predicate 0. Pending counts are unchanged.

Commit: d3d852b66 (script), plus this section.
