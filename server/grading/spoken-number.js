// ONE reader for a number a child writes or says (VALUES-100 V1.1). Before this, five graders each had their own
// (placement/grade.js parseNumber, comprehension/grade/numbers.js numbersIn, director/classify.js norm, owner-truth
// patch 01 numericOf, forge/kitmath.js parseValue), and the grading-truth battery found each one wrong in its own way:
// "three hundred." read as 3, "ek sau pandrah" as 100, "minus 3" as 3, "-1250" as 1250, "point five" as 5, "three
// quarters" as 3 (evals/grading-truth, 2026-10-05). The rule here: return a value only when EVERY number word in the
// reply composes into exactly one number; anything unreadable or ambiguous is null (the grader abstains, a re-ask),
// never a different number.
//
// Reads: Latin and Devanagari digits; Indian (3,45,000) and international (345,000) grouping; decimals ("2.5", ".5",
// "two point five"); fractions ("3/4", "3 by 4", "3 upon 4", "teen bata chaar", "three fourths", "three quarters",
// "ek tihai", "teen chauthai"), mixed numbers ("1 1/2"), Hindi fraction words (aadha, dedh, dhai, sawa / saade / paune +
// a number); English number words (international and lakh / crore); Roman-Hindi 1-99 with common spellings, sau, hazaar,
// lakh, crore; Devanagari number words 1-100; a digit times a scale word ("3 lakh"); a sign word (minus, negative) or "-".
// Filler and unit words are ignored; a hedge ("12 ya 13"), two different numbers, or an unknown word INSIDE a number
// phrase is null. Pure.

const EN1 = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
  "sixteen", "seventeen", "eighteen", "nineteen"];
