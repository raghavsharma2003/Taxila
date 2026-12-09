# Read of the M9 pass: c6-maths-ch02-t01 (round d41 S6)

Diff 5ff4cf91..571ecb55. Walk (scratch `S6/m9-c6-ch02-t01/walk`): matrix 0, check 1: steering 14 `noPictureThenBoard` (M2,
known), stuck 52 `returnInsideWorked`. Drives (`S6/m9-c6-ch02-t01/drv/out`, 18 lessons): hindi and picture asked at every
changed card, s2 rem[1], s3 rem[0], both worked examples. Checker: plain, `--d36` the 8 M1 rows; `--standard`, `--d33`,
`--d34`, `--d35` 0; `--d32` the 17 PICTURE rows; `--all` 0.

## A
**A1. s1 worked board pairs things with wrong names.** compare@1 draws rows: "P | point", "laser | line segment", "darwaze
ka kinaara | line ya ray", "patri | (blank)", held under steps (b), (c) and the own step in every child (steady 14-18, stuck
30-38, steering 28-32). Steady 16 says "Darwaze ka kinaara … rukta hai: line segment." over "darwaze ka kinaara | line ya
ray"; (b), key ray, is asked over "laser | line segment"; stuck 39 answers (d) "line segment". The board must set no name
beside a thing it is not.

**A2. s1/e2: the new picture and the new hindi form point to "haan".** Picture (steering 16, after "ek aur picture
dikhao"): a 5 cm bar beside one ten times longer, no arrows, then "kya blackboard wali line MN zyada lambi hai?"; steering
17 "haan", told wrong. Hindi (drive e2hp 6): "kya 50 cm wali tasveer mein line MN badi ho gayi?": in that drawing MN is
drawn bigger, so "haan" answers the words truly and is graded misconception. The blind flag on the prompt holds. Every form
must ask about the line, not a drawing; the picture must show one endless line, or e2 joins the PICTURE list.

## B
**B1. s3/e2 point names every addend** (steady 58: "A se 4 nayi jodiyan, B se 3 … phir C se 2 aur D se 1", then "Sahi ginti
kitni hai?"): a bare sum. I hear the blind flag as a fault. The point must leave her the move after A and B.

**B2. s3/e1 picture** (drive card13 38): `point: "O"` labels a fifth point on a 4-point card, and its four arms from O count
to 4, the named wrong answer. Drop the label.

**B3. s2/c1 hindi** (drive card10 28): "…naam TS likho ya TR, kya dono naam usi ek ray ke hain, haan ya nahi?" is two asks;
"TS"/"TR" read `incorrect` (classifyFast): marked wrong for answering what she was asked. One question.

**B4. s3/c1, c2 picture captions** (drive card16 46, card17 48): other flag counts (M8 addition), but neither caption says
they are other numbers or names them; c2's "har naya jhanda aane par" reads as the card's own flag.

## C
- C1. s3 rem[0] picture (drive s3rem0 40): rows read "PR | T".
- C2. s1/e2 `whyShort` heard verbless: "Bilkul sahi: dono ek hi line MN ke hisse."
- C3. s1/c2 hindi "Shuruaat par bindi aur aage teer" names a start, half the key.
- Heard and fine: e1 hindi (steering 8), e1 whyShort, cut points (all four), s2 hindi/reasks (stuck 74, 78, 84; drives),
  s2 "O se A/B" boards, s3 step B picture and result board, own-step heaps, rows view and `why`, worked `answer` (steady 64),
  s3 c1/c2/rem hindi.
- Kept blind flag s1 rem[0] ("is its length still 6 cm?") carries e2's ambiguity (the drawn 6 cm).

## PICTURE list (17)
Agree with 16 (s1/e3, rem[0], rem[1], c1, c2, step (b), own step; s2/e1, e2, e3, rem[0], rem[1], c1, c2, c3, own step): each
draws its key, no template draws a ray's or line's ends, and another case by the same method shows the key by analogy.
s1/e1 stays pictureless, but its reason is M2's (the floor plan breaks steering 16/18), not "every drawing shows the key".
Add s1/e2 unless A2's picture can be honest.

## Stuck 52 `returnInsideWorked`: the walk's
The aside parks inside s1's worked step (33-34). (d)'s "line segment" routes to m-longer-line; after the then-card's told
key and check-in (51), the live item at 52 is still the then-card (`s1:check:then:…`), so `boundary`/`thenDone` in
`server/director/state.js` (~5459-5482), which exclude only a live `:worked` item, return the aside before the way back
(54). Timing reads state only (activeItemId, beat, outcome); no script field enters it. The script's levers cost:
unrouting (d)'s wrong answer loses her mistake (R6); re-wording e3's help to move the reactive path writes around (R4).
Walk's, under M2.

## Earlier reads
Ready at 5ff4cf91; no A or B rows open.

**Ready for a judged run: no** (A1, A2, B1-B4).
