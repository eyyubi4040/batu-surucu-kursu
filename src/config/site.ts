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
  address: "Nasuhdede Mah. Ankara Cad. No: 24, Merkez / Kırşehir",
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
  sm: `${CDN}/logo-280.webp?v=2`,
  md: `${CDN}/logo-560.webp?v=2`,
  lg: `${CDN}/logo.webp`,
  png: `${CDN}/logo.png`,
  og: `${CDN}/og-share.jpg`,
  agency: `${CDN}/kirsehirwebdesign-logo.webp?v=2`,
};

export const IMAGES = {
  heroBgCockpit: `${CDN}/images/hero-bg-cockpit.webp?v=2`,
  heroBgHighway: `${CDN}/images/hero-bg-highway.webp?v=2`,
  heroBgTrafficSigns: `${CDN}/images/hero-bg-traffic-signs.webp`,
  heroCampus: `${CDN}/images/hero-campus.webp?v=2`,
  heroAction: `${CDN}/images/hero-action.webp?v=2`,
  heroDriver: `${CDN}/images/hero-driver.webp?v=2`,
  trainingFleet: `${CDN}/images/training-fleet.webp?v=2`,
  motorcycleCourse: `${CDN}/images/motorcycle-course.webp?v=2`,
  drivingClassroom: `${CDN}/images/driving-classroom.webp?v=2`,
  examStudy: `${CDN}/images/exam-study.webp?v=2`,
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
