// d40 RULING R12 B5 (review B5): every repo drive walked by the dry matrix and checked by check-run against the repo's KNOWN-RED — the gate's
// driven half alone, without the four children's walks (the matrix's own --skip leaves them out by name). A topic's drives are read from
// evals/hybrid-side-by-side/drives/<topicId>/ (drives.mjs); a topic with no pilot script walks its staged one (--staged), as dry.sh does.
//
//   node evals/hybrid-side-by-side/run-drives.mjs [--out <dir>] [--keep]     exit 0: every gated flag on a driven lesson is known red, none stale
//
// No model, no network, no database. The dry walk rewrites server/safety/known-words.js and docs/design/round7/brain/COMPILE-HOLES.md; they
// are restored from git afterwards, as every dry run's caller does.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DRIVES_DIR, KNOWN_RED } from "./drives.mjs";
import { checkRunReport } from "./check-run.mjs";

const ROOT = new URL("../../", import.meta.url).pathname;
/** The topics that carry drive files. */
export const driveTopics = (dir = DRIVES_DIR) => readdirSync(dir, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name).sort();
/** The four children's output names of a topic in a `--topics` matrix run (hybrid-side-by-side.mjs's naming), for --skip. */
const childrenOf = (topicId) => ["steady", "offtopic", "stuck", "steering"].map((s) => `${s}-${topicId.replace(/-maths-/, "-")}`);

/** Walks every repo drive into `out` and checks it. → { report, ms } (report: check-run's checkRunReport). */
export function runDrives({ out, knownRed = KNOWN_RED, topics = driveTopics() } = {}) {
  const t0 = Date.now();
  const env = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" };
  delete env.NODE_TEST_CONTEXT;
  try {
    execFileSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--matrix", "--director-only", "--reactive", "--dry", "--staged", "--topics", topics.join(","),
      "--skip", topics.flatMap(childrenOf).join(","), "--out", out], { cwd: ROOT, env, stdio: ["ignore", "ignore", "pipe"], maxBuffer: 256 * 1024 * 1024 });
  } finally {
    try { execFileSync("git", ["checkout", "--", "server/safety/known-words.js", "docs/design/round7/brain/COMPILE-HOLES.md"], { cwd: ROOT, stdio: "ignore" }); } catch { /* not a checkout */ }
  }
  return { report: checkRunReport(out, { knownRed }), ms: Date.now() - t0 };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const i = process.argv.indexOf("--out");
  const out = i > 0 ? process.argv[i + 1] : mkdtempSync(join(tmpdir(), "taxila-drives-"));
  const { report: R, ms } = runDrives({ out });
  const open = R.driven.filter((x) => !x.pending && !x.knownRed);
  for (const x of open) console.log(`${x.lesson} ${x.row} ${x.predicate}: ${x.why ?? ""}`);
  for (const e of R.stale) console.log(`STALE ${JSON.stringify(e)}`);
  for (const b of R.bad ?? []) console.log(`BAD NAME ${JSON.stringify(b)}`);
  console.log(`driven lessons ${R.drivenLessons}: ${open.length} gated flags not known red, ${R.stale.length} stale, ${R.driven.filter((x) => x.knownRed).length} known red; ${Math.round(ms / 1000)} s`);
  if (!process.argv.includes("--keep") && i < 0) rmSync(out, { recursive: true, force: true });
  process.exit(R.fails ? 1 : 0);
}