const EN10 = { twenty: 20, thirty: 30, forty: 40, fourty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const HI99 = ("ek do teen chaar paanch chhah saat aath nau das gyaarah baarah terah chaudah pandrah solah satrah athaarah unnees bees ikkees baais teis chaubees " +
  "pachchees chhabbees sattaees atthaees untees tees iktees battees taintees chauntees paintees chhattees saintees adtees untaalees chaalees iktaalees bayaalees " +
  "taintaalees chavaalees paintaalees chhiyaalees saintaalees adtaalees unchaas pachaas ikyaavan baavan tirpan chauvan pachpan chhappan sattaavan atthaavan unsath " +
  "saath iksath baasath tirsath chausath painsath chhiyaasath sadsath adsath unhattar sattar ikhattar bahattar tihattar chauhattar pachhattar chhihattar satattar " +
  "athattar unaasi assi ikyaasi bayaasi tiraasi chauraasi pachaasi chhiyaasi sattaasi athaasi navaasi nabbe ikyaanve baanve tiraanve chauraanve pachaanve " +
  "chhiyaanve sattaanve atthaanve ninyaanve").split(" ");
/** Folded spelling: doubled vowels collapse, so "chaar"/"char" and "pachaas"/"pachas" meet; other variants are listed. */
// (no aspirate folding: "saat" 7 and "saath" 60 differ only by it)
const fold = (w) => w.replace(/aa/g, "a").replace(/ee|ii/g, "i").replace(/oo|uu/g, "u").replace(/w/g, "v");
const HI = new Map();
HI99.forEach((w, i) => HI.set(fold(w), i + 1));
for (const [w, n] of Object.entries({ chhe: 6, che: 6, chah: 6, chheh: 6, chhah: 6, cheh: 6, panch: 5, paach: 5, unnis: 19, unis: 19, ikkis: 21, pachchis: 25, pachis: 25, chabbis: 26, chalis: 40, pachas: 50,
  nabbe: 90, navve: 90, sath: 60, sau: 100,
  // 058 F (session S5's reads: a right answer typed "athara" or "chobis" was read as no number): common Roman spellings of 11-99 the table
  // lacked. Left out, each one edit from a DIFFERENT number of the table (heard both ways): tetis 33 (teis 23), chautis 34 (chaubis 24),
  // ikis 21 (iktis 31), batis 32 (bais 22), tentis / pentis / sentis 33 / 35 / 37 (one another, and the taintis family), pentalis /
  // sentalis 45 / 47; and words that are not numbers in Hinglish: bara (big), tera (yours), chauda (wide)
  gyara: 11, gyarha: 11, chodah: 14, chaudha: 14, pandra: 15, pandara: 15, sola: 16, satra: 17, athara: 18, athrah: 18, atharha: 18, beesh: 20, ekkis: 21,
  bayees: 22, chobees: 24, pacchis: 25, chhabis: 26, satais: 27, athaees: 28, chattis: 36, artees: 38, beyalis: 42, byaalis: 42, chauwalis: 44, chavvalis: 44,
  chiyalis: 46, chhyalis: 46, artalees: 48, ekyavan: 51, ikkyavan: 51, chovan: 54, chappan: 56, satavan: 57, athavan: 58, chosath: 64, pensath: 65,
  chhiyasat: 66, chiyasath: 66, chiyasat: 66, arsath: 68, pachattar: 75, chihattar: 76, chorasi: 84, chiyasi: 86, chiyanve: 96, ninnyanve: 99 })) if (!HI.has(fold(w))) HI.set(fold(w), n);
const DEV = { "शून्य": 0, "एक": 1, "दो": 2, "तीन": 3, "चार": 4, "पाँच": 5, "पांच": 5, "छह": 6, "छः": 6, "सात": 7, "आठ": 8, "नौ": 9, "दस": 10, "ग्यारह": 11, "बारह": 12, "तेरह": 13,
  "चौदह": 14, "पंद्रह": 15, "सोलह": 16, "सत्रह": 17, "अठारह": 18, "उन्नीस": 19, "बीस": 20, "पच्चीस": 25, "तीस": 30, "चालीस": 40, "पचास": 50, "साठ": 60, "सत्तर": 70,
  "अस्सी": 80, "नब्बे": 90 };
// round 5 (main, sim lab r5-voice-base-vs-combo: voice verdicts 77 → 51 correct): the rest of 1-99 as the ASR writes them,
// spoken alternates, and English number words the ASR transliterates ("जीरो"). Keys are compared folded (devKey).
const DEV_MORE = ("इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस " +
  "इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ " +
  "इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उनासी अस्सी " +
  "इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे").split(" ");
DEV_MORE.forEach((w, i) => { if (!(w in DEV)) DEV[w] = 21 + i; });
// the ASR's own spellings (sim lab r5-voice-numbers-eff989c, p43-c7 #9: "बालीस हज़ार" for 42,000): it drops य / या and
// shortens ई in the -लीस / -आलीस forties
Object.assign(DEV, { "बालीस": 42, "बालिस": 42, "बयालिस": 42, "छयालीस": 46, "छियालिस": 46, "छयालिस": 46, "इकतालिस": 41, "तैंतालिस": 43, "चवालिस": 44,
  "पैंतालिस": 45, "सैंतालिस": 47, "अड़तालिस": 48, "चालिस": 40, "उनतालिस": 39, "पचपन": 55, "बावन": 52, "बासठ": 62, "सडसठ": 67, "छियासी": 86, "छयासी": 86,
  "छियानवे": 96, "छयानवे": 96, "छियासठ": 66, "छयासठ": 66, "छियत्तर": 76, "छिहत्तर": 76 });
Object.assign(DEV, { "छे": 6, "छै": 6, "जीरो": 0, "ज़ीरो": 0, "वन": 1, "टू": 2, "थ्री": 3, "फोर": 4, "फ़ोर": 4, "फाइव": 5, "सिक्स": 6, "सेवन": 7, "एट": 8, "नाइन": 9, "टेन": 10 });
/** Devanagari spelling folded: the nukta dropped, candrabindu = anusvara (ASR writes either). */
const devKey = (w) => w.normalize("NFD").replace(/\u093C/g, "").replace(/\u0901/g, "\u0902").normalize("NFC");
const DEVK = new Map(Object.entries(DEV).map(([w, v]) => [devKey(w), v]));
const SCALE = { hundred: 100, sau: 100, "सौ": 100, thousand: 1000, hazaar: 1000, hazar: 1000, hajar: 1000, "हज़ार": 1000, "हजार": 1000, lakh: 1e5, lac: 1e5, lakhs: 1e5,
  "लाख": 1e5, crore: 1e7, karod: 1e7, crores: 1e7, "करोड़": 1e7, million: 1e6 };
const DEN = { half: 2, halves: 2, third: 3, thirds: 3, fourth: 4, fourths: 4, quarter: 4, quarters: 4, fifth: 5, fifths: 5, sixth: 6, sixths: 6, seventh: 7, sevenths: 7,
  eighth: 8, eighths: 8, ninth: 9, ninths: 9, tenth: 10, tenths: 10, twelfth: 12, twelfths: 12, chauthai: 4, tihai: 3 };
const SPECIAL = { half: 0.5, aadha: 0.5, adha: 0.5, aadhi: 0.5, "आधा": 0.5, dedh: 1.5, derh: 1.5, "डेढ़": 1.5, dhai: 2.5, dhaai: 2.5, "ढाई": 2.5, pav: 0.25, paav: 0.25, quarter: 0.25, "पाव": 0.25 };
const PREFIX = { sawa: 0.25, savva: 0.25, saade: 0.5, sade: 0.5, saadhe: 0.5, sadhe: 0.5, paune: -0.25 };
const SIGN = new Set(["minus", "negative", "ऋण"]);
const JOIN = new Set(["and", "aur"]);
// "बटा" is the Devanagari "bata"; azure-speech also writes it "बता" (4B: 6/6), which is a fraction only BETWEEN two numbers
// (the OVER branch below already asks for a number on each side)
const OVER = new Set(["by", "upon", "bata", "over", "बटा", "बता"]);
// main 14.4 (4B's finding): a Devanagari "दो" right after a verb stem is the verb ("मुझे बता दो", "समझा दो"), not 2 — unless a
// fraction claims it as its denominator ("एक बता दो"). Not घटा / जोड़: "घटा दो" there is arithmetic on a number said before.
const DO_VERB_STEMS = new Set(["बता", "समझा", "दिखा", "सुना", "कर", "दे", "लिख", "बोल", "सिखा", "बना"]);
/** "do" and "no" are English words too: a number only next to another number word. */
const WEAK = new Set(["do", "no", "das", "saath", "tees", "bees"]);
const ONE_TIME = new Set(["एक", "ek"]);
const TIME_WORD = new Set(["बार", "baar", "bar"]);

function wordNum(w) {
  if (EN1.includes(w)) return { v: EN1.indexOf(w), k: "unit" };
  if (w in EN10) return { v: EN10[w], k: "tens" };
  const dv = /[\u0900-\u097F]/.test(w) ? DEVK.get(devKey(w)) : undefined;
  if (dv != null) return { v: dv, k: "unit" };
  const h = HI.get(fold(w));
  if (h != null && h !== 100) return { v: h, k: "unit", hi: true };
  return null;
}

/**
 * The one number a reply gives, or null.
 * @param {unknown} raw @returns {number | null}
 */
export function spokenNumber(raw) {
  const ph = numberPhrases(raw);
  if (!ph) return null;
  const distinct = ph.filter((v, i) => ph.findIndex((u) => Math.abs(u - v) < 1e-9) === i);
  return distinct.length === 1 ? distinct[0] : null;
}

const DISCRIM = /(?:^|[^\p{L}])(?:lakhs?|lacs?|crores?|karod|hazaa?r|thousands?|millions?|billions?|hundreds?|tens|ones|tenths?|hundredths?|thousandths?|halves|half|thirds?|quarters?|fourths?|a\.?\s?m\.?|p\.?\s?m\.?|bce|bc|ce|ad|th|st|nd|rd|century|centuries|january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|apr|jun|jul|aug|sept?|oct|nov|dec|east|west|north|south|clockwise|anticlockwise|anti-clockwise|left|right|up|down|more|less|fewer|greater|smaller|before|after|full|turns?|times)(?![\p{L}])|°\s*[ewns](?![\p{L}])/iu;
/** A key that IS a number (an optional ₹ / Rs and a unit of up to three words around it): its value, else null. */
export function plainNumberKey(answer) {
  // review v1 (2026-10-05): a key whose words after the number change WHAT the number is ("8 a.m.", "320 BCE coin",
  // "4 lakh", "3 hundreds", "16 tenths", "21 June", "82.5°E") is not a plain number: the V1-02 by-value path credited
  // "8 p.m." for "8 a.m.", "320 CE" for "320 BCE", "3 tens" for "3 hundreds" and a bare "4" for "4 lakh". Those keys
  // keep today's path (exact match, then the model).
  const tail = String(answer ?? "").trim().replace(/^(?:₹|rs\.?)\s*/i, "").match(/\s*(?:[\p{L}°²³%][\p{L}°²³%.]*\s*){0,3}$/u)?.[0] ?? "";
  if (DISCRIM.test(tail)) return null;
  const s = String(answer ?? "").trim().replace(/^(?:₹|rs\.?)\s*/i, "").replace(/\s*(?:[\p{L}°²³%][\p{L}°²³%.]*\s*){0,3}$/u, "").trim();
  if (!/^-?(?:\d{1,3}(?:,\d{2,3})+|\d+)(?:\.\d+)?$|^\d+\s*\/\s*\d+$|^\d+\s+\d+\s*\/\s*\d+$/.test(s)) return null;
  return spokenNumber(s);
}

/**
 * The ASR fuses a unit and "sau" (and writes sau as सो): "छेसो" = छह सौ, "पाँचसो", "chheso", "paanchso". A fused form, or a
 * Devanagari unit word followed by a separate सो, is split back into "<unit> सौ" / "<unit> sau". (A bare Roman "so" is an
 * English word and is never read as a hundred.)
 */
const DEV_UNITS = "एक|दो|तीन|चार|पाँच|पांच|छह|छः|छे|छै|सात|आठ|नौ|नो";
const ROM_UNITS = "ek|do|teen|tin|char|chaar|paanch|panch|chhe|chhah|chheh|che|chah|saat|sat|aath|ath|nau";
const FUSED_DEV = new RegExp(`(^|[^\\p{L}\\p{M}])(${DEV_UNITS})\\s?(?:सौ|सो)(?![\\p{L}\\p{M}])`, "gu");
const FUSED_ROM = new RegExp(`(^|[^\\p{L}])(${ROM_UNITS})(?:sau|so|sow)(?![\\p{L}])`, "gu");
function fuseHundreds(s) {
  return s.replace(FUSED_DEV, (_, pre, u) => `${pre}${u === "छे" || u === "छै" ? "छह" : u === "नो" ? "नौ" : u} सौ`)
    .replace(FUSED_ROM, (_, pre, u) => `${pre}${u} sau`);
}

/** An operation said aloud (the child is working): "times", "guna", "टाइम्स", "+", … */
export const WORKING_ALOUD = /(?:^|[^\p{L}])(?:times|into|multiplied|plus|minus|divided|guna|gunaa|jod|jodo|ghatao|bhag|equals|barabar)(?![\p{L}])|टाइम्स|गुणा|गुना|इंटू|प्लस|माइनस|जोड़|जोड|घटा|भाग|बराबर|[×*+÷=]\s*\d|\d\s*x\s*\d/iu;
const OPERATOR = /(?:^|(?<=[^\p{L}]))(?:times|into|multiplied(?:\s+by)?|plus|minus|divided(?:\s+by)?|guna|gunaa|jodo|jod|ghatao|bhag)(?![\p{L}])|टाइम्स|गुणा|गुना|इंटू|प्लस|माइनस|जोड़|जोड|घटा|भाग|[×*+÷]|(?<=\d\s*)x(?=\s*\d)/giu;
/**
 * Working aloud: the numbers a child STATES as results, apart from the operands of the operations they say. A number right
 * before or right after an operation word is an operand ("6 times 4", "तीन टाइम्स चार"); every other number is a stated
 * result, whether it comes first ("24 cm hoga... 6 times 4", sim lab 3cf7cdc p08 #1) or last ("… दो जीरो बारह सौ").
 * → { results: number[], all: number[] } when an operation is said, else null. PURE.
 */
export function statedResults(raw) {
  const text = String(raw ?? "");
  if (!WORKING_ALOUD.test(text)) return null;
  const chunks = text.split(OPERATOR);
  if (chunks.length < 2) { const all = numberPhrases(text, { split: true }) ?? []; return { results: all, all }; }
  const all = [], result = [];
  chunks.forEach((c, i) => {
    const ph = numberPhrases(c, { split: true }) ?? [];
    all.push(...ph);
    ph.forEach((v, j) => {
      const operandBefore = j === ph.length - 1 && i < chunks.length - 1;   // "6" in "6 times"
      const operandAfter = j === 0 && i > 0;                                // "4" in "times 4"
      result.push(!operandBefore && !operandAfter);
    });
  });
  // 058 A1 (the grader credited "6 ko 2 se guna karke 12" at key 6 and "11 mein se 1 ghatao toh 10" at key 11: the key was the FIRST
  // operand, read as a stated result): where the working reader below reads the same numbers, its roles decide — a number joined to an
  // operation by "ko … se", "mein", "mein se", "aur" is an operand, and one that follows a result word ("karke", "toh", "=", …) is a
  // stated result. Anything it does not name keeps the reading above ("24 cm hoga… 6 times 4", working with the answer last)
  const w = readWorking(text);
  if (w && w.nums.length === all.length && w.nums.every((v, k) => Math.abs(v - all[k]) < 1e-9)) w.roles.forEach((r, k) => { result[k] = r === "result"; });
  return { results: all.filter((_, k) => result[k]), all };
}

// ───────────── working said aloud, as a child says it (to-brain 058) ─────────────
// The ONE reader of a child's working: which numbers are operands, which are stated results, and the sums she states. It reads the
// Hinglish word orders — "A ko B se guna (karke) C", "A mein B jodo (toh) C", "A mein se B ghatao (toh) C", "A aur B jod ke C",
// "A ko B se bhaag (karke) C", "A ka dugna / aadha / N guna C" — and a method said with no operand of its own ("4 se guna karke 44",
// "dugna karke 28", "aadha karke 6", "1 ghatake 11", "chaar guna 44"). statedResults takes its roles; workingTrue (script-answer.js)
// checks its sums; classify.js asks it what a method reply applies. PURE.
const WK_OP = { times: "×", into: "×", multiplied: "×", multiply: "×", guna: "×", gunaa: "×", "गुणा": "×", "गुना": "×", "टाइम्स": "×", "इंटू": "×",
  plus: "+", jod: "+", jodo: "+", "जोड़": "+", "जोड": "+", "जोड़ो": "+", "जोडो": "+", "प्लस": "+",
  minus: "-", ghatao: "-", ghata: "-", "घटा": "-", "घटाओ": "-", "माइनस": "-",
  divided: "÷", bhag: "÷", bhaag: "÷", "भाग": "÷", "×": "×", "*": "×", "+": "+", "÷": "÷" };
/** an operation and its result marker in one word ("jodke": having added) */
const WK_FUSED = { jodke: "+", jodkar: "+", jodkr: "+", ghatake: "-", ghatakar: "-", ghatakr: "-", gunakar: "×", gunake: "×",
  "जोड़के": "+", "जोड़कर": "+", "जोडके": "+", "जोडकर": "+", "घटाके": "-", "घटाकर": "-" };
/** a multiplier said as one word ("dugna": twice) */
const WK_MULT = { dugna: 2, duguna: 2, doguna: 2, dugni: 2, dugne: 2, double: 2, tigna: 3, tiguna: 3, chaugna: 4, chauguna: 4, aadha: 0.5, adha: 0.5, aadhi: 0.5,
  "दुगना": 2, "दोगुना": 2, "डबल": 2, "आधा": 0.5, "आधी": 0.5 };
/** a word after which the next number is a stated result (058 A1: "karke", "toh", "barabar", "=", "hoga", "aaya", "bana") */
const WK_RES = new Set(["karke", "krke", "karkar", "toh", "barabar", "equals", "=", "hoga", "hogi", "aaya", "aayi", "bana", "bani", "करके", "तो", "बराबर", "होगा", "होगी", "आया", "बना"]);
/** the verb said after an operation word, before its result ("guna kiya toh 44", "guna karo toh 15") */
const WK_VERB = new Set(["kar", "kiya", "kiye", "kari", "karo", "karna", "karne", "karte", "karenge", "karein", "karu", "karun", "diya", "dena", "lo", "liya", "किया", "करो", "कर", "करना"]);
const WK_JOIN = { ko: "ko", "को": "ko", mein: "mein", me: "mein", "में": "mein", aur: "aur", and: "aur", "और": "aur", ka: "ka", ki: "ka", "का": "ka", "की": "ka" };
const WK_SE = new Set(["se", "से"]);
const isUnitTok = (t) => { const w = sing(t.replace(/\.$/, "")); return !!(LEN[w] || OTHER[w]) || ["sq", "square", "वर्ग", "सेंटीमीटर", "मीटर", "सेमी"].includes(t); };
/** The items of a reply: numbers (`n`), operations (`op`, `fop` fused, `mult`), result words, joiners, "se", verbs, units, other words. */
function workItems(raw) {
  const s = fuseHundreds(String(raw ?? "").toLowerCase().normalize("NFC")).replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)))
    .replace(/[−–—]/g, "-").replace(/(?<=\d),(?=\d)/g, "").replace(/₹/g, " ");
  const toks = s.match(/\d+(?:\.\d+)?(?:\s*\/\s*\d+)?|[\p{L}\p{M}]+|[=×*+÷\-]|[,;.?!।…]+/gu) ?? [];
  const numeric = (t) => /^\d/.test(t) || wordNum(t) != null || t in SCALE || (t in SPECIAL && !(t in WK_MULT)) || t in PREFIX || t === "point";
  const it = [];
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i], prev = it.at(-1);
    if (t === "-") {
      const n = toks[i + 1];
      if (n && /^\d/.test(n) && !(prev && (prev.k === "num" || prev.k === "unit"))) { it.push({ k: "num", t: `-${n}` }); i++; continue; }
      it.push({ k: "op", o: "-" }); continue;
    }
    if (t === "x" && prev?.k === "num" && /^\d/.test(toks[i + 1] ?? "")) { it.push({ k: "op", o: "×" }); continue; }
    if (t in WK_OP) { it.push({ k: "op", o: WK_OP[t] }); continue; }
    if (t in WK_FUSED) { it.push({ k: "fop", o: WK_FUSED[t] }); continue; }
    if (t in WK_MULT) { it.push({ k: "mult", m: WK_MULT[t] }); continue; }
    if (WK_RES.has(t) || (t === "to" && prev && (prev.k === "op" || prev.k === "verb"))) { it.push({ k: "res" }); continue; }
    // "jod ke 7", "guna kar ke 44": a "ke" right after the operation or its verb is the result marker
    if ((t === "ke" || t === "के") && prev && (prev.k === "op" || prev.k === "verb")) { it.push({ k: "res" }); continue; }
    if (/^[,;.?!।…]+$/.test(t)) { it.push({ k: "p", t }); continue; }
    if (prev && (prev.k === "num") && isUnitTok(t)) { it.push({ k: "unit" }); continue; }
    if (t in WK_JOIN) {
      // "mein se" is one joiner
      if (WK_JOIN[t] === "mein" && WK_SE.has(toks[i + 1] ?? "")) { it.push({ k: "join", j: "meinse" }); i++; continue; }
      it.push({ k: "join", j: WK_JOIN[t] }); continue;
    }
    if (WK_SE.has(t)) { it.push({ k: "se" }); continue; }
    if (WEAK.has(t)) {
      // "do", "das", … are numbers beside the working ("2 ko do se guna"), the verb after an operation ("jod do")
      const next = toks[i + 1];
      const verb = !prev || prev.k === "op" || prev.k === "fop" || prev.k === "verb" || DO_VERB_STEMS.has(toks[i - 1]);
      const beside = (prev && (prev.k === "num" || prev.k === "res" || prev.k === "join")) || (next && (WK_SE.has(next) || next in WK_JOIN || next in WK_OP || numeric(next)));
      if (!verb && beside) { it.push({ k: "num", t }); continue; }
      it.push({ k: "w", t }); continue;
    }
    if (WK_VERB.has(t)) { it.push({ k: "verb" }); continue; }
    if (numeric(t) || (OVER.has(t) && prev?.k === "num" && numeric(toks[i + 1] ?? ""))) { it.push({ k: "num", t }); continue; }
    it.push({ k: "w", t });
  }
  // runs of number tokens → numbers, read by the one reader
  const out = [];
  for (let i = 0; i < it.length; i++) {
    if (it[i].k !== "num") { out.push(it[i]); continue; }
    let j = i;
    while (it[j + 1]?.k === "num") j++;
    const vals = numberPhrases(it.slice(i, j + 1).map((x) => x.t).join(" "), { split: true });
    if (!vals || !vals.length) return null;
    for (const v of vals) out.push({ k: "n", v });
    i = j;
  }
  return out;
}
/**
 * 058: the working a reply says. → { nums: number[] (every number, in order), roles: Map<index into nums, "operand" | "result"> (only the
 * numbers the word orders place), sums: { a, op, b, c, ci }[] (c null when no result is said; ci its index in nums), unary: { op, b, c, ci, bare }[] (a method with no
 * operand of its own; b the multiplier / the number added, c its result), open: boolean (an operation said without both operands) }, or
 * null when a number cannot be read. PURE.
 */
