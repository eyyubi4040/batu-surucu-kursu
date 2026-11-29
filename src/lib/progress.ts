import { useSyncExternalStore } from "react";
import type { Category } from "../data/types";

/**
 * Yerel ilerleme deposu — çevrimdışı çalışır, hesap gerektirmez.
 * localStorage anahtarı: "batu:progress:v1"
 */

export type Mode = "deneme" | "konu" | "hizli" | "tekrar";

export interface Attempt {
  id: string;
  mode: Mode;
  key: string;
  date: number;
  correct: number;
  wrong: number;
  empty: number;
  total: number;
  score: number;
  durationSec: number;
  byCat: Partial<Record<Category, { c: number; t: number }>>;
}

interface State {
  attempts: Attempt[];
  wrong: Record<string, number>;
  seen: Record<string, { c: number; w: number }>;
}

const KEY = "batu:progress:v1";
const empty: State = { attempts: [], wrong: {}, seen: {} };

let state: State = load();
const listeners = new Set<() => void>();

function load(): State {
  if (typeof localStorage === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const s = JSON.parse(raw) as State;
    return { attempts: s.attempts ?? [], wrong: s.wrong ?? {}, seen: s.seen ?? {} };
  } catch {
    return empty;
  }
}

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* depolama dolu veya gizli mod */
  }
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      state = load();
      listeners.forEach((l) => l());
    }
  });
}

export function useProgress() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => empty,
  );
}

/** Tek bir sorunun cevabını kaydeder (yanlışlar listesi + istatistik) */
export function recordAnswer(qid: string, correct: boolean, mode: Mode) {
  const seen = { ...state.seen };
  const prev = seen[qid] ?? { c: 0, w: 0 };
  seen[qid] = correct ? { ...prev, c: prev.c + 1 } : { ...prev, w: prev.w + 1 };
  const wrong = { ...state.wrong };
  if (!correct) wrong[qid] = (wrong[qid] ?? 0) + 1;
  else if (mode === "tekrar" || mode === "konu" || mode === "hizli") delete wrong[qid];
  commit({ ...state, seen, wrong });
}

export function recordAttempt(a: Attempt) {
  commit({ ...state, attempts: [a, ...state.attempts].slice(0, 200) });
}

export function clearWrong(qid?: string) {
  if (!qid) return commit({ ...state, wrong: {} });
  const wrong = { ...state.wrong };
  delete wrong[qid];
  commit({ ...state, wrong });
}

export function resetProgress() {
  commit(empty);
}

export function bestScore(attempts: Attempt[], mode: Mode, key: string) {
  const list = attempts.filter((a) => a.mode === mode && a.key === key);
  if (!list.length) return null;
  return Math.max(...list.map((a) => a.score));
}
