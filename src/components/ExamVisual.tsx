import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ZoomIn } from "lucide-react";
import { CDN } from "../config/site";
import { EXAM_SIGN_SLUG, signImageUrl } from "../data/traffic-signs";
import type { SignKey, VisualKey } from "../data/types";
import { SIGN_KEYS } from "../data/types";
import { TrafficSign } from "./TrafficSign";
import { spring } from "./ui";

const RED = "#ff3b30";
const AMBER = "#ffaa00";
const GREEN = "#22d665";
const BLUE = "#2d8cff";

/**
 * 44 adet yüksek çözünürlüklü, profesyonel stüdyo & 3D eğitim illüstrasyonu.
 * Google Cloud Storage CDN üzerinden WebP olarak sunulur.
 */
const ILLUSTRATION_VISUALS: Partial<Record<VisualKey, { alt: string; file: string }>> = {
  // Motor & Araç Tekniği Şemaları
  "sema-motor-zamanlari": { alt: "Dört zamanlı motor çalışma prensibi kesit şeması", file: "sema-motor-zamanlari.webp" },
  "sema-aku-kutup": { alt: "12V otomobil aküsü ve kutup başları teknik görünümü", file: "sema-aku-kutup.webp" },
  "sema-lastik-asinma": { alt: "Lastik hava basıncına göre taban temas ve aşınma profilleri", file: "sema-lastik-asinma.webp" },
  "sema-yag-cubugu": { alt: "Motor yağ kontrol çubuğu MIN-MAX seviye göstergesi", file: "sema-yag-cubugu.webp" },
  "sema-kaput-ici": { alt: "Kaputu açık modern otomobil motor bölmesi temel parçaları", file: "sema-kaput-ici.webp" },
  "sema-sogutma-sistemi": { alt: "Otomobil motor soğutma sistemi radyatör, termostat ve devirdaim şeması", file: "sema-sogutma-sistemi.webp" },
  "sema-egzoz-mavi": { alt: "Araç egzozundan belirgin mavi duman çıkışı görünümü", file: "sema-egzoz-mavi.webp" },
  "sema-debriyaj-pedal": { alt: "Manuel vitesli araçta debriyaj, fren ve gaz pedalları", file: "sema-debriyaj-pedal.webp" },

  // İlk Yardım Pozisyonları & Manevralar
  "pozisyon-koma": { alt: "İlk yardım yarı yüzükoyun yan yatış pozisyonu", file: "pozisyon-koma.webp" },
  "pozisyon-sok": { alt: "İlk yardım sırtüstü ayaklar yükseltilmiş pozisyon", file: "pozisyon-sok.webp" },
  "pozisyon-gogus": { alt: "Göğüs yaralanmasında yarı oturur ilk yardım pozisyonu", file: "pozisyon-gogus.webp" },
  "pozisyon-bas-cene": { alt: "Soluk yolunu açmaya yönelik baş-çene manevrası", file: "pozisyon-bas-cene.webp" },
  "pozisyon-omurilik": { alt: "Sert sedyede baş-boyun-gövde ekseni sabitlenmiş yaralı", file: "pozisyon-omurilik.webp" },
  "manevra-rentek": { alt: "Araç içinden omurga eksenini koruyarak yaralı tahliyesi", file: "manevra-rentek.webp" },
  "manevra-heimlich": { alt: "Tam hava yolu tıkanıklığında arkadan karına bası manevrası", file: "manevra-heimlich.webp" },
  "uygulama-turnike": { alt: "Üst kola geniş bandaj ve sıkma çubuğu ile turnike uygulaması", file: "uygulama-turnike.webp" },
  "uygulama-kalp-masaji": { alt: "Yetişkinde dirsekler bükülmeden dik açılı göğüs basısı uygulaması", file: "uygulama-kalp-masaji.webp" },
  "uygulama-ucgen-sargi": { alt: "Kol kırığında üçgen sargı bezi ile tespit askısı", file: "uygulama-ucgen-sargi.webp" },
  "iy-bebek-cpr": { alt: "Bebeklerde iki parmakla uygulanan temel yaşam desteği kalp masajı", file: "iy-bebek-cpr.webp" },
  "iy-kanama-baski": { alt: "Vücuttaki ana atardamar kanama baskı noktaları şeması", file: "iy-kanama-baski.webp" },
  "iy-bacak-atel": { alt: "Uyluk ve bacak kırığında uzun dış atel tespiti uygulaması", file: "iy-bacak-atel.webp" },
  "iy-burun-kanama": { alt: "Burun kanamasında baş hafif öne eğik burun kanatlarına bası", file: "iy-burun-kanama.webp" },

  // Trafik, Kavşaklar, Polis İşaretleri & Yol Çizgileri
  "kavsak-kontrolsuz": { alt: "Kontrolsüz dört kollu kavşakta 1, 2 ve 3 numaralı araçlar", file: "kavsak-kontrolsuz.webp" },
  "kavsak-ananyol-tali": { alt: "Ana yol ve tali yol levhalı kavşakta 1 ve 2 numaralı araçlar", file: "kavsak-ananyol-tali.webp" },
  "kavsak-gecis-ustunlugu": { alt: "Kavşakta ambulans, itfaiye, polis ve sivil araç karşılaşması", file: "kavsak-gecis-ustunlugu.webp" },
  "kavsak-donel": { alt: "Dönel kavşak ada içi ve girişindeki 1 ve 2 numaralı araçlar", file: "kavsak-donel.webp" },
  "kavsak-traktor": { alt: "Kontrolsüz kavşakta karşılaşan tarım traktörü ve otomobil", file: "kavsak-traktor.webp" },
  "polis-dur": { alt: "Trafik polisinin sağ kolunu dik yukarı kaldırdığı işaret", file: "polis-dur.webp" },
  "polis-gec": { alt: "Trafik polisinin iki kolunu yanlara yatay açtığı işaret", file: "polis-gec.webp" },
  "polis-gece-dur": { alt: "Trafik polisinin gece ışıklı çubuğu göğüs hizasında yay şeklinde sallaması", file: "polis-gece-dur.webp" },
  "polis-yavasla": { alt: "Trafik polisinin yere paralel koluyla elini aşağı yukarı sallaması", file: "polis-yavasla.webp" },
  "polis-hizlan": { alt: "Trafik polisinin kolunu dirsekten bükerek seri hareket ettirmesi", file: "polis-hizlan.webp" },
  "yol-cizgisi-kesik": { alt: "Yan yana devamlı ve kesik çizgili iki şeritli karayolu", file: "yol-cizgisi-kesik.webp" },
  "yol-yavaslama-cizgisi": { alt: "Aralıkları giderek daralan enine beyaz yavaşlama uyarı çizgileri", file: "yol-yavaslama-cizgisi.webp" },
  "yol-otoyol-giris": { alt: "Otoyol hızlanma ve katılma şeridinden ana yola giriş yapan araç", file: "yol-otoyol-giris.webp" },
  "yol-reflektor": { alt: "Karayolunda arızalanan aracın önüne ve arkasına yerleştirilmiş üçgen reflektörler", file: "yol-reflektor.webp" },
  "yol-sollama-yaya": { alt: "Yaya geçidine yaklaşırken öndeki aracı sollamaya çalışan araç", file: "yol-sollama-yaya.webp" },
  "park-egim-inis": { alt: "İniş eğimli yolda ön tekerlekleri kaldırıma çevrilmiş park halinde araç", file: "park-egim-inis.webp" },
  "yol-dar-karsilasma": { alt: "Dar yolda şeridi park etmiş araçla kapalı sürücü ile karşıdan gelen araç", file: "yol-dar-karsilasma.webp" },
  "yol-hemzemin-gecit": { alt: "Bariyerleri kapalı ve ışıkları yanan demiryolu hemzemin geçidi", file: "yol-hemzemin-gecit.webp" },
  "trafik-gece-far": { alt: "Gece karşıdan gelen araçla karşılaşmada kısa huzmeli far aydınlatması", file: "trafik-gece-far.webp" },

  // Trafik Adabı
  "adab-fermuar": { alt: "Çok şeritli otoyolda acil yardım aracı için açılan kurtarma koridoru", file: "adab-fermuar.webp" },
  "adab-yaya-saygi": { alt: "Yaya geçidi önünde durup yayalara yol veren otomobil", file: "adab-yaya-saygi.webp" },
  "adab-takip-mesafesi": { alt: "Aynı şeritte güvenli takip mesafesi bırakan iki otomobil", file: "adab-takip-mesafesi.webp" },
};

