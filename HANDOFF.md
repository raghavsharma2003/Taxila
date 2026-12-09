# Taxila: handoff to the next Claude Code session (2026-10-27)

> **State on 2026-11-09 (added by the docs audit; read this first).** This file is the snapshot written on 2026-10-27.
> The owner's directives in §0 and the practical notes in §4 and §5 still hold. The state described in §1 to §3 and §6
> has moved on:
> - Work is in **round 7** on the integration branch **`int/r6`**, not on `handoff/2026-10-27`. Sessions and branches:
>   `docs/design/round7/SESSIONS.md`. Who owns which path: `docs/design/round7/OWNERSHIP.md`.
> - What is built, what the owner must decide and what the latest lesson run found: `docs/design/round7/OWNER.md`.
>   The plan: `docs/design/round7/PIPELINE.md`. Lesson-quality write-ups: `docs/design/round7/judgements/`.
> - Production is still 14.4.2. 14.4.3 was never deployed by itself; its code is part of `int/r6`.
> - The Founders Hub automation in §6 is no longer a proposal: it has been live since 2026-11-06 (`docs/design/round7/M3.md`).
> - The whole-project audit of 2026-11-09 is in `docs/design/round7/audit/`.

This branch (`handoff/2026-10-27`) is the whole project as of 2026-10-27. Read this file first, then `CLAUDE.md`, then
`context/` (start with `context/rejected.md`). Nothing here repeats what `context/` already records in detail; this file
says where everything is, what state it is in, and how the owner wants work done from now on.

---

## 0. The owner's directives as of 2026-10-27 (these override anything older)

1. **Build the product first. Testing, safety and compliance come later.** The architecture, stack, product, UI/UX and
   backend are not final, so investing in safety batteries, compliance and large test runs now is wasted effort. The
   order is:
   1. Build the full product with every requirement and feature.
   2. Test it ourselves and keep iterating on internal feedback until it is a real, fully working product.
   3. Only when we are about to put it in front of real users do the security / safety / compliance pass.

   Existing safety code stays where it is (do not rip it out), but do not spend effort extending or measuring it.
   Unit tests and the build gates (`tsc`, `vite build`, the test suites; exact commands in §5) still run on code changes. Large sim-lab and QA
   batteries are not the default.
2. **Azure usage: sensible, not a hard rule.** Keep Azure usage from being unnecessarily high. If something needs high
   usage (big batteries, bulk generation, many model calls), ask the owner first. This is guidance, not a ban: the
   product build comes first.
