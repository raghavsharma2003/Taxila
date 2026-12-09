# d40: an attempt to refute the analysis of the 52 known-red rows (2026-12-09)

(A second agent, who did not do the analysis, was asked to REFUTE `analysis-known-red.md`. Its text, written into the
repo by main. Read-only at ff445810b.)

I tried to refute the analysis and could not. On all three causes the analyst is right: the flags come from check
readings that are older than order 053 F and order 054 C2. I found no judged text that says any of it is owed when a
child repeats one of a card's other named wrong answers (`wrongAnswers`).

The fix only becomes a loosening if the builder exempts lines that are "not `wrongIfMis`" when he should exempt lines
that "match a `wrongAnswers` entry". No existing test pins the cases that must still fire.

**What I ran.** I re-walked the c5 third-1 drive (helpLadder 15, skillRemediation 5, helpNotOwn 1, keyAfterFive 1) and
the c6 reread-1 drive. I also walked three drives of my own on the c5 e3 card: fourPata, capFourPata and twoThenFour.

## Cause 1: helpLadder / helpNotOwn: analyst right, the predicate misreads
- **The deciding rule** is 053 F (053:97): "each named answer's reason is said once, to a child whose last answer was
  that answer, as the first rung; then the card's `simpler`; then the key."
- **The two checks clash.** The gated d35b `whyAltNoMiss` flags the card's `whyAlt` said after "4" (`lastN` is 1, not
  0). Order 054:282 lists 053 F `whyAltNoMiss` under "Must not change". So helpLadder asks for a turn that another gated
  check forbids, and the walk cannot satisfy both.
- **Judged:** director35:50 says the named reasons work, with "every one after the answer it was written for (0
  misfires)".
- **Where the reading is stale:** `lastAnswerAt` (help-predicates:249) still treats "misconception at a card with
  `targets`" as the card's own named answer. That predates `wrongAnswers`.
- **The 056 and R7 texts do not apply to these rows:** 056:127 and 055:240 carry "a second named-reason turn … for a
  second named answer", which means two different answers; in every one of the 52 rows the child repeats one answer.
  They also carry "skillRemediation at four hearings", which is a `wrongIfMis` at the cap; in these rows
  skillRemediation fires from the first miss (e3four row 24).
- **As heard (e3four, rows 22 to 32):** she says the reason for "4", then the strip, the roti, the 1/2-to-2/3 example,
  and then tells the answer. Every turn says something new and there is no loop. Each turn opens "Nahi, 4 theek nahi",
  and the told answer comes over a board marked "2/4 = 1/2". The check wants "2/4 is not at 1/3's mark", said to a child
  who never named that mark. That is the 051 C3 fault the judges heard ("3/4 ka matlab 3 gap nahi hai" to a child who
  said 7).
- **The follow-up-card rows** (e3two, e3pic, c3seven, rem0three) are the same: the check wants the reason for 5, 9 or 0
  after the child said 2, 7 or 3.

## Cause 2: skillRemediation: analyst right, the predicate misreads
- **How it reads:** the predicate (d26:129) combines the row's `misconception` column with the card's `targets`. But the
  grader records `misconceptionId: null` for a `wrongAnswers` answer (classify.js:859).
- **The rule as built:** the 053 F commit (f1628de07) says "the card's remediation stays its wrongIfMis's".
- **Judged:** the shape the check demands is a judged fault: director34:60 "a joining error gets the cutting
  remediation", and director35:66 "a remediation … opening on an answer the child did not give".
- **055's "a named mix-up always gets its remediation"** refers to a mix-up the grader recorded. These answers have none.
- **As heard (c6, child says "750"):** its reason, then the simpler, then the told answer at the third miss ("Kinaara
  2 × (30 + 20) = 100 m … ₹1500"). That is 053 F exactly. The check wants "daam kinaare ke metre ka hai, zameen ka
  nahi", which answers ₹9000, a mistake she never made.
- **R7's wording is wrong:** it says "the skill has no remediation". The remediation exists; it was "never said".

## Cause 3: keyAfterFive: analyst right
- 054 C2 (054:83), kept by both judges, says a key whose reason names every number of the answer is told as that reason
  alone.
- RULING-E2 item 3 already changed the readings in d26 and d27 to accept this (`r.keyWhy` plus a key seam).
  keyAfterFive's `KEY_WORDS` (d29:62) was missed.
- Row 32 has `keyWhy: true` and a `key` seam, and says "0 ke baad 3 gap". KNOWN-RED's "the key never said" is false.

## Bad lessons a careless loosening would let through
1. **Exempting "not `wrongIfMis`" instead of "is a `wrongAnswers` entry".** Take c6 s3 c2 and a child who says "nau
   hazaar rupaye". A live model grades it as the area-perimeter mix-up, but the text matches no listed answer. If the
   walk then gave only the simpler, with no `whyAlt` and no remediation, all three checks would stay silent. The offline
   matrix cannot show this, because no model grades there.
2. **Accepting any `key` seam as a told key.** If a turn carried the seam but not the value (054 C2's condition false),
   keyAfterFive would pass a told answer that does not give the answer.

## What the builder must be told
- **Exempt only on a positive match.** Exempt only where the child's line matches a `wrongAnswers[k]` entry (d35b
  `namedOfText` n ≥ 1). Every other reading stays, including the targets-misconception branch.
- **Write it once.** One exported reader that every check calls: `lastAnswerAt`, `ownReasonDue`, skillRemediation, the
  d33 and d35b `whyAltNoMiss`, and d37c `namedReason`. Merge the three copies rather than adding a fourth. Then have the
  child row record the grader's `wrongNamed` and `misconceptionId`; today it records only `read`.
- **keyAfterFive** accepts `r.keyWhy` plus a key seam only where the walk's `keyLine(part)` takes its reason-alone
  branch.
- **New pins, both ways, through the whole gated list:**
  - A `wrongIfMis` answer followed by the simpler while the `whyAlt` is unsaid still flags helpLadder and helpNotOwn.
    Today only negative pins exist (r8-director32-049:158 to 166).
  - A targets-misconception line whose text matches no listed answer still owes the `whyAlt` and the remediation.
  - c5-t02 steady 118 (r8-director26:59) still flags.
  - c5-t02 offtopic 20 (r8-director28-044:302) and r8-d38-055p4:67 still flag.
  - A key seam without the value still flags.
- **No existing test needs to change.** That is not a re-pin: it means the side that must still fire was never pinned.
  The 52 KNOWN-RED entries leave in the same commit.

## The analyst's "least sure" items
1. **requestHelped:** a real risk, but the change would make it flag a correct turn, not loosen it. Row 24's record
   labels the reason for "4" as `whyAlt`, so changing `ownReasonDue` changes d27:317. In my fourPata and capFourPata
   drives ("pata nahi" after "4"), the reason was always said on the miss turn itself, so I found no path where a
   request turn says it. Line 317 should accept the reason for the child's last answer through the walk's
   `namedReasonOf`.
2. **"750" and "30 m":** the child never hears the length-plus-breadth remediation, but its content is in each answer's
   own reason and in the point's other wording. What she loses is the follow-up card. That is Learning's call (a
   `targets` field on `wrongAnswers`), not the walk's.
4. **Three copies:** real, and the main risk; see above.

**Outside the brief.** At an explain card that has a `pointAlt`, the third "4" gets the roti and the key only comes at
the fifth miss. 052 A1 and 053 F say "then the key", which would be the third. No gated check reads this; main should
look at it.