export function isWideVisual(name: VisualKey): boolean {
  return Boolean(ILLUSTRATION_VISUALS[name]);
}

/** Sonraki soruların görsellerini arka planda önceden önbelleğe almak için CDN URL'sini döndürür */
export function getVisualImageUrl(name?: VisualKey): string | null {
  if (!name) return null;
  if (SIGN_KEYS.includes(name as SignKey)) {
    const slug = EXAM_SIGN_SLUG[name as SignKey];
    return slug ? signImageUrl(slug) : null;
  }
  const illus = ILLUSTRATION_VISUALS[name];
  return illus ? `${CDN}/exam/${illus.file}?v=2` : null;
}

interface IndicatorDef {
  aria: string;
  color: string;
  symbol: React.ReactNode;
}

/**
 * ISO 2575 Uluslararası Otomotiv Gösterge Paneli İkaz Lambaları.
 * Gerçek dijital kokpit LED parlaması ve metalik kadran çerçevesi ile sunulur.
 * Cevabı ifşa eden hiçbir alt yazı veya etiket içermez.
 */
const INDICATORS: Partial<Record<VisualKey, IndicatorDef>> = {
  "gosterge-yag": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: RED,
    symbol: (
      <g>
        {/* ISO 2575 Yağdanlık gövdesi + tutamak + uzun uç + damla */}
        <path
          d="M21 51 L29 45 L39 51 H59 L75 41 L78 44 L63 59 H33 L29 51 Z"
          stroke={RED}
          strokeWidth="3.8"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M23 49 L19 44 L23 39 L30 44" stroke={RED} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="42" y1="45" x2="54" y2="45" stroke={RED} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="48" y1="45" x2="48" y2="51" stroke={RED} strokeWidth="3.6" />
        <path d="M78 49 C78 49 83 56 83 59.5 C83 62.2 80.8 64.5 78 64.5 C75.2 64.5 73 62.2 73 59.5 C73 56 78 49 78 49 Z" fill={RED} />
      </g>
    ),
  },

  "gosterge-sarj": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: RED,
    symbol: (
      <g>
        <rect x="29" y="29" width="11" height="6" rx="1.5" fill={RED} />
        <rect x="60" y="29" width="11" height="6" rx="1.5" fill={RED} />
        <rect x="21" y="35" width="58" height="38" rx="4" stroke={RED} strokeWidth="4" fill="none" />
        <line x1="29" y1="54" x2="41" y2="54" stroke={RED} strokeWidth="4" strokeLinecap="round" />
        <line x1="65" y1="48" x2="65" y2="60" stroke={RED} strokeWidth="4" strokeLinecap="round" />
        <line x1="59" y1="54" x2="71" y2="54" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-hararet": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: RED,
    symbol: (
      <g>
        {/* Termometre gövdesi */}
        <line x1="50" y1="22" x2="50" y2="57" stroke={RED} strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="50" cy="60" r="6.5" fill={RED} />
        {/* Derece çentikleri */}
        <line x1="52" y1="28" x2="62" y2="28" stroke={RED} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="52" y1="37" x2="62" y2="37" stroke={RED} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="52" y1="46" x2="62" y2="46" stroke={RED} strokeWidth="3.2" strokeLinecap="round" />
        {/* Su dalgaları */}
        <path d="M23 64 Q31 59 38 64 M62 64 Q69 59 77 64" stroke={RED} strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <path d="M23 74 Q32 69 41 74 T59 74 T77 74" stroke={RED} strokeWidth="3.6" strokeLinecap="round" fill="none" />
      </g>
    ),
  },

  "gosterge-fren": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: RED,
    symbol: (
      <g>
        <circle cx="50" cy="50" r="22" stroke={RED} strokeWidth="4" fill="none" />
        <path d="M21 31 A31 31 0 0 0 21 69" stroke={RED} strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <path d="M79 31 A31 31 0 0 1 79 69" stroke={RED} strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <line x1="50" y1="36" x2="50" y2="53" stroke={RED} strokeWidth="4.8" strokeLinecap="round" />
        <circle cx="50" cy="62" r="2.8" fill={RED} />
      </g>
    ),
  },

  "gosterge-motor": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: AMBER,
    symbol: (
      <g>
        {/* ISO 2575 Check Engine motor bloğu */}
        <line x1="39" y1="30" x2="56" y2="30" stroke={AMBER} strokeWidth="4" strokeLinecap="round" />
        <line x1="47.5" y1="30" x2="47.5" y2="37" stroke={AMBER} strokeWidth="4" />
        <path
          d="M32 37 H61 L65 44 H72 L75 41 H80 V63 H75 L72 60 H65 L61 68 H41 L35 61 H28 V43 H32 Z"
          stroke={AMBER}
          strokeWidth="3.8"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="20" y1="42" x2="20" y2="62" stroke={AMBER} strokeWidth="3.8" strokeLinecap="round" />
        <line x1="20" y1="52" x2="28" y2="52" stroke={AMBER} strokeWidth="3.8" />
      </g>
    ),
  },

  "gosterge-lastik": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: AMBER,
    symbol: (
      <g>
        <path
          d="M32 69 C26 60 25 41 32 32 M68 69 C74 60 75 41 68 32"
          stroke={AMBER}
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M29 69 H71" stroke={AMBER} strokeWidth="4" strokeLinecap="round" />
        <path d="M35 69 V75 M45 69 V75 M55 69 V75 M65 69 V75" stroke={AMBER} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="50" y1="34" x2="50" y2="51" stroke={AMBER} strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="50" cy="60" r="2.8" fill={AMBER} />
      </g>
    ),
  },

  "gosterge-kizdirma": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: AMBER,
    symbol: (
      <g>
        {/* ISO 2575 Dizel kızdırma bujisi çift halka sarmal */}
        <path
          d="M20 62 H34 C42 62 45 36 39 36 C33 36 36 62 46 62 C56 62 59 36 53 36 C47 36 50 62 60 62 C68 62 72 62 80 62"
          stroke={AMBER}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    ),
  },

  "gosterge-yakit": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: AMBER,
    symbol: (
      <g>
        <rect x="28" y="28" width="30" height="44" rx="4" stroke={AMBER} strokeWidth="3.8" fill="none" />
        <rect x="34" y="34" width="18" height="14" rx="2" fill={AMBER} opacity="0.28" stroke={AMBER} strokeWidth="2.4" />
        <line x1="24" y1="73" x2="62" y2="73" stroke={AMBER} strokeWidth="4" strokeLinecap="round" />
        <path d="M58 43 H65 C68 43 70 46 70 50 V63 C70 67 76 67 76 63 V43 L69 34" stroke={AMBER} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
  },

  "gosterge-uzun-far": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: BLUE,
    symbol: (
      <g>
        <path d="M53 31 C67 31 76 39 76 50 C76 61 67 69 53 69 C50 69 49 67 49 64 V36 C49 33 50 31 53 31 Z" stroke={BLUE} strokeWidth="4" fill={BLUE} fillOpacity="0.16" />
        <line x1="21" y1="35" x2="41" y2="35" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
        <line x1="21" y1="45" x2="41" y2="45" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
        <line x1="21" y1="55" x2="41" y2="55" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
        <line x1="21" y1="65" x2="41" y2="65" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-kisa-far": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: GREEN,
    symbol: (
      <g>
        <path d="M54 31 C68 31 77 39 77 50 C77 61 68 69 54 69 C51 69 50 67 50 64 V36 C50 33 51 31 54 31 Z" stroke={GREEN} strokeWidth="4" fill={GREEN} fillOpacity="0.16" />
        <line x1="22" y1="41" x2="42" y2="34" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="52" x2="42" y2="45" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="63" x2="42" y2="56" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="74" x2="42" y2="67" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-sis": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: GREEN,
    symbol: (
      <g>
        <path d="M56 31 C69 31 78 39 78 50 C78 61 69 69 56 69 C53 69 52 67 52 64 V36 C52 33 53 31 56 31 Z" stroke={GREEN} strokeWidth="4" fill={GREEN} fillOpacity="0.16" />
        <path d="M37 29 Q42 38 37 47 T37 65 T37 74" stroke={GREEN} strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <line x1="21" y1="43" x2="45" y2="36" stroke={GREEN} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="21" y1="55" x2="45" y2="48" stroke={GREEN} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="21" y1="67" x2="45" y2="60" stroke={GREEN} strokeWidth="3.6" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-rezistans": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: AMBER,
    symbol: (
      <g>
        <rect x="20" y="34" width="60" height="40" rx="4" stroke={AMBER} strokeWidth="4" fill="none" />
        {[36, 50, 64].map((x) => (
          <g key={x}>
            <path d={`M${x} 66 Q${x - 4} 57 ${x} 49 T${x} 30`} stroke={AMBER} strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <polygon points={`${x},23 ${x - 4},31 ${x + 4},31`} fill={AMBER} />
          </g>
        ))}
      </g>
    ),
  },

  "gosterge-abs": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: AMBER,
    symbol: (
      <g>
        <circle cx="50" cy="50" r="23" stroke={AMBER} strokeWidth="3.8" fill="none" />
        <path d="M20 31 A32 32 0 0 0 20 69" stroke={AMBER} strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M80 31 A32 32 0 0 1 80 69" stroke={AMBER} strokeWidth="4" strokeLinecap="round" fill="none" />
        <text
          x="50"
          y="55.5"
          fill={AMBER}
          fontSize="15.5"
          fontWeight="900"
          letterSpacing="0.5"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          ABS
        </text>
      </g>
    ),
  },

  "gosterge-kemer": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: RED,
    symbol: (
      <g>
        {/* ISO 2575 Emniyet Kemeri ikazı */}
        <circle cx="54" cy="27" r="7" fill={RED} />
        <path
          d="M42 38 C36 38 34 44 35 54 L37 74 H51 L52 60 H65 L68 74 H76 L72 52 C71 48 67 46 61 46 H50 L49 38 Z"
          stroke={RED}
          strokeWidth="3.6"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Çapraz kemer bandı */}
        <line x1="36" y1="36" x2="62" y2="62" stroke={RED} strokeWidth="5.2" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-sinyal": {
    aria: "Araç gösterge paneli ikaz lambası",
    color: GREEN,
    symbol: (
      <g>
        {/* ISO 2575 Sağ-Sol Dönüş Sinyal Okları */}
        <path d="M43 44 H32 V35 L16 50 L32 65 V56 H43 Z" fill={GREEN} />
        <path d="M57 44 H68 V35 L84 50 L68 65 V56 H57 Z" fill={GREEN} />
      </g>
    ),
  },
};

