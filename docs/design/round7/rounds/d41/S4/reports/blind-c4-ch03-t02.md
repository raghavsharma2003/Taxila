# Blind solve: c4-maths-ch03-t02 (round d41 S4), after the last card change (b40fb662b)

Packet from `check.mjs c4-maths-ch03-t02 --blind q.json --keys k.json` (23 questions, 3 worked examples), plus a
supplement the packet leaves out (the teach-back and the three asked worked steps: 4 questions, built by the session from
the script with keys stripped). Two separate solver agents, each reading only its packet; keys compared by the session.

| packet | n | agreed | flagged | rewritten |
|---|---|---|---|---|
| check.mjs packet | 23 | 23 | 2 (s3 c2, s3 c3: "{friend}" placeholder unfilled in the packet; the walk fills it; maths clear) | 0 |
| supplement | 4 | 4 (teach-back 45; steps 8, aadha ("half" accepted), 9) | 0 | 0 |
| worked examples | 3 | 3 ok (s1 6, 14, 22, 30 → 38; s2 halving → 6; s3 Tuesdays → 30) | 0 | 0 |

No key changed; no accept form added. Left (C, fourth reader): the own step's accept lacks "adtis/artis" (speech
recognition gives digits).
