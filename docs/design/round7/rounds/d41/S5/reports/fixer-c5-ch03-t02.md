# Fixer: c5-maths-ch03-t02 (c5-ch03-t02), d41 S5, after reader de0a4f6c

Walk: `scratchpad/d41/a-c5-ch03-t02/fw2/`. Every A and B is fixed; none is left.

| Finding | Fixed (row where heard) |
|---|---|
| A clock (s2 worked) | Speaks of the space between the hands: "9 baje suiyon ke beech paper corner jitna kona hai"; "8 baje khulaav paper corner se zyada, seedhi line se kam". No "12 se 9", no "9 se aage", no 12 over the board (steady 46–52, offtopic 60–64). |
| A s2 rem[1].then | "Obtuse kaunsa" → "Acute kaunsa, P ya Q?" (key P). Its why no longer says "acute" (e1's key comes back next). Hand walk: e1 "right angle" → rem[1] → P → back to e1 (steering 42, offtopic 74). |
| A grader (S5-5) | New accept forms: s1 e1 "4 quarter turn"; s1 e3 "right angle hain", "haan, abhi bhi"; s2 e3 and c1 "aadha chakkar"; s3 c1 "dono ek jaise", "same type". s1 rem[0].then has wrongAnswers "A aur B" (+4 forms). Probe: no right graded wrong and no wrong graded right. "haan obtuse hai" at s2 e3 grades incorrect, not misconception. |
| A --d32 r10 | s3 e1.reask names no key. The simplers of s2 rem0.then, s2 and s3 yourStep and the teachback name no option, or all of them. |
| A --d32 r7 | pictureBoards with tester: s1 steps[0].ask, s1 yourStep, s2 e3. |
| A --d35 | s1 answer has no "₹10"/"2" digits in hi ("do kone"); s2 step0 right/told have no "12". |
| B "bahar" on acute | s2 e1, s3 e1, s3 e2 answerViewCaption → "…doosri bhuja paper corner ke andar hai". |
| B "do kone" | s2 c1 and rem0.then: "paper corner … sirf aadha dhakta hai". |
| B "dekho" | s3 c2.simpler, s3 rem1.then.simpler and s1 e1.simpler → "yaad karo" / "socho". |
| B dead captions | Kept: `--standard` requires them (director23 C). The three cards now get pictureBoards, so a picture request draws something. |
| B s1 e2.why | "samosa ki doosri bhuja paper ke andar ruki, toh nok kam khuli hai" (steady 14). |
| B s3 "size", "ghumaav" | c1 → "khulaav ek hi hai"; e3.why → "khulaav". |
| B help repeated | s1 e3.pointAlt is a photo frame (stuck 18). s3 rem[2] is a carrom board. s2 rem0 and rem1 simplers are new ways in. s1 rem0.simpler is book vs scissors (stuck 46). |
| B s1 e3 told reason | "kone ab bhi right angle hain, kyunki…" (stuck 26). |
| B dead own step | "Toh teeno mein se kitne kone right angle hain?" (steady 20). |
| B four lengths | s3 e2 point cut to "Bhuja ki lambai badhane se…"; mustSay 4/12 cm dropped. |
| B --d32 r1 | 18 hindi forms rewritten in other words. |
| B --d32 r4 | `told` on steps[1] ×3. |
| B --d32 r6 / --d34 | Reasons shortened and points cut (s1 e2/e3, s2 e2/e3, s3 e2). |

**C items:**
- Fixed:
  - "deewar ka kona" is now one name (the s1 answer).
  - "trace kiya" → "wahi khulaav banaya".
  - The strip caption no longer says "poora chakkar".
- Left: "seedha" in three senses.

## Keys
- One key changed: s2 rem1.then is now P.
- All other keys stand, re-solved. For S5's solver: the changed prompts (s2 rem1.then, s2 step0, s1 yourStep, s3 c1) and the 18 hindi forms.

## Checks (S lines, before → after)
| mode | before | after |
|---|---|---|
| plain | 9 | 9 |
| --standard | 0 | 0 |
| --d36 | 9 | 9 |
| --d32 | 39 | 4 |
| --d33 | 0 | 0 |
| --d34 | 5 | 0 |
| --d35 | 3 | 0 |

- Plain and `--d36` are the quick lines (S5-4).
- The 4 left in `--d32` are the agreed PICTURE_NONE cards.
- `--all` exits 0.

## Walk gate and tests
- Walk gate: matrix rc=0. Gated rows, both the walk's (M4):
  - steering 16 (listed);
  - stuck 52 returnInsideWorked: the parked aside comes back between the follow-up's told key and the return to the own step. This is the same row as author walk w1 (stuck 50), and no field reaches it.
- The four tests: 57 of 58 pass. The failure, "d32 lists hold the same nine topics", comes from S5's commit 28d89c8a (c5-ch03-t01 joined the D32 lists), not from this script.

## Commits
fd6ebee3, plus this report.

## Hear first
- steady 46–52 (clock)
- steering 42 (acute follow-up)
- stuck 16–26 (s1 e3)
- steady 14–22 (s1 worked)
- steady 70 (s3 e2)

## Second pass (reread f107eabe)

| Finding | Fixed |
|---|---|
| A1 | s1 rem0.then accepts "B wala", "B hai", "B aur sirf B". wrongAnswers (two, the most beside wrongIfMis) are "A aur B" (+"A, B", "B aur A") and "C", each with its own reason. Probe: every B-alone form grades right. Drive g_rem0B: "B wala" → "Haan, bilkul theek". |
| A2 | The forms ask "…hain, haan ya nahi?". "haan, rahenge" and "haan, hain" are accepted at s1 e3 and s3 c1. |
| A3 | s1 c2 accepts "chaaron", "chaaron kone", "saare kone", "sab kone", "saare nukkad". |
| B1 | Every Hindi form uses kona, bhuja, khulaav, board and paper corner. "Right angle" cannot stand in a form: 019 refuses "right" and --d32 refuses "samkon". So it is "paper corner jaisa/jitna" (the live c4 script's way: "kitaab ke kone jaisa"). Where the key is the right angle, the form asks "kis type ka" and names no option the grader cannot read. No nukkad, lakeer, chaukor (for the angle), darmiyan, kism or patre. |
| B2 | The s2 own step's help is a task: "paper corner ki ek bhuja 12 wali sui par rakh kar socho: 8 wali sui andar padegi ya bahar". The problem's simpler restates the problem. |
| B3 | s2 rem0.then.simpler: paper corner between the scale's parts. c1.simpler: where the pages fall between paper corner and straight line. |
| B4 | s3 rem2.then.simpler: put a paper corner on the handkerchief, then turn both. |
| B5 | s2 rem1.say: "Woh kinaare par bilkul mile, sirf tabhi right angle hai; baaki har jagah ka apna alag naam hai" (drive k_s2c3r, after "kinaare par"). sayAlt likewise. |
| B6 | "C" gets its own reason: "…bahar gayi, toh yeh kona right angle se bada hai" (g_rem0C). |
| B7 | s1 e3 point: "Baayein seedhi tile hai, …". |

**C items:**
- Fixed:
  - C1: "paper corner rakho" in s2 e2's point.
  - C2: "socho".
  - C4: the deewar corner is in s1 step0's picture.
  - s3 e2.why: "bhujayein".
- Left: C3 ("obtuse" at s2 c1 grades incorrect, not as the misconception; it costs a field).

**For the walk order** (M4, both readers agree):
- steering 16;
- stuck 52 returnInsideWorked.

**Heard:** 46 drives (the second reader's hc/hs/g/k), each with "Hindi mein bolo". Every changed Hindi form is said whole, and the reply it invites is graded right (hc0–17, hs0–2).

**Checks (S lines):**
- plain 9 (quick lines), --standard 0, --d36 9 (quick lines).
- --d32 4 (the PICTURE_NONE cards), --d33 0, --d34 0, --d35 0.
- `--all` exits 0.
- Walk gate: only the two walk rows.

**Keys:** unchanged. New forms for S5's solver: the 23 Hindi forms and the accept lists.

**Commit:** ed658cef.

## Third pass (third read d2204e82)
- **A1:** s3 c1 accepts "ek hi type", "dono ek hi type ke hain", "ek hi type ke hain", "hain" and "haan hain"; s1 e3 accepts "hain". Probe: all grade right, and "nahi hain" grades as the misconception. Drives n_s3c1_type/type2/hain, x_s3c1_ekhi, n_s1e3_hain: "Haan, bilkul theek" or "Sahi jawab".
- **B1:** s2 rem[1].sayAlt is a way to find the smaller corner: "…jo bhuja paper ke andar hi ruk jaaye aur gap chhode, woh kona paper corner se chhota hai". It names no key and is true on the e1 and c3 paths (n_s2rem1: then "P", right).
- **C1:** "A aur C" goes to the pair answer, with its own reason: "Do kone chune, par right angle sirf woh kona hai jahan doosri bhuja theek kinaare par mile" (n_rem0_AC).
- **C2:** s2 c1.simpler: "Panne bilkul ek seedh mein pade hain. Ab socho ki kya koi obtuse angle kabhi itna khulta hai."
- **C3:**
  - "mude kaagaz ka/se bana paper corner" → "paper corner";
  - "sataao" → "tika do";
  - "sapaat" → "leta";
  - s3 c1's form says "ek hi disha mein khule hain", with no "munh".
- **C4:** wrongIfMis ["yes", "haan obtuse hai"] at s2 e3 and c1; the probe grades it as the misconception.
- **Checks (S lines):** plain 9 and --d36 9 (quick lines); --standard 0; --d32 4 (PICTURE_NONE); --d33, --d34 and --d35 0. `--all` exits 0.
- **Walk gate:** steering 16 and stuck 52 only (M4).
- **Commit:** c774cbb6.
- **M16** (cards touched this pass): the accept lists now hold the invited forms.
  - s1 e3: "paper corner jaise hain", "haan, paper corner jaise hain", "haan, right angle hain".
  - s3 c1: "haan, ek hi type (ke hain)".
  - s2 e3 and c1: "obtuse nahi (hai)", "nahi hai", "nahi, obtuse nahi hai".
  - s1 e2: "paper corner se chhoti", "usse chhoti hai".
  - s1 c1: "paper corner se bada", "usse bada".
  - s3 rem1.then: "barabar hain", "haan barabar".
  - Two Hindi forms are reworded ("…jaise hi hain", "khulaav barabar hai ya alag-alag"), because Learning 019 A.1 refuses a form that names an accepted answer the prompt does not state.
  - Probe: no right form grades wrong, and no wrong form grades right. The modes and the gate are as above. Commit 8e1f10db.
- **Replies the grader marks wrong (the grader's, M16):** these fall to the model grader.
  - "paper corner jaise hi hain" at s1 e3;
  - method-phrased replies, e.g. "nahi, kyunki panne seedhi line mein hain" and "seedhi line obtuse nahi hoti" (s2 c1), "nahi, woh aadha chakkar hai" (s2 e3), "haan kyunki khulaav same hai" and "dono acute hi rahenge" (s3 c1), "B, kyunki wahan bhuja kinaare par hai" (s1 rem0.then).

## Fourth pass (fourth read c64ee2ad)
- **A1:** s3 c1 accepts "ek hi type ke rehte hain", "haan, ek hi type ke rehte hain", "haan, rehte hain" and "rehte hain" (drives s3c1_rehte and s3c1_reask: "Haan, bilkul theek"). "nahi rehte hain" goes to the model grader; "nahi hain" grades as the misconception.
- **B1:** s1 e3's Hindi form now asks "…kya tile ke kone ab bhi pehle jitne hi khule hain, haan ya nahi?". Its answers "haan", "ab bhi" and "haan, ab bhi" are accepted ("haan, ab bhi" is new), and Learning 019 A.1 holds. In drive s1e3_hi2, "haan, ab bhi" gets "Sahi jawab". The reader's cure said "right angle" in the form, which the 019 English rule refuses.
- **C4, "kya hain?" grades right:** the accept form "hain" lets it through, and without it bare "hain" grades incorrect. The grader reads containment, so any question that echoes an accepted form grades right ("kya ek hi type ke hain?", "kya rehte hain?"). This is the grader's reading, listed for the walk order. "hain" stays, as the third read and M16 ask.
- **C1:** the pair's reason is now "Do kone chune, jabki doosri bhuja sirf ek hi kone mein theek kinaare tak pahunchi" (rem0_AC).
- **C3:** "tika do" → "laga do".
- **C2:** left (fine at offtopic 194).
- **Checks:** the seven modes are as before, `--all` exits 0, and the gate shows only the two walk rows.
- **Commit:** f78cbc5f.

## Fifth pass (fifth read a504ad72)
- **A1:** s1 e3's prompt (hi, en) and its Hindi form now ask the same phrase: "Kya kone ab bhi pehle jitne hi khule hain, haan ya nahi?". The card accepts "pehle jitne hi", "haan, pehle jitne hi", "pehle jitne hi khule hain", "haan, pehle jitne hi khule hain" and "haan, ab bhi"; Learning 019 A.1 holds.
  - Probes: "nahi" grades as the misconception; "nahi, badal gaye" goes to the model grader; "badal gaye" grades incorrect.
  - Drives s1e3_pj, s1e3_pjk, s1e3_hpj and s1e3_hi2 get "Sahi jawab"; s1e3_nahi gets the remediation.
  - The prompt is 25 words: R10 holds, and short reason + point + card is 62/62.
- **C2:** "Us haalat mein bhi … ab bhi" → "Tab kya … ab bhi".
- **Checks:** the seven modes are as before, `--all` exits 0, and the gate shows only steering 16 and stuck 52.
- **Commit:** 5680a648.

## Sixth pass (sixth read a2341cc1)
- **A1, B1 (S5's shape):** s1 e3's prompt now asks the right-angle question again: "Tile ko aur tirchha ghumao. Kya tile ke kone ab bhi right angle hain, yaani paper corner jaise hain, haan ya nahi?". The point ends on "khulaav nahi badalta", which does not give the answer. The Hindi form asks "…kya uske kone paper corner jaise hain, haan ya nahi?", and C2's verbless clause is gone.
  - The accept list is S5's eight forms plus the older right forms; the "pehle jitne" forms are dropped.
  - Probes: "nahi" grades as the misconception; "nahi, badal gaye" and "nahi, right angle nahi" go to the model grader. "khule hain" is no longer invited.
  - Heard: steady 14, stuck 16 and 22, offtopic 10 and 16 ("paper corner jaise hain" → "Haan, sahi hai"), steering 18.
- **G4:** "B wali" was read as the named "A aur B". s1 rem0.then now accepts "B wali" and "b wali", and "C wali" goes to C's own answer. My G4 copy, with the line-293 assert uncommented, passes 24/24 with no row of this script.
- **Checks:** the seven modes are as before, `--all` exits 0, and the gate shows only steering 16 and stuck 52.
- **Grader's (M16):** "paper corner jaise hi hain" goes to the model grader.
- **Commit:** 46ce9952.

## Seventh pass (M17)
- s1 e3 and s3 c1 accept "haan woh hain", "haan, woh hain" and "yes they are"; Learning 019 A.1 holds.
- Probes: the three forms grade right. "nahi", "no" and "nahi woh nahi hain" grade as the misconception or go to the model grader, never right.
- G4 copy (assert on): 24/24, no row of this script.
- C1: the Hindi form says "khada", not "seedha", for upright.
- Seven modes as before; gate shows steering 16 and stuck 52 only.

## Eighth pass (M20)
No letter labels remain. Labels are colours, one scheme per skill: A/P → laal (red), B/Q → hara (green), C → neela (blue). Each label changed in the prompt, hindi, reask, why, whyAlt, captions, board and answerBoard names, accept, wrongIfMis and wrongAnswers.
- **s1 rem0.then:** A/B/C → laal/hara/neela; key B → hara. Named wrong answers: "laal aur hara" (pair) and "neela". Not pehla/doosra, which would clash with "doosri bhuja".
- **s2:**
  - e1 and e2 (example A, card B) → laal, hara;
  - c2: key A → laal;
  - rem1.then: key P → laal, Q → hara.
- **s3:**
  - e1, e2: A → laal; e3: B → hara;
  - c1: A/B → laal/hara; c2: P/Q → laal/hara, key hara;
  - rem0.then: P → laal; rem1.then: A/B → laal/hara.
- W5 needs a drawn label's word in its line. So the s2 e1/e2 reasons, s3 e1/e2/c1/rem1.then reasons and the s1 bridge now name the colours. The turns stay within their limits.
- Accept lists gained the spoken and English forms ("hara kona", "green", "the red one"…). No number spellings were added (M21).
- Re-solved: each key holds at the same angles.
- Probe: every way of saying the right colour grades right; no wrong colour grades right.
- G4 copy (assert on): 24/24.
- Modes: plain, --standard, --d36, --d33, --d34, --d35 at 0; --d32 4 (PICTURE_NONE). `--all` exits 0.
- Gate: steering 16 and stuck 52 only.
- Heard: steady 10–82, stuck 40–48, offtopic 34–78, steering 26–48.

## Ninth pass (M20 read 19a02086b)
**A1:** angles are now named by people's names. The board writes the name as the label, and the child says it ("Meena wala"). Every name is used for one angle only within its skill (B1), and none is from the friend pool.

| Card | Old → new |
|---|---|
| s1 rem0.then | laal/hara/neela → Raju/Meena/Seema; key Meena |
| s2 e1 | → Sonu/Gita |
| s2 e2 | → Ravi/Neha |
| s2 c2 | → Amit/Pooja; key Amit |
| s2 rem1.then | → Kiran/Mohan; key Kiran |
| s3 e1, e2, e3 | → Rani, Bablu, Chintu |
| s3 c1 | → Dev/Isha |
| s3 c2 | → Anu/Lata; key Lata |
| s3 rem0.then | → Golu |
| s3 rem1.then | → Pinki/Sunny |

- **B2:** s2 e1's reason keeps "doosri bhuja bhi andar rahi"; e2's reason is in its own words. Both now carry a whyShort.
- **B3:** the s1 bridge names no angle; s2 e1's point names Sonu and Gita.
- **B4:** s3 e3's card no longer repeats its point.
- **C1:** s3 c1's reason now gives the why.
- **C2:** s1 rem0.then accepts "Meena wala angle", "Meena ka kona".
- **Checks:** probe clean on both sides; G4 copy 24/24; plain, --standard, --d36, --d33, --d34 and --d35 at 0, --d32 4; `--all` exits 0.
- **Gate:** steering 16 and stuck 52 only.
- **Drives:** d1's ten, with replies renamed; every changed card heard.
