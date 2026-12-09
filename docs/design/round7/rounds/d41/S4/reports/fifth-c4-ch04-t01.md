# Fifth read: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

Heard: e1000a6b2 to 4ad4ff1a6 (the script changed in fd2ae08f8 only).

- **Checker:** plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` (each with `--standard`) exit 0. `--d32 --standard` has exactly 3 errors: the three M8a rows. `--all` exits 0.
- **Walk** (`/tmp/claude-0/s/270297527662/scratchpad/d41/r5-c4-ch04-t01/`): matrix rc 0, check rc 1. The only gated rows are steering 16 (orderParts, partOnce, pictureDrawn) and steering 18 (orderDisplaced).
- **Drives** (`drv`, `drv2` to `drv6` there): the fourth reader's four files run again on this script, plus `drive5` and `drive6`. These two drive wrong options after each changed Hindi form, both option cards, and the pictures at 7203, 5310 and 2408.

## B
- **B1. s2 e2: the other named option gets no verdict. After the Hindi form it gets a false return.**
  - Plain card (drv5 e2wR 23): the child says "daayein wale ka" (also "daayein" and "right wale ka", drv6 x2 and x5). This is read as no evidence. Asha re-asks "Board ke dono numbers mein se kiske 2 ki value zyada hai?" with no verdict.
  - After the changed Hindi form, which itself offers "baayein ka ya daayein ka?" (drv5 e2hW 25): the child says "daayein ka" and hears "Achha, ab pehle wale sawaal ko phir se dekhte hain. Board ke dono numbers…". It is the same question, not an earlier one, and her mistake is never named.
  - The card's only named wrong answer is "dono barabar". Only "8125 wale ka" is heard as wrong.
  - What must change: the card names "daayein" (with its spoken forms) as a wrong answer, with a reason that starts from the 2 being in the tens.

## C
- **C1.** In s3, picture captions repeat one frame: "…, ikai ke khaane mein 0" at c1 (7340), the own step (5310) and rem[0].then (4250). At the own step the 0 is in the ones, while the step puts 2 there. A caption about the tail filling two boxes would fit the step better.
- **C2.** The teach-back's Hindi form: "sajaai gayi hain" and "ankon ke roop mein utaaroge" are bookish. "Rakhi hain" and "ankon mein likhoge" would do.
- **C3 (unchanged, outside the diff).** s2 c3's Hindi form asks "Kya aisa maan sakte hain?". The child's natural "nahi maan sakte" is read as no evidence, and a false return follows (drv2 w13 37-38).

## The fourth reader's rows
| Row | Verdict | Where heard |
|---|---|---|
| A1 | cured: no picture. The 7284 board stays under the re-ask. | thp1 8 |
| B1 | cured: the 6128 caption is true ("twenty-eight do khaanon mein"); 5361 is gone. | pic4 14 |
| B2 | cured: no picture. The step's own board stays. | step0 10 |
| B3 | cured: the board's nouns are kept (godown, carton, packet, pencil; abacus, teeli, mani; ticket; notebook; scoreboard; library, kitaabein). | hindi10-12, thh12 36, tbA 56 |
| B4 | cured: the form asks for digits ("ankon ke roop mein"). | tbA, tbB 56 |
| B5 | cured: "ulte haath" is gone. The form's other option now exposes B1 above. | e2hR 25 |
| B6 | cured: "har sooni jagah". "803" is heard as wrong. | thw14 42-44 |

C1 to C4 are cured. The bridge no longer echoes s2 e1 (steady 42-46). 3406 is used once (pic19).

## Pictures (S4-R6 with main's two conditions; S4-R7)
- **7203** at s3 worked step 1 (st2w 46): it puts 7 in the thousands, 2 in the hundreds and 0 in the tens. The step asks for the hundreds' 0. Both conditions hold. After it, "6" is heard as wrong.
- **5310** at the own step (pic17 48): it shares no place digit with 6042. Both conditions hold; see C1.
- **2408** at s3 rem[1].then (r1p 54): its 0 is in the tens, while 5070's zeros are in the hundreds and the ones. Both conditions hold.
- **2513** at the teach-back (tbC 56): it shares no place digit with 4608. Both conditions hold. The caption is true.
- **6128** at s1 c1 (pic4 14): both conditions hold. The caption is true.
- Every changed picture is followed by a re-ask with the card's numbers, and the key is then taken.

## The three M8a lines
- **s1 c3, s1 rem[0].then:** these convince. Every picture turn is held unsplit, so a picture hides the board number the asking points at (M7 condition 1). A split of the card's own number is the comparison asked.
- **s1 worked step 1:** this convinces on the fourth reader's reading that a picture's count of boxes leans to that count.

## Hindi forms
In all nine, the whole question is kept, the numbers are spoken (M7 cards point at the held board), the key is taken after the form (drv hindi0-19, thh12, thh14, tbB, e2hR), and the named wrong answer is heard as wrong with a verdict (drv5 e1hW, c3hW, c3hW2, wkhW, s2c1hW, s2c2hW, abhW, s3r0hW, tbhW). The exception is s2 e2's "daayein" (B1).

## Option cards
- s3 c3 ("600 ya 60?") names 60 as its wrong answer.
- The yes/no cards (s1 c3, s2 c3, s1 rem[0].then) name their other answer.
- s2 e2 does not (B1).

## Walk rows
- Steering 16: M4.
- Steering 18: knock-on of steering 16 (M8b). This pass gives no script cure.

Ready for a judged run: no. B1 (s2 e2's "daayein" option) stands in the way.
