# fixer-r4: ruling R4 (c4-maths-ch05-t01, skill 2, the 15 pencils)

## Change: one sentence
I made the worked problem's `why` the own step's `why`, word for word. `sameReason` now reads them as one reason.
- `workedExample.why.hi`: "3 group mein 5-5 pencil rakho toh poori 15 ho jaati hain, 3 × 5 = 15" → "3 group mein 5-5 pencil rakhne se poori 15 ho jaati hain, 3 × 5 = 15"
- `.en`: "5 pencils in each of 3 groups makes all 15, 3 × 5 = 15" → "5 pencils in each of 3 groups makes all 15, since 3 × 5 = 15"

Why one sentence: on every path the child hears it once. A right answer hears it in the close, and a told step hears it as the told answer. Two different reasons would have added a fourth help turn for a child who had already said "pata nahi" four times. The edit adds no new sentence.

## Where it is heard now (each over equal-groups 3 × 5, true)
- Close after a right "5": steady 72 ("…kyunki 3 group mein 5-5 pencil rakhne se…"); drives pw-own-3 40, pw-own-clar 38, pw-pic-both 38, s3-own-told 34, s3-step-told 34, s2-rem-sayalt 34, s2-rem-sayalt2 34. The turn before each is the child's "5".
- Told own step: pw-own-give 38 and pw-step-wrong 42, after the third "pata nahi". At pw-own-give 40 the "nothing easier" line comes next with no second reason, and nothing is flagged.

These 9 rows are the only changes in the before/after diff of all rows, and only the two words changed.

## Checks
- Checker: plain, `--standard` and `--d36` exit 0; `--all` exits 0.
- Matrix walk: every gated predicate 0, and the pending counts are the same as before.
- Driven lessons: `spentBeforeWorkedWhy` is now 0 and nothing new is red. With the entry kept on KNOWN-RED.json, check-run's only STALE line is `c4-maths-ch05-t01 c4-ch05-t01-reread-1/pw-own-give spentBeforeWorkedWhy "Main ise aur aasaan nahi bol paa"`. Builder A should remove that entry; on main's instruction I did not commit KNOWN-RED.json, and I put back by hand my removal of it.
- Builder A's uncommitted walk-code edits were in the tree during both walks.

## Pins
130 test files, 4 at a time: 4 tests fail (5 not-ok lines, one is a parent).
- `tests/r8-d40-056d.test.mjs:29`, `NAMED = ["pw-own-give 40 spentBeforeWorkedWhy"]`: old has the entry, new is `[]`. This is my change. The file is builder A's, and I did not edit it.
- Not mine (wait and picture predicates, on cards my edit does not touch; builder A's code is changing):
  - `r8-d37-054b:645` item 7 waitFourNotTold
  - `r8-d38-055gate:327` Q4
  - `r8-d38-055gate:479` W5
  - `r8-d40-056a:149` R3

## Commits
f2e6a4a51 (script and this report); this line added in the next commit.