export function readWorking(raw) {
  const all = workItems(raw);
  if (!all) return null;
  const xs = all.filter((x) => x.k !== "unit");
  const nums = [], at = new Map();
  xs.forEach((x, i) => { if (x.k === "n") { at.set(i, nums.length); nums.push(x.v); } });
  const roles = new Map(), sums = [], unary = [];
  let open = false;
  const isN = (i) => xs[i]?.k === "n";
  const role = (i, r) => { if (isN(i)) roles.set(at.get(i), r); };
  // the result after an operation: its verb, a result word or a comma, then a number (→ index, or -1)
  const resultAfter = (o, direct) => {
    let k = o + 1, marked = false;
    while (xs[k]?.k === "verb") k++;
    if (xs[k]?.k === "res" || (xs[k]?.k === "p" && xs[k].t === ",")) { marked = true; k++; }
    while (xs[k]?.k === "verb" || xs[k]?.k === "res") { marked = true; k++; }
    return isN(k) && (marked || direct) ? k : -1;
  };
  for (let o = 0; o < xs.length; o++) {
    const x = xs[o];
    if (x.k !== "op" && x.k !== "fop" && x.k !== "mult") continue;
    if (x.k === "mult") {
      // "12 ka dugna 6": a sum, A × the multiplier; "dugna karke 28": a method with no operand
      const c = resultAfter(o, true);
      if (xs[o - 1]?.k === "join" && xs[o - 1].j === "ka" && isN(o - 2)) { role(o - 2, "operand"); if (c >= 0) role(c, "result"); sums.push({ a: xs[o - 2].v, op: "×", b: x.m, c: c >= 0 ? xs[c].v : null, ci: c >= 0 ? at.get(c) : null }); }
      else { open = true; if (c >= 0) role(c, "result"); unary.push({ op: "×", b: x.m, c: c >= 0 ? xs[c].v : null, ci: c >= 0 ? at.get(c) : null, bare: false }); }
      continue;
    }
    // the operand(s) before it: "B se op", "B ko op", or "A <ko|mein|mein se|aur|ka> B (se) op"
    let L = o - 1, se = false;
    if (xs[L]?.k === "se" || (xs[L]?.k === "join" && xs[L].j === "ko" && x.k === "op")) { se = xs[L].k === "se"; L--; }
    const J = xs[L - 1], hasA = isN(L) && J?.k === "join" && isN(L - 2) && (J.j !== "ko" || se) && (J.j !== "ka" || x.o === "×");
    if (hasA) {
      // a sum in the Hinglish order: both operands before the operation, the number after it is its result
      const c = x.k === "fop" ? (isN(o + 1) ? o + 1 : -1) : resultAfter(o, true);
      role(L - 2, "operand"); role(L, "operand"); if (c >= 0) role(c, "result");
      sums.push({ a: xs[L - 2].v, op: x.o, b: xs[L].v, c: c >= 0 ? xs[c].v : null, ci: c >= 0 ? at.get(c) : null });
      continue;
    }
    if (x.k === "fop") {
      // "1 ghatake 11", "4 jodke 6": the number added or taken away, then the result
      open = true;
      const c = isN(o + 1) ? o + 1 : -1;
      if (isN(o - 1)) role(o - 1, "operand");
      if (c >= 0) role(c, "result");
      unary.push({ op: x.o, b: isN(o - 1) ? xs[o - 1].v : null, c: c >= 0 ? xs[c].v : null, ci: c >= 0 ? at.get(c) : null, bare: false });
      continue;
    }
    if (isN(L) && se) {
      // "4 se guna karke 44": one operand, then the result
      open = true;
      const c = resultAfter(o, true);
      role(L, "operand"); if (c >= 0) role(c, "result");
      unary.push({ op: x.o, b: xs[L].v, c: c >= 0 ? xs[c].v : null, ci: c >= 0 ? at.get(c) : null, bare: false });
      continue;
    }
    if (isN(o - 1) && isN(o + 1)) {
      // "6 times 4", "11 into 4, 44": both operands about it (today's reading); "chaar guna 44" said alone may also be a method: four-fold, 44
      if (x.o === "×" && !isN(o - 2) && !(xs[o - 2]?.k === "join") && o + 1 === xs.length - 1 - (xs.at(-1)?.k === "p" ? 1 : 0)) unary.push({ op: "×", b: xs[o - 1].v, c: xs[o + 1].v, ci: at.get(o + 1), bare: true });
      continue;
    }
    // an operation short of an operand: "4 guna karke 44", "guna karke 44", "minus 180"
    open = true;
    const c = resultAfter(o, false);
    if (isN(o - 1)) role(o - 1, "operand");
    if (c >= 0) role(c, "result");
    if (c >= 0) unary.push({ op: x.o, b: isN(o - 1) ? xs[o - 1].v : null, c: xs[c].v, ci: at.get(c), bare: false });
  }
  // A1: a number that follows a result word is a stated result
  xs.forEach((x, i) => { if (x.k === "n" && !roles.has(at.get(i)) && xs[i - 1]?.k === "res") roles.set(at.get(i), "result"); });
  return { nums, roles, sums, unary, open };
}
/** 058: the value of "a op b". */
export function applyOp(a, op, b) { return op === "+" ? a + b : op === "-" ? a - b : op === "×" ? a * b : op === "÷" ? (b ? a / b : NaN) : NaN; }

