import type { Category, Question } from "./types";
import { CATEGORY_META, EXAM_RULES } from "./types";
import { trafikIsaretQuestions } from "./q-trafik-isaret";
import { trafikIsaret2Questions } from "./q-trafik-isaret-2";
import { trafikKuralQuestions } from "./q-trafik-kural";
import { trafikKural2Questions } from "./q-trafik-kural-2";
import { trafikKural3Questions } from "./q-trafik-kural-3";
import { ilkYardimQuestions } from "./q-ilkyardim";
import { ilkYardim2Questions } from "./q-ilkyardim-2";
import { ilkYardim3Questions } from "./q-ilkyardim-3";
import { motorQuestions } from "./q-motor";
import { motor2Questions } from "./q-motor-2";
import { adabQuestions } from "./q-adab";
import { adab2Questions } from "./q-adab-2";

export const ALL_QUESTIONS: Question[] = [
  ...trafikIsaretQuestions,
  ...trafikIsaret2Questions,
  ...trafikKuralQuestions,
  ...trafikKural2Questions,
  ...trafikKural3Questions,
  ...ilkYardimQuestions,
  ...ilkYardim2Questions,
  ...ilkYardim3Questions,
  ...motorQuestions,
  ...motor2Questions,
  ...adabQuestions,
  ...adab2Questions,
];

export const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

export const CATEGORIES = Object.keys(CATEGORY_META) as Category[];

export const byCategory = (c: Category) => ALL_QUESTIONS.filter((q) => q.category === c);

/** Mulberry32 — deterministik tohumlu rastgele sayı üreteci */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], seed = Math.floor(Math.random() * 1e9)): T[] {
  const r = rng(seed);
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Soru havuzunun kaç adet tamamen ayrık deneme oluşturabildiği (500 soruyla tam 10 deneme) */
export const DISJOINT_EXAMS = Math.min(
  ...CATEGORIES.map((c) => Math.floor(byCategory(c).length / CATEGORY_META[c].perExam)),
);

export const DENEME_COUNT = 20;

/**
 * Deneme sınavı oluşturur. 1..DISJOINT_EXAMS (1..10) arası denemeler birbiriyle hiç
 * ortak soru içermez; sonrakiler farklı tohumla karıştırılmış karma deneme setleridir.
 * Her deneme her cihazda aynı soruları üretir (deterministik).
 */
export function buildDeneme(no: number): Question[] {
  const out: Question[] = [];
  for (const c of CATEGORIES) {
    const per = CATEGORY_META[c].perExam;
    if (no >= 1 && no <= DISJOINT_EXAMS) {
      const pool = shuffle(byCategory(c), 2026);
      out.push(...pool.slice((no - 1) * per, no * per));
    } else {
      out.push(...shuffle(byCategory(c), no * 7919).slice(0, per));
    }
  }
  return out;
}

export function buildQuick(count = 20): Question[] {
  return shuffle(ALL_QUESTIONS).slice(0, count);
}

export function buildTopic(c: Category): Question[] {
  return shuffle(byCategory(c));
}

export const examTotal = EXAM_RULES.totalQuestions;
