// d40 G1 to G3 (to-brain 056 G): driven lessons in the gate. A topic may carry drive files, evals/hybrid-side-by-side/drives/<topicId>/*.json,
// each a list of driven lessons in the format `--drive` reads ([{ name, topicId, seek, skip, then, tail }], the harness's driver()). The dry
// matrix walks them after the four children (after every child's walk of the run, so no child's walk can depend on one) and writes each
// beside the children's walks as `drive--<topicId>--<file>--<name>.json`, carrying `driven: { file, name, … }`; check-run.mjs checks them
// with every gated predicate in a section of their own, and reads KNOWN-RED.json (G2). The counts baseline holds the children only (G3).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("../../", import.meta.url).pathname;
export const DRIVES_DIR = join(ROOT, "evals/hybrid-side-by-side/drives");
export const KNOWN_RED = join(DRIVES_DIR, "KNOWN-RED.json");
/** Every driven lesson's output name starts so; no child's walk does (a child's is `<persona>-…`, the four personas). */
export const DRIVEN_PREFIX = "drive--";
/** The seeks the harness's driver() walks to (hybrid-side-by-side.mjs): a card, an asked step, the wrap's closing question. */
export const DRIVE_SEEKS = Object.freeze(["card", "step", "wrap"]);
const PART = /^[A-Za-z0-9_.]+(?:-[A-Za-z0-9_.]+)*$/;

/** The output name of a driven lesson walked by the matrix. */
export const drivenName = (topicId, file, name) => `${DRIVEN_PREFIX}${topicId}--${file}--${name}`;
/** The key a driven lesson is known by (KNOWN-RED, reports): `<file>/<name>` (two files of one topic may hold one name: c5-ch02-t03 e3four). */
export const drivenKey = (driven) => `${driven.file}/${driven.name}`;

/** The driven lessons of the topics, in topic order then file order then list order: [{ topicId, file, rel, d }]. Throws on a malformed file
 *  (a drive for another topic, a name the output name could not hold unambiguously, two lessons of one name in one file). */
export function drivesFor(topics, dir = DRIVES_DIR) {
  const out = [];
  for (const topicId of topics) {
    const td = join(dir, topicId);
    if (!existsSync(td)) continue;
    for (const f of readdirSync(td).filter((x) => x.endsWith(".json")).sort()) {
      const file = f.replace(/\.json$/, ""), rel = relative(ROOT, join(td, f));
      const list = JSON.parse(readFileSync(join(td, f), "utf8"));
      if (!Array.isArray(list)) throw new Error(`${rel}: a drive file is a list of driven lessons`);
      const seen = new Set();
      for (const d of list) {
        if (d?.topicId !== topicId) throw new Error(`${rel}: ${d?.name}: topicId ${d?.topicId} is not the folder's ${topicId}`);
        if (!PART.test(String(d.name ?? "")) || !PART.test(file) || /--/.test(`${file}|${d.name}`)) throw new Error(`${rel}: ${d?.name}: a file or lesson name must be letters, digits, '_', '.' and single '-'`);
        if (seen.has(d.name)) throw new Error(`${rel}: two driven lessons named ${d.name}`);
        // (d40 RULING R12 B4: the seeks driver() takes — "wrap" too, the wrap's closing question — so goodbye drives join the gate)
        if (!DRIVE_SEEKS.includes(d.seek) || !Array.isArray(d.then)) throw new Error(`${rel}: ${d.name}: seek ${DRIVE_SEEKS.map((x) => `"${x}"`).join("|")} and a then list`);
        seen.add(d.name);
        out.push({ topicId, file, rel, d });
      }
    }
  }
  return out;
}

const norm = (t) => String(t ?? "").toLowerCase().replace(/[^\p{L}\p{N}/]+/gu, " ").trim();

/** KNOWN-RED.json: { entries: [{ topic, lesson: "<file>/<name>", predicate, row: "<the row's first words>", item }] }. */
export function readKnownRed(path = KNOWN_RED) {
  if (!path || !existsSync(path)) return [];
  const j = JSON.parse(readFileSync(path, "utf8"));
  const entries = Array.isArray(j) ? j : j.entries ?? [];
  for (const e of entries) for (const k of ["topic", "lesson", "predicate", "row", "item"]) if (!String(e?.[k] ?? "").trim()) throw new Error(`${path}: an entry without ${k}: ${JSON.stringify(e)}`);
  return entries;
}

/** Whether a known-red entry names a flag: its topic, driven lesson and predicate, and the flagged row starts with the entry's words. */
export const knownRedMatches = (e, flag) => flag.driven && e.topic === flag.topicId && e.lesson === flag.drivenKey && e.predicate === flag.predicate && norm(flag.text).startsWith(norm(e.row));

/** Splits the driven flags by the list. → { known: [flag & { item }], stale: [entry], notWalked: [entry] }. An entry whose driven lesson was
 *  walked in this run and names no flag is stale; one whose lesson the run did not walk is not judged here (a one-topic run). */
export function sortKnownRed(flags, entries, walked, only = null) {
  const known = [], stale = [], notWalked = [];
  for (const f of flags) { const e = entries.find((x) => knownRedMatches(x, f)); if (e) known.push({ ...f, item: e.item }); }
  for (const e of entries) {
    if (only && e.predicate !== only) continue;
    if (!walked.has(`${e.topic}|${e.lesson}`)) notWalked.push(e);
    else if (!flags.some((f) => knownRedMatches(e, f))) stale.push(e);
  }
  return { known, stale, notWalked };
}
