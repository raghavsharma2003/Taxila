# c5-maths-ch02-t02 (live, class 5 comparing fractions): the whole-lesson rewrite to "what a 4 sounds like" (round d39b)

Script: `data/lesson-scripts/c5-maths-ch02-t02.json`. Order: `docs/design/round7/rounds/d39/register/WHAT-A-4-SOUNDS-LIKE.md`;
brief `docs/design/round7/rounds/d39b/BRIEF-rewrite-2.md`. Drive files: `docs/design/round7/rounds/d39b/drives/c5-ch02-t02-rewrite-1.json`, `-2.json` (84 driven lessons). Started from `8e84363aa` (branch `main/rw2`). Every changed `hi` has
its `en` changed to match. No key, accept list, wrong-answer list, ladder, `covered`, `did` or `convey` changed; one board removed
(s1 rem0, below); three `mustSay` changed (below).

## The new shape

### The budget per part (words as the walk composes them; every turn 45 or fewer, the four listed remediations 65)

| Turn the walk composes | Parts | Budget |
|---|---|---|
| first teaching turn | hook (kept, 9 to 10) + point + card | point 11 to 12, card 17 to 20 |
| right verdict, new point, card | verdict (2 to 4) + `why` + point + card | `why` 7 to 14, point 9 to 15, card 12 to 18 |
| right verdict, next check card | verdict + `why` + card | `why` 7 to 15, card 15 to 29 |
| miss, remediation, card (not listed) | miss verdict + `beforeRemediation` (3, was 5 to 6) + `say` + then-card | `say` 10 to 17, then-card 14 to 25 |
| miss, remediation, card (listed whole: s2 rem0, rem1, rem2; s3 rem0) | the same | 57 to 64 words in all (was 62 to 70) |
| miss, help, re-ask | miss verdict + help wording + `reask` | help 14 to 22, re-ask 11 to 19 |
| return to a card after help | verdict + then `why` + `backTo` (5 to 6, was 8 to 10) + card | then `why` 9 to 15 |
| verdict into a worked problem | verdict + `why` + `beforeWorked` (5, was 8 to 10) + problem + first step | problem 12 to 13 (was 17 to 21), step 10 to 11 |
| step confirm, told step, own step | `ask.right` + told step + own-step question | told 9 to 14, question 9 to 16 (with its numbers) |
| worked close and next card | verdict + worked `why` + "Toh poora jawab:" + answer + `afterWorked` + card | `why` 7 to 8, answer 3 to 4 |
| verdict, bridge | verdict + `why` + bridge + check-in | bridge 10 to 12 (was 11 to 22) |
| verdict, teach-back | verdict + c3 `why` + `leadIn` + teach-back | leadIn 5 to 6, teach-back 17 (was 25) |

Two things a turn at most: a verdict with its reason is one; a scene of 20 words or fewer with its question is one; a remediation
is one.

