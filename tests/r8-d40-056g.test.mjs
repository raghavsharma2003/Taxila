// d40 G1 to G3 (to-brain 056 G): driven lessons in the gate. A tiny matrix run (one topic, the four children) with one drive file under a
// drives folder of the test's own (--drives-dir): the driven lesson is walked after the children, written beside them as
// drive--<topicId>--<file>--<name>.json with its `driven` record, and checked by check-run in its own section; a gated flag on a driven lesson
// fails check-run, a KNOWN-RED entry naming it lets the run pass, an entry that names no flag (stale) fails it; a name that disagrees with
// its record fails it; and the counts of the run with the drive equal the counts of the run without (the baseline holds the children only).
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkRun, checkRunReport, THREW } from "../evals/hybrid-side-by-side/check-run.mjs";
import { countsOf } from "../evals/hybrid-side-by-side/counts.mjs";
import { drivenName, drivesFor, DRIVES_DIR } from "../evals/hybrid-side-by-side/drives.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const TOPIC = "c4-maths-ch05-t01";
const DRIVE = { name: "tiny", topicId: TOPIC, seek: "card", skip: 0, tail: 2, then: ["pata nahi", "@key"] };
const NAME = drivenName(TOPIC, "g-test", "tiny");
const tmp = mkdtempSync(join(tmpdir(), "taxila-056g-"));
const W = join(tmp, "with"), WO = join(tmp, "without"), DD = join(tmp, "drives");
mkdirSync(join(DD, TOPIC), { recursive: true });
writeFileSync(join(DD, TOPIC, "g-test.json"), JSON.stringify([DRIVE]));

let ran = false;
function run() {
  if (ran) return;
  const env = { ...process.env, DATABASE_URL: "", DATABASE_URL_DIRECT: "", TAXILA_DB: "", TAXILA_R7_SCRIPT: "on" };
  delete env.NODE_TEST_CONTEXT;
  const base = [join(ROOT, "evals/hybrid-side-by-side.mjs"), "--matrix", "--director-only", "--reactive", "--topics", TOPIC, "--dry"];
  const o = { cwd: ROOT, env, stdio: ["ignore", "ignore", "pipe"], timeout: 170_000, maxBuffer: 64 * 1024 * 1024 };
  execFileSync(process.execPath, [...base, "--drives-dir", DD, "--out", W], o);
  execFileSync(process.execPath, [...base, "--no-drives", "--out", WO], o);
  ran = true;
}
const lessons = (d) => readdirSync(d).filter((f) => f.endsWith(".json") && f !== "meter.json").sort();
const kr = (entries) => { const p = join(tmp, `kr-${Math.random().toString(36).slice(2)}.json`); writeFileSync(p, JSON.stringify({ entries })); return p; };
/** A copy of the run with the driven lesson's one teacher row given a doubled sentence (doubledSentence, a gated predicate). */
function faulted() {
  const d = join(tmp, `f-${Math.random().toString(36).slice(2)}`);
  cpSync(W, d, { recursive: true });
  const p = join(d, `${NAME}.json`), j = JSON.parse(readFileSync(p, "utf8"));
  const i = j.director.findIndex((r, k) => k > 2 && r.who === "teacher");
  j.director[i].text = `Ek do teen chaar paanch. Ek do teen chaar paanch. ${j.director[i].text}`;
  writeFileSync(p, JSON.stringify(j));
  return { d, row: i };
}
/** The gated flags the walk itself puts on the driven lesson today (none, once its faults are cured), as KNOWN-RED entries. */
const todays = (d) => checkRun(d).filter((x) => x.driven && !x.pending).map((x) => ({ topic: x.topicId, lesson: x.drivenKey, predicate: x.predicate, row: x.text.split(" ").slice(0, 6).join(" "), item: "today" }));

test.after(() => rmSync(tmp, { recursive: true, force: true }));

test("G1: the drive is walked after the four children, written beside them under its own name, and checked in its own section", { timeout: 360_000 }, () => {
  run();
  assert.deepEqual(lessons(W), [`${NAME}.json`, ...lessons(WO)].sort());
  assert.equal(lessons(WO).length, 4);
  assert.ok(lessons(WO).every((f) => !f.startsWith("drive--")));
  const j = JSON.parse(readFileSync(join(W, `${NAME}.json`), "utf8"));
  assert.equal(j.driven.file, "g-test");
  assert.equal(j.driven.name, "tiny");
  // (its lines were said at the card it sought)
  assert.ok(j.driven.reachedRow > 0 && /^script:/.test(j.driven.reachedItem), JSON.stringify(j.driven));
  assert.equal(j.driven.said, DRIVE.then.length);
  assert.equal(j.director[j.driven.reachedRow].text, "pata nahi");
  // (no child's walk carries a driven record)
  for (const f of lessons(WO)) assert.equal(JSON.parse(readFileSync(join(WO, f), "utf8")).driven, undefined);
  const R = checkRunReport(W, { knownRed: kr(todays(W)) });
  assert.equal(R.drivenLessons, 1);
  assert.ok(R.children.every((x) => !x.driven) && R.driven.every((x) => x.lesson === NAME));
  assert.equal(R.fails, false, JSON.stringify(R.driven.filter((x) => !x.pending && !x.knownRed)));
});