function DashboardIndicator({ def, className = "" }: { def: IndicatorDef; className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div
      role="img"
      aria-label={def.aria}
      className={`relative grid size-36 sm:size-40 place-items-center overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#131722] to-[#080a0f] p-3 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`}
    >
      {/* Yumuşak kokpit LED ambient parlaması */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{ background: `radial-gradient(circle at 50% 50%, ${def.color}, transparent 68%)` }}
        aria-hidden
      />
      <svg viewBox="0 0 100 100" className="relative z-10 size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id={`${uid}-glow`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`${uid}-bezel`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Fırçalanmış metalik kadran halkası */}
        <circle cx="50" cy="50" r="46" fill="#090c12" stroke={`url(#${uid}-bezel)`} strokeWidth="2.5" />
        <circle cx="50" cy="50" r="42" fill="none" stroke={def.color} strokeOpacity="0.22" strokeWidth="1" />

        {/* Parlayan LED sembol */}
        <g filter={`url(#${uid}-glow)`}>{def.symbol}</g>

        {/* Cam üst yansıma */}
        <path
          d="M16 36 C25 18 75 18 84 36 C68 29 32 29 16 36 Z"
          fill="#ffffff"
          opacity="0.06"
        />
      </svg>
    </div>
  );
}

function IllustrationCard({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setZoomed(true)}
        aria-label={`${alt} — büyütmek için dokunun`}
        className={`group relative block w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0d1118] shadow-[0_16px_40px_-14px_rgba(0,0,0,0.75)] transition-all hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-brand ${className}`}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-white/[0.03]">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-white/[0.03] via-white/[0.08] to-white/[0.03]" />
          )}
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`size-full object-cover transition-all duration-500 group-hover:scale-[1.02] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* Köşede şık büyütme göstergesi */}
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white/85 backdrop-blur-md transition-opacity group-hover:bg-black/85">
            <ZoomIn className="size-3.5" />
            <span>Büyüt</span>
          </span>
        </div>
      </button>

      {/* Tam ekran Zoom Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomed(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={spring}
              className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0b0e14] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Görseli kapat"
                className="absolute top-3 right-3 z-20 grid size-10 place-items-center rounded-full border border-white/15 bg-black/70 text-white/85 backdrop-blur-md transition-colors hover:bg-black hover:text-white"
              >
                <X className="size-5" />
              </button>
              <img
                src={src}
                alt={alt}
                className="max-h-[85vh] w-full object-contain"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export interface ExamVisualProps {
  name: VisualKey;
  className?: string;
}

export function ExamVisual({ name, className = "" }: ExamVisualProps) {
  // 1. KGM Standart Trafik İşaret Levhaları
  if (SIGN_KEYS.includes(name as SignKey)) {
    return (
      <div
        className={`relative grid size-36 sm:size-40 place-items-center overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#151a24] to-[#0b0e14] p-3 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`}
      >
        <TrafficSign name={name as SignKey} size={126} />
      </div>
    );
  }

  // 2. Profesyonel 3D / Medikal / Teknik Eğitim İllüstrasyonları (GCS CDN)
  const illus = ILLUSTRATION_VISUALS[name];
  if (illus) {
    return <IllustrationCard src={`${CDN}/exam/${illus.file}?v=2`} alt={illus.alt} className={className} />;
  }

  // 3. ISO 2575 Dijital Kokpit Gösterge İkaz Lambaları
  const indicator = INDICATORS[name];
  if (indicator) {
    return <DashboardIndicator def={indicator} className={className} />;
  }

  return null;
}
