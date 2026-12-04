# c6-maths-ch06-t01 (live, class 6 perimeter): the whole-lesson rewrite to "what a 4 sounds like" (round d39)

Script: `data/lesson-scripts/c6-maths-ch06-t01.json`. Order: `register/WHAT-A-4-SOUNDS-LIKE.md`; brief `BRIEF-rewrite.md`.
Started from HEAD `b3092a6ca` (after the other author's rows 6d1d374c7, 9c4283e17, 541c5fa89, 62c59e76c, all kept: the kept park
form, the wrap's replies by kind, the s1 step confirm with "31 m" over its result board, the help wordings true of their boards).
Commits: 0a5be079b (skill 1), cd2db40c9 (skill 2), 6651987fc (skill 3, teach-back, wrap), cb7699c2f (reasons joined with a comma).
134 spoken fields changed (every `hi` with its `en`). No key, accept list, board, `mustSay`, `convey`, `covered` (per skill),
`did`, ladder or field set changed: the file's structure is the same, field for field.

## The new shape

### The budget per part (steady path, words as the walk composes them; every turn 45 or fewer)

| Turn the walk composes | Parts | Budget |
|---|---|---|
| first teaching turn | hook (kept, 9 to 20) + point + card | point 10 to 20, card 5 to 10 |
| right verdict, new point, card | verdict form (2 to 4) + `why` + point + card | `why` 10 to 17, point 9 to 20, card 5 to 10 |
| miss, remediation, card | miss verdict + `beforeRemediation` (6) + `say` + then-card | `say` 13 to 19, then-card 13 to 21 |
| return to a card after help | verdict + then `why` + `backTo` (5 to 6, was 8 to 10) + reask | then `why` 12 to 16 |
| verdict into a worked problem | verdict + `why` + `beforeWorked` (5 to 6, was 8 to 10) + problem + first step | problem 12 to 16, step 7 to 10 |
| step confirm, told step, own step | `ask.right` (kept) + told step + own-step question | told 9 to 15, question 5 to 6 |
| worked close and next card | verdict + `why` + "Toh poora jawab:" + answer + `afterWorked` + card | worked `why` 6 to 10, card 13 to 19 |
| verdict, bridge | verdict + `why` + bridge + check-in | bridge 10 to 14 (was 21 to 31) |
| verdict, teach-back | verdict + c3 `why` + `leadIn` + teach-back | leadIn 6 to 8, teach-back 16 (was 25) |
| wrap | ack + `wrap.covered` + ask | covered 24 (was 38) |

Two things a turn at most: a verdict with its reason is one; a scene with its question is one; a remediation is one.

### What moved from points into reasons
Each skill's point was the idea told whole (28 to 45 words: the rule, its example, its consequence). Each point is now what is on
the screen and what to do with it, and the idea is said in the reason after the child's answer, starting from the child's number:
- s1 e1 "Ungli jitna chali, wahi parimap hai" → e1 `why` "15 cm mein teeno bhujayein judi hain … ungli ka yeh poora chakkar hi parimap hai".
- s1 e2 "Baaki par kuch likha nahi … likhi ho ya na ho" → e2 `why` "30 cm mein chhahon bhujayein aayin, likhi hui bhi aur bina label wali bhi".
- s2 e1 "10 aur 6 ek-ek baar likhe hain, par chakkar lagao toh dono do-do baar milte hain" → e1 `why` "32 m mein 10 aur 6 dono do-do baar aaye".
- s2 e2 "Baaki aadha bhi utna hi lamba hai. Isliye parimap = 2 × (lambai + chaudai)" → e2 `why` "34 m mein do aadhe chakkar hain … isliye 2 × 17".
- s2 e3 "6 ko chaar baar jodne se achha … square centimetre mein nahi" → e3 `why` "24 cm mein chaaron bhujayein, 4 × 6; yeh lambai hai, square cm nahi".
- s3 e1 "chaar barabar bhujaon se bana hai, do se nahi … chaaron bhujayein paar karke hi 60 m" → e1 `why` "15 m chaar baar judkar hi 60 m banta hai".
- s3 e2 "Poore chakkar mein do lambai aur do chaudai … toh aadhe chakkar mein …" → the point keeps only "aadha chakkar matlab ek lambai aur ek chaudai" (a mustSay); e2 `why` "10 m chaudai bachti hai, 30 m ke aadhe chakkar se 20 m lambai hatakar".
- s3 e3 "Nayi baat yeh hai … toh kharcha sirf lagne wali taar ka" → e3 `why` "₹380 mein sirf 38 m taar hai, 40 − 2, phir 38 × 10".
- s1 c2, s2 c2: the area idea ("10 × 4 andar ki jagah", "andar laal bada") is in the reasons, not in a point.

### What was cut, and why it is not needed
- The points' second and third sentences (rule restated, its consequence): now the reason, said once, after the child did it.
- Numbers said twice in one turn: s1 e1's point and card both named the sides; the board names them and the re-ask names them.
- "Tumhari baari:" in front of the three own-step questions (description item 5: no label before a question).
- The sticker's caption read its four numbers and the re-ask read them again (LESSONS: a caption names what is drawn).
- Long help (pointAlt, sayAlt, simpler, whyAlt said with a card at 47 to 60 words): each now one action in 14 to 23 words.
- The bridges' previews (21 to 31 words): one sentence each on what comes next.
- `wrap.covered` (38 words, a recital): two short sentences on the ideas.

### What was added
- Help as an action the point did not give: say each side aloud while the finger goes round (s1 rem0), fingers closed one per side
  (s1 rem0 simpler, kept idea, shorter), unroll the thread (s1 e1 pointAlt), walk the ant to the opposite corner (s2 rem0), the pen
  border (s2 rem1), a finger to the opposite corner (s3 rem0).
- Named wrong answers hear their own mistake in their own number: s2 e1 whyAlt "16 m mein sirf ek lambi aur ek chhoti bhuja aayi",
  s2 c1 whyAlt "65 m mein lambai aur chaudai ek-ek baar aayi", s3 c3 whyAlt "121 toh tile ko andar se dhakne wale chhote square hain".
- Reasons that read after every verdict form ("Bilkul sahi:", "Haan, bilkul theek, kyunki", "Sahi jawab."): "N mein …" or
  "N … hai, …", no second colon.

## Old → new, by part (hi; each en changed to match)

| Part | Old (hi) | New (hi) |
|---|---|---|
| `joints.backTo[0]` | Theek hai, ab wapas usi sawaal par chalte hain. | Ab wapas usi sawaal par chalte hain. |
| `joints.backTo[1]` | Chalo, ab pichhle sawaal par wapas chalte hain. | Chalo, pichhle sawaal par lautte hain. |
| `joints.backTo[2]` | Achha, ab pehle wale sawaal ko phir se dekhte hain. | Ab pehle wala sawaal phir dekhte hain. |
| `joints.beforeWorked[0]` | Chalo, ab ek sawaal hum dono saath mein karte hain. | Ab ek sawaal saath mein karte hain. |
| `joints.beforeWorked[1]` | Ab ek sawaal milkar, kadam-kadam hal karte hain. | Agla sawaal hum milkar karenge. |
| `joints.beforeWorked[2]` | Aao, agla sawaal main aur tum mil ke karenge. | Yeh sawaal kadam-kadam saath karte hain. |
| `s1.e1.point` | Is triangle ki bhujayein 4 cm, 5 cm aur 6 cm hain. Ungli ek kone se har bhuja par chalakar wapas usi kone par lao. Ungli jitna chali, wahi parimap hai. | Parimap ke liye, is triangle ke ek kone se ungli har bhuja par chalao aur wapas usi kone par lao. |
| `s1.e1.pointAlt` | Socho is triangle ka kinaara ek dhaage se bana hai. Ek kone se dhaaga khol ke seedha kar do: 4 cm, phir 5 cm, phir 6 cm, sab ek line mein. Us seedhi line ki poori lambai hi parimap hai. | Socho is triangle ka kinaara ek dhaaga hai: use ek kone se kholkar seedha bichha do, 4, 5 aur 6 cm ek line mein. |
| `s1.e1.ask.prompt` | Ungli kone se chal ke wapas usi kone tak kul kitne cm chali? | Ungli wapas aane tak kul kitne cm chali? |
| `s1.e1.ask.why` | 4 + 5 + 6 = 15 cm, teeno bhujayein judi, koi nahi chhooti | 15 cm mein teeno bhujayein judi hain, 4 + 5 + 6; ungli ka yeh poora chakkar hi parimap hai |
| `s1.e1.ask.whyShort` | teeno bhujayein judi: 4 + 5 + 6 = 15 cm | 15 cm mein teeno bhujayein, 4 + 5 + 6 |
| `s1.e2.point` | Yeh hexagon hai, chhah bhujaon wala. Sab bhujayein barabar hain, par label sirf ek par hai: 5 cm. Baaki par kuch likha nahi, phir bhi woh kinaare mein aati hain. Parimap mein har bhuja aati hai, likhi ho ya na ho. | Is hexagon ki har bhuja barabar hai, par label sirf ek par hai: 5 cm. |
| `s1.e2.ask.why` | chhah bhujayein, har ek 5 cm ki: 6 × 5 = 30 cm | 30 cm mein chhahon bhujayein aayin, likhi hui bhi aur bina label wali bhi: 6 × 5 |
| `s1.e2.ask.whyShort` | 6 bhujayein, har ek 5 cm: 6 × 5 = 30 cm | 30 cm mein chhahon bhujayein, 6 × 5 |
| `s1.e3.point` | Ab yeh rectangle dekho, 6 cm lamba aur 4 cm chauda. Parimap ek dhaaga hai jo kinaare par chalta hai: pehle 6, phir bagal ki bhuja 4, phir 6, phir 4. Andar ki jagah area hai, woh bilkul alag cheez hai. | Is rectangle ke andar ki jagah area hai; dhaaga sirf uske kinaare par lapetna hai. |
| `s1.e3.ask.prompt` | Kinaare par ek baar dhaaga lapetna hai. Kitna dhaaga lagega? | Ek baar poora lapetne mein kitna dhaaga lagega? |
| `s1.e3.ask.why` | dhaaga sirf kinaare par chalta hai: 6 + 4 + 6 + 4 = 20 cm | 20 cm sirf kinaara hai, 6 + 4 + 6 + 4 |
| `s1.e3.ask.whyShort` | sirf kinaara: 6 + 4 + 6 + 4 = 20 cm | 20 cm mein sirf kinaara |
| `s1.worked.problem` | Maali ke paas 35 m baad hai. Phoolon ki kyari triangle jaisi hai, bhujayein 8 m, 9 m aur 14 m. Kinaare-kinaare ek baar baad lagani hai. | Maali ke paas 35 m baad hai, jo phoolon ki is kyari ke kinaare par lagegi. |
| `s1.worked.steps[0].simpler` | Socho, jeb mein 35 rupaye hain aur ek kitaab khareedni hai: kitne bachenge, yeh kitaab ka daam jaane bina pata nahi chalta. Kyari wala sawaal bhi bilkul aisa hi hai. | Socho, jeb mein 35 rupaye hain: kitaab ka daam jaane bina pata nahi chalega ki kitne bachenge. |
| `s1.worked.steps[1].told` | Parimap mil jaaye, toh use maali ke paas wali baad mein se ghatayenge; jo bache, wahi jawab hai. | Yeh parimap ab maali ki baad mein se ghatana hai. |
| `s1.worked.yourStep.prompt` | Tumhari baari: maali ki 35 m baad mein se kitni bachegi? | Toh maali ke paas kitni baad bachegi? |
| `s1.worked.why` | 35 m mein se 31 m baad kyari ke kinaare par lag gayi | 31 m baad kyari par lag gayi |
| `s1.c1.prompt` | Ek park ki chaar bhujayein alag-alag naap ki hain: 9 m, 6 m, 7 m aur 4 m. Park ke chaaron taraf ek baar ghoomne mein kitne metre chalne padenge? | 9 m, 6 m, 7 m aur 4 m bhujaon wale park ka ek chakkar kitne metre ka hai? |
| `s1.c1.why` | chaaron bhujayein judti hain: 9 + 6 + 7 + 4 = 26 m | 26 m mein park ki chaaron bhujayein judi, 9 + 6 + 7 + 4 |
| `s1.c1.whyShort` | chaaron bhujayein: 9 + 6 + 7 + 4 = 26 m | 26 m mein chaaron bhujayein, 9 + 6 + 7 + 4 |
| `s1.c2.prompt` | {friendF} ne 10 cm lambe, 4 cm chaude card ka parimap 10 × 4 = 40 cm nikala. Sahi parimap kitne centimetre hai? | {friendF} ne 10 cm lambe, 4 cm chaude card ka parimap 10 × 4 = 40 cm nikala. Sahi kitna hai? |
| `s1.c2.why` | kinaare mein do lambai aur do chaudai: 10 + 4 + 10 + 4 = 28 cm | 28 cm poora kinaara hai, 10 + 4 + 10 + 4; 10 × 4 toh andar ki jagah naapta hai |
| `s1.c2.whyShort` | parimap kinaara hai: 10 + 4 + 10 + 4 = 28 cm | 28 cm mein poora kinaara, 10 + 4 + 10 + 4 |
| `s1.c2.whyAlt` | 10 × 4 se card ke andar ki jagah bharti hai, kinaara nahi; kinaara 10 wali do bhujaon aur 4 wali do bhujaon se banta hai. | 10 × 4 andar ki jagah bharta hai; kinaare par 10 wali do aur 4 wali do bhujayein hain. |
| `s1.rem0.say` | Khet ke kisi ek kone par ungli rakho, aur har bhuja par rukkar uska naap jodo. Jod tab poora, jab ungli wapas usi kone par ho. | Ungli ek kone se chalao, har bhuja ka naap zor se bolo, aur wahin lautkar ruko. |
| `s1.rem0.simpler` | Ek haath ki paanchon ungliyan khol lo, har bhuja ke liye ek. Har bhuja ka naap jodte waqt ek ungli band karo; paanchon band ho jaayein, tab jod poora. | Paanchon ungliyan kholo; har bhuja ka naap jodte hi ek ungli band karo, sab band hon tab jod poora. |
| `s1.rem0.sayAlt` | Khet ke jitne kone hain, utni hi bhujayein hain: paanch kone, paanch bhujayein. Jab tak paanchon ke naap na jud jaayein, jod adhoora hai. | Khet ke paanch kone hain, toh bhujayein bhi paanch; paanchon ke naap judne tak jod adhoora hai. |
| `s1.rem0.then.prompt` | Khet PQRST: PQ 8 m, QR 5 m, RS 7 m, ST 6 m, TP 3 m. Khet ka parimap kitne metre hai? | Board par khet PQRST hai: P se chalkar wapas P tak, iska parimap kitne metre hai? |
| `s1.rem0.then.why` | P se wapas P tak paanchon bhujayein: 8 + 5 + 7 + 6 + 3 = 29 m | 29 m mein P se wapas P tak paanchon bhujayein judi, 8 + 5 + 7 + 6 + 3 |
| `s1.rem0.then.whyShort` | paanchon bhujayein: 8 + 5 + 7 + 6 + 3 = 29 m | 29 m mein paanchon bhujayein, 8 + 5 + 7 + 6 + 3 |
| `s1.rem0.then.whyAlt` | Tumhare jod mein khet ki ek bhuja chhoot gayi hai; P se chalkar board par woh bhuja dhoondo jiska number jod mein nahi aaya. | Tumhare jod mein ek bhuja chhoot gayi; P se chalkar woh bhuja dhoondo jo jod mein nahi aayi. |
| `s1.rem1.say` | Kinaare par chaar bhujayein hain, aur parimap chaaron ka jod hai. Lambai guna chaudai mein sirf do bhujayein aati hain; usse andar bichhe chhote square milte hain. | Kinaare par ungli chalao, chaar bhujayein milengi; guna toh andar ke chhote square ginta hai. |
| `s1.rem1.then.prompt` | 14 cm lambe, 9 cm chaude sticker ke kinaare-kinaare ribbon lagana hai. Tumhare 150 cm ribbon mein se kitna bachega? | 14 cm lambe, 9 cm chaude sticker ke kinaare par ribbon lagana hai; 150 cm mein se kitna bachega? |
| `s1.rem1.then.reask` | 150 cm ribbon mein se 14 cm lambe, 9 cm chaude sticker ke kinaare-kinaare ek baar lagaane ke baad kitna ribbon bachega? | 14 cm lambe, 9 cm chaude sticker ke kinaare par lagane ke baad 150 cm ribbon mein se kitna bachega? |
| `s1.rem1.then.viewCaption` | Sticker ka kinaara line par khula hai: 14 cm, 9 cm, 14 cm, 9 cm. Ribbon isi line ke barabar lagega. | Sticker ka kinaara ek seedhi line mein khul gaya hai; ribbon isi line ke barabar lagega. |
| `s1.rem1.then.why` | kinaare par 14 + 9 + 14 + 9 = 46 cm lagega, toh 150 − 46 = 104 cm bachega | 104 cm tab bachta hai jab 150 mein se kinaare ke 46 cm ghat jaate hain |
| `s1.rem1.then.whyShort` | kinaare par 46 cm, toh 150 − 46 = 104 cm | 104 cm bacha, 46 cm kinaare par lagkar |
| `s1.bridgeToNext` | Seedhi bhujaon wali har shape mein har bhuja jodna chalta hai. Ab ek rectangle socho: iski bhujayein jodiyon mein aati hain, aur isse jodne ka ek jaldi wala tareeka milta hai. | Ab rectangle ki bhujaon ko dhyaan se dekhenge: unmein jodiyon wali ek baat chhupi hai. |
| `s2.e1.point` | Is rectangle ki do lambi bhujayein 10 m ki hain, woh lambai hai. Do chhoti bhujayein 6 m ki, woh chaudai. Aamne-saamne ki bhujayein barabar hoti hain. 10 aur 6 ek-ek baar likhe hain, par chakkar lagao toh dono do-do baar milte hain. | Is rectangle mein aamne-saamne ki bhujayein barabar hain: lambai 10 m, chaudai 6 m. |
| `s2.e1.pointAlt` | Ek darwaaza socho: uski do lambi bhujayein ek jitni hain, aur do chhoti bhi ek jitni. Yahan bhi wahi baat hai: 10 m wali bhujayein do hain aur 6 m wali bhi do. Ek poora chakkar inhi chaar bhujaon se banta hai. | Ek darwaaza socho: do lambi bhujayein ek jitni, do chhoti bhi ek jitni; yahan 10 m wali do aur 6 m wali do. |
| `s2.e1.ask.why` | 10 aur 6 dono do-do baar aate hain: 10 + 6 + 10 + 6 = 32 m | 32 m mein 10 aur 6 dono do-do baar aaye, 10 + 6 + 10 + 6 |
| `s2.e1.ask.whyShort` | 10 do baar, 6 bhi do baar: 32 m | 32 m mein 10 do baar, 6 do baar |
| `s2.e1.ask.whyAlt` | Rectangle mein 10 wali bhujayein do hain aur 6 wali bhi do; chakkar mein chaaron aati hain, sirf ek lambi aur ek chhoti nahi. | 16 m mein sirf ek lambi aur ek chhoti bhuja aayi; chakkar mein 10 wali do hain, 6 wali bhi do. |
| `s2.e2.point` | Ek aur rectangle: 12 m lamba, 5 m chauda. Upar baayein kone se chalo, 12 m aage, phir 5 m neeche. Ab tum saamne wale kone par ho: aadha chakkar. Baaki aadha bhi utna hi lamba hai. Isliye parimap = 2 × (lambai + chaudai). | Is rectangle mein kone se chalo: 12 m lambai, phir 5 m chaudai, aur tum saamne wale kone par ho, aadha chakkar. |
| `s2.e2.ask.prompt` | Is rectangle ke liye 2 × (lambai + chaudai) kitna banta hai? | Poora chakkar, yaani 2 × (lambai + chaudai), kitne metre hai? |
| `s2.e2.ask.why` | aadha chakkar 12 + 5 = 17 m, aur uska do guna: 2 × 17 = 34 m | 34 m mein do aadhe chakkar hain, har ek 12 + 5 = 17 m, isliye 2 × 17 |
| `s2.e2.ask.whyShort` | aadha chakkar 17 m, do guna 34 m | 34 m mein 17 m do baar |
| `s2.e2.simpler` | Ek kone se saamne wale kone tak do raaste hain, ek neeche se aur ek upar se. Dono mein ek lambai aur ek chaudai hai, isliye dono barabar, aur dono milke poora chakkar. | Kone se saamne wale kone tak do raaste hain, upar se aur neeche se; dono mein ek lambai aur ek chaudai hai. |
| `s2.e3.point` | Ab ek square lo: uski chaaron bhujayein barabar hoti hain, yahan har ek 6 cm. 6 ko chaar baar jodne se achha, seedha 4 × bhuja. Parimap ek doori hai, toh jawab centimetre mein aayega, square centimetre mein nahi. | Yeh square hai: chaaron bhujayein barabar, har ek 6 cm. |
| `s2.e3.pointAlt` | Square ko aisa rectangle maano jiski lambai bhi 6 cm hai aur chaudai bhi. Toh pichhla formula yahan bhi chalega: 2 × (6 + 6), wahi chaar bhujayein. Parimap ek doori hai, isliye jawab centimetre mein, square centimetre mein nahi. | Square ko aisa rectangle maano jiski lambai bhi 6 cm hai aur chaudai bhi: 2 × (6 + 6) mein bhi wahi chaar bhujayein judti hain. |
| `s2.e3.ask.prompt` | Is square ka parimap kitna hai? | 4 × bhuja se iska parimap kitna hai? |
| `s2.e3.ask.why` | chaar bhujayein, har ek 6 cm: 4 × 6 = 24 cm, parimap ek doori hai isliye cm | 24 cm mein chaaron bhujayein, 4 × 6; yeh lambai hai, square cm nahi |
| `s2.e3.ask.whyShort` | chaar bhujayein, har ek 6 cm: 4 × 6 = 24 cm | 24 cm mein 4 × 6 |
| `s2.e3.simpler` | Square mein ek bhuja jaan lo toh baaki teen bhi pata, kyunki sab barabar hain. Aur dhaage ko scale par naapte hain, isliye jawab centimetre mein aata hai, square centimetre mein nahi. | Square mein ek bhuja jaan lo toh baaki teen bhi pata, kyunki sab barabar hain. |
| `s2.worked.problem` | Ek notebook ka cover rectangle hai, 24 cm lamba aur 18 cm chauda. Uske kinaare par ek baar tape lagani hai. | 24 cm lambe, 18 cm chaude cover ke kinaare par tape lagani hai. |
| `s2.worked.steps[0].ask.prompt` | Poore kinaare ki tape ke liye pehle 24 aur 18 ke saath kya karoge? | Tape ke liye pehle 24 aur 18 ka kya karoge? |
| `s2.worked.yourStep.prompt` | Tumhari baari: poore kinaare par kitni tape lagegi? | Poore kinaare par kitni tape lagegi? |
| `s2.worked.why` | rectangle ke chakkar mein lambai aur chaudai do-do baar aati hain | lambai aur chaudai do-do baar aati hain |
| `s2.c1.prompt` | {friendF} ne 40 m lambe, 25 m chaude playground ka ek chakkar daud ke kaha ki 65 m hua. Sahi mein woh kitne metre daudi? | 40 m lambe, 25 m chaude playground ka chakkar {friendF} ne 65 m bataya. Asal mein kitna hai? |
| `s2.c1.why` | aadha chakkar 40 + 25 = 65 m, poora chakkar 2 × 65 = 130 m | 130 m mein aadha chakkar, 40 + 25 = 65 m, do baar aata hai |
| `s2.c1.whyShort` | aadha chakkar 65 m, poora 2 × 65 = 130 m | 130 m mein 65 m do baar |
| `s2.c1.whyAlt` | 65 m mein lambai aur chaudai ek-ek baar aayi hain; poore chakkar mein dono do-do baar aati hain, isliye 2 × (lambai + chaudai). | 65 m mein lambai aur chaudai ek-ek baar aayi; poore chakkar mein dono do-do baar aati hain. |
| `s2.c2.prompt` | Laal card 16 cm lamba, 9 cm chauda hai, aur neela card 20 cm lamba, 6 cm chauda. Dono ke poore kinaare par golden border lagani hai. Kiski border lambi hogi: laal ki, neele ki, ya dono barabar? | Laal card 16 cm aur 9 cm ka hai, neela 20 cm aur 6 cm ka. Poore kinaare ki border kiski lambi hogi: laal, neela, ya dono barabar? |
| `s2.c2.reask` | Laal card 16 cm lamba, 9 cm chauda, aur neela 20 cm lamba, 6 cm chauda: kiski border lambi hogi, laal ki, neele ki, ya dono barabar? | Laal card 16 cm aur 9 cm ka, neela 20 cm aur 6 cm ka: border kiski lambi, laal ki, neele ki, ya dono barabar? |
| `s2.c2.why` | laal 2 × (16 + 9) = 50 cm, neela 2 × (20 + 6) = 52 cm; neele ki border lambi | neela 2 × (20 + 6) = 52 cm, laal 2 × (16 + 9) = 50 cm; neela lamba |
| `s2.c2.whyShort` | laal 50 cm, neela 52 cm; neele ki border lambi | neela 52 cm, laal 50 cm |
| `s2.c2.whyAlt` | Jo card andar se bada hai, zaroori nahi ki uska kinaara bhi lamba ho; border andar nahi lagti, isliye dono ke parimap milaao. | Andar se bada card zaroori nahi ki lamba kinaara de; dono ke kinaare jodkar milaao. |
| `s2.c3.why` | chaar barabar bhujayein: 4 × 11 = 44 cm, aur jawab centimetre mein | 44 cm mein chaar barabar bhujayein hain, 4 × 11, aur jawab cm mein |
| `s2.c3.whyShort` | chaar barabar bhujayein: 4 × 11 = 44 cm | 44 cm mein 4 × 11 |
| `s2.c3.whyAlt` | 121 tab aata hai jab 11 ko 11 se guna karo; utne chhote square tile ko andar se dhak dete hain, par parimap sirf kinaare ki chaar bhujaon ka jod hai. | 121 toh tile ko andar se dhakne wale chhote square hain; parimap kinaare ki chaar bhujaon ka jod hai. |
| `s2.rem0.say` | Ek cheenti khet ke kone se chalti hai. Woh lambai, phir chaudai chali, toh saamne wale kone par hai: aadha chakkar. Shuru wala kona do bhujayein door hai. | Cheenti ko kone se lambai aur chaudai chalao: woh saamne wale kone par hai, ghar abhi do bhujayein door. |
| `s2.rem0.sayAlt` | Ek dhaage se rectangle ka poora kinaara banao, phir dhaage ko beech se mod ke do barabar tukde karo. Ek tukde mein bas ek lambai aur ek chaudai aati hai; lambai + chaudai mude hue dhaage jitna hai, poore dhaage jitna nahi. | Rectangle ka kinaara ek dhaaga socho; use beech se mod do, toh ek tukde mein bas ek lambai aur ek chaudai bachti hai. |
| `s2.rem0.then.prompt` | Cheenti 19 m lambe aur 8 m chaude khet ka ek poora chakkar lagati hai. Woh kul kitne metre chali? | 19 m lambe, 8 m chaude khet ka poora chakkar lagakar cheenti kitna chali? |
| `s2.rem0.then.why` | do lambai aur do chaudai: 19 + 8 + 19 + 8 = 54 m | 54 m mein dono lambai aur dono chaudai aayin, 19 + 8 + 19 + 8 |
| `s2.rem0.then.whyShort` | do lambai aur do chaudai jodkar 54 m | 54 m mein do lambai, do chaudai |
| `s2.rem1.say` | Socho, card ke chaaron taraf pen se border kheenchte ho. Pen jitna chala, wahi parimap hai: chaaron bhujaon ka jod. Do bhujaon ka guna card ki andar ki jagah naapta hai, border nahi. | Card ke kinaare par pen se border kheencho: pen ka raasta chaaron bhujaon ka jod hai, guna andar ki jagah. |
| `s2.rem1.then.why` | kinaara centimetre mein naapte hain aur bhujayein judti hain: 12 + 3 + 12 + 3 = 30 cm | 30 cm mein lambi bhuja do baar aur chhoti do baar judi, 12 + 3 + 12 + 3 |
| `s2.rem1.then.whyShort` | bhujayein judti hain: 12 + 3 + 12 + 3 = 30 cm | 30 cm mein 12 + 3 + 12 + 3 |
| `s2.bridgeToNext` | Ab parimap ko kaam mein lagayenge: kabhi usse ulta ek bhuja nikalni hogi, kabhi chakkaron ki doori ya taar ka hisaab. | Ab ulta chalenge: parimap pata hoga, aur bhuja dhoondhni hogi. |
| `s3.e1.point` | Is square ka parimap 60 m hai. Yeh kinaara chaar barabar bhujaon se bana hai, do se nahi. Ungli kone se chale, toh chaaron bhujayein paar karke hi 60 m poore hote hain. | Is square ka parimap 60 m hai, aur yeh chaar barabar bhujaon se bana hai. |
| `s3.e1.ask.why` | 60 m chaar barabar bhujaon mein: 60 ÷ 4 = 15 m | 15 m chaar baar judkar hi 60 m banta hai, 60 ÷ 4 |
| `s3.e1.ask.whyShort` | chaar barabar bhujayein: 60 ÷ 4 = 15 m | 15 m chaar baar, toh 60 m |
| `s3.e2.point` | Ab ek rectangle: parimap 60 m, lambai 20 m. Poore chakkar mein do lambai aur do chaudai aati hain, toh aadhe chakkar mein ek lambai aur ek chaudai. | Is rectangle ka parimap 60 m hai aur lambai 20 m; aadha chakkar matlab ek lambai aur ek chaudai. |
| `s3.e2.pointAlt` | Socho 60 m ki ek rassi se yeh rectangle banaya hai. Aadha chakkar poora hote-hote rassi ek lambai aur ek chaudai ban chuki hoti hai. Lambai 20 m pata hai, toh aadhe chakkar mein se jo bachta hai, wahi chaudai hai. | Socho 60 m ki rassi se yeh rectangle bana; aadha chakkar hote-hote rassi ek lambai aur ek chaudai ban jaati hai. |
| `s3.e2.ask.why` | aadha chakkar 30 m, usme se lambai 20 m gayi, toh chaudai 10 m bachi | 10 m chaudai bachti hai, 30 m ke aadhe chakkar se 20 m lambai hatakar |
| `s3.e2.ask.whyShort` | aadha chakkar 30 m, lambai hatao: chaudai 10 m | 10 m chaudai bachi, 30 − 20 |
| `s3.e2.simpler` | Poore chakkar mein lambai do baar aur chaudai do baar aati hai, toh aadhe chakkar mein dono ek-ek baar. Us aadhe mein se lambai alag kar do, jo bacha woh sirf chaudai hai. | Aadhe chakkar mein lambai aur chaudai ek-ek baar hain; usmein se lambai hata do, jo bache woh chaudai hai. |
| `s3.e3.point` | Ab ek plot, jiska kinaara 40 m hai, aur taar ₹10 per metre. Nayi baat yeh hai: neeche wali bhuja mein 2 m ka gate hai, jahan taar nahi lagti, toh kharcha sirf lagne wali taar ka. | Plot ka kinaara 40 m, taar ₹10 per metre; neeche ki bhuja ke 2 m gate par taar nahi. |
| `s3.e3.pointAlt` | Gate ek darwaaza hai jo khulta hai; wahan taar lagi toh woh khulega hi nahi. Isliye pehle parimap nikalo, 2 × (12 + 8) se, phir gate ke 2 m chhod do. Bachi taar ke hi ₹10 per metre dene hain. | Gate ek darwaaza hai; wahan taar lagi toh woh khulega nahi. Isliye gate ke 2 m chhodkar baaki taar ke paise do. |
| `s3.e3.ask.prompt` | Gate chhod ke, taar par kul kharcha kitne rupaye aayega? | Gate chhod ke taar ka kharcha kitna aayega? |
| `s3.e3.ask.why` | taar 40 − 2 = 38 m lagegi, aur ₹10 per metre se kharcha 38 × 10 = ₹380 | ₹380 mein sirf 38 m taar hai, 40 − 2, phir 38 × 10 |
| `s3.e3.ask.whyShort` | taar 38 m, toh 38 × 10 = ₹380 | ₹380 mein 38 m taar, 38 × 10 |
| `s3.e3.simpler` | Socho plot ke chaaron taraf taar lag rahi hai, aur gate wali 2 m jagah par lakdi ka gate pehle se laga hai. Taar sirf baaki kinaare par chahiye, toh kharcha bhi sirf usi ka. | Gate wali 2 m jagah par lakdi ka gate pehle se laga hai; taar aur uska kharcha sirf baaki kinaare ka hai. |
| `s3.worked.problem` | Rani ek rectangle park ke teen chakkar daudti hai. Park 50 m lamba aur 30 m chauda hai. | Rani 50 m lambe, 30 m chaude park ke teen chakkar daudti hai. |
| `s3.worked.steps[0].ask.prompt` | Teen chakkar ki doori ke liye, pehle kaunsi doori nikalni hogi? | Teen chakkar ke liye pehle kaunsi doori chahiye? |
| `s3.worked.steps[1].told` | Ek chakkar mein Rani 50 m, 30 m, 50 m aur 30 m daudti hai. Teen chakkar mein yahi poori doori teen baar judegi. | Ek chakkar mein woh 50, 30, 50 aur 30 m daudti hai, aur aise teen chakkar. |
| `s3.worked.yourStep.prompt` | Tumhari baari: teen chakkar mein Rani kul kitne metre daudi? | Rani kul kitne metre daudi? |
| `s3.worked.why` | park ka parimap 160 m hai, toh 3 × 160 = 480 m | park ka ek chakkar 160 m hai, aur 3 × 160 |
| `s3.c1.prompt` | Ek square garden ke chaaron taraf kul 84 m taar lagi. Har bhuja par kitne metre taar lagi? | Square garden ke chaaron taraf 84 m taar lagi; har bhuja par kitni lagi? |
| `s3.c1.why` | 84 m taar chaar barabar bhujaon par baanti gayi: 84 ÷ 4 = 21 m | 21 m har bhuja ki taar hai, 84 ÷ 4, chaar barabar bhujaon mein |
| `s3.c1.whyShort` | chaar barabar bhujayein: 84 ÷ 4 = 21 m | 21 m, yaani 84 ÷ 4 |
| `s3.c2.prompt` | Ek khet 30 m lamba aur 20 m chauda rectangle hai. Taar ₹15 per metre milti hai. Khet ke chaaron taraf ek baar taar lagane mein kitne rupaye lagenge? | 30 m lambe, 20 m chaude khet ke chaaron taraf ₹15 per metre ki taar lagani hai; kitne rupaye lagenge? |
| `s3.c2.reask` | 30 m lambe, 20 m chaude khet ke chaaron taraf ₹15 per metre wali taar lagane mein kitne rupaye lagenge? | ₹15 per metre wali taar se 30 m lambe, 20 m chaude khet ko ek baar gherne ka kharcha kitna hai? |
| `s3.c2.why` | kinaara 2 × (30 + 20) = 100 m hai, aur 100 metre taar ka daam ₹1500 | ₹1500 kinaare ke 100 m ka daam hai, 2 × (30 + 20) = 100 m |
| `s3.c2.whyShort` | kinaara 100 m, aur 100 × 15 = ₹1500 | ₹1500, kinaara 100 m |
| `s3.c2.whyAlt` | ₹9000 tab aata hai jab 30 × 20 se andar ke 1 m wale square gin kar har square ke ₹15 lagao; taar zameen par nahi, kinaare par lagti hai. | ₹9000 tab aata hai jab 30 × 20 ko ₹15 se guna karo; woh zameen hai, taar sirf kinaare par lagti hai. |
| `s3.c3.prompt` | Ek 70 cm lambi dori ko mod ke rectangle banaya, aur poori dori kinaare mein lag gayi. Rectangle ki lambai 20 cm hai, toh chaudai kitne centimetre hogi? | 70 cm ki poori dori mod kar 20 cm lamba rectangle banaya; uski chaudai kitni hogi? |
| `s3.c3.reask` | 70 cm ki poori dori se bane 20 cm lambe rectangle ki chaudai kitni hai? | Ek rectangle ka poora kinaara 70 cm ki dori hai aur lambai 20 cm; chaudai kitne cm hai? |
| `s3.c3.why` | aadhi dori, 35 cm, mein ek lambai aur ek chaudai hai; lambai 20 cm hai, toh chaudai 15 cm | 15 cm chaudai aur 20 cm lambai milkar aadhi dori, 35 cm, banti hain |
| `s3.c3.whyShort` | aadhi dori 35 cm; lambai 20, toh chaudai 15 cm | 15 cm, aadhi dori 35 mein se 20 hatakar |
| `s3.rem0.say` | Socho, rectangle ke poore chakkar mein do lambai aur do chaudai hain. Kone se saamne wale kone tak sirf aadha chakkar hai: ek lambai aur ek chaudai. | Kone se saamne wale kone tak ungli chalao: wahan tak aadha chakkar hai, ek lambai aur ek chaudai. |
| `s3.rem0.sayAlt` | Chhoti sankhya par dekho: parimap 10 cm aur lambai 3 cm. 10 ka aadha 5 cm, yaani ek lambai aur ek chaudai; 5 mein se 3 gaye toh chaudai 2 cm. Jaanch: 3 + 2 + 3 + 2 = 10 cm. | Chhote numbers par dekho: parimap 10 cm, lambai 3 cm; aadha 5 cm, usmein se 3 gaye toh chaudai 2 cm. |
| `s3.rem0.then.prompt` | Ek rectangle talaab ke kinaare ek poora chakkar 90 m ka hai. Talaab 28 m lamba hai. Woh kitna chauda hai? | Talaab ka poora chakkar 90 m hai aur lambai 28 m; woh kitna chauda hai? |
| `s3.rem0.then.why` | ek lambai aur ek chaudai milkar 45 m hain, aur lambai 28 m, toh chaudai 17 m | 17 m wahi hai jo 90 ke aadhe, 45 m, mein se 28 m lambai hatakar bachta hai |
| `s3.rem0.then.whyShort` | lambai aur chaudai milkar 45 m; chaudai 17 m | 17 m, yaani 45 − 28 |
| `s3.rem1.say` | Taar sirf kinaare par lagti hai. Lambai guna chaudai andar ki zameen naapta hai, taar nahi. Daam kinaare ke metre ka hai. | Taar kinaare par lagti hai, toh daam kinaare ke metre ka hai, zameen ka nahi. |
| `s3.rem1.sayAlt` | Dukaan par taar kapde ki tarah metre ke hisaab se bikti hai. Dukaandaar poochega kitne metre chahiye, zameen kitni badi hai yeh nahi; toh pehle kinaare ke metre jodo, phir har metre ka daam lagao. | Dukaan par taar metre ke hisaab se bikti hai: dukaandaar kinaare ke metre poochta hai, zameen ka naap nahi. |
| `s3.rem1.then.prompt` | {friendM} ne 9 m lambe, 6 m chaude plot par ₹20 per metre wali taar ka kharcha ₹1080 bataya. Sahi kharcha kitna hai? | 9 m lambe, 6 m chaude plot ki ₹20 per metre wali taar ka kharcha {friendM} ne ₹1080 bataya. Asli kharcha kitna? |
| `s3.rem1.then.reask` | 9 m lambe, 6 m chaude plot par ₹20 per metre wali taar ka kharcha ek dost ne ₹1080 bataya; sahi kharcha kitne rupaye hai? | 9 m lambe, 6 m chaude plot ke kinaare par ₹20 per metre wali taar ka sahi kharcha kitne rupaye hai? |
| `s3.rem1.then.why` | kinaara 2 × (9 + 6) = 30 m, aur 30 × 20 = ₹600 | ₹600 aata hai jab 30 m kinaare ki taar ko ₹20 se guna karo; kinaara 2 × (9 + 6) |
| `s3.rem1.then.whyShort` | kinaara 30 m, aur 30 × 20 = ₹600 | ₹600, yaani 30 × 20 |
| `s3.rem1.then.whyAlt` | ₹1080 mein 9 × 6 = 54 ko ₹20 se guna kiya gaya hai; woh plot ki zameen ka hisaab hai, taar toh sirf kinaare ke metre par lagti hai. | ₹1080 mein 9 × 6 = 54 ko ₹20 se guna kiya; woh zameen hai, taar sirf kinaare par lagti hai. |
| `teachback.prompt` | Ek seedhe taar ko mod ke 27 cm lamba aur 9 cm chauda rectangle banana hai, bina kuch bachaaye. Taar kitne centimetre lambi honi chahiye? | 27 cm lamba, 9 cm chauda rectangle banane ke liye seedhi taar kitni lambi chahiye, bina kuch bachaaye? |
| `teachback.why` | Taar sirf kinaare par mudti hai: aadha chakkar 27 + 9 = 36 cm, aur poora chakkar 2 × 36 = 72 cm. | 72 cm mein taar chaaron bhujaon par mudti hai: aadha chakkar 27 + 9 = 36, poora 2 × 36. |
| `teachback.reask` | 27 cm lamba, 9 cm chauda rectangle ek poori taar ko mod kar bana hai; woh taar kitne centimetre ki thi? | Jo taar mud kar poori ki poori 27 cm lamba, 9 cm chauda rectangle bani, woh kitne cm ki thi? |
| `teachback.leadIn[1]` | Aaj ki saari baatein jodne wala ek aakhri sawaal aa raha hai. | Aaj ki saari baaton par ek aakhri sawaal. |
| `teachback.leadIn[2]` | Bas ek sawaal aur bacha hai, aur woh poore paath par hai. | Bas ek sawaal aur, poore paath par. |
| `wrap.covered` | Aaj dekha ki parimap band shape ke poore kinaare ka naap hai, jismein har bhuja ek baar judti hai. Rectangle ka parimap 2 × (lambai + chaudai), square ka 4 × bhuja, aur parimap se bhuja bhi nikaali. | Aaj dekha ki parimap kinaare ki saari bhujaon ka jod hai. Rectangle aur square ke liye chhote tareeke bhi mile, aur parimap se ulta bhuja bhi. |