3. **Judges and evaluation use Claude, not Foundry models.** Anything that was judged by Kimi / GPT / Grok on Azure
   (the sim lab's two judges, rubric scoring, blind judges) should be done by the Claude Code session itself, from
   its own usage, instead of paying Azure tokens.
4. Still in force from before: Azure for the product's own compute and AI (Container Apps, Foundry models "sold Direct
   from Azure", Storage, ACR); Neon Postgres allowed; never commit secrets; the main loop decides autonomously within
   these directives and logs to `context/`.

The cost incident behind (2) and (3) is in §6.

---

## 1. Where things are (as of 2026-10-27; see the note at the top)

| What | Where |
|---|---|
| Code, context, research, evals | GitHub `raghavsharma2003/Taxila`, this branch |
| Live production | Azure Container Apps `taxila-web` (eastus2), revision `taxila-web--s8354c98-epr6` = **release 63 (commit 8354c98, int/r6 integration 97)**, live since 2026-11-25 23:36 UTC, with `taxila-worker` (`taxila-worker--w8354c98-gty1`) and its canary and nightly jobs on the same commit. Six lessons are live on round d37's walk, judged by director37 before the release (nine of nine topics pass every gate line); c4-maths-ch05-t01 carries its rewritten script with one wording returned to its director35 text. Staged: c6-maths-ch07-t03 (three passing runs; held by director36 ruling 6), c4-maths-ch06-t01 (two of two; held by director37 ruling 4), c4-maths-ch01-t02 (one of two). Rollback: `node scripts/release.mjs 96007c2 --rollback` (release 62). Never roll back to release 60 (5149c5b: a picture request answered with the board already up; an own step pointing at a tester not drawn) or release 58 (87d7380: stores the goodbye reply as a wrong answer). **Not live yet, on `int/r6` (integration 98):** round d38's walk (order `docs/patches/to-brain/055-director37-the-cap.md`, "As built"): the cap rebuilt, and a fault fixed that IS in release 63 and every release since about 2026-11-18: after help at an asked worked step the child's answer is not read (a right answer is asked again). Judged on a two-topic pair run on 2026-11-26 (keep both); it ships as release 64 after the script round (`docs/patches/to-learning/026-director37-script-rows.md`, sections 1 and 1a first) and the full run director38. **Also on `int/r6` since 2026-12-09 (20f35272d; CI green; leak check clean, rerun alone after a first run under load failed only two timing tests):** the script round d39 (order 026 "As built"; nine scripts through a loop of cold read, fixer, second and third read; c6-maths-ch06-t01 rewritten whole for register: no turn over 45 words on the offline walk; c4-maths-ch06-t01 and c6-maths-ch07-t03 read as ready to go live, still staged). NOT judged: **the project's keys are not on the build machine since its rebuild (between 2026-11-26 and 2026-12-04) and the cloud environment "Taxila" holds no variables; the owner must enter them in that environment's settings (section 4 of this file), then `node scripts/handoff/write-env-local.mjs`.** First things when the keys are back: a pair run on c6-maths-ch06-t01 against the d38 pair (`dc-r8-d39-lesson-rewritten-for-register` says what keeps, corrects or reverses the rewrite), then director38. Next walk order: `docs/patches/to-brain/056-d39-closing-question-goodbye-driven-lessons.md`. Database: every migration through 050 (applied 2026-11-10 through the Neon connector for release 16; backup branch `pre-release-e807f07`); releases 17 to 61 needed none. |
| Next release in progress | **14.4.3** = this branch's code (`d770a1f6` + handoff docs). Gate not yet passed on it; not deployed. |
| Production DB | Neon (us-east-1), `DATABASE_URL`. Test branch: `TEST_DATABASE_URL` / `CONDUCTOR_TEST_DATABASE_URL`. |
| Secrets | **Not in git.** See §4 and `docs/handoff/ENV-KEYS.md`. |
| This session's chat transcript | `docs/handoff/transcripts/main-session.jsonl.gz.part-*`: join with `cat main-session.jsonl.gz.part-* > main-session.jsonl.gz` (keys redacted). |
| This session's notes, scripts, logs | `docs/handoff/scratchpad-main-top.tar.gz` (top-level scratchpad text files, keys redacted) |
| Everything else (all sub-agent transcripts, 1.8 GB; full scratchpad incl. datasets, audio, screenshots, 5.6 GB) | Azure Storage account `$AZURE_STORAGE_ACCOUNT`, container **`handoff-2026-10-27`**, blobs `main-session-transcripts-all.tar.gz` and `main-session-scratchpad-full.tar.gz` (text files redacted). See `docs/handoff/STORAGE.md`. |
| Parallel streams' handoff notes | `docs/handoff/<stream>.md` on each stream's branch (see §3); merge them in when they land |

---

## 2. Product state (what existed on 2026-10-27; for today see `docs/design/round7/OWNER.md`)

Taxila is an AI tutor for Indian classes 1–9 (CBSE/NCERT, RBSE): a Hindi-English voice teacher driven by a server-side
**Director** (`server/director/`), a reply brain (`server/brain/`), one compiler for every lane (`server/compiler/`),
a learner model and covert comprehension engine (`server/comprehension/`), the **Forge** content factory and
**Studio**/whiteboard (`server/forge/`, `server/studio/`), the **Conductor** (day plan, parent reports), a React 19
client (`src/`) with the Kaksha "Volt" look, a 2D/3D teacher face (`src/avatar`, `src/face-puppet`), a parent corner,
and lanes: text, cascade (text reply + TTS) and realtime voice / duplex (`src/duplex`). Teaching kits for all
subjects of classes 1–9 are in `data/kits/`.

Release history and what each shipped: `context/measurements.md` (`ms-r*-live` entries) and git tags/branches
`int/r4-rel*`, `int/r5-rel*`. The last three:
- **14.4.1** end-record fixes (learner as subject, safeguarded records from facts only).
- **14.4.2 (live)** small-sadness and "safe, can I tell family" are care, not the helpline script; Bishnoi-style
  sacrifice idioms; claimed-mistake guard never strips safety copy.
- **14.4.3 (this branch, not deployed)**:
  - "helped" safeguard tier (no repeated numbers / "are you safe?" once help is in place), same-story restart,
    predicate episode keeps its kind (`ac84355e`);
  - end record never says "teach-back not passed" when none was asked (`28a323ec`);
  - 4A: stuck child is shown, not quizzed, and options are buttons on the text lane (`81863c94`);
  - stream 2: a late board her line has left is never shown (`589569e8`);
  - p13 SACRIFICE_FOR (`814663d0`).

  Gate (`node scripts/deploy-azure.mjs --gate --dry-run`) was started on d3ebc66f and stopped when stream 2 landed;
  re-run it on this branch's head before deploying.

Known open product work on 2026-10-27 (from `context/` "open-*" nodes and the task list; round 7 has since taken up
most of it, see `docs/design/round7/PIPELINE.md`):
- the understanding phase (`open-r1441-teaching-question-unread`);
- the kit pipeline for 4A's 293 English-only items (`docs/research/census/2026-10-21-kits-english-only-forms.json`);
- QA's ac4e8e88 findings:
  - worked example uses invented sides instead of the kit's;
  - "160 dobara check" casts doubt on a right number;
  - question-form "160?" isn't credited;
  - "Geometry button" names a label that doesn't exist;
  - drawAsked "in words" vs VISUAL_DRAWING pointing (stream 2's question);
- task-list items still open: CONVERSATION-V2 into the server, BR2b lanes, W2-H Studio in the lesson, Conductor gaps,
  the 3D teacher rig, Forge visual-QA gate, owner-1 grading truth.

Deferred by directive (do NOT work on these until the product is complete; then revisit):
- QA's P0: the parent export shows class ≤4 conversation verbatim, including a disclosure, in
  `server/routes/parent.js exportAll`. QA's suggested fix is in its message, summarised in the transcript.
- The rest of the safety backlog and compliance (DPDP etc.).

---

## 3. People / sessions (the old setup)

The main loop (this session) integrated work from parallel Claude Code cloud sessions. Each was told on 2026-10-27 to
push all unpushed work and a `docs/handoff/<name>.md` to its branch, and is idle:

| Stream | Branch | Owned |
|---|---|---|
| 4A (conversation / understanding / kits) | `claude/r4-conversation` | Director + reply brain behaviour, kits |
| 4B (duplex / voice) | `claude/r4-duplex` | realtime voice, barge-in, D5, FDB data |
| stream 2 (content / board / Studio) | `claude/r4-content` | whiteboard, Studio, Forge-in-lesson |
| stream 3 (latency) | `claude/r4-latency` | latency, overflow, regions |
| QA (break-it) | `claude/r5-qa` | real-lesson QA on TEST |
| sim lab | `claude/r5-simlab` | simulated children + judges (`evals/simlab/`); the results are on that branch only, under evals/simlab/results/ |
| others | `claude/r4-asha`, `claude/r4-games-core`, `claude/r4-khand`, `claude/r4-app-design` | teacher face/rig, games, design |
| superseded | `claude/r4-asha-rig2` | salvaged by path into `claude/r7-face` (round 7, 2026-11-04: rig2 docs, lamp2/lamp3 tooling, demo, pack-report; its 10 context nodes routed via the inbox file r7-face.json, since merged). Do not merge (dc-r7-no-branch-merges). |

Round 7 (2026-11-04) re-created the streams: see `docs/design/round7/SESSIONS.md` for the current session/branch map.

The new session can either re-create streams or work single-threaded; the owner decides.

---

## 4. Credentials

All 83 keys the project uses live in one gitignored file, `.env.local`, at the repo root. Names and what each is for:
`docs/handoff/ENV-KEYS.md`. The owner pastes the values into the new cloud environment's settings (environment
variables); then `node scripts/handoff/write-env-local.mjs` writes `.env.local` from them. Load env only with
`node --env-file=.env.local ...` (never `source` it). Production secrets also live in the Container App's secret
store (set by `scripts/deploy-azure.mjs`).

Connectors the old session had (set up again in the new account): GitHub, Neon (MCP), Vercel (MCP, the paused
`taxila` project), Claude Docs. Azure is driven with the service principal (`AZURE_SP_*`) over REST; there is no `az`
CLI in the container.

---

## 5. How to work in this repo (practical)

- Gates before any code commit, as in `CLAUDE.md`: `npx tsc -b && npx vite build && npm run test:all` (every suite in
  its own process). The deploy gate is stricter and separate: `infra/gate.mjs` runs tsc, the build, single-process
  `npm test` and the prompt-budget check, and stamps the commit. (On 2026-10-27 the commit gate was plain `npm test`.)
  The old session's side worktree was a
  sparse checkout without `public/assets/teacher/`. There, 6 asset tests and 4 tray/RCA browser tests failed. Those
  are environment failures; re-check them in a full checkout. The full integration tree passed the gate for 14.4.2.
- Deploy:
  - `git push` first (ACR builds from GitHub);
  - then `NODE_USE_ENV_PROXY=1 node --env-file=.env.local scripts/deploy-azure.mjs`;
  - it requires HEAD == origin tip of the branch and a gate stamp from
    `scripts/deploy-azure.mjs --gate --dry-run` (~30 min);
  - rollback: `--rollback`.
- One branch, one worktree (two worktrees on one branch corrupted a gate once: `rj-r1441-shared-branch-worktrees`).
- Context logging: drop entries in `context/inbox/*.json` (`{nodes, edges, md:{decisions, measurements, rejected}}`;
  kinds `decision|measurement|rejection`; edge rels `measured_by, caused_by, inherits, supersedes, blocks, part_of,
  constrains`), then `node scripts/merge-inbox.mjs` and `node scripts/context.mjs --check`.
  Since 2026-11-10 the merger refuses a file whole if an edge uses any other relation or points at a node that does not
  exist: it exits 1 and leaves the file in the inbox (before, such edges were skipped silently and 229 were lost).
- Model-only harnesses run with `DATABASE_URL=` empty (never against prod). Replay harnesses this session used:
  `relreplay.mjs`, `p08replay.mjs`, `linereplay.mjs`, `endfacts-ab.mjs` (in the scratchpad archive).
- Outbound HTTPS goes through the container's proxy; Node needs `NODE_USE_ENV_PROXY=1`.

---

## 6. Azure money (what happened, what's set up)

- Grant: Microsoft for Startups **Startup Sponsorship $5,000**, valid 2026-07-08 → 2027-04-04. Used ≈ **$2,797
  (₹2,68,400)** by 2026-10-24, ≈ $2,200 left (exact balance: microsoftazuresponsorships.com).
- **Spending limit: "LimitRemoved"**, so charges go to the payment method once the credit is gone. The owner was
  given the portal steps to turn it back on (Cost Management + Billing → subscription → "turn the spending limit back
  on"); check whether that happened.
- Budgets created 2026-10-24 (email the subscription Owner): `credit-guard-total` ₹4,80,000 from 2026-07-01
  (70/85/95% + forecast), `credit-guard-monthly` ₹30,000 (50/80/100% + forecast).
- Where the money went (October ₹2.46L):
  - ~89% was pay-per-token AI on burst days of our own testing: sim-lab batteries (≈₹300 per simulated lesson,
    ~200 lessons on 14–15 Oct), QA runs, model bake-offs, voice tests.
  - The biggest meters were the sim lab's Kimi K2.6 "thinking" judge (₹41k), the GPT models (~₹95k), neural HD TTS
    (₹24k) and gpt-4o-mini-tts (the sim lab's child voice, ₹15k).
  - Hence directive 3: judges run on Claude now.
- Fixed daily cost ≈ ₹1,500 across all projects. Taxila's share is ≈ ₹1,000:
  - `taxila-cin-pg` Postgres (Central India) ₹602/day on 2026-10-24. Since 2026-11-06 it is on the smaller B2s size and is
    kept as one of the services the Founders Hub automation counts (`docs/design/round7/M3.md`). It holds no product data: the India move decided 2026-10-04
    (`dc-*india*`) never cut over, and production is still Neon.
  - `taxila-web` ₹150, `studio-qa` ₹75, `taxila-sin-staging` ₹38, `taxila-worker` ₹38, a load balancer + IP ₹70.

  Owner: do not delete resource groups; other projects (`vp-research-rg`, `vyakti-voice`) share the subscription.
- $25k grant (Milestone 3, current Founders Hub rules): **5+ distinct Azure services, each ≥ $1 spend, ~60 continuous
  days**; automatic.
  - As of 2026-10-24 only Container Apps and PostgreSQL hold ≥ $1/day every day.
  - **Done since:** the automation went live on 2026-11-06, with 9 services held above $1 a day.
    Everything current is in `docs/design/round7/M3.md`. The plan as it stood on 2026-10-24:
    - downsize `taxila-cin-pg` to Burstable (still counts, cheaper);
    - a small capped daily job using Foundry Models + Foundry Tools (speech);
    - upgrade `taxilacr` to Premium;
    - the vp-research VM as a buffer.
  - (On 2026-10-27 this read "ask the owner before doing any of it"; it has since been applied.)

Scripts used for this analysis (read-only, Cost Management REST): `cost.mjs`, `daily.mjs`, `monthly.mjs`,
`svcdaily.mjs`, `deps.mjs`, `bill*.mjs`, `budget.mjs` in the scratchpad archive.

---

## 7. First steps for the new session

On 2026-10-27 this was `docs/handoff/STARTUP-PROMPT.md` (used once, for that handoff; do not reuse it: it checks out
the old branch). Today: read the note at the top of this file, then `CLAUDE.md`, then `docs/design/round7/OWNER.md`.
