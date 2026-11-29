export interface License {
  code: string;
  title: string;
  age: string;
  vehicle: string;
  description: string;
  features: string[];
  popular?: boolean;
  accent: string;
}

export const LICENSES: License[] = [
  {
    code: "B",
    title: "Otomobil (Manuel)",
    age: "18 yaş",
    vehicle: "Otomobil, kamyonet (3.500 kg'a kadar)",
    description: "En çok tercih edilen sınıf. Otomobil ve hafif ticari araçları kullanma yetkisi verir.",
    features: ["Online + sınıf içi teorik eğitim", "Yeni model manuel araçlar", "Sınav güzergâhında direksiyon", "Ücretsiz e-sınav deneme sistemi"],
    popular: true,
    accent: "#e11d2e",
  },
  {
    code: "B",
    title: "Otomobil (Otomatik)",
    age: "18 yaş",
    vehicle: "Otomatik vites otomobil",
    description: "Şehir içi sürüşü kolaylaştıran otomatik vites eğitim aracıyla direksiyon dersleri.",
    features: ["Otomatik vites eğitim araçları", "Şehir içi trafik pratiği", "Esnek ders saatleri", "Park ve manevra odaklı program"],
    accent: "#ffb400",
  },
  {
    code: "A2",
    title: "Motosiklet",
    age: "18 yaş",
    vehicle: "Gücü 35 kW'ı geçmeyen motosikletler",
    description: "Motosiklet tutkunları için güvenli sürüş tekniklerine odaklı eğitim.",
    features: ["Koruyucu ekipman desteği", "Kapalı pist çalışması", "Denge ve slalom eğitimi", "Trafikte güvenli sürüş"],
    accent: "#2563eb",
  },
  {
    code: "A1",
    title: "Hafif Motosiklet",
    age: "16 yaş",
    vehicle: "125 cc ve 11 kW'a kadar motosikletler",
    description: "Gençler için ilk motosiklet ehliyeti. Kurye ve günlük ulaşım için ideal.",
    features: ["Temel motosiklet hâkimiyeti", "Pist ve trafik eğitimi", "Uygun ödeme seçenekleri", "Hızlı sınav takvimi"],
    accent: "#16a34a",
  },
  {
    code: "A",
    title: "Motosiklet (Sınırsız)",
    age: "24 yaş (A2 ile 2 yıl sonra 20)",
    vehicle: "Tüm motosikletler",
    description: "Motor gücü sınırlaması olmadan tüm motosikletleri kullanma yetkisi.",
    features: ["İleri sürüş teknikleri", "Yüksek hız güvenliği", "Viraj ve fren eğitimi", "Uzman motosiklet eğitmeni"],
    accent: "#8b5cf6",
  },
  {
    code: "M",
    title: "Motorlu Bisiklet",
    age: "16 yaş",
    vehicle: "Motorlu bisiklet (moped)",
    description: "50 cc'ye kadar motorlu bisikletler için temel sürücü belgesi.",
    features: ["Kısa eğitim süresi", "Temel trafik kuralları", "Pratik direksiyon", "Gençlere özel program"],
    accent: "#06b6d4",
  },
  {
    code: "BE",
    title: "Otomobil + Römork",
    age: "18 yaş",
    vehicle: "B sınıfı araç + 750 kg üzeri römork",
    description: "Karavan ve römork çekmek isteyen B sınıfı sürücüler için.",
    features: ["Römork bağlama eğitimi", "Geri manevra çalışması", "Yük güvenliği", "B sınıfı sahiplerine özel"],
    accent: "#f97316",
  },
  {
    code: "C",
    title: "Kamyon",
    age: "21 yaş",
    vehicle: "Kamyon ve çekici olmayan ağır vasıta",
    description: "Profesyonel sürücülük kariyeri için ağır vasıta eğitimi.",
    features: ["Ağır vasıta tekniği", "Yükleme kuralları", "Takograf bilgisi", "Mesleki kariyer yönlendirmesi"],
    accent: "#64748b",
  },
  {
    code: "D",
    title: "Otobüs",
    age: "24 yaş",
    vehicle: "Otobüs",
    description: "Yolcu taşımacılığında profesyonel kariyer için otobüs sürücü belgesi.",
    features: ["Yolcu güvenliği", "Büyük araç manevraları", "Uzun yol sürüş teknikleri", "Mesleki yeterlilik bilgilendirmesi"],
    accent: "#0ea5e9",
  },
];
