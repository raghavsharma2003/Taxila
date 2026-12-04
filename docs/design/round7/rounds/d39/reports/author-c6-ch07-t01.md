# Author report, round d39: c6-maths-ch07-t01 (live)

Full old → new list: `docs/design/round7/rounds/d39/changes/c6-ch07-t01.md`.

## Part 1 (order 1a)
| Row | Old → new |
|---|---|
| steady 78 (Blocks) `s3 workedExample.answer` | "har bachche ko 5/3 laddoo milta hai" → "… 5/3 laddoo milta hai, yaani 1 aur 2/3 laddoo" (the board under it is titled "5/3 = 1 aur 2/3") |
| steady 38 `s2 steps[0].ask.right` | "Haan, pehle har dost ka hissa, har option mein." → "Haan, har dost ka hissa: 2 doston mein 1/2, 4 mein 1/4, 7 mein 1/7." (15 words, the cap; the result board under it draws the three) |

## Part 2 (section 2)
| Row | Change |
|---|---|
| C1 / 4.7 | s1 e1 `pointAlt`: no hook roti-sharing; "Rang wale hisse jaise 4 barabar hisson ko jodo, toh poori roti banti hai…". s1 e1 `simpler` (stuck 12): "1/4 ko ek-chauthai bhi kehte hain…" |
| C2 | s1 `remediation[0].say`: "Pehli patti ka ek hissa teen baar rakho toh poori patti banti hai: woh 1/3 hai. Doosri ka koi hissa teen baar mein patti nahi banata." (its own board draws the second bar as 1/2, 1/4, 1/4). s1 e2 `whyAlt`: "Agar teeno hisse 1/3 hote, toh teeno ek jitne lambe hote; 15 cm wali patti ke hisse alag-alag…" |
| C3 / 4.3 / 4.4 | `asideReturn[1]` "Chalo, ab {aside} ki baat: usmein tumhare saath kaun-kaun hota hai?"; `[2]` "Ab {aside} ki baari: yeh tumhe kisne sikhaya tha?". Stuck 58 no longer cold (pending `returnColdAfterVerdict` 1 → 0). |
| B "6 nahi" ×3 | s1 close `why`: "…, 6 nahi" cut |
| steady 68 | s3 e2 `whyShort`: "har ek ko poori chikki, aur bachi chikki ka 1/5" |
| C8 / 4.13 | left: the order says the checker's rule for these answer boards comes first |

## Part 3 (section 4)
4.5: `wrap.ack[2]` "Hmm, achha, sun liya." → "Achha, sun liya; aisa lagna bilkul theek hai." I called the walk's `ackFitting`: "thoda mushkil tha" gets [0] or this form; a child who liked it ("sawaal achhe the", "aasaan laga") never gets it. 1a's last row: this script already has a true kept form (`asidePark[2]`). The closing question already has an answer board.

## Part 4
I checked 154 wordings: 137 name a figure, number or "yahan/is". 33 were reached in the walk and checked against the held page; the rest against their own board or `pictureBoard`. Changed: s1 e2 `whyAlt` ("is patti" was over the A/B board, where A's parts are equal), s1 e2 `simpler`, s1 `steps[1].simpler`, s2 e2 `whyAlt` (patti → chocolate), s2 e2 `simpler` ("Teeno" over a two-bar board), s2 `steps[1].simpler`, s3 e2 `simpler`, s3 e3 `simpler`. Five of those were the field's own say/told/sibling again. Left: s3 e1 `simpler` (two rewrites tripped W10). No screen could be seen for any `viewCaption` second view; I read each against its board params only.

## Re-solved
Each worked step and close I touched (5/3 = 1⅔; 1/2, 1/4, 1/7; 30 ÷ 6 = 5; 6/5 = 1 + 1/5). No key or accept list changed.

## Checks
Plain, `--standard` and `--d36` give the same output as before. `--all` exits 1, but only for `c5-maths-ch02-t03`, which another author is editing; mine is ok. The offline walk exits 0, every gated predicate is 0, and each changed row is said once and true of its held board. Named tests: 57 pass, 1 fails. `r8-picture-turn` P6 has `measured@1` 21/22 → 22/23, and this script has no `measured@1`, so that count is not mine.

Pinned by my change: `tests/r8-d37-054d.test.mjs:88` expects `returnQuestion(..., SIXER, lead "verdict")` to give null for this script. It now gives the new back-to form `[1]`, which is the order's intent. Not mine: `r8-d37-054d.test.mjs:176` (c6-ch06-t01's kept form), `:98` (c5-t01), `r8-d36-checker.test.mjs:117` (another script's P count).

## Commits
80fdf6574 (part 1), a706cc9c9 (part 2), 4c0e28890 (part 3), e2ffced99 (part 4), and this report's commit.

## Least sure, hear first
1. The told path of s3's own step (not walked): its `why` ends "5/3, yaani 1 aur 2/3", and the close now says the same pair again.
2. The return `[2]` "yeh tumhe kisne sikhaya tha?" after "sixer maara" keeps the topic but not the sixer. A follow-up on the sixer itself needs `{said}`, which is the walk's.
3. The offtopic Virat AI line now asks "sabse achha kya lagta hai?" (the walk's rotation moved), followed by "Oho, batting!" (4.2, the library's).
4. s1 rem[0] `say` "teen baar rakho" over a bar drawn 1/2, 1/4, 1/4: does a child see that no part fits three times?
