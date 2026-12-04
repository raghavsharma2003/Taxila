#!/usr/bin/env node
// dc-r8-director20 G3 (main: fault 5 was live on three director20 rows while its dry predicate read 0): the dry predicates run over
// the rows of ANY run directory — a live run too — before judges read it. Exit 1 on any flag of a gated predicate.
//
//   node evals/hybrid-side-by-side/check-run.mjs <run dir> [--json] [--predicate <name>] [--known-red <file>]
//
// A lesson's script is the run's own snapshot (<run dir>/scripts/<topicId>.json) when there is one, else data/lesson-scripts.
//
// d40 G1, G2 (to-brain 056 G): the driven lessons of a run (written by the dry matrix as drive--<topicId>--<file>--<name>.json, carrying
// `driven`) are checked with every gated predicate and reported in their own section after the children's; a gated flag on one fails the
// run as on a child's walk, and so does a driven lesson that threw. Except: a flag that an entry of drives/KNOWN-RED.json names (topic,
// driven lesson "<file>/<name>", predicate, the row's first words) is printed as "known red" and does not fail the run; and an entry whose
// driven lesson was walked in this run and that names no flag FAILS the run (the list cannot go stale). A file whose name and `driven`
// disagree fails the run: a child's walk is never read as a driven one, nor the reverse.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { lessonFlags, PREDICATES, PENDING } from "./dry-predicates.mjs";
import { DRIVEN_PREFIX, KNOWN_RED, drivenKey, readKnownRed, sortKnownRed } from "./drives.mjs";

const ROOT = new URL("../../", import.meta.url).pathname;
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
/** The pseudo-predicate of a driven lesson that threw in the dry harness (its own gate, e.g. "a request's turn with no help"). */
export const THREW = "walkThrew";

/** The lessons of a run directory: [{ lesson, j, driven }], children's and driven; a name that disagrees with its `driven` is in `bad`. */
function lessonsOf(dir) {
  const out = [], bad = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json") && x !== "meter.json").sort()) {
    const j = JSON.parse(readFileSync(join(dir, f), "utf8"));
    if (!Array.isArray(j.director) || !j.topicId) continue;
    const lesson = f.replace(/\.json$/, ""), byName = lesson.startsWith(DRIVEN_PREFIX), byRec = !!j.driven;
    if (byName && !byRec) bad.push(`${lesson}: named as a driven lesson, with no driven record`);
    if (byRec && !byName && j.driven.from) bad.push(`${lesson}: a matrix's driven lesson not named ${DRIVEN_PREFIX}…`);
    out.push({ lesson, j, driven: byRec });
  }
  return { lessons: out, bad };
}

const scriptOf = (dir, topicId) => {
  const snap = join(dir, "scripts", `${topicId}.json`);
  const path = existsSync(snap) ? snap : join(ROOT, "data/lesson-scripts", `${topicId}.json`);
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
};

/** Every flag of every lesson in a run directory: [{ lesson, row, predicate, why, text, pending, driven, topicId, drivenKey? }]. */
export function checkRun(dir) {
  const out = [];
  for (const { lesson, j, driven } of lessonsOf(dir).lessons) {
    const tag = { driven, topicId: j.topicId, ...(driven ? { drivenKey: drivenKey(j.driven) } : {}) };
    for (const x of lessonFlags({ rows: j.director, script: scriptOf(dir, j.topicId) })) out.push({ lesson, ...x, pending: PENDING.has(x.predicate), ...tag });
    if (driven && j.driven.threw) out.push({ lesson, row: j.director.length, predicate: THREW, why: j.driven.threw, text: j.driven.threw.slice(0, 140), pending: false, ...tag });
  }
  return out;
}

/** The gate's reading of a run: the children's flags, the driven lessons' flags (known red split off), stale entries, bad names, and
 *  whether the run fails. */
export function checkRunReport(dir, { knownRed = KNOWN_RED, only = null } = {}) {
  const { lessons, bad } = lessonsOf(dir);
  const flags = checkRun(dir).filter((x) => !only || x.predicate === only);
  const child = flags.filter((x) => !x.driven), drivenFlags = flags.filter((x) => x.driven);
  const walked = new Set(lessons.filter((l) => l.driven).map((l) => `${l.j.topicId}|${drivenKey(l.j.driven)}`));
  const { known, stale, notWalked } = sortKnownRed(drivenFlags.filter((x) => !x.pending), readKnownRed(knownRed), walked, only);
  const knownSet = new Set(known.map((x) => `${x.lesson}|${x.row}|${x.predicate}`));
  const driven = drivenFlags.map((x) => ({ ...x, knownRed: knownSet.has(`${x.lesson}|${x.row}|${x.predicate}`) ? known.find((k) => k.lesson === x.lesson && k.row === x.row && k.predicate === x.predicate).item : null }));
  const fails = child.some((x) => !x.pending) || driven.some((x) => !x.pending && !x.knownRed) || stale.length > 0 || bad.length > 0;
  return { children: child, driven, drivenLessons: walked.size, stale, notWalked, bad, fails };
}

const countsOf = (flags) => Object.fromEntries([...Object.keys(PREDICATES), THREW].map((k) => [k, flags.filter((x) => x.predicate === k).length]));

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = process.argv[2];
  if (!dir || dir.startsWith("--")) { console.error("usage: check-run.mjs <run dir> [--json] [--predicate <name>] [--known-red <file>]"); process.exit(2); }
  const only = arg("predicate");
  const R = checkRunReport(dir, { knownRed: arg("known-red") ?? KNOWN_RED, only });
  // (the children's counts line stays the first line, as before; THREW is a driven lesson's alone)
  const { [THREW]: _t, ...childCounts } = countsOf(R.children);
  if (process.argv.includes("--json")) console.log(JSON.stringify({ counts: childCounts, flags: R.children, driven: { lessons: R.drivenLessons, counts: countsOf(R.driven.filter((x) => !x.knownRed)), flags: R.driven, stale: R.stale, notWalked: R.notWalked }, bad: R.bad }, null, 1));
  else {
    console.log(JSON.stringify(childCounts));
    for (const x of R.children) console.log(`${x.pending ? "(pending) " : ""}${x.lesson} ${x.row} ${x.predicate}: ${x.why} | ${x.text}`);
    if (R.drivenLessons || R.stale.length || R.notWalked.length) {
      console.log(`\n== driven lessons (${R.drivenLessons} walked): gated flags not known red, by predicate`);
      console.log(JSON.stringify(countsOf(R.driven.filter((x) => !x.knownRed && !x.pending))));
      for (const x of R.driven) console.log(`${x.pending ? "(pending) " : x.knownRed ? `(known red: ${x.knownRed}) ` : ""}${x.lesson} ${x.row} ${x.predicate}: ${x.why} | ${x.text}`);
      for (const e of R.stale) console.log(`STALE known red (fires no more: take it off drives/KNOWN-RED.json): ${e.topic} ${e.lesson} ${e.predicate} "${e.row}" (${e.item})`);
      if (R.notWalked.length) console.log(`(${R.notWalked.length} known-red entries name driven lessons this run did not walk: not judged here)`);
    }
    for (const b of R.bad) console.log(`BAD NAME: ${b}`);
  }
  process.exit(R.fails ? 1 : 0);
}