/**
 * Every number phrase in a reply, in order (a self-correction or a hedge gives two), or null when a number phrase cannot
 * be read (an unknown word inside it, two units in a row, a zero denominator).
 * @param {unknown} raw @returns {number[] | null}
 */
export function numberPhrases(raw, { split = false, lang = "mixed" } = {}) {
  let s = fuseHundreds(String(raw ?? "").toLowerCase().normalize("NFC")).replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)))
    .replace(/[−–—]/g, "-").replace(/₹|\brs\.?|\brupees?\b|\brupaye\b/g, " ")
    .replace(/(?<=\d),(?=\d)/g, "").replace(/(\p{L})-(?=\p{L})/gu, "$1 ");
  // digit fractions and mixed numbers first ("1 1/2", "3/4", "3 by 4", "3 upon 4"), then decimals
  s = s.replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, (_, w, n, d) => (+d ? ` #${+w + +n / +d}# ` : " #NaN# "))
    .replace(/(-?\d+(?:\.\d+)?)\s*(?:\/|\bby\b|\bupon\b|\bbata\b|बटा|बता)\s*(\d+(?:\.\d+)?)/g, (_, n, d) => (+d ? ` #${+n / +d}# ` : " #NaN# "));
  const toks = s.split(/[^\p{L}\p{M}\p{N}#.\-]+/u).map((t) => t.replace(/^[.\-]+(?=\D)|[.\-]+$/g, "").replace(/^\.(?=\d)/, "0.")).filter(Boolean);
  const phrases = [];   // each: number
  let cur = null;        // { total, part, last, sign, prefix, num }
  const open = () => (cur ??= { total: 0, part: null, last: null, sign: 1, prefix: 0, num: null, words: 0 });
  const close = () => {
    if (!cur) return true;
    if (cur.part === null && !cur.total && !cur.prefix) { cur = null; return true; }
    let v = cur.total + (cur.part ?? 0) + cur.prefix;
    if (cur.num !== null) { if (!v) return false; v = cur.num / v; }
    phrases.push(cur.sign * v);
    cur = null;
    return true;
  };
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i], next = toks[i + 1];
    let m;
    if ((m = /^#(.+)#$/.exec(t))) { if (!close()) return null; if (m[1] === "NaN") return null; phrases.push(Number(m[1])); continue; }
    if (/^-?\d+(?:\.\d+)?$/.test(t)) {
      const neg = t.startsWith("-");
      const v = Math.abs(Number(t));
      if (cur && cur.part === null && !cur.total && (cur.sign === -1 || cur.prefix)) { cur.part = v; if (neg) cur.sign = -1; continue; }
      // the digit denominator of an open fraction ("2 over 5", "1.5 over 9")
      if (cur && cur.num !== null && cur.part === null && !cur.total) { cur.part = v; if (!(next && next in SCALE)) { if (!close()) return null; } continue; }
      if (!close()) return null;
      open(); cur.part = v; cur.last = "digits"; if (neg) cur.sign = -1;
      // "2 बता दो": a digit numerator stays open for an OVER word with a number after it (4B's shared fixture)
      const after = toks[i + 2];
      if (!(next && (next in SCALE || (OVER.has(next) && after && (wordNum(after) || /^\d/.test(after)))))) { if (!close()) return null; }
      continue;
    }
    if (SIGN.has(t) && next && (/^\d/.test(next) || wordNum(next) || next in SPECIAL)) { if (!close()) return null; open(); cur.sign = -1; continue; }
    if (t === "point" && next) {
      const digits = [];
      let j = i + 1;
      for (; j < toks.length; j++) { const w = wordNum(toks[j]); if (w && w.v <= 9 && w.k === "unit" && !w.hi) digits.push(w.v); else if (/^\d$/.test(toks[j])) digits.push(+toks[j]); else break; }
      if (!digits.length) return null;
      open();
      cur.part = (cur.part ?? 0) + Number(`0.${digits.join("")}`);
      i = j - 1; if (!close()) return null;
      continue;
    }
    // "एक बार और दिखा दो" (once more): एक बार with words after it is "once", not a value; a reply that ends "एक बार" keeps 1
    if (ONE_TIME.has(t) && TIME_WORD.has(next) && toks[i + 2]) { if (!close()) return null; i++; continue; }
    if (t in PREFIX) { if (!close()) return null; open(); cur.prefix = PREFIX[t]; continue; }
    if (t in SPECIAL && !((t === "half" || t === "quarter") && cur && cur.part !== null)) { if (!close()) return null; phrases.push(SPECIAL[t]); continue; }
    if (cur && t in DEN && cur.part !== null && cur.num === null) {           // "three fourths", "teen chauthai", "one half"
      const n = cur.total + cur.part; cur = null; phrases.push(n / DEN[t]); continue;
    }
    if (cur && OVER.has(t) && cur.part !== null && next && (wordNum(next) || /^\d/.test(next))) { cur.num = cur.total + cur.part; cur.total = 0; cur.part = null; cur.last = null; continue; }
    if (t in SCALE) {
      open();
      const mult = SCALE[t];
      if (mult === 100) { cur.part = ((cur.part ?? 0) || 1) * 100 + (cur.prefix ? cur.prefix * 100 : 0); cur.prefix = 0; cur.last = "hundred"; }
      else { cur.total += (((cur.part ?? 0) || 1) + cur.prefix) * mult; cur.part = null; cur.prefix = 0; cur.last = "scale"; }
      continue;
    }
    if (JOIN.has(t) && cur && cur.part !== null) continue;                   // "one hundred and twelve"
    if (t === "दो" && DO_VERB_STEMS.has(toks[i - 1]) && !(cur && cur.num !== null)) { if (!close()) return null; continue; }
    const w0 = wordNum(t);
    const w = w0 && lang === "en" && w0.hi ? null : w0;
    if (w && !(WEAK.has(t) && !cur && !(next && (next in SCALE || wordNum(next) || next in DEN || OVER.has(next))) && toks.length > 2)) {
      open();
      // two numbers back to back ("two three", "चार बारह"): not one number; null for the one-number reader, the start of a new
      // phrase for split (working aloud: "तीन टाइम्स चार बारह")
      const apart = () => { if (!split) return false; if (!close()) return false; open(); return true; };
      if (w.k === "tens") { if ((cur.last === "unit" || cur.last === "tens" || cur.last === "digits") && !apart()) return null; cur.part = (cur.last === "hundred" ? cur.part : 0) + w.v; cur.last = "tens"; continue; }
      if ((cur.last === "unit" || cur.last === "digits") && !apart()) return null;
      if (cur.last === "tens") { if (w.v >= 10 || w.hi) { if (!apart()) return null; cur.part = w.v; cur.last = "unit"; continue; } cur.part += w.v; cur.last = "unit"; continue; }
      cur.part = (cur.last === "hundred" ? cur.part : 0) + w.v; cur.last = "unit";
      continue;
    }
    // any other word ends a number phrase (a unit, a filler, an object name)
    if (!close()) return null;
  }
  if (!close()) return null;
  return phrases.every(Number.isFinite) ? phrases : null;
}

/** A child's self-correction ("47/21... nahi nahi, 47/20", "5, sorry, 6"): the number after the LAST correction marker,
 * when exactly one number follows it and at least one came before; else null. */
const MARK = /(?:^|[^\p{L}])(?:nahi|nahin|nhi|no|sorry|matlab|i mean|wait)(?![\p{L}])/giu;
export function selfCorrected(raw) {
  const s = String(raw ?? "");
  let last = -1, m; MARK.lastIndex = 0;
  while ((m = MARK.exec(s))) last = m.index + m[0].length;
  if (last < 0) return null;
  const before = numberPhrases(s.slice(0, last)), after = numberPhrases(s.slice(last));
  return before?.length && after?.length === 1 ? after[0] : null;
}

/** 058 C: "X nahi, Y" / "X nahi balki Y" — one number taken back and one given — → { x, y, yText } (yText: Y with its unit, the clause
 * after the denial), or null. Null when Y is not the LAST clause or a denial or "ya" follows it ("40 nahi, 28 nahi", "40 nahi, 28 ya 40"),
 * or when X or Y is not one number. PURE. */
const CORR = /^\s*(.+?)[\s,]+(?:nahi|nahin|nhi|no)\s*(?:[,;]\s*|\s+)(?:balki\s+|but\s+)?(.+?)\s*[.!]*\s*$/iu;
const CORR_TAIL = /(?:^|\s)(?:hai|hoga|hogi|h)$/iu;
export function correctionOf(raw) {
  const m = CORR.exec(String(raw ?? ""));
  if (!m) return null;
  const yText = m[2].replace(CORR_TAIL, "").trim();
  if (/(?:^|[^\p{L}])(?:nahi|nahin|nhi|no|not|ya|yaa|or|galat|wrong)(?![\p{L}])|या|नहीं/iu.test(yText)) return null;
  const onlyNum = (t) => { const ph = numberPhrases(t); return ph?.length === 1 && wordsAfterNumber(t).every((w) => LEN[w] || OTHER[w] || ["sq", "square"].includes(w)) ? ph[0] : null; };
  const x = onlyNum(m[1]), y = onlyNum(yText);
  return x != null && y != null ? { x, y, yText } : null;
}

// ───────────── units next to a number (review v1, 2026-10-05) ─────────────
// Grading a number key by value alone credited "5 dm" for "5 cm", "500 kg" for "500 g" and "8614 sq m" for "8614 m"
// (evals/grading-truth num-wrong:unit-swap: 183 of 183 credited on the V1-02 tree). A unit is read ONLY right after a
// number (a digit or a number word), so a stray "m" or "l" elsewhere in a sentence is never taken as a unit.
const LEN = { mm: "mm", millimetre: "mm", millimeter: "mm", cm: "cm", centimetre: "cm", centimeter: "cm", dm: "dm", decimetre: "dm",
  decimeter: "dm", m: "m", metre: "m", meter: "m", mtr: "m", km: "km", kilometre: "km", kilometer: "km" };
const OTHER = { mg: "mg", milligram: "mg", g: "g", gm: "g", gram: "g", gramme: "g", kg: "kg", kilogram: "kg", kilo: "kg", ml: "ml", millilitre: "ml",
  milliliter: "ml", l: "l", litre: "l", liter: "l", ltr: "l", s: "s", sec: "s", second: "s", min: "min", minute: "min", h: "h", hr: "h", hour: "h",
  day: "day", week: "week", month: "month", year: "year", paise: "paise", rupee: "rs", rs: "rs" };
const sing = (w) => [w, w.replace(/s$/, ""), w.replace(/es$/, "")].find((x) => x.length > 0 && (LEN[x] || OTHER[x])) ?? w;
/** Canonical units that follow a number in `raw` ("sq cm", "cm", "kg", ...), in order. */
export function unitsAfterNumbers(raw) {
  const toks = String(raw ?? "").toLowerCase().replace(/(\d)([a-z²³])/g, "$1 $2").replace(/[²]/g, " ²").replace(/[³]/g, " ³").replace(/[^\p{L}\p{N}²³.\/-]+/gu, " ").split(/\s+/).filter(Boolean);
  const out = [];
  const isNum = (t) => /\d$/.test(t) || spokenNumber(t) != null;
  for (let i = 1; i < toks.length; i++) {
    if (!isNum(toks[i - 1])) continue;
    let j = i, pre = "";
    const w0 = toks[j].replace(/\.$/, "");
    if (w0 === "sq" || w0 === "square") { pre = "sq "; j++; } else if (w0 === "cubic" || w0 === "cu") { pre = "cu "; j++; }
    const w = sing(String(toks[j] ?? "").replace(/\.$/, ""));
    const len = LEN[w], oth = OTHER[w];
    if (len) { const post = toks[j + 1] === "²" ? "sq " : toks[j + 1] === "³" ? "cu " : ""; out.push((pre || post) + len); }
    else if (oth && !pre) out.push(oth);
  }
  return out;
}

// ───────────── the words after the number (review v1, 2026-10-05) ─────────────
// A count key ("3 edges", "12 books") was graded by value alone, so "3 faces" and "3 vertices" were credited for "3 edges"
// and "5 sides" for "5 corners". Rule: every word the child says AFTER the number must be a filler or one of the key's own
// words (singular, unit-canonical); otherwise the model reads it. A bare number ("3") keeps today's credit: the question
// named the thing being counted.
const FILL = new Set(("hai hain he h ho hoga hogi honge hota hoti hote tha thi ji didi di maam mam madam sir bhaiya bhaiyya teacher only hi toh to na " +
  "haan han ha yes yeah bas ok okay is are its it answer and a an the total exactly um umm hmm uh please deg degree degrees each of " +
  // correction and denial words are not a counted thing: a denial is caught by classifyFast's `denies`, a correction by selfCorrected
  "nahi nahin nhi no not sorry matlab i mean wait").split(" "));
const TEMP = { c: "°c", celsius: "°c", centigrade: "°c", f: "°f", fahrenheit: "°f" };
const canonWord = (w) => { const x = sing(w); return LEN[x] ?? OTHER[x] ?? TEMP[x] ?? x.replace(/(?:ies)$/, "y").replace(/(?:es|s)$/, (m) => (x.length > 3 ? "" : m)); };
const wordToks = (raw) => String(raw ?? "").toLowerCase().normalize("NFC").replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)))
  .replace(/(\d)([a-z°²³])/g, "$1 $2").replace(/°/g, " deg ").replace(/[²]/g, " sq ").replace(/[³]/g, " cu ").replace(/[^\p{L}\p{N}.\/-]+/gu, " ")
  .split(/\s+/).map((t) => t.replace(/^[.]+|[.]+$/g, "")).filter(Boolean);
