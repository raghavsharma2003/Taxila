# Fixer, fifth pass: c7-ch03-t01 (round d41 S7)

Input: `fifth-c7-ch03-t01.md`, B1. One field changed: `skills[1].explain[2].simpler`.

**Old:** "Socho gullak mein bade sikke tenths ke hain aur chhote sikke hundredths ke; kharch hue sikke hatao, aur jo bache unhe paise mein bolo."

**New:** "Dono daam point ke baad do ank tak likho, taaki dono hundredths mein hon. Phir dono ko paise ki tarah padho, aur bache hue paise batao."

How the new wording meets each condition:
- (a) It is a new handle: write both prices to two places after the point, not coins by place.
- (b) It uses no coins, so no exchange is needed.
- (c) It ends on the paise left. The walk then says the card's re-ask, "…toh kitne paise rahenge?"
- (d) It names no 40 and no 4, so it is not the answer less one step.

No checker rule refused it, and no key changed.

Drives (scratchpad `s7/fixer5-c7-ch03-t01/dr`):
- gullak-44, row 26: the help is heard, and the child answers "36 paise".
- gullak-nahi, row 26: the same.

Checks:
- Member, all seven modes: 1 error line, the listed s2 c1 picture.
- Real `--standard`: 0.
- `--all`: exits 0.
- Walk: matrix 0, check 0, 18 pending rows (the walk's).
