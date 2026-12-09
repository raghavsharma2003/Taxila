# Read of the M9 pass: c6-maths-ch02-t01 (round d41 S6)

Diff 5ff4cf91..571ecb55 (script changes in 2c2a90ab). Walk: scratch `S6/m9-c6-ch02-t01/walk` (matrix 0, check 1: steering 14
`noPictureThenBoard` (M2, known) and stuck 52 `returnInsideWorked`). Drives for unwalked lines: `S6/m9-c6-ch02-t01/drv/out`
(18 lessons: hindi and picture asked at every changed card, s2 rem[1], s3 rem[0], both worked examples).
Checker: plain and `--d36` the 8 M1 quick rows; `--standard`, `--d33`, `--d34`, `--d35` 0; `--d32` 17 rule-7 rows (the
PICTURE list); `--all` 0. Same as the fixer's table.

## A
**A1. s1 worked board pairs each thing with a wrong name.** compare@1 draws rows side by side: "P | point", "laser | line
segment", "darwaze ka kinaara | line ya ray", "patri | (blank)". Held under steps (b), (c) and the own step in every child
(steady 14-18, stuck 30-38, steering 28-32). Steady 16 says "(c) Darwaze ka kinaara … rukta hai: line segment." over the row
"darwaze ka kinaara | line ya ray"; step (b), key ray, is asked over "laser | line segment"; stuck 39 answers (d) "line
segment". The board must not set a name beside a thing it is not (the choices may not sit in rows against the things).

**A2. s1/e2: the new picture and the new hindi form both point to "haan".** Picture (steering 16, after "ek aur picture
dikhao"): compare@1 `scale`, a 5 cm bar beside a bar ten times longer, no arrows, then "kya blackboard wali line MN zyada
lambi hai?"; steering 17 says "haan" and is told wrong. Hindi (drive e2hp 6): "kya 50 cm wali tasveer mein line MN badi ho
gayi, haan ya nahi?": in the 50 cm drawing MN IS drawn bigger, so "haan" is a true answer to the words, graded misconception.
The blind solver's flag on the prompt holds too. The question (every form) must ask about the line, not the drawing; the
picture must show both pieces as one endless line, or, if no template draws a line's arrows, e2 joins the PICTURE list.

## B
**B1. s3/e2 point names every addend** (steady 58: "A se 4 nayi jodiyan, B se 3 … phir C se 2 aur D se 1", then "Sahi ginti
kitni hai?"): the card is a bare sum (LESSONS). I hear the blind flag as a fault. The point must leave her the move after A
(and B).

**B2. s3/e1 picture** (drive card13 38): lines@1 cross with `point: "O"`: a fifth labelled point on a card about 4 points,
and four arms from O that count to 4, the named wrong answer. Drop the label; the caption is true.

**B3. s2/c1 hindi** (drive card10 28): "…naam TS likho ya TR, kya dono naam usi ek ray ke hain, haan ya nahi?" is two asks;
"TS" or "TR" reads `incorrect` (classifyFast), a child marked wrong for answering what she was asked. One question, the
"whether TS or TR" folded into it.

**B4. s3/c1 and c2 picture captions** (drive card16 46, card17 48): other flag counts by the same method (M8 addition), but
neither caption says these are other numbers nor names them (c2's "har naya jhanda aane par" reads as the card's own new
flag). Each must say so and name its numbers.

## C
- C1. s3 rem[0] picture (drive s3rem0 40): rows read "PR | T"; the neighbours column sits against pairs.
- C2. s1/e2 `whyShort` "dono ek hi line MN ke hisse" has no verb as heard ("Bilkul sahi: dono ek hi line MN ke hisse.").
- C3. s1/c2 hindi "Shuruaat par bindi aur aage teer" names a start, half the key; after the help "Laser wali roshni yaad
  karo … Yeh drawing bhi waisi hi hai" (pre-existing), which already says ray.
- Heard and fine: e1 hindi (steering 8), e1/e2 whyShorts, cut points e2/e3 (all four), s2 e2/e3/rem/c2 hindi and reasks
  (stuck 74, 78, 84; drives), s2 worked "O se A/B" boards, s3 step B picture and result board, own-step heaps and its
  rows view (split, caption true of the held panel), own step `why`, worked `answer` (steady 64), s3 c1/c2/rem hindi.
- Blind flags kept by the orchestrator: s1 rem[0] ("is its length still 6 cm?") has e2's ambiguity (the drawn 6 cm);
  rem[1] as designed.

## PICTURE list (17)
Agree with 16: s1/e3, rem[0], rem[1], c1, c2, step (b), own step; s2/e1, e2, e3, rem[0], rem[1], c1, c2, c3, own step. Each
draws its key, no template draws a ray's or line's ends, and another case by the same method (another ray, another pair of
7 cm drawings) shows the key by analogy. s1/e1: agree it stays pictureless, but its reason is M2's (the floor plan breaks
steering 16/18), not "every drawing shows the key"; list it there. Add s1/e2 unless A2's picture can be honest.

## Stuck 52 `returnInsideWorked`: the walk's
The aside parks inside s1's worked step (stuck 33-34, the script's asidePark form). After (d)'s "line segment" routes to
m-longer-line, the then-card's told key and check-in ("haan", 51) come; at 52 the live item is still the then-card
(`s1:check:then:…`), so `thenDone`'s `:worked` exclusion and `boundary` in `server/director/state.js` (~5459-5482) let the
return fire before the way back (54). Return timing reads only state (activeItemId, beat, outcome); no script field enters it.
The script's only levers cost: unrouting (d)'s wrong answer loses her mistake heard (R6); re-wording e3's help to steer the
reactive child's path is writing around (R4). Walk's, under M2, for the walk order.

## Earlier reads
Ready at 5ff4cf91 (third read); no A or B rows were open.

**Ready for a judged run: no** (A1, A2, B1-B4).