const isNumTok = (t) => /\d/.test(t) || wordNum(t) != null || t in SCALE || t in SPECIAL || t in PREFIX || t in DEN || SIGN.has(t) || t === "point" || OVER.has(t);
/** Content words after the first number in `raw`, canonical. */
function wordsAfterNumber(raw) {
  const toks = wordToks(raw);
  const i = toks.findIndex(isNumTok);
  if (i < 0) return [];
  return toks.slice(i + 1).filter((t) => !isNumTok(t) && !FILL.has(t)).map(canonWord);
}
const DEVA_NUM = "(?:\\d+|एक|दो|तीन|चार|पाँच|पांच|छह|छः|छे|सात|आठ|नौ|दस|ग्यारह|बारह|तेरह|चौदह|पंद्रह|सोलह|सत्रह|अठारह|उन्नीस|बीस)";
const DEVA_FRACTION = new RegExp(`${DEVA_NUM}\\s+(?:बटा|बता)\\s+${DEVA_NUM}(?=\\s|$|[.,!?।])`, "gu");
/** Does the child's reply name only things the key names? true when nothing is said after the number. */
export function tailAgrees(key, text) {
  // round 5 (14.4): a spoken Devanagari fraction ("एक बटा दो", "तीन बता चार") is the number itself, never words after it.
  // Removed before the old tokens are read, so no other Devanagari tail verdict moves (main's check: 2,007 sim-lab lines)
  const kt = new Set(wordsAfterNumber(key)), ct = wordsAfterNumber(String(text ?? "").replace(DEVA_FRACTION, " 1 "));
  return ct.every((w) => kt.has(w));
}