test("G2: a gated flag on a driven lesson fails check-run; a KNOWN-RED entry lets it pass; a stale entry fails", { timeout: 360_000 }, () => {
  run();
  const { d } = faulted();
  // (the flags the walk puts on the lesson today, and any other the doubled sentence trips, are listed: doubledSentence alone is not)
  const base = todays(d).filter((e) => e.predicate !== "doubledSentence");
  const R = checkRunReport(d, { knownRed: kr(base) });
  assert.ok(R.driven.some((x) => x.predicate === "doubledSentence" && !x.knownRed));
  assert.equal(R.fails, true);
  const entry = { topic: TOPIC, lesson: "g-test/tiny", predicate: "doubledSentence", row: "Ek do teen chaar", item: "056 G2 test" };
  const ok = checkRunReport(d, { knownRed: kr([...base, entry]) });
  assert.equal(ok.fails, false);
  assert.ok(ok.driven.some((x) => x.predicate === "doubledSentence" && x.knownRed === "056 G2 test"));
  // (the entry names a flag no more: on the run as walked, with no doubled sentence, it is stale and fails)
  const st = checkRunReport(W, { knownRed: kr([...todays(W), entry]) });
  assert.equal(st.fails, true);
  assert.deepEqual(st.stale, [entry]);
  // (an entry whose words are not the flagged row's is no match)
  assert.equal(checkRunReport(d, { knownRed: kr([...base, { ...entry, row: "Chalo kuch aur" }]) }).fails, true);
  // (an entry for a driven lesson this run did not walk is not judged here)
  const nw = checkRunReport(W, { knownRed: kr([...todays(W), { ...entry, lesson: "other/none" }]) });
  assert.equal(nw.fails, false);
  assert.equal(nw.notWalked.length, 1);
  // (the command itself: exit 1, then 0 with the entry, printed as known red after the children's section)
  const cli = (dir, k) => spawnSync(process.execPath, [join(ROOT, "evals/hybrid-side-by-side/check-run.mjs"), dir, "--known-red", k], { encoding: "utf8" });
  assert.equal(cli(d, kr(base)).status, 1);
  const c = cli(d, kr([...base, entry]));
  assert.equal(c.status, 0);
  assert.match(c.stdout, /== driven lessons \(1 walked\)[\s\S]*\(known red: 056 G2 test\) drive--c4-maths-ch05-t01--g-test--tiny \d+ doubledSentence/);
  assert.equal(cli(W, kr([...todays(W), entry])).status, 1);
});

test("G2: a driven lesson that threw fails; a name that disagrees with its record fails", { timeout: 360_000 }, () => {
  run();
  const d = join(tmp, "threw");
  cpSync(W, d, { recursive: true });
  const p = join(d, `${NAME}.json`), j = JSON.parse(readFileSync(p, "utf8"));
  writeFileSync(p, JSON.stringify({ ...j, driven: { ...j.driven, threw: "Error: a request's turn with no help" } }));
  const R = checkRunReport(d, { knownRed: kr(todays(W)) });
  assert.ok(R.driven.some((x) => x.predicate === THREW) && R.fails);
  const b = join(tmp, "badname");
  cpSync(W, b, { recursive: true });
  renameSync(join(b, `steady-${TOPIC.replace("-maths-", "-")}.json`), join(b, `drive--steady-${TOPIC}.json`));
  const B = checkRunReport(b, { knownRed: kr(todays(W)) });
  assert.equal(B.bad.length, 1);
  assert.equal(B.fails, true);
});

test("G3: the counts of a run with drives equal those without; the children's walks are the same rows", { timeout: 360_000 }, () => {
  run();
  assert.deepEqual(countsOf(W), countsOf(WO));
  assert.deepEqual(Object.keys(countsOf(W)[TOPIC]).sort(), ["offtopic", "steady", "steering", "stuck"]);
  for (const f of lessons(WO)) assert.deepEqual(JSON.parse(readFileSync(join(W, f), "utf8")).director.map((r) => [r.who, r.text]), JSON.parse(readFileSync(join(WO, f), "utf8")).director.map((r) => [r.who, r.text]), f);
});

// (re-pinned by d40 builder R, RULING R12 B4: the reviewer's goodbye and closing-question drives joined the folder as `*-review.json` files —
// the pin still holds the 46 lessons of round d39, all there, each in its folder; the review's 16 are counted beside them)
// (re-pinned by d40 builder R2, RULINGS R13 to R18: the second review's drives joined as `*-review2.json` files, as its order names them —
// the pin still holds d39's 46 and the first review's 16, each counted by its own files; every lesson unique)
test("G1: the repo's drives folder holds the 46 lessons of round d39, one folder per topic, each for its folder's topic", () => {
  const all = drivesFor(readdirSync(DRIVES_DIR, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name).sort());
  const d39 = all.filter((x) => !/-review2?$/.test(x.file));
  assert.equal(d39.length, 46);
  assert.equal(new Set(d39.map((x) => `${x.topicId}|${x.file}|${x.d.name}`)).size, 46);
  assert.equal(all.filter((x) => x.file.endsWith("-review")).length, 16);
  assert.equal(new Set(all.map((x) => `${x.topicId}|${x.file}|${x.d.name}`)).size, all.length);
});
