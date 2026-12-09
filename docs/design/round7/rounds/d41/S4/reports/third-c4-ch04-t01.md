# Third read: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

I heard the script diff from 3842f7910 to c4252480d (the fixer's second pass: 8cf316d81, c4252480d).

- **Checker:** exits 0 in plain, `--standard` and `--d36`; `--all` exits 0.
- **Walk** (`/tmp/claude-0/s/270297527662/scratchpad/d41/r3-c4-ch04-t01/`): matrix rc 0, check rc 1. It is red only at steering 16 (orderParts, partOnce, pictureDrawn), steering 18 (orderDisplaced) and offtopic 24 (replyPointCardNext).
- **Drives** (same folder), neither with a gated flag:
  - `drive.json`: a picture asked at cards 0 to 19.
  - `drive2.json`: at s3 e3, a child who gives up, says 8700, says 870 then asks for a picture, or asks for a picture.

## The second reader's rows
| Row | Verdict and where |
|---|---|
| A1 | Cured (steady 48). The board held is Scoreboard [8614] beside Padha [eight thousand, six hundred, forty]. The prompt and the viewCaption are true of it. |
| A2 | Cured (steady 66). The asked step is posed over Ticket [3476] beside Ank [3, 4, 7, 6], with no "Jagah" on it. |
| A3 | Cured (drive pic7 26: "Yahan wahi board wala number hai…"). pic11 and pic13 are the same. |
| B1 | Cured (steady 34). The close gives its reason in other words. |
| B2 | Cured (steady 70). The values are said once, then a reason; a C is below. |
| B3 | Cured (stuck 48). The told step reasons from "three thousand". |
| B4 | Cured (steady 90). No spoken number is the key, but the change brings the new B1. |
| B5 | Cured (stuck 20). The caption is true of 2, 3, 4, 5 in four boxes. |

## s3 e3, solved and walked
- **Solved:** 8000 + 70 puts 8 in the thousands and 7 in the tens, with the hundreds and ones empty, so 8070. The key is right.
- **Picture:** 6305, which does not draw the key.
- **M7:** holds. 8000 and 70 are givens and are spoken; 8070 is not.
- **870 walked** (steady 91): it reaches the drop-zero remediation (92). She hears her mistake: "Zero chhoda toh baaki ank khisak jaate hain, aur number chhota ho jaata hai." The remediation's card is 8003, not 8070. She returns to the card at 94 and answers it right at 95 and 96.

## New
- **B1. s3 e3's why no longer says why** (e3giveup 60, steady 96).
  - Told to a child who gave up: "6305 = 6000 + 300 + 5, 6035 = 6000 + 30 + 5; ulta, 8000 + 70 se 8070."
  - The changed tail repeats the question as the answer. Nothing says why the hundreds and ones take 0, which is the one idea the card checks. The old tail ("8070 mein 7 dahai") gave its reason; only the whyAlt has it now. The first half repeats the point said at 54.
  - The why must give the reason for the zeros. If W4 ties the why to the answer board's numbers, that board must show them.
- **C.** The first help after an unnamed miss (e3w8700 56, "8700") is the pointAlt. It breaks 6305 into parts, the direction the card no longer asks; nothing says where 70 goes.
- **C.** The accept list takes "eight thousand seventy", which is the prompt with "plus" left out. The lesson's other words-to-digits cards take digits only.
- **C.** s3 e3 (8000 + 70) is now the same task as s3 c2 (8000 ke baad 60), one digit apart.
- **C.** The s2 close: "kyunki … das guna hai, isliye …". "Das guna" is first heard in this lesson at a close.

## Walk rows
- **Steering 16:** the second picture request goes on to e2's card with its point unsaid. This is the walk's (M4 kind a).
- **Steering 18:** a knock-on of 16 (M8b). The remediation for 600010028 fills the turn. Only unrouting a named wrong answer would free it, and R6 does not ask for that. I agree with the second reader.
- **Offtopic 24:** caption, then card, after a picture asked at a point's check-in. M4 kind b; it may be the predicate's.

## The 12 picture-less cards (M8a)
- **Each line is true:** a place-value or compare drawing of the card's own number writes the key or its digits. For s1 c3 and s1 rem[0].then, it writes the reason for "No" or "Yes".
- **s2 c2's line** should add that drawing the cartons as a heap only draws the givens again.
- **One question for main, the same for all twelve:** the lesson's explain cards answer a picture request with the point's example, which draws no key (2345 at the 6128 card, 3090 at the 3006 card).
  - If such an example counts as honest at these cards, none of the twelve lines convinces as written; each must say why the example is no picture there.
  - If a card's picture must be of its own number, all twelve convince.

Ready for a judged run: no. B1 (s3 e3's why) stands in the way.
