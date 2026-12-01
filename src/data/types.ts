/**
 * Batu Sürücü Kursu — Soru bankası tip tanımları.
 * MEB e-Sınav formatı: 4 şık (A-D), 50 soru, 45 dakika, geçme notu 70.
 * Dağılım: Trafik ve Çevre 23 · İlk Yardım 12 · Araç Tekniği 9 · Trafik Adabı 6
 */

export type Category = "trafik" | "ilkyardim" | "motor" | "adab";

export const SIGN_KEYS = [
  // Tehlike uyarı işaretleri (kırmızı çerçeveli üçgen)
  "tehlikeli-viraj-saga",
  "tehlikeli-viraj-sola",
  "kaygan-yol",
  "yaya-gecidi-uyari",
  "okul-gecidi",
  "yol-calismasi",
  "kontrolsuz-demiryolu",
  "kontrollu-demiryolu",
  "kontrolsuz-kavsak",
  "isikli-isaret-cihazi",
  "iki-yonlu-trafik",
  "dikkat",
  "daralan-kaplama",
  "egimli-yol-inis",
  // Tanzim işaretleri
  "yol-ver",
  "dur",
  "girisi-olmayan-yol",
  "tasit-trafigine-kapali",
  "park-yasak",
  "duraklama-ve-park-yasak",
  "hiz-siniri-50",
  "sola-donulmez",
  "saga-donulmez",
  "u-donusu-yasak",
  "gecme-yasagi",
  "korna-yasak",
  "mecburi-sag",
  "mecburi-ileri",
  "donel-kavsak",
  "ana-yol",
  "ana-yol-sonu",
  // Bilgi işaretleri (mavi kare)
  "park-yeri",
  "hastane",
  "yaya-gecidi-bilgi",
  "cikmaz-yol",
  "tek-yonlu-yol",
  "ilk-yardim",
] as const;

export type SignKey = (typeof SIGN_KEYS)[number];

export const VISUAL_KEYS = [
  ...SIGN_KEYS,
  // Gösterge Paneli İkaz Işıkları & Araç Tekniği
  "gosterge-yag",
  "gosterge-sarj",
  "gosterge-hararet",
  "gosterge-fren",
  "gosterge-motor",
  "gosterge-lastik",
  "gosterge-kizdirma",
  "gosterge-yakit",
  "gosterge-uzun-far",
  "gosterge-kisa-far",
  "gosterge-sis",
  "gosterge-rezistans",
  "gosterge-abs",
  "gosterge-kemer",
  "gosterge-sinyal",
  "sema-motor-zamanlari",
  "sema-aku-kutup",
  "sema-lastik-asinma",
  "sema-yag-cubugu",
  "sema-kaput-ici",
  "sema-sogutma-sistemi",
  "sema-egzoz-mavi",
  "sema-debriyaj-pedal",
  // İlk Yardım Pozisyonları & Hayat Kurtarma Manevraları
  "pozisyon-koma",
  "pozisyon-sok",
  "pozisyon-gogus",
  "pozisyon-bas-cene",
  "pozisyon-omurilik",
  "manevra-rentek",
  "manevra-heimlich",
  "uygulama-turnike",
  "uygulama-kalp-masaji",
  "uygulama-ucgen-sargi",
  "iy-bebek-cpr",
  "iy-kanama-baski",
  "iy-bacak-atel",
  "iy-burun-kanama",
  // Trafik & Kavşaklar & Polis & Yol Çizgileri
  "kavsak-kontrolsuz",
  "kavsak-ananyol-tali",
  "kavsak-gecis-ustunlugu",
  "kavsak-donel",
  "kavsak-traktor",
  "polis-dur",
  "polis-gec",
  "polis-gece-dur",
  "polis-yavasla",
  "polis-hizlan",
  "yol-cizgisi-kesik",
  "yol-yavaslama-cizgisi",
  "yol-otoyol-giris",
  "yol-reflektor",
  "yol-sollama-yaya",
  "park-egim-inis",
  "yol-dar-karsilasma",
  "yol-hemzemin-gecit",
  "trafik-gece-far",
  // Trafik Adabı
  "adab-fermuar",
  "adab-yaya-saygi",
  "adab-takip-mesafesi",
] as const;

export type VisualKey = (typeof VISUAL_KEYS)[number];

export interface Question {
  /** Benzersiz kimlik. Örn: "tr-001", "iy-014", "mt-007", "ad-003" */
  id: string;
  category: Category;
  /** Soru kökü */
  text: string;
  /** Tam olarak 4 şık (A, B, C, D) */
  options: [string, string, string, string];
  /** Doğru şıkkın indeksi (0 = A, 3 = D) */
  answer: 0 | 1 | 2 | 3;
  /** Kısa, öğretici çözüm açıklaması (1-2 cümle) */
  explanation: string;
  /** Trafik işareti veya sınav görseli (geriye uyumluluk için sign de desteklenir) */
  sign?: SignKey;
  visual?: VisualKey;
  /** Sorunun sorulduğu e-sınav dönemi (yıl) */
  year?: number;
}

export const CATEGORY_META: Record<
  Category,
  { label: string; short: string; perExam: number; color: string }
> = {
  trafik: { label: "Trafik ve Çevre Bilgisi", short: "Trafik", perExam: 23, color: "#e11d2e" },
  ilkyardim: { label: "İlk Yardım Bilgisi", short: "İlk Yardım", perExam: 12, color: "#16a34a" },
  motor: { label: "Motor ve Araç Tekniği", short: "Araç Tekniği", perExam: 9, color: "#f59e0b" },
  adab: { label: "Trafik Adabı", short: "Trafik Adabı", perExam: 6, color: "#2563eb" },
};

export const EXAM_RULES = {
  totalQuestions: 50,
  durationMinutes: 45,
  passScore: 70,
} as const;