// ───────────── a key that STARTS with a number but is not a plain number (review v1, 2026-10-05) ─────────────
// "8 a.m.", "9 crore downloads", "21 June": plainNumberKey refuses these (the words decide what the number is), so the
// model reads them, and the model credited "-8 a.m.", "-9 crore downloads" and a bare "21" for "21 June"
// (evals/grading-truth model leg). Two code checks the model cannot overrule:
const leadOf = (key) => String(key ?? "").trim().replace(/^(?:₹|rs\.?)\s*/i, "").match(/^(-?\d[\d,]*(?:\.\d+)?)(?![\d\/])/)?.[1] ?? null;
/** The reply's sign contradicts the key's leading number ("-8 a.m." for "8 a.m."): never the key. */
export function signConflict(key, text) {
  const lead = leadOf(key);
  if (lead == null) return false;
  const ph = numberPhrases(text);
  if (!ph || !ph.length) return false;
  const keyNeg = lead.startsWith("-");
  return keyNeg ? ph.every((v) => v > 0) : ph.some((v) => v < 0);
}
/** The reply is only the key's leading number, and the key's words decide what it is ("21" for "21 June"): the decisive
 * word, else null. A question that itself names the word ("How many hundreds...?") makes the bare number complete. */
export function bareOfDecisive(key, text, prompt = "") {
  const lead = leadOf(key);
  if (lead == null || plainNumberKey(key) != null) return null;
  const tail = String(key).trim().replace(/^(?:₹|rs\.?)\s*/i, "").slice(String(key).trim().replace(/^(?:₹|rs\.?)\s*/i, "").indexOf(lead) + lead.length);
  const m = tail.match(DISCRIM);
  if (!m) return null;
  const word = m[0].replace(/^[^\p{L}°]+/u, "").toLowerCase();
  if (wordsAfterNumber(text).length) return null;
  const v = spokenNumber(text);
  if (v == null || Math.abs(v - Number(lead.replace(/,/g, ""))) > 1e-9) return null;
  if (word.length > 2 && String(prompt).toLowerCase().includes(word.replace(/s$/, ""))) return null;
  return word;
}

// 048 G1 (script cards hear Hindi as spoken): the reader's own word tables, for the script-card grader's tokeniser
// (server/grading/script-answer.js) and the G4 gate's spoken forms, so neither keeps a second list that can drift from this one.
// Read-only views; the reader above is unchanged.
export const READER_TABLES = Object.freeze({
  en1: EN1, en10: EN10, hi99: HI99, dev: DEV, scale: SCALE, den: DEN, special: SPECIAL, prefix: PREFIX, over: OVER, doVerbStems: DO_VERB_STEMS, weak: WEAK,
  /** the Devanagari spelling fold the reader keys on (nukta dropped, candrabindu = anusvara) */
  devKey,
});
