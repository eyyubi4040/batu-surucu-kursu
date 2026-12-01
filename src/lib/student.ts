import { useSyncExternalStore } from "react";

const KEY = "batu:student:access:v1";

export interface StudentAccess {
  isUnlocked: boolean;
  unlockedAt?: number;
  code?: string;
  name?: string;
}

const DEFAULT_PASSCODES = [
  "BATU4455",
  "BATU40",
  "BATU2026",
  "BATU2024",
  "4455",
  "BATUEHLIYET",
  "BATU",
  "4040",
  "KIRSEHIR40",
];

function loadAccess(): StudentAccess {
  if (typeof localStorage === "undefined") return { isUnlocked: false };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { isUnlocked: false };
    return JSON.parse(raw) as StudentAccess;
  } catch {
    return { isUnlocked: false };
  }
}

let accessState: StudentAccess = loadAccess();
const listeners = new Set<() => void>();

function commit(next: StudentAccess) {
  accessState = next;
  try {
    if (next.isUnlocked) {
      localStorage.setItem(KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(KEY);
    }
  } catch {
    /* localStorage hatası */
  }
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      accessState = loadAccess();
      listeners.forEach((l) => l());
    }
  });
}

export function useStudentAccess() {
  const state = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => accessState,
    () => ({ isUnlocked: false }),
  );

  return {
    isUnlocked: state.isUnlocked,
    studentInfo: state,
    unlock: (inputCode: string): { success: boolean; message?: string } => {
      const clean = inputCode.trim().toUpperCase().replace(/[\s-]/g, "");
      
      // Standart kursiyer kodları veya 10-11 haneli geçerli telefon / TC
      const isKnownPasscode = DEFAULT_PASSCODES.includes(clean);
      const isPhoneOrTc = /^(0?5\d{9}|\d{11})$/.test(clean);

      if (isKnownPasscode || isPhoneOrTc) {
        commit({
          isUnlocked: true,
          unlockedAt: Date.now(),
          code: clean,
          name: isKnownPasscode ? "Kayıtlı Kursiyer" : "Kursiyer",
        });
        return { success: true };
      }

      return {
        success: false,
        message: "Girdiğiniz kod veya telefon numarası eşleşmedi. Lütfen kurs yönetiminden aldığınız şifreyi giriniz.",
      };
    },
    lock: () => {
      commit({ isUnlocked: false });
    },
  };
}

/** Deneme sınavının kilitli olup olmadığını döner (Deneme 1 her zaman ücretsiz demovari) */
export function isExamLocked(denemeNo: number, isUnlocked: boolean): boolean {
  if (denemeNo <= 1) return false; // Deneme 1 ücretsiz demo
  return !isUnlocked;
}

/**
 * Ziyaretçilere ücretsiz demo olarak açık olan 16 temel KGM levhası
 * (Tehlike: 6, Tanzim: 5, Bilgi: 3, Park: 2). Kalan 106 levha kursiyer şifresiyle açılır.
 */
export const FREE_SIGN_SLUGS = new Set<string>([
  // Tehlike Uyarı (6)
  "t-1a",
  "t-3a",
  "t-8",
  "t-11",
  "t-15",
  "t-21",
  // Trafik Tanzim (5)
  "tt-1",
  "tt-2",
  "tt-4",
  "tt-27",
  "tt-29a",
  // Bilgi İşaretleri (3)
  "b-15",
  "b-17",
  "b-38",
  // Duraklama & Park (2)
  "p-1",
  "p-3a",
]);

/** Hızlı levha testinde ücretsiz demo soru sayısı */
export const FREE_SIGN_QUIZ_LIMIT = 5;

/** Trafik levhasının kilitli olup olmadığını döner */
export function isSignLocked(slug: string, isUnlocked: boolean): boolean {
  if (isUnlocked) return false;
  return !FREE_SIGN_SLUGS.has(slug);
}