### What moved from points into reasons (she asks before she tells)
Each point was the idea told whole (the rule, its example, its consequence: 19 to 36 words). Each point is now what is on the
screen; the rule is said in the reason after the child's answer, built from that answer.
- s1 e1 "Neeche ka 4 batata hai kitne hisse" → e1 `why` "dono patti barabar lambi hain, par doosri ke 8 hisse, toh har hissa chhota".
- s1 e2 "Dono patti ek hi jagah shuru aur khatam hoti hain, toh inhe seedha milaa sakte ho" → e2 `why` "2/8 wahin khatam hota hai jahan pehli patti ka 1/4".
- s1 e3 "Number line par zero se jitna door, fraction utna bada" (a rule before the card) → e3 `why` "1/3 ka gap lamba; zero se jitna door, utna bada" (the `mustSay` moved to "3 barabar gap", the scene).
- s2 e1 "Fraction ka upar wala 2 bas ginta hai ki kitne hisse liye" → e1 `why` "pehli 2/7 thi; ab upar ki ginti 4, toh 4/7".
- s2 e3 "Upar wala number batata hai ki zero se kitne gap chalna hai" → cut from the point (it stated the worked step's key "upar wala number" before the step asks it; `mustSay` → "har gap 1/5"); the e3 `why` says what she did ("Mona teen gap chali, Sonu sirf ek, toh Mona aage") and the step confirm says the rule.
- s2 e4 "yahan sirf ginkar faisla nahi hota. Tab dono ka aadha socho: ek aadhe se aage, doosra peeche" → the point is the scene ("Ab ek patti 3 hisson mein kati, doosri 10 mein: yeh alag size ke hisse hain"), the half is the e4 `why` ("2/3 aadhe se aage, aur 3/10 aadhe tak bhi nahi") and the `ask.simpler`.
- s3 e2 "Dono taraf gap ka size alag hai" → e2 `why` "1/5 ka gap 1/8 se lamba, toh 4/5 aage".
- s3 e3 "Ginti barabar ho, toh hisse ka size faisla karta hai" (a rule) → the point says it of the board up ("Board par 3/5 aur 3/8: ginti barabar, par hisse ka size alag"), the e3 `why` takes up her 2/5.

### What was cut, and why it is not needed
- Points' second and third sentences (the rule restated, its consequence): now the reason, said once, after the child did it.
- Cards' set-up sentences ("Do roti, bilkul ek jaisi.", "Tum batao:", "Yeh do patti dekho.") and labels before questions ("Tumhari baari:" ×3).
- Long help (whyAlt, simpler, sayAlt, pointAlt at 23 to 44 words): each now one action or one image in 13 to 22 words.
- The bridges' previews: one sentence on what comes next, in the present tense (R2).
- `wrap.covered`: the same two ideas in 27 words.
- `helpSpent` ("Yahi sabse seedha tareeka hai jo mere paas hai; …", judged cold): "Koi baat nahi, yeh hissa thoda mushkil hai." and two forms like it.

### What was added
- Help as something to do: cut each part down the middle (s1 e1), run a finger along two parts and look across (s1 e2), a finger at the end of each first gap (s1 e3), set Rahul's part against Sana's (s1 own step), cover one part of each strip with a hand (s2 c2), a finger on 3/5 and 1/5 as on a ruler (s2 e3), a finger on the 2/4 mark (s3 e4).
- Named wrong answers hear their own mistake: s1 c2 "1/3 sabse chhota nahi: poora 3 mein bate toh hisse bade hote hain", s1 rem0 then "9 chhota number hai, par woh hisson ki ginti hai, lambai nahi", s2 e4 "3 hisse ginti mein zyada hain, par 10 wali patti ke hisse bahut patle", s3 c1 "Yeh order bade se chhote ka hai", s3 c3 "Ek-ek hissa kam hai, par 9 mein kate pizza ka hissa 7 wale se chhota", teach-back "dono mein upar 7 hai" (the 12/7 row).
- s1 rem0 is an imagined telling with no board of its own ("Socho, ek laddoo thode dost baantein, waisa hi ek poori class: log zyada, par har hissa chhota."): its board drew a 10-part roti, which is c1's 1/10, and c1 routes to it (brief rule 7). Every denominator from 2 to 12 is a card of skill 1 that routes to this remediation, and `wholes@1` draws at most 12 parts, so no board was possible; its `viewCaption` went with the board, and its `sayAlt` and `simpler` say no number off the then-card's screen.
- R10: every asking says its numbers in its turn (the list is in the report).

## Old → new, by part (hi; each en changed to match)

| Part | Old (hi) | New (hi) |
|---|---|---|
| `joints.helpSpent.0` | Koi baat nahi, isse aasaan shabd abhi mere paas nahi hain. | Koi baat nahi, yeh hissa thoda mushkil hai. |
| `joints.helpSpent.1` | Yahi sabse seedha tareeka hai jo mere paas hai; yeh hissa sach mein thoda mushkil hai. | Yeh hissa sach mein thoda mushkil hai. |
| `joints.helpSpent.2` | Main ise aur aasaan nahi bol paa rahi; isme thoda waqt lagta hai. | Koi baat nahi, aisa hota hai. |
| `joints.backTo.0` | Achha, ab pehle wale sawaal ko phir se dekhte hain. | Ab pehle wale sawaal par lautte hain. |
| `joints.backTo.1` | Chalo, pehle wale sawaal ki taraf wapas aate hain. | Chalo, pichhla sawaal phir dekhte hain. |
| `joints.backTo.2` | Ab us sawaal par lautte hain jo humne pehle chhoda tha. | Ab wahi sawaal phir dekhte hain. |
| `joints.afterAside.2` | Theek hai, ab wahin se aage badhte hain jahan ruke the. | Chalo, ab phir se kaam par. |
| `joints.beforeRemediation.0` | Ise alag tareeke se dekhte hain. | Ab aise dekho. |
| `joints.beforeRemediation.1` | Ek aur raasta aazmaate hain. | Doosri tarah dekho. |
| `joints.beforeRemediation.2` | Isko doosri tarah se samajhte hain. | Chalo, aise dekhein. |
| `joints.beforeWorked.0` | Chalo, ab ek sawaal hum saath mein karte hain. | Ab ek sawaal milkar karte hain. |
| `joints.beforeWorked.1` | Ab agla sawaal kadam-kadam, milkar hal karte hain. | Agla sawaal hum saath karenge. |
| `joints.beforeWorked.2` | Aao, yeh sawaal main aur tum saath mein karenge. | Yeh sawaal saath mein sochte hain. |
| `joints.afterWorked.1` | Chalo, ab tumhari apni baari. | Agla sawaal tum khud karo. |
| `teachback.prompt` | Do ek jaisi patti hain: ek ke 10 barabar hisson mein se 7 liye, doosri ke 12 mein se 7. Kaunsa chhota hai, 7/10 ya 7/12? | Ek jaisi do patti, 10 aur 12 barabar hisson mein, dono se 7 liye: chhota kaun, 7/10 ya 7/12? |
| `teachback.simpler` | Jawab in do mein se hi ek hai, 7/10 ya 7/12: dono se 7 hisse liye, isliye dono mein upar 7 hai. Ab dekho kis patti ka ek hissa chhota hai. | Jawab 7/10 ya 7/12 mein se hai: dono mein upar 7 hai; ab dekho kis patti ka ek hissa chhota. |
| `teachback.leadIn.0` | Chalo, aaj ka ek aakhri sawaal, poore paath se. | Chalo, aaj ka ek aakhri sawaal. |
| `teachback.leadIn.1` | Ab poore paath ko yaad karke bas ek sawaal aur karna hai. | Ab bas ek aakhri sawaal. |
| `wrap.covered` | Aaj dekha ki ek poore ke jitne zyada barabar hisse, har hissa utna chhota. Hisse ek size ke hon toh ginti dekhte hain, aur ginti barabar ho toh hisse ka size. | Ek poore ke jitne zyada barabar hisse, har hissa utna chhota. Hisse ek size ke hon toh ginti faisla karti hai, ginti barabar ho toh hisse ka size. |
| `s1.e1.point` | Yeh patti ek poora hai, 4 barabar hisson mein; rangeen hissa 1/4. Neeche ka 4 batata hai kitne hisse. | Yeh patti ek poora hai: 4 barabar hisse, aur rangeen hissa 1/4. |
| `s1.e1.pointAlt` | Ek roti 4 bachche barabar baantein, toh har bachche ko roti ka 1/4 milta hai. Is patti ka rangeen hissa bhi waisa hi hai: chaar barabar mein se ek. | Socho, 4 bachche yeh patti barabar baantein: har ek ka hissa 1/4, bilkul is rangeen hisse jitna. |
| `s1.e1.ask.prompt` | Socho, isi patti jitni lambi doosri patti 8 barabar hisson mein kati hai. Uska ek hissa is patti ke ek hisse se bada ya chhota? | 4 hisson wali is patti jaisi ek patti 8 barabar hisson mein kato: naya hissa isse bada hoga ya chhota? |
| `s1.e1.ask.hindi` | Agar isi patti ko 8 hisson mein baantein, toh har naya hissa abhi wale hisse se bada hoga ya chhota? | Agar 4 hisson wali yahi lambai 8 logon mein baantein, toh har ek ka hissa bada hoga ya chhota? |
| `s1.e1.ask.reask` | 4 barabar hisson wali patti aur utni hi lambi 8 hisson wali patti mein, 8 wali ka ek hissa 4 wali ke ek hisse se bada hai ya chhota? | 4 hisson wali patti jaisi patti 8 barabar hisson mein kati ho, toh ek hissa bada hoga ya chhota? |
| `s1.e1.ask.why` | patti barabar lambi hain, toh jitne zyada hisse, har hissa utna chhota: doosri 8 mein kati, pehli sirf 4 mein | dono patti barabar lambi hain, par doosri ke 8 hisse, toh har hissa chhota |
| `s1.e1.ask.whyShort` | ek jitni patti mein zyada hisse, toh har hissa chhota | lambai wahi, hisse zyada, toh har hissa chhota |
| `s1.e1.ask.whyAlt` | Zyada hisson ka matlab lamba hissa nahi. Ek hi patti 4 log baantein ya 8 log, socho 8 logon mein har ek ke haath kitna aata hai. | Ek patti pehle 4 log baantein, phir 8 log: socho 8 mein har ek ka hissa bada hoga ya chhota. |
| `s1.e1.ask.simpler` | Socho, is patti ka ek hissa beech se do barabar hisson mein kata hai; ab naye hisse ko purane hisse ke saamne rakh kar socho. | Is patti ke har hisse ko beech se do mein kaato; naya hissa purane ke saamne rakh kar dekho. |
| `s1.e1.simpler` | Rangeen hissa chaar baar lagao toh poori patti banti hai; isliye woh 1/4 hai. Jo hissa 8 baar lagane par patti bhare, use is rangeen hisse ke saamne socho. | Rangeen hissa chaar baar lagao toh patti bhar jaati hai; 8 baar lagne wala hissa usse bada hoga ya chhota, yahi socho. |
| `s1.e2.point` | Yeh wahi patti hai jo abhi dekhi: 8 barabar hisse, toh ek hissa 1/8. Dono patti ek hi jagah shuru aur khatam hoti hain, toh inhe seedha milaa sakte ho. | Pehli ke 4 hisse hain, doosri ke 8 barabar hisse: har hissa 1/8. |
| `s1.e2.ask.prompt` | Doosri patti ke pehle do 1/8 hisse jodo. Woh milkar pehli patti ka kaunsa fraction banate hain? | Doosri patti ke do 1/8 hisse milkar pehli patti ka kaunsa fraction bante hain? |
| `s1.e2.ask.reask` | Doosri patti ke pehle do 1/8 hisse milkar pehli patti ka kaunsa fraction banate hain? | Do 1/8 hisse milkar 4 hisson wali patti ka kaunsa fraction bante hain? |
| `s1.e2.ask.wrongAnswers.1.why` | Do chhote 1/8 hisse pehli patti ke do hisson tak nahi pahunchte. Dekho, unka sira pehli patti mein kahan aata hai. | Do chhote 1/8 hisse pehli patti ke do hisson tak nahi pahunchte; dekho, unka sira pehli patti mein kahan aata hai. |
| `s1.e2.ask.wrongAnswers.2.why` | 1/8 sirf ek chhota hissa hai, aur yahan do 1/8 hisse jude hain. Dekho, dono milkar pehli patti mein kahan tak pahunchte hain. | 1/8 sirf ek chhota hissa hai, aur yahan do 1/8 hisse jude hain; dekho, dono milkar pehli patti mein kahan tak pahunchte hain. |
| `s1.e2.ask.why` | do 1/8 hisse, yaani 2/8, milkar 4 hisson wali patti ka ek hissa, yaani 1/4, banate hain | 2/8 wahin khatam hota hai jahan pehli patti ka 1/4 |
| `s1.e2.ask.whyShort` | do 1/8 hisse milkar ek 1/4 hissa banate hain | do 1/8 milkar ek 1/4 hissa bharte hain |
| `s1.e2.ask.whyAlt` | Do 1/8 jodne se 1/8 nahi rehta. Aur 8 wali patti ke hisse 4 wali ke hisson se chhote hain, toh do chhote hisse pehli patti ke do hisse bhi nahi bante. | Ungli doosri patti ke do hisson par chalao, phir wahin se seedha pehli patti par dekho: uska kaunsa fraction wahan tak aata hai. |
| `s1.e2.ask.simpler` | Do 1/8 hisson ka sira dekho, aur dekho pehli patti mein usi jagah tak kaunsa hissa khatam hota hai. | Pehli patti ke har hisse ko beech se kaato toh doosri patti ban jaati hai; ab do chhote hisse milkar pehli ka kitna hissa hain, yeh dekho. |
| `s1.e2.ask.viewCaption` | Yahan do ek jaise gol hain, ek 4 barabar hisson mein aur doosra 8 mein. 8 wale gol ke do saath wale hisse dekho, aur dono gol ko saath rakh kar milao. | Yahan dono patti gol ban gayi hain, ek 4 barabar hisson mein aur ek 8 mein; 8 wale gol ke do saath wale hisse dekho. |
| `s1.e2.simpler` | 8 dost ek patti barabar baantein, toh har dost ko 1/8 milta hai. Pehli patti bhi utni hi lambi thi, isliye dono ko ek ke neeche ek rakh kar milaa sakte ho. | 8 dost ek patti barabar baantein, toh har dost ko 1/8 milta hai; pehli patti bhi utni hi lambi hai. |
| `s1.e3.mustSay.1` | zero se jitna door | 3 barabar gap |
| `s1.e3.point` | Number line par zero se jitna door, fraction utna bada. Is line par 0 se 1 tak ek taraf 3 barabar gap hain, doosri taraf 7. | Is number line par 0 se 1 tak ek taraf 3 barabar gap hain, doosri taraf 7. |
| `s1.e3.pointAlt` | Line ko ek ruler socho: 0 cm se jitna aage mark, utni lambi cheez. Isi tarah line par jo fraction zero se jitna aage ruke, woh utna bada. | Line ko ruler socho: 0 se jitna aage mark, utni lambi cheez; yahan 0 se 1 tak ek taraf 3 gap hain, doosri taraf 7. |
| `s1.e3.ask.prompt` | Isi line par, zero se zyada door kaun rukega, 1/3 ya 1/7? | Is line par zero se zyada door kaun rukega, 1/3 ya 1/7? |
| `s1.e3.ask.reask` | Zero se zyada door kaun rukta hai, 1/3 ya 1/7? | 0 se 1 ki is line par zero se zyada door kaun rukta hai, 1/3 ya 1/7? |
| `s1.e3.ask.why` | 1/3 ka gap 1/7 ke gap se bada hai, toh 1/3 zero se aage jaakar rukta hai | 1/3 ka gap lamba; zero se jitna door, utna bada |
| `s1.e3.ask.whyShort` | 1/3 ka gap bada, toh woh aage rukta hai | 1/3 ka gap lamba, toh woh zyada door |
| `s1.e3.ask.whyAlt` | 7 batata hai ki us taraf gap kitne hain, yeh nahi ki gap kitna lamba hai. Dono taraf ka pehla gap saath rakh kar unki lambai milao. | 7 gap ki ginti hai, gap ki lambai nahi; dono taraf ka pehla gap saath rakh kar dekho, kaunsa lamba hai. |
| `s1.e3.ask.simpler` | Dono taraf ka pehla gap dekho, aur socho jis taraf gap kam hain, wahan har gap kitna lamba hoga. | Dono taraf ke pehle gap ke ant par ek-ek ungli rakho; jo ungli zero se zyada door hai, uska fraction dekho. |
| `s1.e3.simpler` | Do cheentiyan 0 se chalti hain: jo kam door pahunchi, uski doori chhoti. Line par bhi jo fraction pehle ruke, woh chhota. | Do cheentiyan 0 se ek-ek gap chalti hain, dono alag taraf; jo aage ruki, uska fraction zyada door. |
| `s1.worked.problem` | Rahul aur Sana ke paas ek jaisi chocolate hai. Rahul ko apni chocolate ka 1/8 mila, Sana ko apni ka 1/2. | Rahul ko chocolate ka 1/8 mila, Sana ko waisi hi chocolate ka 1/2. |
| `s1.worked.problemAlt` | Rahul ko chocolate ka 1/8 mila, aur Sana ko utni hi badi chocolate ka 1/2. Dekhna hai ki kiska hissa bada hai. | Rahul aur Sana ki chocolate ek jitni hai: Rahul ko uska 1/8 mila, Sana ko 1/2; dekhna hai kiska hissa bada hai. |
| `s1.worked.simpler` | Ise baantne ki tarah socho: Rahul wali chocolate aath bachchon mein barabar bati, aur waisi hi Sana wali do bachchon mein. Rahul aath mein se ek hai, Sana do mein se ek, aur dekhna hai ki kiske haath bada hissa aaya. | Baantne ki tarah socho: Rahul wali chocolate 8 bachchon mein bati, Sana wali 2 mein; dekhna hai kiske haath bada hissa aaya. |
| `s1.worked.steps.0.ask.prompt` | Ek-ek hissa mila; bada hissa kiska: jiski chocolate kam hisson mein kati, ya zyada? | Bada hissa kiska: kam hisson wali chocolate ka, ya zyada wali ka? |
| `s1.worked.steps.0.ask.hindi` | Dono chocolate ek jitni badi hain. Kiska ek hissa bada niklega, jo kam hisson mein bati uska, ya jo zyada mein bati uska? | Ek jaisi do chocolate, ek thode logon mein bati, ek bahut logon mein: kiska ek hissa bada niklega? |
| `s1.worked.steps.0.ask.right` | Haan, kam hisson mein kati chocolate ka hissa bada hota hai. | Haan, kam hisson wali chocolate ka hissa bada. |
| `s1.worked.steps.0.simpler` | Socho, do ek jaise cake hain: ek ko thode log baant rahe hain, doosre ko bahut saare log. Ab dekho, kis cake se har ek ke haath bada hissa aata hai. | Ek chocolate thode dost baantein, waisi hi ek bahut saare dost: socho, bada hissa kis chocolate se milega. |
| `s1.worked.steps.1.told` | 1/8 aur 1/2 ke neeche wale number lo: Rahul ki chocolate 8 hisson mein kati hai, aur Sana ki 2 mein. | Neeche ke number dekho: Rahul ki chocolate 8 hisson mein kati, Sana ki 2 mein. |
| `s1.worked.yourStep.prompt` | Tumhari baari: bada hissa kisko mila, Rahul ko ya Sana ko? | Toh bada hissa kisko mila, Rahul ko ya Sana ko? |
| `s1.worked.yourStep.whyAlt` | Board par 8 mein bati patti ka ek hissa, 2 mein bati patti ke ek hisse ke saamne rakh kar dekho; jo lamba hai, wahi bada hissa. | Rahul ke hisse zyada hain, par patle; board par Rahul ka ek hissa Sana ke ek hisse ke saamne rakh kar dekho. |
| `s1.worked.yourStep.simpler` | Aadhi chocolate socho: 2 hisson mein kati chocolate ka ek hissa utna hi hota hai. Ab 8 hisson mein kati chocolate ka ek hissa usse milaa kar dekho. | 2 hisson mein kati chocolate ka ek hissa aadhi chocolate hai; ab 8 hisson wala ek hissa usse milao, aur bada wala chuno. |
| `s1.worked.answer` | Sana ko mila, 1/2 wala hissa | Sana ka 1/2 |
| `s1.worked.why` | 1/2 ka rang, 1/8 ke rang se chaar guna lamba hai | 1/2 ka rang 1/8 se chaar guna lamba |
| `s1.c1.prompt` | Do roti, bilkul ek jaisi. Ek ke 10 barabar hisse hain, doosri ke 5. Tumhe ek hi hissa milega aur roti zyada chahiye, toh 1/10 loge ya 1/5? | Do ek jaisi roti, ek 10 barabar hisson mein kati, ek 5 mein: zyada roti ke liye 1/10 loge ya 1/5? |
| `s1.c1.hindi` | Dono roti barabar badi hain: ek 10 barabar hisson mein kati, ek 5 mein. Kaunsa ek hissa bada hai, 1/10 ya 1/5? | Dono roti ek jitni badi hain; ek 10 logon mein bati, ek 5 logon mein. Kiska hissa bada, 1/10 ya 1/5? |
| `s1.c1.reask` | Do ek jaisi roti mein se ek 10 barabar hisson mein kati hai aur ek 5 mein; roti zyada chahiye, toh ek hissa kaunsa loge, 1/10 ya 1/5? | Ek roti 10 barabar hisson mein, waisi hi ek 5 mein: zyada roti ke liye 1/10 loge ya 1/5? |
| `s1.c1.viewCaption` | Yahan pehli roti ek patti ban gayi hai, 10 barabar hisson mein; doosri roti abhi bani nahi. | Yeh wahi roti hai, bas gol ki jagah lambi: 10 barabar hisse; doosri roti abhi nahi bani. |
| `s1.c1.why` | 5 hisson wali roti ka 1/5, 10 hisson wali roti ke 1/10 se do guna bada hai | 1/5 do 1/10 jitna bada hai: wahi roti 10 ki jagah 5 hisson mein bati |
| `s1.c1.whyShort` | 1/5 wala hissa 1/10 se do guna bada hai | 1/5 wala hissa 1/10 se do guna |
| `s1.c1.whyAlt` | Tumne bada number dekhkar chuna; par dono roti ek jitni badi hain; socho kis roti ke hisse patle honge. | 10 bada number hai, par roti utni hi, toh 10 hisson mein har hissa patla; zyada roti wala hissa chuno. |
| `s1.c1.simpler` | Board ki roti ke 10 hisse dekho, har hissa kitna patla hai. Ab yahi roti sirf 5 hisson mein kati socho, aur dono ka ek-ek hissa saath rakho. | Board ki roti ke 10 patle hisse dekho; wahi roti 5 hisson mein kati socho, aur dono ka ek hissa milao. |
| `s1.c2.prompt` | Ek hi poore ke yeh teen fraction lo: 1/3, 1/12, 1/6. Inhe sabse chhote se sabse bade tak order mein lagao. | Ek hi poore ke 1/3, 1/12 aur 1/6 ko sabse chhote se sabse bade tak lagao. |
| `s1.c2.why` | poora ek ho toh 1/12 ke hisse sabse chhote, 1/6 beech mein, aur 1/3 sabse bade | zyada hisse, toh chhota hissa, isliye 1/12, phir 1/6, phir 1/3 |
| `s1.c2.whyAlt` | Sabse chhote se shuru karna hai; aur neeche ka bada number bada hissa nahi banata. Ek hi poora 12 logon mein bate, toh har ek ka hissa 3 logon wale hisse se kaafi chhota hota hai. | 1/3 sabse chhota nahi: poora 3 mein bate toh hisse bade hote hain; sabse chhote hisse se shuru karo. |
| `s1.c2.simpler` | Ek hi poore ke jitne zyada barabar hisse hon, har hissa utna chhota hota hai. Isi baat se teeno fraction ke neeche wale number milao. | Ek hi poora jitne zyada logon mein bate, har ek ke haath utna chhota hissa aata hai; isi se teeno ke neeche wale number milao. |
| `s1.c3.prompt` | Yeh line 0 se 1 tak 3 barabar gap mein bati hai, aur 0 ke baad pehle mark par koi number nahi likha. Agar 1/5 ko bhi isi line par rakhein, toh woh is pehle mark se pehle aayega ya uske aage? | Yeh line 0 se 1 tak 3 barabar gap mein bati hai, aur pehle mark par koi number nahi likha. 1/5 is mark se pehle aayega ya aage? |
| `s1.c3.reask` | 0 se 1 tak 3 barabar gap wali line par 1/5, pehle mark se pehle aayega ya uske aage? | 0 se 1 tak 3 gap wali is line par 1/5, pehle mark se pehle aayega ya aage? |
| `s1.c3.wrongAnswers.0.why` | Yeh pehla mark 0 se 1 ke teen gap mein se pehle gap ke ant par hai, toh yeh 1/3 ka mark hai, 1/5 ka nahi. Ab socho, 1/5 isse pehle aayega ya aage. | Yeh mark teen gap mein pehle ke ant par hai, yaani 1/3; ab socho 1/5 isse pehle aayega ya aage. |
| `s1.c3.viewCaption` | Line yahan ek patti ban gayi hai, teen barabar hisson mein, aur pehle hisse mein rang hai: woh rangeen hissa line ka pehla gap hai. | Line yahan teen hisson ki patti hai; pehla rangeen hissa pehla gap hai. |
| `s1.c3.why` | yeh mark 1/3 hai; 3 se zyada gap hon toh har gap chhota hota, isliye 1/5 is mark se pehle aata hai | pehla mark 1/3 hai; 1/5 ka gap usse chhota, toh 1/5 pehle |
| `s1.c3.whyShort` | yeh mark 1/3; zyada gap, toh pehla gap isse chhota | yeh mark 1/3; zyada gap, toh gap chhota |
| `s1.c3.whyAlt` | 0 se 1 ko 5 gap mein baanto, toh har gap yahan ke 3 gap wale gap se chhota banta. Ab dekho, 1/5 ka gap is mark tak pahunchta hai ya nahi. | Aage tab hota jab 1/5 ka gap is pehle gap se lamba hota; socho 5 gap kaise honge, phir jagah batao. |
| `s1.c3.simpler` | Pehle us mark ka naam socho: 0 se 1 tak ke 3 gap mein se pehla gap. Phir socho ki 1/5 ka gap usse chhota hai ya bada. | Is mark ka naam socho: teen gap mein pehla yahin khatam hota hai; phir socho 1/5 kahan rukega. |
| `s1.rem.0.move` | a different case in words: one roti shared by 2 and an identical one by 10 → 10 is the bigger number, yet each of its parts is smaller → more equal parts of the same whole, smaller part; then-card: two equal kite strings in 9 and 11 parts, which single part is smaller (left to the child) | an imagined case in words, no board of its own (its old roti board drew c1's 1/10): one laddoo shared by 2 friends and an identical one by 20 → 20 is the bigger number, yet each of its parts is smaller → more equal parts of the same whole, smaller part; then-card: two equal kite strings in 9 and 11 parts, which single part is smaller (left to the child) |
| `s1.rem.0.say` | Do ek jaisi roti hain: ek 2 logon mein bati, doosri 10 logon mein. 10 bada number hai, phir bhi 10 logon wala hissa chhota hota hai. | Socho, ek laddoo thode dost baantein, waisa hi ek poori class: log zyada, par har hissa chhota. |
| `s1.rem.0.simpler` | Kisi cheez ke saare hisse wapas jodo toh wahi poori cheez banti hai, hisse kam hon ya zyada; isliye ek hi cheez ke jitne zyada hisse, har hissa utna chhota. | Patti ko jitni zyada baar kaato, har hissa utna chhota hota jaata hai; dono dor par yahi socho. |
| `s1.rem.0.then.prompt` | Do ek jitni lambi dor: ek 9 barabar hisson mein kati, doosri 11 mein. Kis dor ka ek hissa chhota hai? | Ek jitni do dor, 9 aur 11 barabar hisson mein kati: kis dor ka hissa chhota hai? |
| `s1.rem.0.then.why` | 11 hisse 9 se zyada hain, toh 11 wali dor ka hissa 1/11, 1/9 se chhota hai | 11 hisse 9 se zyada hain, toh utni hi dor mein 1/11 chhota |
| `s1.rem.0.then.whyShort` | zyada hisse, chhota hissa: 1/11, 1/9 se chhota | zyada hisse, toh 1/11 chhota |
| `s1.rem.0.then.whyAlt` | 9 chhota number hai, par dor utni hi lambi hai. Ek hi dor jitne kam hisson mein bate, har hissa utna lamba. | 9 chhota number hai, par woh hisson ki ginti hai, lambai nahi; socho kis dor ke hisse chhote bane. |
| `s1.rem.0.sayAlt` | Board par dono roti dekho: 2 hisson wali roti ka ek hissa aadhi roti hai, aur 10 hisson wali ka ek hissa bahut patla. | Socho, ek bottle juice bahut saare glass mein bharo: glass jitne zyada, har glass mein juice utna kam. |
| `s1.rem.0.board` | {"template": "wholes@1", "params": {"wholes": [{"parts": 2, "title": "Roti"}, {"parts": 10, "title": | (removed) |
| `s1.rem.0.viewCaption` | Dono roti yahan ek jitni lambi patti hain: ek do barabar hisson mein, ek das mein. | (removed) |
| `s1.bridgeToNext` | Ab dekhenge ki hisse ek size ke hon toh ginti kaise faisla karti hai, aur kab sirf ginti se kaam nahi chalta. | Ab aise fraction dekhenge jinke hisse ek hi size ke hain. |
| `s2.e1.point` | Is patti ke 7 barabar hisse hain, har ek 1/7. 2 mein rang hai, toh yeh 2/7. Fraction ka upar wala 2 bas ginta hai ki kitne hisse liye. | Is patti ke 7 barabar hisse hain, har ek 1/7; 2 mein rang hai, toh 2/7. |
| `s2.e1.pointAlt` | Is patti ke rangeen hisse ek-ek karke gino: ek gina toh 1/7, do gine toh 2/7. Fraction ka upar wala number yahi ginti hai. | Rangeen hisse ek-ek karke gino: ek toh 1/7, do toh 2/7; upar ka number yahi ginti hai. |
| `s2.e1.ask.prompt` | Doosri patti bhi bilkul waisi hai. Agar iske 4 hisson mein rang bhar dein, toh kaunsa fraction banega? | 7 barabar hisson wali doosri patti ke 4 hisson mein rang bharo, toh kaunsa fraction banega? |
| `s2.e1.ask.hindi` | Doosri patti pehli patti jaisi hi hai. Uske 4 hisse rang do, toh patti ka kitna hissa rangeen hoga, fraction mein kya likhoge? | Pehli jaisi 7 hisson ki patti lo aur uske 4 hisse rang do; ab rangeen hissa fraction mein kya hoga? |
| `s2.e1.ask.why` | pehli patti 2/7 thi; hisse wahi 7 hain aur rang ab 4 mein hai, toh 4/7 | pehli 2/7 thi; ab upar ki ginti 4, toh 4/7 |
| `s2.e1.ask.whyShort` | hisse wahi 7, rang ab 4 mein: 4/7 | rang ab 4 mein, toh 4/7 |
| `s2.e1.ask.whyAlt` | Fraction ka neeche wala number batata hai ki patti kitne barabar hisson mein kati, aur upar wala batata hai ki kitne hisson mein rang hai. | Neeche ka number poori patti ke hisse ginta hai, upar ka sirf rangeen hisse; doosri patti ka fraction isi tarah banao. |
| `s2.e1.simpler` | Socho, 7 barabar hisson wali chocolate se 2 hisse kha liye: 7 mein se 2, yaani 2/7. Upar wala 2 bas khaaye hue hisson ki ginti hai. | 7 hisson wali chocolate se 2 hisse khao toh 2/7 khaya: upar ka 2 khaaye hisse ginta hai. |
| `s2.e2.point` | Ab number line par: 0 se 1 tak 7 barabar gap, har gap 1/7. Board par zero se chaar gap chalo, toh mark tak pahunchte ho. | Is line par har gap 1/7 hai; zero se chaar gap chalo toh mark aata hai. |
| `s2.e2.pointAlt` | Socho, 7 barabar seedhiyon wala zeena hai aur har seedhi 1/7 hai. Chaar seedhi chadho toh 4/7 par pahunchoge, aur har seedhi utni hi oonchi hai. | Socho, 7 barabar seedhiyon ka zeena: har seedhi 1/7, aur chaar seedhi chadho toh 4/7 par ho. |
| `s2.e2.ask.prompt` | Tarun kehta hai, 2/7 aur 4/7 barabar hain, kyunki dono ka neeche wala number 7 hai. Tum batao: bada kaun hai, 2/7 ya 4/7, ya yeh barabar hain? | Tarun kehta hai neeche 7 hai, toh 2/7 aur 4/7 barabar; bada kaun, ya barabar? |
| `s2.e2.ask.why` | neeche wala number dono ka 7 hai, par 4/7 zero se 4 gap door hai aur 2/7 sirf 2, isliye 4/7 bada | 4/7 zero se 4 gap door hai, 2/7 sirf 2, gap ek size ke |
| `s2.e2.ask.whyAlt` | Neeche ka same 7 batata hai ki dono ke hisse ek size ke hain. Isse dono fraction barabar nahi ho jaate; dekho dono mein kitne-kitne hisse liye. | Neeche ka 7 sirf batata hai ki gap ek size ke hain; ab dekho kaun zero se zyada gap chala. |
| `s2.e2.simpler` | Har gap 1/7 hai. Zero se ek gap chalo toh 1/7, aur har agle gap par upar wala number ek badh jaata hai, neeche wala 7 hi rehta hai. | Har gap 1/7 hai: ek gap chalo toh 1/7, do chalo toh 2/7; neeche ka 7 wahi rehta hai. |
| `s2.e3.mustSay.1` | upar wala number | har gap 1/5 |
| `s2.e3.point` | Yeh line 0 se 1 tak 5 barabar gap mein kati hai, har gap 1/5. Upar wala number batata hai ki zero se kitne gap chalna hai. | Is number line par 0 se 1 tak har gap 1/5 hai. |
| `s2.e3.pointAlt` | Socho, ek cheenti zero se chalti hai aur har baar ek gap, yaani 1/5, aage badhti hai; fraction ka upar wala number ginta hai ki usne kitne gap paar kiye. | Socho, ek cheenti zero se har baar ek gap, yaani 1/5, aage badhti hai; 0 se 1 tak aise 5 gap hain. |
| `s2.e3.ask.prompt` | Do bachche is line par zero se chalte hain: Mona 3/5 tak jaati hai, Sonu 1/5 tak. Kaun aage pahuncha, Mona ya Sonu, ya dono barabar? | Mona zero se 3/5 tak chalti hai, Sonu 1/5 tak: kaun aage, ya dono barabar? |
| `s2.e3.ask.why` | dono ke gap 1/5 ke hain, aur Mona teen gap chali, Sonu sirf ek, isliye Mona aage pahunchi | Mona teen gap chali, Sonu sirf ek, toh Mona aage |
| `s2.e3.ask.whyShort` | Mona teen gap chali, Sonu sirf ek | Mona teen gap chali, Sonu ek |
| `s2.e3.ask.whyAlt` | Gap ek size ke hain, par chale hue gap ginti mein alag hain. Gino, Mona zero se kitne gap chali aur Sonu kitne. | Mona ke gap aur Sonu ke gap par ungli chalao, aur dekho kaun aage ruka. |
| `s2.e3.ask.simpler` | Dono ke gap ek hi size ke hain. Ab bas yeh gino ki kaun kitne gap chala. | Line ko ruler socho: 3/5 aur 1/5 par ungli rakho, aur dekho kaunsi ungli zero se door hai. |
| `s2.e3.simpler` | Zero se jitne gap chalo, utne door pahunchte ho, aur yahan saare gap ek jaise hain. Isliye neeche wala number same ho, toh upar wala number hi batata hai ki kaun kitna door gaya. | Yahan saare gap ek jaise hain, toh jitne zyada gap chalo, utna door pahunchte ho. |
| `s2.e4.mustSay.0` | same size ke hisse | alag size ke hisse |
| `s2.e4.mustSay.1` | alag size ke hisse | (removed) |
| `s2.e4.point` | Ek patti 3 hisson mein kati aur ek 10 mein, toh hisse alag size ke; yahan sirf ginkar faisla nahi hota. Tab dono ka aadha socho: ek aadhe se aage, doosra peeche, toh aage wala bada. | Ab ek patti 3 hisson mein kati, doosri 10 mein: yeh alag size ke hisse hain. |
| `s2.e4.pointAlt` | Ek pizza ke 3 bade hisse socho aur usi jaise pizza ke 10 chhote hisse. Chhote hisse ginti mein zyada hon, tab bhi woh kam pizza ho sakte hain, isliye pehle dekho ki hisse ek size ke hain ya nahi. | Socho, ek pizza ke 3 bade hisse aur waise hi pizza ke 10 chhote: chhote hisse zyada hon, tab bhi pizza kam ho sakta hai. |
| `s2.e4.ask.prompt` | Ek patti ka 2/3 lo, aur usi size ki doosri patti ka 3/10. Bada kaun hai, 2/3 ya 3/10? | Do ek jaisi patti ka 2/3 aur 3/10: bada kaun, 2/3 ya 3/10? |
| `s2.e4.ask.reask` | Ek patti ka 2/3 aur usi size ki doosri patti ka 3/10: bada kaun hai? | Ek patti ka 2/3 aur usi size ki doosri ka 3/10: bada kaun hai, 2/3 ya 3/10? |
| `s2.e4.ask.why` | 2/3 aadhe se aage nikal jaata hai, aur 3/10 aadhe tak bhi nahi pahunchta | 2/3 aadhe se aage, aur 3/10 aadhe tak bhi nahi |
| `s2.e4.ask.whyShort` | 2/3 aadhe se aage, 3/10 aadhe tak bhi nahi | 2/3 aadhe se aage, 3/10 peeche |
| `s2.e4.ask.whyAlt` | Sirf ginti zyada hone se patti zyada nahi ho jaati. 10 mein kati patti ke hisse 3 mein kati patti ke hisson se bahut chhote hain, isliye ginti ke saath hisse ka size bhi dekho. | 3 hisse ginti mein zyada hain, par 10 wali patti ke hisse bahut patle; dono ka liya hua hissa lambai mein milao. |
| `s2.e4.simpler` | Ek bada laddoo aur bahut saare chhote daane socho: daane ginti mein zyada hain, par laddoo phir bhi bada ho sakta hai. Alag size ke hisse sirf gin kar mat milao. | Ek bada laddoo aur bahut saare chhote daane socho: daane ginti mein zyada, par laddoo phir bhi bada. |
| `s2.worked.problem` | Meena ne apne cake ka 5/8 khaya, aur Raju ne utne hi bade doosre cake ka 3/8. | Meena ne ek cake ka 5/8 khaya, Raju ne waise hi cake ka 3/8. |
| `s2.worked.problemAlt` | Meena ne cake ka 5/8 khaya, aur Raju ne utne hi bade doosre cake ka 3/8. Dekhna hai ki kam cake kisne khaya. | Meena ne 5/8 khaya, Raju ne 3/8, dono cake ek jaise; dekhna hai kam cake kisne khaya. |
| `s2.worked.simpler` | Ise ek line par socho: 0 se 1 tak 8 barabar gap hain. Meena zero se 5/8 tak chali, Raju 3/8 tak. Jo kam door gaya, usne kam cake khaya. | Ise line par socho: 8 barabar gap mein Meena zero se 5/8 tak chali, Raju 3/8 tak; dekho kaun kam door gaya. |
| `s2.worked.steps.0.ask.prompt` | Hisse ek size ke; faisla kaun karega, upar wala number ya neeche wala? | Hisse ek size ke; faisla upar wala number karega ya neeche wala? |
| `s2.worked.steps.0.simpler` | Jab saare hisse ek size ke hon, toh jiske paas zyada hisse, uske paas zyada. | Jab hisse ek size ke hon, toh hisson ki ginti dekhni hai; fraction ka kaunsa number ginti batata hai, yahi socho. |
| `s2.worked.yourStep.prompt` | Tumhari baari: kam cake kisne khaya, Meena ne ya Raju ne? | Toh Meena ke 5/8 aur Raju ke 3/8 mein, kam cake kisne khaya, Meena ne ya Raju ne? |
| `s2.worked.yourStep.simpler` | Dono ke hisse ek hi size ke hain, toh bas dono ki ginti milao. | Dono ke hisse ek size ke hain; line par 3/8 aur 5/8 dekho, kaun zero ke zyada paas hai. |
| `s2.worked.why` | hisse ek size ke hain aur Raju ke kam hain, isliye line par bhi 3/8 pehle aata hai, 5/8 baad mein | uske 3 hisse Meena ke 5 se kam |
| `s2.c0.prompt` | Do ek jaise cake hain, dono 6 barabar hisson mein kate. Pinky ne ek cake se 1/6 khaya, uske bhai ne doosre se 4/6. Bhai ne Pinky se kitne hisse zyada khaye? | Ek jaise do cake, 6 barabar hisson mein: Pinky ne 1/6 khaya, bhai ne 4/6. Bhai ne kitne hisse zyada khaye? |
| `s2.c0.wrongAnswers.0.why` | Bhai ne kul 4 hisse khaaye, par sawaal farak ka hai. Pinky ke khaaye 1 hisse ke saamne bhai ka 1 hissa rakho, phir bhai ke baaki khaaye hisse gino. | Bhai ne kul 4 khaye, par sawaal farak ka hai; Pinky ke 1 ke saamne bhai ka 1 rakho, phir bhai ke baaki dekho. |
| `s2.c0.why` | dono ke hisse 1/6 ke hain, toh 4/6 mein se 1/6 hatao, 3 hisse bachte hain | 4 mein se 1 hatao, 3 bachte; sab hisse 1/6 ke |
| `s2.c1.prompt` | Ben aur {friend} ke cake ek jaise hain. Ben ka cake 5 barabar hisson mein kata, usne 3 liye. {friend} ka cake 10 barabar hisson mein kata, {friend} ne 5 liye. Zyada cake kiske paas hai, Ben ke ya {friend} ke? | Ben ka cake 5 barabar hisson mein kata, usne 3 liye; {friend} ka waisa hi cake 10 barabar hisson mein, usne 5 liye. Zyada cake kiske paas, Ben ya {friend}? |
| `s2.c1.reask` | Ben ke paas cake ka 3/5 hai aur {friend} ke paas 5/10, toh zyada cake kiske paas hai? | Ben ke paas cake ka 3/5 hai aur {friend} ke paas 5/10: zyada cake kiske paas? |
| `s2.c1.viewCaption` | Dono cake yahan ek ke neeche ek patti ban gaye hain: pehli 5 barabar hisson mein, doosri 10 mein. Dono patti ka aadha beech mein hai; jiske liye hue hisse beech se aage jaayein, zyada cake usi ke paas hai. | Dono cake yahan patti ban gaye hain, 5 aur 10 barabar hisson mein. |
| `s2.c1.why` | {friend} ka 5/10 bas aadha cake hai, jabki Ben ka 3/5 aadhe se aage hai | {friend} ka 5/10 bas aadha hai, jabki Ben ka 3/5 aadhe se aage |
| `s2.c1.whyAlt` | 10 wale cake ke 5 hisse ginti mein zyada hain, par chhote; ginti se faisla nahi hoga. Dono ko aadhe cake se milao: dekho kaun theek aadhe par hai aur kaun aadhe se aage. | {friend} ke 5 hisse zyada hain, par chhote; Ben ka aur {friend} ka cake aadhe cake se milao, aur dekho kiska aadhe se aage. |
| `s2.c1.simpler` | Aadha cake socho: 10 hisson wale cake mein aadha 5 hisson par aata hai, 5 hisson wale mein dhai par. Jiske liye hue hisse aadhe se aage jaate hain, zyada cake usi ke paas hai. | Dono cake ka beech dhoondo: 10 wale mein 5 hisson par, 5 wale mein dhai par; ab dekho kaun beech se aage. |
| `s2.c2.prompt` | Do ek jaisi patti socho: pehli ke 3 barabar hisson mein se 2 rango, doosri ke 6 mein se 5. Rangne par dono mein ek-ek hissa khaali rahega. Kis patti mein rang zyada hoga, ya barabar? | Ek jaisi do patti, 3 aur 6 barabar hisson mein: pehli ke 2 rango, doosri ke 5. Rang kis mein zyada, ya barabar? |
| `s2.c2.why` | 3 wali ka khaali hissa 1/3 hai aur 6 wali ka bas 1/6; chhota khaali hissa, toh 5/6 mein rang zyada | 5/6 ka khaali hissa bas 1/6 hai, 2/3 ka poora 1/3; khaali kam, toh rang zyada |
| `s2.c2.simpler` | Rangne ke baad har patti mein ek hissa khaali rahega: board par 3 wali patti ka ek hissa aur 6 wali ka ek hissa milao. | Dono patti ka ek-ek hissa haath se dhako, aur dekho kis patti mein kam jagah dhaki. |
| `s2.rem.0.say` | Do ek jaisi roti hain, dono 5 barabar hisson mein. Ek se 2 hisse liye, doosri se 4. Har hissa ek hi size ka hai, toh 4 hisse matlab zyada roti. | Do ek jaisi roti, dono 5 barabar hisson mein: ek se 2 hisse liye, doosri se 4. Hisse ek size ke hain, toh 4 hisse matlab zyada roti. |
| `s2.rem.0.simpler` | Board par dono ke hisse ek jitne bade hain. Isliye yahan sirf hisson ki ginti batati hai kiske paas zyada hai. | Hisse ek jitne bade hon, toh ginti hi batati hai kiske paas zyada; ab Neha aur Gopi ke hisse milao. |
| `s2.rem.0.then.prompt` | Do ek jaise ribbon, dono 7 barabar hisson mein. Neha ne 3 liye, Gopi ne 6. Neha ka ribbon Gopi se kam hai ya zyada? | Ek jaise do ribbon, 7 barabar hisson mein: Neha ne 3 liye, Gopi ne 6. Neha ka ribbon Gopi se kam hai ya zyada? |
| `s2.rem.0.then.reask` | Neha ne ek ribbon ka 3/7 liya aur Gopi ne utne hi lambe ribbon ka 6/7, toh Neha ka ribbon kam hai ya zyada? | Neha ne ribbon ka 3/7 liya, Gopi ne waise hi ribbon ka 6/7: Neha ka kam hai ya zyada? |
| `s2.rem.0.then.why` | har hissa 1/7 hai, aur Neha ke 3 hisse Gopi ke 6 hisson se kam hain | Neha ke 3 hisse Gopi ke 6 se kam hain, aur har hissa 1/7 |
| `s2.rem.0.then.whyAlt` | Neha ka har liya hua hissa Gopi ke ek liye hue hisse ke saamne rakho, aur dekho kiske liye hue hisse bach jaate hain. | Neha ke har hisse ke saamne Gopi ka ek hissa rakho; dekho Neha ka ribbon kam pada ya zyada. |
| `s2.rem.0.sayAlt` | Ek-ek rupaye ke sikke socho: 2 sikke aur 4 sikke; sikke ek jaise hain, toh 4 sikkon mein zyada paise. | Ek rupaye ke sikke socho: 2 sikke aur 4 sikke; 4 mein zyada paise. |
| `s2.rem.1.say` | 3 wali patti ka ek hissa, 9 wali ke teen hisson jitna lamba hai; toh 9 wali ke 2 hisse us ek hisse se bhi chhote hain. | Board par 3 wali patti ka ek hissa, 9 wali ke teen hisson jitna lamba hai; toh 9 wali ke 2 hisse us ek se bhi chhote. |
| `s2.rem.1.then.prompt` | Do ek jaisi patti socho: pehli ke 2 barabar hisson mein se 1 rango, doosri ke 6 mein se 2. Rang kis mein zyada hoga? | Ek jaisi do patti: pehli ke 2 barabar hisson mein se 1 rango, doosri ke 6 mein se 2. Rang kis mein zyada? |
| `s2.rem.1.then.whyAlt` | Yahan hisse ek size ke nahi hain, isliye do hisse ek hisse se zyada hon, yeh zaroori nahi: 6 mein kati patti ka har hissa bahut chhota hai. | Do chhote hisse ek bade se zyada lagte hain, par yahan hisson ka size alag hai; dono ka rang aadhi patti se milao. |
| `s2.rem.2.say` | Do ek jaisi patti: ek ke 2 mein se 1 hissa rangeen, doosri ke 7 mein se 6. Dono mein ek-ek hissa khaali, par pehli ka khaali hissa aadhi patti hai, doosri ka bas 1/7; isliye doosri mein rang zyada. | Do ek jaisi patti: ek ke 2 mein se 1 hissa rangeen, doosri ke 7 mein se 6. Dono mein ek hissa khaali, par pehli ka aadhi patti, doosri ka 1/7, toh doosri mein rang zyada. |
| `s2.rem.2.then.prompt` | Do ek jaisi patti socho: pehli ke 8 barabar hisson mein 7 rango, doosri ke 10 mein 9. Kaunsi poori rangne ke paas hogi? | 8 aur 10 barabar hisson wali do ek jaisi patti mein 7 aur 9 rango: kaunsi poori rangne ke paas? |
| `s2.rem.2.then.why` | 9/10 ka khaali hissa bas 1/10 hai, 7/8 ka 1/8, aur 1/10 chhota hai, isliye 9/10 poori rangne ke zyada paas | 9/10 mein bas 1/10 khaali, 7/8 mein 1/8; 1/10 chhota |
| `s2.rem.2.then.whyShort` | 9/10 ka khaali hissa bas 1/10 hai, jo chhota hai | 9/10 mein bas 1/10 khaali |
| `s2.rem.2.then.whyAlt` | Ek-ek hissa bacha hai, isliye barabar lagta hai. Par do ek jaisi bottle socho, ek 8 ghoont mein khatam hoti hai aur ek 10 mein: dono ka aakhri ghoont ek jitna nahi hota. | Ek-ek hissa bacha hai, par 8 mein kati patti ka hissa bada hai; dekho kiska bacha hissa chhota. |
| `s2.rem.2.sayAlt` | Do bachche ek jitni lambi race daud rahe hain: ek ki race 3 barabar hisson mein bati hai, doosre ki 5 mein, aur dono ka aakhri ek hissa baaki hai. 5 wali race ka hissa chhota, toh woh finish line ke zyada paas hai. | Do race, 3 aur 5 hisson mein, dono ka aakhri hissa baaki: 5 wali finish ke zyada paas. |
| `s2.bridgeToNext` | Ab hisson ki ginti ke saath unka size bhi dekhna hoga. | Ab woh fraction aayenge jinmein liye hue hisson ki ginti barabar hai. |
| `s3.e1.point` | Yeh patti 5 barabar hisson mein hai, toh har hissa 1/5. Teen hisson mein rang hai: 3/5. | Yeh patti 5 barabar hisson mein hai, har hissa 1/5; teen mein rang hai, toh 3/5. |
| `s3.e1.pointAlt` | Socho, game ki health patti 5 barabar khaanon mein bati hai aur unmein se teen bhare hain. Yahan bhi waisa hi: 5 barabar hisse, teen rangeen, toh rang patti ke 3/5 par hai. | Socho, game ki health patti 5 khaanon mein, teen bhare: 3/5 bhara, har khaana 1/5. |
| `s3.e1.ask.prompt` | Doosri patti bhi isi size ki hai, 8 barabar hisson mein kati, aur 3 mein rang hai. Yeh kaunsa fraction hai? | Isi size ki doosri patti 8 barabar hisson mein kati, aur 3 mein rang hai: yeh kaunsa fraction hai? |
| `s3.e1.ask.wrongAnswers.0.why` | 3/5 pehli patti ka naam hai; doosri patti ke saare hisse gino. | 3/5 pehli patti ka naam hai; doosri patti ke hisse aur rang dekh kar uska fraction banao. |
| `s3.e1.ask.why` | patti 8 hisson mein kati aur 3 mein rang hai, toh 3/8; 5 hisson wali patti 3/5 thi | pehli 3/5 thi; ab hisse 8, rangeen wahi 3, toh 3/8 |
| `s3.e1.ask.whyShort` | 8 hisson mein se 3 mein rang, yaani 3/8 | 8 mein se 3 rangeen, yaani 3/8 |
| `s3.e1.ask.whyAlt` | 5 hisson wali patti par 3/5 isi tarah bana tha: 5 barabar hisse, aur unmein se teen rangeen. 8 hisson wali patti par bhi wahi tareeka lagao. | Pehli patti par 3/5 aise bana: 5 hisse, 3 rangeen; 8 hisson wali patti par yahi tareeka lagao. |
| `s3.e1.ask.simpler` | Doosri patti ke saare hisse gino, phir sirf rangeen. | Doosri patti ke saare hisse aur rangeen hisse dekho, phir fraction banao. |
| `s3.e2.point` | Ab ek number line: 0 se 1 tak ek taraf 5 barabar gap hain, doosri taraf 8. Dono taraf gap ka size alag hai: ek taraf har gap 1/5 ka, doosri taraf 1/8 ka. | Is line par ek taraf har gap 1/5 hai, doosri taraf 1/8. |
| `s3.e2.pointAlt` | Socho, ek deewar teen badi eenton ki hai aur doosri teen chhoti eenton ki: eenton ki ginti barabar hai, par badi eenton wali deewar oonchi banti hai. | Socho, chaar badi eentein aur chaar chhoti eentein, dono ek-ek line mein: ginti barabar, par badi eenton ki line lambi. |
| `s3.e2.ask.prompt` | Isi line par zero se chalein, toh kaun aage rukta hai, 4/5 ya 4/8, ya yeh barabar hain? | Zero se chaar-chaar gap chalo, toh kaun aage rukta hai, 4/5 ya 4/8, ya barabar? |
| `s3.e2.ask.why` | ginti dono mein 4 hai, par 1/5 ke gap 1/8 wale gap se bade hain, isliye 4/5 ka mark aage hai | 1/5 ka gap 1/8 se lamba, toh 4/5 aage |
| `s3.e2.ask.whyShort` | 1/5 ke gap bade, toh 4/5 ka mark aage | 1/5 ke gap bade, toh 4/5 aage |
| `s3.e2.simpler` | Line ko 8 barabar gap mein baanto toh har gap 1/8 hai, aur 5 mein baanto toh har gap 1/5. 5 mein baantne par har gap bada hota hai. | 1/5 wala gap 1/8 wale se bada hota hai, kyunki line kam hisson mein bati. |
| `s3.e3.point` | Ginti barabar ho, toh hisse ka size faisla karta hai. 3/5 ke hisse 1/5 wale hain, jo 1/8 wale hisson se bade hain. | Board par 3/5 aur 3/8: ginti barabar, par hisse ka size alag. |
| `s3.e3.pointAlt` | Do bachchon ko teen-teen laddoo mile, par ek ke laddoo bade the aur doosre ke chhote; jiske laddoo bade, uske paas zyada. Fraction mein bhi upar wala number barabar ho, toh dekho kiske hisse bade hain. | Do bachchon ko teen-teen laddoo mile, ek ke bade, ek ke chhote: ginti barabar, par bade laddoo wale ke paas zyada. |
| `s3.e3.ask.prompt` | Yeh do patti dekho. Ek ke 9 barabar hisson mein se 2, doosri ke 5 mein se 2. Kaunsa zyada hai, 2/9 ya 2/5? | Ek jaisi do patti ke 9 aur 5 barabar hisson mein se 2-2 liye: zyada kaunsa, 2/9 ya 2/5? |
| `s3.e3.ask.reask` | Do ek jaisi patti mein se ek ke 9 barabar hisson mein se 2 liye, doosri ke 5 mein se 2; kaunsa zyada hai, 2/9 ya 2/5? | 9 aur 5 hisson wali do ek jaisi patti se do-do hisse liye; zyada kaunsa hai, 2/9 ya 2/5? |
| `s3.e3.ask.why` | dono mein 2 hisse hain, aur 1/5 ka hissa 1/9 wale se bada, isliye 2/5 zyada | ginti 2 hi hai, par 1/5 ka hissa 1/9 se bada, toh 2/5 zyada |
| `s3.e3.ask.whyShort` | 1/5 ka hissa bada, isliye 2/5 zyada | 1/5 ka hissa bada, toh 2/5 zyada |
| `s3.e3.ask.whyAlt` | 9 bada number hai, par isse hissa bada nahi hota: 9 batata hai ki patti kitne hisson mein kati. Ek hi patti jitne zyada logon mein bate, har ek ka hissa utna chhota hota hai. | 9 bada number hai, par woh batata hai patti kitne hisson mein kati; dono ka ek-ek hissa milao. |
| `s3.e3.simpler` | Do glass mein utne hi chammach chini daalo, par ek glass ka chammach bada ho: bade chammach wale glass mein zyada chini jaati hai. Ginti barabar ho, toh bade hisse wala fraction zyada hota hai. | Do glass mein do-do chammach chini daalo, ek mein bada chammach: usi glass mein chini zyada. |
| `s3.e4.point` | Is line par 0 se 1 tak, ek taraf 4 barabar gap hain aur doosri taraf 8. 4 wali taraf pehla mark 1/4 hai, aur 8 wali taraf theek usi jagah 2/8 aata hai. | 4 wali taraf pehla mark 1/4 hai, aur 8 wali taraf usi jagah 2/8. |
| `s3.e4.pointAlt` | Ek roti ko 4 barabar hisson mein kaato, phir har hisse ko beech se aadha karo. Ab roti 8 hisson mein hai, aur har purana hissa do naye hisson jitna hai. | Ek roti ko 4 barabar hisson mein kaato, phir har hisse ko beech se aadha karo: ab 8 hisse, aur har purana hissa do naye jitna. |
| `s3.e4.ask.why` | aadha yaani 2/4; use 1/8 ke gap mein badlo toh 4/8 banta hai, aur 5/8 usse ek gap aage hai | aadha yaani 2/4, yaani 4/8; 5/8 usse ek gap aage |
| `s3.e4.ask.whyAlt` | Upar ke number alag hain, 2 aur 5, toh sirf bada 8 dekh kar 5/8 chhota nahi hota. Beech wale mark tak dono taraf gap gino. | Sirf 8 bada dekhkar 5/8 chhota nahi hota; 2/4 ke mark par ungli rakho, aur dekho 5/8 usse pehle hai ya baad. |
| `s3.e4.simpler` | 1/4 wale mark par ungli rakho aur line ki doosri taraf dekho: wahan tak do chhote gap poore hote hain. Isliye 1/4 aur 2/8 ek hi jagah hain. | 1/4 ke mark par ungli rakho aur doosri taraf dekho: wahan tak do chhote gap, yaani 2/8. |
| `s3.worked.problem` | Isha ne apni chocolate ka 2/3 khaya; Farhan ki chocolate bhi utni hi badi thi, aur usne uska 2/7 khaya. | Isha ne chocolate ka 2/3 khaya, Farhan ne waisi hi chocolate ka 2/7. |
| `s3.worked.problemAlt` | Isha ne chocolate ka 2/3 khaya, aur Farhan ne utni hi badi chocolate ka 2/7. Dekhna hai ki zyada kisne khaya. | Isha aur Farhan ki chocolate ek jitni hai: Isha ne 2/3 khaya, Farhan ne 2/7; dekhna hai zyada kisne khaya. |
| `s3.worked.simpler` | Ise ek line par socho: 0 se 1 tak line ki ek taraf 7 barabar gap, doosri taraf 3. Farhan 7 wali taraf do gap chala, Isha 3 wali taraf do gap chali. Jo aage pahuncha, usne zyada khaya. | Line par socho: Farhan 7 wali taraf do gap chala, Isha 3 wali taraf do gap; jo aage pahuncha, usne zyada khaya. |
| `s3.worked.steps.0.ask.prompt` | Yahan faisla kaun karega: khaye hue hisson ki ginti, ya hisse ka size? | Faisla kaun karega: khaye hisson ki ginti, ya hisse ka size? |
| `s3.worked.steps.1.told` | Ab hisson ka size dekho: Isha ki chocolate 3 hisson mein kati, toh har hissa 1/3; Farhan ki 7 mein, toh har hissa 1/7. | Isha ka har hissa 1/3 hai, Farhan ka 1/7. |
| `s3.worked.yourStep.prompt` | Tumhari baari: zyada kisne khaya, Farhan ne ya Isha ne? | Toh 2/3 aur 2/7 mein zyada kisne khaya, Farhan ne ya Isha ne? |
| `s3.worked.yourStep.whyAlt` | 7 bada number hai, par Farhan ki chocolate 7 mein kati, toh uska har hissa chhota hai. Dono ne do-do hisse khaye: socho, kiska ek hissa bada hai. | 7 bada number hai, par Farhan ki chocolate 7 mein kati, toh uska har hissa chhota; ab do-do hisse milao. |
| `s3.worked.why` | line par 2/3 ka mark 2/7 ke mark se kaafi aage hai | line par 2/3, 2/7 se kaafi aage |
| `s3.c1.prompt` | Teen ek jaisi chocolate hain: ek ka 4/5 liya, ek ka 4/9, aur ek ka 4/7. In teeno ko chhote se bade tak order mein lagao. | Teen ek jaisi chocolate se 4/5, 4/9 aur 4/7 liya: inhe chhote se bade tak lagao. |
| `s3.c1.reask` | Teen ek jaisi chocolate se 4/5, 4/9 aur 4/7 liya; inhe chhote se bade tak kis order mein lagaoge? | Teen ek jaisi chocolate se 4/5, 4/9 aur 4/7 liya; chhote se bade tak kya order hoga? |
| `s3.c1.why` | teeno mein 4 hisse, par 1/9 ka hissa sabse chhota aur 1/5 ka sabse bada; isliye 4/9, phir 4/7, phir 4/5 | ginti teeno mein 4, par 1/9 sabse chhota hissa, 1/5 sabse bada, toh 4/9, 4/7, 4/5 |
| `s3.c1.whyAlt` | Order chhote se bade ka maanga hai. Teeno se 4-4 hisse liye hain; pehle socho kis chocolate ka ek hissa sabse patla hai. | Yeh order bade se chhote ka hai; chhote se bade tak lagana hai, toh sabse patle hisson wali chocolate se shuru karo. |
| `s3.c1.simpler` | Ginti teeno mein barabar hai. Ab teeno patti ke ek-ek hisse ka size milao. | Ginti teeno mein barabar hai; ab teeno chocolate ke ek-ek hisse ka size milao. |
| `s3.c2.prompt` | Anjali aur Imran ke paas ek jaise ribbon hain. Anjali apna ribbon 12 barabar hisson mein kaatkar 5 leti hai, Imran apna 6 mein kaatkar 5. Kisne zyada ribbon liya, Anjali ne ya Imran ne? | Ek jaise do ribbon: Anjali 12 barabar hisson mein kaatkar 5 leti hai, Imran 6 mein kaatkar 5. Zyada kisne liya, Anjali ya Imran? |
| `s3.c2.viewCaption` | Yahan dono ribbon ki jagah do ek jaise gol hain, ek 12 barabar hisson mein aur ek 6 mein; dono gol ke paanch-paanch hisse dekho. | Yahan dono ribbon do ek jaise gol hain, ek 12 barabar hisson mein, ek 6 mein. |
| `s3.c2.why` | dono ke paanch-paanch hisse, par Imran ka har hissa Anjali ke hisse ka do guna hai | paanch-paanch hisse, par Imran ka har hissa do guna |
| `s3.c2.whyShort` | Imran ka har hissa Anjali ke hisse ka do guna | Imran ka har hissa do guna |
| `s3.c2.whyAlt` | 12 bada number hai, par woh batata hai ki ribbon kitne hisson mein kata. Dono ko aadhe ribbon se milao: 12 ka aadha 6 hai, aur 6 ka aadha 3. | Anjali ke hisse Imran ke hisson se chhote hain, kyunki uska ribbon 12 mein kata; dono ko aadhe ribbon se milao. |
| `s3.c2.simpler` | Ginti dono ki paanch hai, toh faisla hisse ka size karega: 6 mein kate ribbon ka ek hissa, 12 mein kate ke ek hisse ke saath rakh kar dekho. | Ginti dono ki paanch hai; 6 mein kate ribbon ka ek hissa, 12 mein kate ke ek hisse ke saath rakh kar dekho. |
| `s3.c3.prompt` | Do pizza hain, bilkul ek jaise. Ek ke 7 barabar hisson mein se 6 bache, doosre ke 9 mein se 8. Dono mein poore pizza se bas ek-ek hissa kam hai. Poore pizza ke zyada paas kaun hai, 6/7 ya 8/9? | Do ek jaise pizza: 7 barabar hisson mein se 6 bache, doosre ke 9 mein se 8. Poore ke zyada paas kaun, 6/7 ya 8/9? |
| `s3.c3.reask` | Do ek jaise pizza, ek ke 7 barabar hisson mein se 6 bache, doosre ke 9 mein se 8: poore ke zyada paas kaun, 6/7 ya 8/9? | 7 mein se 6 aur 9 mein se 8 hisse bache do ek jaise pizza mein, poore ke zyada paas kaun, 6/7 ya 8/9? |
| `s3.c3.viewCaption` | Yahan pehla pizza ek patti ban gaya hai, 7 barabar hisson mein, aur bache hue 6 hisson mein rang; doosra pizza abhi bana nahi. | Yahan pehla pizza 7 barabar hisson ki patti hai; doosra abhi nahi bana. |
| `s3.c3.pictureCaption` | Yeh dono ek jaise pizza hain. Har pizza mein rangeen hissa woh ek hissa hai jo ab bacha nahi. | Yeh dono ek jaise pizza hain; rangeen hissa woh hai jo bacha nahi. |
| `s3.c3.why` | 8/9 poore se bas 1/9 kam hai, 6/7 poore se 1/7 kam, aur 1/9 chhota hai, isliye 8/9 poore ke zyada paas | 8/9 mein kami bas 1/9 ki hai, 6/7 mein 1/7 ki; 1/9 chhoti kami |
| `s3.c3.whyAlt` | Ek-ek hissa kam hona barabar kami nahi hai: ek jaisa pizza 9 mein kate ya 7 mein, uska ek hissa alag size ka hota hai, aur wahi hissa kam hai. | Ek-ek hissa kam hai, par 9 mein kate pizza ka hissa 7 wale se chhota; dekho kiski kami chhoti hai. |
| `s3.rem.0.say` | Do ek jitni patti hain, ek 3 barabar hisson mein aur ek 5 mein, toh 3 wali ka har hissa bada hai. Dono mein utne hi hisse rangein, toh 3 wali mein rang zyada hoga. | Board par do ek jitni patti, ek 3 barabar hisson mein, ek 5 mein: 3 wali ka hissa bada. Dono mein utne hi hisse rango, toh 3 wali mein rang zyada. |
| `s3.rem.0.then.prompt` | Ravi ko deewar ke 6 barabar hisson mein 4 rangne hain, Kavya ko waisi deewar ke 10 mein 4. Kam rang kiski par lagega? | Ravi deewar ke 6 barabar hisson mein 4 rangega, Kavya waisi deewar ke 10 mein 4: kam rang kiski deewar par? |
| `s3.rem.0.then.reask` | Ravi deewar ka 4/6 rangega aur Kavya utni hi badi deewar ka 4/10, toh kam rang kiski deewar par lagega? | Ravi deewar ka 4/6 rangega, Kavya waisi hi deewar ka 4/10: kam rang kiski deewar par? |
| `s3.rem.0.then.why` | dono deewar par chaar-chaar hisse, lekin 1/10 wala hissa 1/6 wale se chhota, isliye 4/10 kam, yaani Kavya ki deewar | Kavya ki deewar ke hisse 1/10 ke, Ravi ke 1/6 ke; chhote hisson mein 4/10 kam |
| `s3.rem.0.then.simpler` | Chaar-chaar hisse toh dono deewar par rangne hain. Ab bas ek-ek hisse ka size milao: 6 mein bati deewar ka, aur 10 mein bati deewar ka. | Chaar-chaar hisse dono deewar par hain; ab 6 mein bati deewar ka ek hissa aur 10 mein bati ka ek hissa milao. |
| `s3.rem.0.sayAlt` | Papa aur ek chhota bachcha dono apne joote se paanch-paanch baar kamra naapein, toh Papa ke paanch joote zyada lambai naapte hain, kyunki unka har joota bada hai. | Papa aur ek bachcha apne joote se paanch-paanch baar naapein: Papa ka har joota bada, toh unki lambai zyada. |
| `s3.rem.1.say` | Do ek jaisi rassi: 2 hisson wali ke ek hisse mein, 8 hisson wali ke chaar aate hain, isliye 8 wala hissa chhota hai. | 2 hisson wali rassi ka ek hissa, 8 wali ke chaar. |
| `s3.rem.1.then.prompt` | Do ek si sadak: pehli team ne 4 barabar hisson mein se 3 banaye, doosri ne 12 mein se 3. Kisne zyada, pehli ya doosri? | Do ek si sadak: pehli team ne 4 barabar hisson mein se 3 banaye, doosri ne 12 mein se 3. Zyada kisne, pehli ya doosri? |
| `s3.rem.1.then.reask` | Ek jaisi do sadak mein se pehli team ne 3/4 banayi aur doosri ne 3/12; zyada sadak kisne banayi, pehli ya doosri? | Ek jaisi do sadak, pehli ka 3/4 bana aur doosri ka 3/12: zyada kis par bana, pehli ya doosri? |
| `s3.rem.1.then.why` | dono ne teen-teen hisse banaye, par 1/4 ka hissa 1/12 se bada hai, isliye pehli team ne zyada banayi | 3/4 ke hisse bade, 3/12 ke chhote; toh pehli ne zyada |
| `s3.rem.1.then.whyShort` | 1/4 ka hissa 1/12 se bada hai | 3/4 ke hisse bade, toh pehli |
| `s3.rem.1.then.whyAlt` | 12 bada number hai, par uske hisse chhote hain: 4 hisson wali sadak ka ek hissa, 12 wali ke kai hisson jitna lamba hota hai. | 12 bada number hai, par uske hisse chhote: 4 wali sadak ka ek hissa 12 wali ke kai hisson jitna. |
| `s3.rem.1.then.simpler` | Teen-teen toh dono team ne banaye; ab 4 hisson wali sadak ka ek hissa aur 12 hisson wali sadak ka ek hissa saath rakh kar dekho. | Teen-teen dono ne banaye; ab 4 wali sadak ka ek hissa 12 wali ke ek hisse se milao. |
| `s3.rem.1.sayAlt` | Do ek jaisi bottle hain. Ek ka paani 3 glass mein baanto, doosri ka 6 mein. Toh 6 mein se har glass ko, 3 mein se har glass ka aadha paani milta hai. | Socho, do ek jaisi roti, ek 3 doston mein bati, doosri 6 mein: 6 walon mein har ek ko aadha hi milta hai. |
| `s3.rem.2.say` | Do ek jaise dibbe, 3 aur 8 khaanon ke, ek-ek khaana khaali. 3 wale ka khaana bada, toh 8 wala bharne ke zyada paas. | 3 aur 8 khaanon ke dibbe, ek-ek khaana khaali: 8 wale ka chhota, woh bharne ke paas. |
| `s3.rem.2.then.prompt` | Do ek jaise glass socho: ek 5 mein 4 hisson tak bharo, doosra 6 mein 5 tak. Kise poora karne mein kam juice lagega? | Ek glass 5 hisson mein 4 tak bhara, doosra 6 mein 5 tak: kise bharne mein kam juice? |
| `s3.rem.2.then.reask` | Do ek jaise glass ko 4/5 aur 5/6 tak bharo, toh kis glass ko poora karne mein kam juice lagega? | 4/5 aur 5/6 tak bhare do ek jaise glass mein, kise poora karne mein kam juice lagega? |
| `s3.rem.2.then.why` | 5/6 wale glass ka khaali hissa 1/6 hai, 4/5 wale ka 1/5; 1/6 chhota, isliye 5/6 wale mein kam juice | 5/6 mein khaali 1/6, 4/5 mein 1/5; toh 5/6 ko kam |
| `s3.rem.2.then.whyShort` | 5/6 ka khaali hissa bas 1/6, jo chhota hai | 5/6 mein khaali bas 1/6 |
| `s3.rem.2.then.whyAlt` | Ek-ek hissa khaali dekh kar barabar lagta hai, par 5 mein bate glass ka ek hissa aur 6 mein bate glass ka ek hissa ek jitne nahi hote. | Ek-ek hissa khaali hai, par 5 wale glass ka hissa 6 wale se bada; dekho kiska khaali hissa chhota. |
| `s3.rem.2.sayAlt` | Do ek jaisi bhari tanki socho: ek se ek bada lota paani nikala, doosri se ek chhota lota; chhote lote wali tanki mein zyada paani bacha. | Do bhari tanki socho: ek se bada lota paani nikala, doosri se chhota lota; chhote lote wali mein zyada bacha. |

(`s2.e4.mustSay`: the list went from ["same size ke hisse", "alag size ke hisse"] to ["alag size ke hisse"]; the table shows it by index.)
