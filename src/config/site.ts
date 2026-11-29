/**
 * Batu Sürücü Kursu — merkezi site ayarları.
 * İletişim bilgileri, adres ve sosyal medya tek yerden yönetilir.
 */
export const CDN = "https://storage.googleapis.com/eycodex/batu-surucu-kursu/assets";

export const SITE = {
  name: "Batu Sürücü Kursu",
  shortName: "Batu Kurs",
  city: "Kırşehir",
  phone: "0 (555) 000 00 00",
  phoneHref: "tel:+905550000000",
  whatsapp: "905550000000",
  email: "info@batusurucukursu.com",
  address: "Cumhuriyet Mah. Ankara Cad. No: 24, Merkez / Kırşehir",
  mapsQuery: "Batu Sürücü Kursu Kırşehir",
  hours: [
    { day: "Pazartesi – Cuma", time: "08:30 – 19:00" },
    { day: "Cumartesi", time: "09:00 – 17:00" },
    { day: "Pazar", time: "Direksiyon eğitimi (randevulu)" },
  ],
  social: {
    instagram: "https://instagram.com/batusurucukursu",
  },
  stats: {
    graduates: 4800,
    passRate: 94,
    years: 18,
    instructors: 12,
  },
} as const;

export const LOGO = {
  sm: `${CDN}/logo-280.webp`,
  md: `${CDN}/logo-560.webp`,
  lg: `${CDN}/logo.webp`,
  png: `${CDN}/logo.png`,
  og: `${CDN}/og-image.jpg`,
};

export const IMAGES = {
  heroBgCockpit: `${CDN}/images/hero-bg-cockpit.webp`,
  heroBgHighway: `${CDN}/images/hero-bg-highway.webp`,
  heroCampus: `${CDN}/images/hero-campus.webp`,
  heroAction: `${CDN}/images/hero-action.webp`,
  heroDriver: `${CDN}/images/hero-driver.webp`,
  trainingFleet: `${CDN}/images/training-fleet.webp`,
  motorcycleCourse: `${CDN}/images/motorcycle-course.webp`,
  drivingClassroom: `${CDN}/images/driving-classroom.webp`,
  examStudy: `${CDN}/images/exam-study.webp`,
} as const;

export const whatsappLink = (text = "Merhaba, ehliyet kursu hakkında bilgi almak istiyorum.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** MEB'in resmî e-sınav deneme uygulaması (sorular MEB'e aittir, kendi sitesinde çözülür) */
export const MEB_LINKS = {
  deneme: "https://esinavdeneme.meb.gov.tr/",
  odsgm: "https://odsgm.meb.gov.tr/",
};

/** Ana sayfada gösterilen soru bankası büyüklüğü (src/data altındaki toplam soru) */
export const QUESTION_COUNT_LABEL = "500";
