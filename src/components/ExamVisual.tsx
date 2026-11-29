import type { VisualKey } from "../data/types";
import { SIGN_KEYS, type SignKey } from "../data/types";
import { TrafficSign } from "./TrafficSign";

const RED = "#ef4444";
const AMBER = "#f59e0b";
const GREEN = "#22c55e";
const BLUE = "#3b82f6";
const WHITE = "#ffffff";
const GRAY = "#94a3b8";
const DARK_BG = "#0f131a";
const ROAD = "#1e293b";
const CAR_BLUE = "#38bdf8";
const CAR_RED = "#f43f5e";
const CAR_YELLOW = "#facc15";

export interface ExamVisualProps {
  name: VisualKey;
  className?: string;
}

export function ExamVisual({ name, className = "" }: ExamVisualProps) {
  // Trafik levhası ise TrafficSign bileşenini kullan
  if (SIGN_KEYS.includes(name as SignKey)) {
    return <TrafficSign name={name as SignKey} size={130} className={className} />;
  }

  const visual = VISUALS[name];
  if (!visual) return null;

  return (
    <div
      role="img"
      aria-label={visual.title}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0c1017] p-2.5 shadow-lg ${
        visual.wide ? "w-full max-w-[340px] sm:max-w-[400px]" : "size-32 sm:size-36"
      } ${className}`}
    >
      <svg
        viewBox={visual.viewBox}
        className="size-full max-h-[180px] drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {visual.body}
      </svg>
      {visual.badge && (
        <span className="absolute bottom-1.5 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-white/70 backdrop-blur-xs">
          {visual.badge}
        </span>
      )}
    </div>
  );
}

interface VisualDef {
  title: string;
  viewBox: string;
  wide?: boolean;
  badge?: string;
  body: React.ReactNode;
}

const VISUALS: Partial<Record<VisualKey, VisualDef>> = {
  // ─────────────────────────────────────────────────────────────
  // 1. MOTOR & ARAÇ TEKNİĞİ: GÖSTERGE İKAZ LAMBALARI
  // ─────────────────────────────────────────────────────────────

  "gosterge-yag": {
    title: "Yağ basıncı ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Yağ Basıncı",
    body: (
      <g>
        {/* Gösterge Arka Plan Halkası */}
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={RED} strokeWidth="3" opacity="0.6" />
        {/* Yağdanlık Sembolü */}
        <path
          d="M28 54 H62 C68 54 72 48 70 42 C68 36 60 36 56 40 L50 46 H34 L26 38 L22 41 L28 47 V62 H66 V56"
          stroke={RED}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Damlayan Yağ Damlası */}
        <path d="M74 52 C74 52 78 57 78 60 C78 62.5 76 64 74 64 C72 64 70 62.5 70 60 C70 57 74 52 74 52 Z" fill={RED} />
      </g>
    ),
  },

  "gosterge-sarj": {
    title: "Şarj sistemi (Akü) ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Akü / Şarj",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={RED} strokeWidth="3" opacity="0.6" />
        {/* Akü Kutup Başları */}
        <rect x="30" y="30" width="10" height="6" rx="2" fill={RED} />
        <rect x="60" y="30" width="10" height="6" rx="2" fill={RED} />
        {/* Akü Gövdesi */}
        <rect x="22" y="36" width="56" height="36" rx="4" stroke={RED} strokeWidth="4" fill="none" />
        {/* Eksi İşareti */}
        <line x1="30" y1="54" x2="40" y2="54" stroke={RED} strokeWidth="4" strokeLinecap="round" />
        {/* Artı İşareti */}
        <line x1="65" y1="49" x2="65" y2="59" stroke={RED} strokeWidth="4" strokeLinecap="round" />
        <line x1="60" y1="54" x2="70" y2="54" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-hararet": {
    title: "Hararet / Soğutma suyu ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Hararet",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={RED} strokeWidth="3" opacity="0.6" />
        {/* Termometre */}
        <path d="M48 24 V52 A8 8 0 1 0 56 52 V24 A4 4 0 0 0 48 24 Z" stroke={RED} strokeWidth="3" fill="none" />
        <circle cx="52" cy="58" r="4.5" fill={RED} />
        <line x1="52" y1="58" x2="52" y2="34" stroke={RED} strokeWidth="3" strokeLinecap="round" />
        {/* Termometre Kademeleri */}
        <line x1="56" y1="32" x2="60" y2="32" stroke={RED} strokeWidth="2.5" />
        <line x1="56" y1="38" x2="60" y2="38" stroke={RED} strokeWidth="2.5" />
        {/* Dalgalı Su Seviyesi */}
        <path d="M22 72 Q36 67 50 72 T78 72" stroke={RED} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M22 78 Q36 73 50 78 T78 78" stroke={RED} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-fren": {
    title: "Fren sistemi / El freni ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Fren Sistemi",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={RED} strokeWidth="3" opacity="0.6" />
        {/* Daire */}
        <circle cx="50" cy="50" r="22" stroke={RED} strokeWidth="4" fill="none" />
        {/* Fren Balata Yayları / Parantezler */}
        <path d="M20 34 A28 28 0 0 0 20 66" stroke={RED} strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M80 34 A28 28 0 0 1 80 66" stroke={RED} strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Ünlem İşareti */}
        <line x1="50" y1="38" x2="50" y2="54" stroke={RED} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="50" cy="62" r="2.5" fill={RED} />
      </g>
    ),
  },

  "gosterge-motor": {
    title: "Motor arıza ikaz lambası (Check Engine)",
    viewBox: "0 0 100 100",
    badge: "Motor Arıza",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={AMBER} strokeWidth="3" opacity="0.6" />
        {/* Motor Silüeti */}
        <path
          d="M26 42 H34 V34 H50 V42 H64 L74 52 V64 H68 V70 H58 V64 H38 V70 H28 V58 H22 V48 H26 Z"
          stroke={AMBER}
          strokeWidth="4"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Pervane / Fan Aksı */}
        <path d="M16 45 L22 49 L16 53" stroke={AMBER} strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="48" cy="53" r="3" fill={AMBER} />
      </g>
    ),
  },

  "gosterge-lastik": {
    title: "Lastik hava basıncı ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Lastik Basıncı",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={AMBER} strokeWidth="3" opacity="0.6" />
        {/* Lastik Profili & Dişler */}
        <path
          d="M30 68 L26 44 C26 30 36 24 50 24 C64 24 74 30 74 44 L70 68"
          stroke={AMBER}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Taban Tırtıkları */}
        <path d="M28 72 H72 M33 72 V76 M42 72 V76 M50 72 V76 M58 72 V76 M67 72 V76" stroke={AMBER} strokeWidth="3" />
        {/* Ortadaki Ünlem */}
        <line x1="50" y1="36" x2="50" y2="52" stroke={AMBER} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="50" cy="60" r="2.5" fill={AMBER} />
      </g>
    ),
  },

  "gosterge-kizdirma": {
    title: "Dizel ön ısıtma (kızdırma bujisi) lambası",
    viewBox: "0 0 100 100",
    badge: "Kızdırma Bujisi",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={AMBER} strokeWidth="3" opacity="0.6" />
        {/* Çift Sarmal Bobin */}
        <path
          d="M26 62 C26 42 38 34 44 48 C48 34 60 42 60 62 M44 54 C48 38 60 34 66 48 C70 36 78 44 78 62"
          stroke={AMBER}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    ),
  },

  "gosterge-yakit": {
    title: "Yakıt seviyesi ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Yakıt Az",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={AMBER} strokeWidth="3" opacity="0.6" />
        {/* Pompa Gövdesi */}
        <rect x="28" y="32" width="30" height="42" rx="4" stroke={AMBER} strokeWidth="4" fill="none" />
        {/* Pompa Gösterge Penceresi */}
        <rect x="34" y="38" width="18" height="12" rx="2" fill={AMBER} opacity="0.3" />
        {/* Hortum & Tabanca */}
        <path d="M58 42 H66 C70 42 74 46 74 52 V64 L68 58 V52" stroke={AMBER} strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    ),
  },

  "gosterge-uzun-far": {
    title: "Uzun huzmeli far (100 m) ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Uzun Far (Mavi)",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={BLUE} strokeWidth="3" opacity="0.6" />
        {/* Far Kubbesi */}
        <path d="M68 32 C54 32 46 40 46 50 C46 60 54 68 68 68 Z" fill={BLUE} />
        {/* Yatay Düz Işınlar */}
        <line x1="18" y1="36" x2="38" y2="36" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
        <line x1="18" y1="45" x2="38" y2="45" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
        <line x1="18" y1="54" x2="38" y2="54" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
        <line x1="18" y1="63" x2="38" y2="63" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-kisa-far": {
    title: "Kısa huzmeli far (25 m) ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Kısa Far (Yeşil)",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={GREEN} strokeWidth="3" opacity="0.6" />
        {/* Far Kubbesi */}
        <path d="M68 32 C54 32 46 40 46 50 C46 60 54 68 68 68 Z" fill={GREEN} />
        {/* Eğik Aşağı Işınlar */}
        <line x1="22" y1="30" x2="38" y2="40" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="42" x2="38" y2="52" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="54" x2="38" y2="64" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="66" x2="38" y2="76" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-sis": {
    title: "Ön sis lambası ikaz ışığı",
    viewBox: "0 0 100 100",
    badge: "Sis Lambası",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={GREEN} strokeWidth="3" opacity="0.6" />
        {/* Far */}
        <path d="M70 32 C56 32 48 40 48 50 C48 60 56 68 70 68 Z" fill={GREEN} />
        {/* Dalgalı Dikey Çizgi */}
        <path d="M38 28 Q42 38 38 48 T38 72" stroke={GREEN} strokeWidth="3" fill="none" />
        {/* Işınlar */}
        <line x1="20" y1="38" x2="44" y2="44" stroke={GREEN} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="20" y1="50" x2="44" y2="56" stroke={GREEN} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="20" y1="62" x2="44" y2="68" stroke={GREEN} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
  },

  "gosterge-rezistans": {
    title: "Arka cam rezistansı ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "Arka Cam Rezistans",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={AMBER} strokeWidth="3" opacity="0.6" />
        {/* Dikdörtgen Cam Çerçevesi */}
        <rect x="20" y="28" width="60" height="44" rx="4" stroke={AMBER} strokeWidth="4" fill="none" />
        {/* 3 Adet Kıvrımlı Ok */}
        <path d="M35 62 Q30 48 35 38" stroke={AMBER} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M50 62 Q45 48 50 38" stroke={AMBER} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M65 62 Q60 48 65 38" stroke={AMBER} strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    ),
  },

  "gosterge-abs": {
    title: "ABS fren sistemi arıza ikaz lambası",
    viewBox: "0 0 100 100",
    badge: "ABS İkazı",
    body: (
      <g>
        <circle cx="50" cy="50" r="44" fill={DARK_BG} stroke={AMBER} strokeWidth="3" opacity="0.6" />
        <circle cx="50" cy="50" r="22" stroke={AMBER} strokeWidth="3.5" fill="none" />
        <path d="M20 34 A28 28 0 0 0 20 66" stroke={AMBER} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M80 34 A28 28 0 0 1 80 66" stroke={AMBER} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <text x="50" y="55" fill={AMBER} fontSize="14" fontWeight="900" textAnchor="middle">
          ABS
        </text>
      </g>
    ),
  },

  // ─────────────────────────────────────────────────────────────
  // 2. MOTOR ŞEMALARI: 4 ZAMAN, AKÜ, LASTİK, YAĞ ÇUBUĞU
  // ─────────────────────────────────────────────────────────────

  "sema-motor-zamanlari": {
    title: "Dört zamanlı motor çalışma prensibi şeması",
    viewBox: "0 0 360 160",
    wide: true,
    badge: "Motor Zamanları",
    body: (
      <g>
        {/* 4 Silindir Kovanı */}
        {[0, 1, 2, 3].map((idx) => {
          const x = 20 + idx * 85;
          const labels = ["1. Emme", "2. Sıkıştırma", "3. Ateşleme (İş)", "4. Egzoz"];
          const isAtesleme = idx === 2;
          return (
            <g key={idx}>
              {/* Silindir gövdesi */}
              <rect x={x} y="30" width="65" height="90" rx="3" stroke={GRAY} strokeWidth="2.5" fill={DARK_BG} />
              {/* Piston */}
              <rect
                x={x + 7}
                y={idx % 2 === 0 ? "75" : "50"}
                width="51"
                height="28"
                rx="2"
                fill={isAtesleme ? RED : CAR_BLUE}
                opacity="0.8"
              />
              {/* Buji / Enjektör üstte */}
              <line x1={x + 32.5} y1="20" x2={x + 32.5} y2="30" stroke={AMBER} strokeWidth="3" />
              {/* Kıvılcım (3. Zaman) */}
              {isAtesleme && (
                <path
                  d={`M${x + 30} 34 L${x + 35} 38 L${x + 31} 42 L${x + 36} 46`}
                  stroke={AMBER}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
              {/* Supaplar */}
              <line x1={x + 18} y1="30" x2={x + 18} y2={idx === 0 ? "38" : "30"} stroke={WHITE} strokeWidth="2.5" />
              <line x1={x + 47} y1="30" x2={x + 47} y2={idx === 3 ? "38" : "30"} stroke={WHITE} strokeWidth="2.5" />
              {/* Başlık */}
              <text x={x + 32.5} y="138" fill={isAtesleme ? RED : WHITE} fontSize="11" fontWeight="700" textAnchor="middle">
                {labels[idx]}
              </text>
            </g>
          );
        })}
      </g>
    ),
  },

  "sema-aku-kutup": {
    title: "Akü kutup başları ve bağlantı şeması",
    viewBox: "0 0 240 140",
    wide: true,
    badge: "Akü Kutup Başları",
    body: (
      <g>
        {/* Akü Gövdesi */}
        <rect x="40" y="35" width="160" height="85" rx="6" fill={DARK_BG} stroke={WHITE} strokeWidth="3" />
        {/* Akü Hücre Kapakları */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={62 + i * 23} cy="48" r="4.5" fill={GRAY} />
        ))}
        {/* Artı Kutup (Kalın / Kırmızı) */}
        <rect x="55" y="24" width="16" height="11" rx="2" fill={RED} />
        <text x="63" y="78" fill={RED} fontSize="20" fontWeight="900" textAnchor="middle">
          +
        </text>
        <text x="63" y="100" fill={RED} fontSize="9" fontWeight="bold" textAnchor="middle">
          (Kalın)
        </text>
        {/* Eksi Kutup (İnce / Mavi) */}
        <rect x="169" y="26" width="12" height="9" rx="2" fill={BLUE} />
        <text x="175" y="78" fill={BLUE} fontSize="24" fontWeight="900" textAnchor="middle">
          -
        </text>
        <text x="175" y="100" fill={BLUE} fontSize="9" fontWeight="bold" textAnchor="middle">
          (İnce)
        </text>
      </g>
    ),
  },

  "sema-lastik-asinma": {
    title: "Lastik hava basıncı ve taban aşınması şeması",
    viewBox: "0 0 320 130",
    wide: true,
    badge: "Lastik Aşınması",
    body: (
      <g>
        {/* 1. Fazla Basınç (Ortadan Aşınma) */}
        <g transform="translate(10, 10)">
          <rect x="10" y="15" width="75" height="65" rx="10" fill={DARK_BG} stroke={WHITE} strokeWidth="2" />
          <path d="M22 80 Q47 70 73 80" stroke={RED} strokeWidth="5" fill="none" />
          <text x="47" y="100" fill={WHITE} fontSize="10" fontWeight="700" textAnchor="middle">
            Fazla Basınç
          </text>
          <text x="47" y="112" fill={AMBER} fontSize="9" textAnchor="middle">
            (Ortadan aşınır)
          </text>
        </g>
        {/* 2. Doğru Basınç (Dengeli) */}
        <g transform="translate(115, 10)">
          <rect x="10" y="15" width="75" height="65" rx="10" fill={DARK_BG} stroke={GREEN} strokeWidth="2.5" />
          <line x1="22" y1="80" x2="73" y2="80" stroke={GREEN} strokeWidth="5" />
          <text x="47" y="100" fill={GREEN} fontSize="10" fontWeight="700" textAnchor="middle">
            Normal Basınç
          </text>
          <text x="47" y="112" fill={GREEN} fontSize="9" textAnchor="middle">
            (Düzgün aşınma)
          </text>
        </g>
        {/* 3. Düşük Basınç (Kenarlardan Aşınma) */}
        <g transform="translate(220, 10)">
          <rect x="10" y="15" width="75" height="65" rx="10" fill={DARK_BG} stroke={WHITE} strokeWidth="2" />
          <path d="M22 76 Q47 84 73 76" stroke={RED} strokeWidth="5" fill="none" />
          <text x="47" y="100" fill={WHITE} fontSize="10" fontWeight="700" textAnchor="middle">
            Az Basınç
          </text>
          <text x="47" y="112" fill={AMBER} fontSize="9" textAnchor="middle">
            (Kenardan aşınır)
          </text>
        </g>
      </g>
    ),
  },

  "sema-yag-cubugu": {
    title: "Motor yağ çubuğu seviye kontrolü şeması",
    viewBox: "0 0 240 100",
    wide: true,
    badge: "Yağ Çubuğu",
    body: (
      <g>
        {/* Yağ Çubuğu Sapı */}
        <circle cx="25" cy="50" r="14" stroke={AMBER} strokeWidth="4" fill="none" />
        {/* Metal Çubuk Gövdesi */}
        <line x1="39" y1="50" x2="215" y2="50" stroke={GRAY} strokeWidth="6" strokeLinecap="round" />
        {/* Yağ Seviyesi Bölgesi */}
        <rect x="140" y="47" width="55" height="6" fill={AMBER} />
        {/* Min ve Max Çentikleri */}
        <line x1="140" y1="42" x2="140" y2="58" stroke={RED} strokeWidth="3" />
        <line x1="195" y1="42" x2="195" y2="58" stroke={GREEN} strokeWidth="3" />
        {/* Etiketler */}
        <text x="140" y="34" fill={RED} fontSize="10" fontWeight="900" textAnchor="middle">
          MIN
        </text>
        <text x="195" y="34" fill={GREEN} fontSize="10" fontWeight="900" textAnchor="middle">
          MAX
        </text>
        <text x="167" y="74" fill={AMBER} fontSize="10" fontWeight="700" textAnchor="middle">
          İdeal Yağ Seviyesi
        </text>
      </g>
    ),
  },

  // ─────────────────────────────────────────────────────────────
  // 3. İLK YARDIM POZİSYONLARI & HAYAT KURTARMA MANEVRALARI
  // ─────────────────────────────────────────────────────────────

  "pozisyon-koma": {
    title: "Koma pozisyonu (Yarı yüzükoyun yan yatış)",
    viewBox: "0 0 260 130",
    wide: true,
    badge: "Koma Pozisyonu",
    body: (
      <g>
        {/* Zemin Çizgisi */}
        <line x1="15" y1="105" x2="245" y2="105" stroke={ROAD} strokeWidth="3" />
        {/* Baş (Yana dönük) */}
        <circle cx="48" cy="80" r="12" fill="#fed7aa" stroke={WHITE} strokeWidth="2" />
        {/* Gövde (Yan yatmış) */}
        <path d="M58 84 L120 78" stroke="#38bdf8" strokeWidth="14" strokeLinecap="round" />
        {/* Üstteki Kol (Yanağın altına destek) */}
        <path d="M72 84 L56 86" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
        {/* Alttaki Kol (Gövde arkasında düz) */}
        <line x1="68" y1="90" x2="95" y2="98" stroke={GRAY} strokeWidth="5" strokeLinecap="round" />
        {/* Üstteki Bacak (90 derece bükük, öne destek) */}
        <path d="M120 78 L142 90 L136 105" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Alttaki Bacak (Düz uzatılmış) */}
        <line x1="120" y1="84" x2="195" y2="98" stroke="#172554" strokeWidth="9" strokeLinecap="round" />
        <text x="130" y="24" fill={GREEN} fontSize="12" fontWeight="800" textAnchor="middle">
          Yarı Yüzükoyun Yan Yatış (Koma)
        </text>
        <text x="130" y="40" fill={WHITE} fontSize="10" textAnchor="middle" opacity="0.7">
          Kusmuğun akciğere kaçmasını engeller
        </text>
      </g>
    ),
  },

  "pozisyon-sok": {
    title: "Şok pozisyonu (Ayaklar 30 cm havada)",
    viewBox: "0 0 260 130",
    wide: true,
    badge: "Şok Pozisyonu",
    body: (
      <g>
        <line x1="15" y1="110" x2="245" y2="110" stroke={ROAD} strokeWidth="3" />
        {/* Sırtüstü Yatan Baş */}
        <circle cx="50" cy="98" r="11" fill="#fed7aa" stroke={WHITE} strokeWidth="2" />
        {/* Sırtüstü Gövde */}
        <line x1="60" y1="102" x2="135" y2="102" stroke="#38bdf8" strokeWidth="13" strokeLinecap="round" />
        {/* Yükseltilmiş Bacaklar */}
        <line x1="135" y1="100" x2="195" y2="68" stroke="#1e40af" strokeWidth="10" strokeLinecap="round" />
        {/* 30 cm Yükseklik Takozu */}
        <rect x="180" y="78" width="30" height="32" rx="3" fill={AMBER} opacity="0.6" stroke={AMBER} strokeWidth="2" />
        {/* Yükseklik Oku ve 30 cm İbaresi */}
        <line x1="220" y1="72" x2="220" y2="110" stroke={RED} strokeWidth="2" strokeDasharray="3 3" />
        <text x="236" y="94" fill={RED} fontSize="11" fontWeight="900" textAnchor="middle">
          30 cm
        </text>
        <text x="120" y="24" fill={AMBER} fontSize="12" fontWeight="800" textAnchor="middle">
          Şok Pozisyonu
        </text>
        <text x="120" y="40" fill={WHITE} fontSize="10" textAnchor="middle" opacity="0.7">
          Beyne kan akışını artırmak için uygulanır
        </text>
      </g>
    ),
  },

  "pozisyon-gogus": {
    title: "Delici göğüs yaralanması / Yarı oturur pozisyon",
    viewBox: "0 0 240 130",
    wide: true,
    badge: "Yarı Oturur",
    body: (
      <g>
        <line x1="20" y1="115" x2="220" y2="115" stroke={ROAD} strokeWidth="3" />
        {/* Sırt Desteği (Yastık / Destek) */}
        <polygon points="40,115 85,55 85,115" fill={GRAY} opacity="0.3" stroke={GRAY} strokeWidth="2" />
        {/* Baş */}
        <circle cx="85" cy="40" r="11" fill="#fed7aa" stroke={WHITE} strokeWidth="2" />
        {/* 45 Derece Eğik Gövde */}
        <line x1="90" y1="50" x2="120" y2="105" stroke="#38bdf8" strokeWidth="13" strokeLinecap="round" />
        {/* Bükük Dizler */}
        <path d="M120 105 L155 92 L180 115" stroke="#1e40af" strokeWidth="9" strokeLinecap="round" fill="none" />
        <text x="130" y="22" fill={WHITE} fontSize="12" fontWeight="800" textAnchor="middle">
          Yarı Oturur Pozisyon (45°)
        </text>
        <text x="130" y="36" fill={GREEN} fontSize="10" textAnchor="middle">
          Delici göğüs yaralanması & solunum zorluğu
        </text>
      </g>
    ),
  },

  "pozisyon-bas-cene": {
    title: "Baş-çene pozisyonu (Soluk yolu açıklığı)",
    viewBox: "0 0 220 130",
    wide: true,
    badge: "Baş-Çene",
    body: (
      <g>
        {/* Kafa Profili */}
        <path
          d="M80 85 C65 80 60 55 75 42 C90 30 115 35 125 50 L140 65 L135 75 L118 75 Z"
          fill="#fed7aa"
          stroke={WHITE}
          strokeWidth="2.5"
        />
        {/* Alındaki El (Geriye Bastırıyor) */}
        <path d="M85 30 L95 44" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
        <path d="M90 22 L85 32" stroke={RED} strokeWidth="3" markerEnd="url(#arrow)" />
        {/* Çenedeki İki Parmak (Yukarı Kaldırıyor) */}
        <path d="M138 88 L134 76" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
        <line x1="134" y1="92" x2="134" y2="78" stroke={RED} strokeWidth="3" />
        {/* Soluk Borusu Açıklık Oku */}
        <path d="M105 60 Q115 80 120 100" stroke={GREEN} strokeWidth="3.5" strokeDasharray="3 3" fill="none" />
        <text x="110" y="120" fill={GREEN} fontSize="11" fontWeight="800" textAnchor="middle">
          Dil geriye kaçmaz, soluk yolu açılır
        </text>
      </g>
    ),
  },

  "pozisyon-omurilik": {
    title: "Omurilik yaralanması sedye pozisyonu",
    viewBox: "0 0 240 100",
    wide: true,
    badge: "Omurilik Tespiti",
    body: (
      <g>
        {/* Sert Sedye */}
        <rect x="20" y="65" width="200" height="8" rx="2" fill={AMBER} stroke={WHITE} strokeWidth="1.5" />
        {/* Kazazede Başı + Boyunluk */}
        <circle cx="45" cy="52" r="9" fill="#fed7aa" stroke={WHITE} strokeWidth="1.5" />
        <rect x="52" y="47" width="8" height="11" rx="2" fill={RED} />
        {/* Sırtüstü Düz Vücut Ekseni */}
        <line x1="60" y1="54" x2="140" y2="54" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" />
        <line x1="140" y1="54" x2="195" y2="54" stroke="#1e40af" strokeWidth="8" strokeLinecap="round" />
        {/* Sabitleme Kemerleri */}
        <line x1="85" y1="45" x2="85" y2="65" stroke={WHITE} strokeWidth="2.5" />
        <line x1="130" y1="45" x2="130" y2="65" stroke={WHITE} strokeWidth="2.5" />
        <line x1="170" y1="45" x2="170" y2="65" stroke={WHITE} strokeWidth="2.5" />
        <text x="120" y="24" fill={RED} fontSize="11" fontWeight="800" textAnchor="middle">
          Sert Zeminde Sırtüstü Sabit
        </text>
      </g>
    ),
  },

  "manevra-rentek": {
    title: "Rentek manevrası (Araçtan çıkarma)",
    viewBox: "0 0 240 130",
    wide: true,
    badge: "Rentek Manevrası",
    body: (
      <g>
        {/* Araç Kapı Direği Silüeti */}
        <path d="M30 20 L30 115 M30 80 L75 110" stroke={ROAD} strokeWidth="3" />
        {/* Koltuk */}
        <path d="M55 45 L55 95 L95 95" stroke={GRAY} strokeWidth="4" fill="none" />
        {/* Yaralı ve İlk Yardımcı */}
        <circle cx="75" cy="48" r="9" fill="#fed7aa" stroke={WHITE} strokeWidth="1.5" />
        <line x1="75" y1="58" x2="75" y2="90" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" />
        {/* İlk Yardımcının Boynu Destekleyen Kolları */}
        <path d="M60 40 L75 52 L95 58" stroke={RED} strokeWidth="4" strokeLinecap="round" fill="none" />
        <text x="145" y="45" fill={AMBER} fontSize="12" fontWeight="800">
          Rentek Manevrası
        </text>
        <text x="145" y="62" fill={WHITE} fontSize="9" opacity="0.8">
          Omuriliği koruyarak
        </text>
        <text x="145" y="74" fill={WHITE} fontSize="9" opacity="0.8">
          tek hamlede tahliye
        </text>
      </g>
    ),
  },

  "manevra-heimlich": {
    title: "Heimlich manevrası (Tam tıkanma)",
    viewBox: "0 0 220 130",
    wide: true,
    badge: "Heimlich",
    body: (
      <g>
        {/* Kazazede (Önde) */}
        <circle cx="85" cy="35" r="10" fill="#fed7aa" stroke={WHITE} strokeWidth="1.5" />
        <line x1="85" y1="46" x2="85" y2="95" stroke="#38bdf8" strokeWidth="11" strokeLinecap="round" />
        {/* İlk Yardımcı (Arkada) */}
        <circle cx="125" cy="30" r="10" fill="#fed7aa" stroke={WHITE} strokeWidth="1.5" />
        <line x1="125" y1="42" x2="125" y2="95" stroke="#1e40af" strokeWidth="11" strokeLinecap="round" />
        {/* Arkadan Sarılan Kollar ve Göbek Üstü Yumruk */}
        <path d="M125 55 L90 62 L80 62" stroke={RED} strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Yukarı ve İçe Bası Oku */}
        <path d="M70 70 L80 58" stroke={AMBER} strokeWidth="3" markerEnd="url(#arrow)" />
        <text x="135" y="115" fill={RED} fontSize="11" fontWeight="800" textAnchor="middle">
          Arkaya & Yukarıya Sert Bası
        </text>
      </g>
    ),
  },

  "uygulama-turnike": {
    title: "Turnike uygulaması şeması",
    viewBox: "0 0 240 120",
    wide: true,
    badge: "Turnike",
    body: (
      <g>
        {/* Üst Kol Etti */}
        <rect x="25" y="45" width="190" height="30" rx="6" fill="#fed7aa" stroke={WHITE} strokeWidth="1.5" />
        {/* Turnike Bezi (Geniş Bant) */}
        <rect x="90" y="38" width="22" height="44" rx="2" fill={RED} />
        {/* Sıkma Tahta Çubuğu */}
        <line x1="80" y1="30" x2="122" y2="70" stroke={AMBER} strokeWidth="5" strokeLinecap="round" />
        {/* Saat Etiketi */}
        <rect x="135" y="24" width="65" height="25" rx="3" fill={WHITE} stroke={RED} strokeWidth="1.5" />
        <text x="167" y="40" fill={RED} fontSize="10" fontWeight="900" textAnchor="middle">
          Saat: 14:30
        </text>
        <text x="120" y="105" fill={WHITE} fontSize="10" fontWeight="700" textAnchor="middle">
          Tek kemik üzerine uygulanır · 15-20 dk bir gevşetilir
        </text>
      </g>
    ),
  },

  "uygulama-kalp-masaji": {
    title: "Temel yaşam desteği: Kalp masajı el açısı şeması",
    viewBox: "0 0 220 130",
    wide: true,
    badge: "Kalp Masajı",
    body: (
      <g>
        {/* Kazazede Göğüs Kesiti */}
        <rect x="40" y="90" width="140" height="22" rx="4" fill={DARK_BG} stroke={WHITE} strokeWidth="2" />
        <line x1="80" y1="90" x2="140" y2="90" stroke={RED} strokeWidth="4" />
        {/* Kollar (Dirsekten Bükülmeden 90 Derece Dik) */}
        <line x1="110" y1="20" x2="110" y2="82" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
        {/* Kenetli Eller */}
        <circle cx="110" cy="85" r="7" fill={RED} />
        {/* 90 Derece Dik Açı Göstergesi */}
        <path d="M110 65 H125 V80" stroke={AMBER} strokeWidth="2" fill="none" />
        <text x="135" y="75" fill={AMBER} fontSize="10" fontWeight="bold">
          90°
        </text>
        <text x="110" y="122" fill={GREEN} fontSize="10" fontWeight="800" textAnchor="middle">
          Yetişkinde 5 cm derinlik · 100-120 bası/dk
        </text>
      </g>
    ),
  },

  "uygulama-ucgen-sargi": {
    title: "Kol kırığında üçgen sargı askısı",
    viewBox: "0 0 200 120",
    wide: true,
    badge: "Kol Askısı",
    body: (
      <g>
        <circle cx="100" cy="30" r="12" fill="#fed7aa" stroke={WHITE} strokeWidth="1.5" />
        <path d="M75 48 H125 L120 100 H80 Z" fill="#38bdf8" opacity="0.4" />
        {/* Üçgen Kol Askısı */}
        <polygon points="100,45 55,85 145,85" fill={WHITE} stroke={RED} strokeWidth="2" opacity="0.85" />
        {/* Askıdaki Kol */}
        <line x1="65" y1="80" x2="135" y2="80" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" />
        <text x="100" y="112" fill={WHITE} fontSize="10" fontWeight="700" textAnchor="middle">
          Kırık Kol Tespit Askısı
        </text>
      </g>
    ),
  },

  // ─────────────────────────────────────────────────────────────
  // 4. TRAFİK & KAVŞAKLAR & POLİS İŞARETLERİ
  // ─────────────────────────────────────────────────────────────

  "kavsak-kontrolsuz": {
    title: "Kontrolsüz kavşakta geçiş hakkı sırası şeması",
    viewBox: "0 0 260 170",
    wide: true,
    badge: "Kontrolsüz Kavşak",
    body: (
      <g>
        {/* 4 Kollu Kavşak Yolları */}
        <rect x="90" y="0" width="80" height="170" fill={ROAD} />
        <rect x="0" y="45" width="260" height="80" fill={ROAD} />
        {/* Kesik Yol Çizgileri */}
        <line x1="130" y1="0" x2="130" y2="45" stroke={WHITE} strokeWidth="2" strokeDasharray="6 6" />
        <line x1="130" y1="125" x2="130" y2="170" stroke={WHITE} strokeWidth="2" strokeDasharray="6 6" />
        <line x1="0" y1="85" x2="90" y2="85" stroke={WHITE} strokeWidth="2" strokeDasharray="6 6" />
        <line x1="170" y1="85" x2="260" y2="85" stroke={WHITE} strokeWidth="2" strokeDasharray="6 6" />

        {/* Araç 1 (Alttan düz giden mavi araç) */}
        <g transform="translate(138, 130)">
          <rect x="-8" y="-14" width="16" height="26" rx="3" fill={CAR_BLUE} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="4" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            1
          </text>
          <line x1="0" y1="-14" x2="0" y2="-28" stroke={AMBER} strokeWidth="2.5" markerEnd="url(#arrow)" />
        </g>

        {/* Araç 2 (Üstten gelip sola dönmek isteyen kırmızı araç) */}
        <g transform="translate(108, 20)">
          <rect x="-8" y="-12" width="16" height="26" rx="3" fill={CAR_RED} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="5" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            2
          </text>
          <path d="M0 14 Q0 30 15 30" stroke={AMBER} strokeWidth="2.5" fill="none" markerEnd="url(#arrow)" />
        </g>

        {/* Araç 3 (Sağdan gelen sarı araç) */}
        <g transform="translate(210, 68)">
          <rect x="-13" y="-8" width="26" height="16" rx="3" fill={CAR_YELLOW} stroke="#000" strokeWidth="1" />
          <text x="0" y="4" fill="#000" fontSize="11" fontWeight="900" textAnchor="middle">
            3
          </text>
          <line x1="-13" y1="0" x2="-26" y2="0" stroke={AMBER} strokeWidth="2.5" markerEnd="url(#arrow)" />
        </g>
      </g>
    ),
  },

  "kavsak-ananyol-tali": {
    title: "Ana yol - Tali yol kavşak geçiş önceliği",
    viewBox: "0 0 260 170",
    wide: true,
    badge: "Ana Yol / Tali Yol",
    body: (
      <g>
        <rect x="90" y="0" width="80" height="170" fill={ROAD} />
        <rect x="0" y="45" width="260" height="80" fill={ROAD} />

        {/* Yatay Yol = ANA YOL Levhası */}
        <g transform="translate(50, 28) scale(0.65)">
          <polygon points="20,0 40,20 20,40 0,20" fill={AMBER} stroke={WHITE} strokeWidth="3" />
          <polygon points="20,8 32,20 20,32 8,20" fill={WHITE} />
        </g>

        {/* Dikey Yol = YOL VER (Ters Üçgen) */}
        <g transform="translate(180, 20) scale(0.65)">
          <polygon points="0,0 40,0 20,35" fill={WHITE} stroke={RED} strokeWidth="4" />
        </g>

        {/* 1 No'lu Araç (Ana yolda) */}
        <g transform="translate(50, 92)">
          <rect x="-13" y="-8" width="26" height="16" rx="3" fill={CAR_BLUE} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="4" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            1
          </text>
        </g>

        {/* 2 No'lu Araç (Tali yolda, beklemeli) */}
        <g transform="translate(138, 135)">
          <rect x="-8" y="-13" width="16" height="26" rx="3" fill={CAR_RED} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="4" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            2
          </text>
        </g>
      </g>
    ),
  },

  "kavsak-gecis-ustunlugu": {
    title: "Geçiş üstünlüğüne sahip araçlar kavşağı",
    viewBox: "0 0 260 170",
    wide: true,
    badge: "Geçiş Üstünlüğü",
    body: (
      <g>
        <rect x="90" y="0" width="80" height="170" fill={ROAD} />
        <rect x="0" y="45" width="260" height="80" fill={ROAD} />

        {/* 1: Ambulans (Altta) */}
        <g transform="translate(138, 130)">
          <rect x="-9" y="-14" width="18" height="28" rx="3" fill={WHITE} stroke={RED} strokeWidth="2" />
          <text x="0" y="-3" fill={RED} fontSize="9" fontWeight="900" textAnchor="middle">
            AMB
          </text>
          <text x="0" y="8" fill={RED} fontSize="11" fontWeight="900" textAnchor="middle">
            1
          </text>
        </g>

        {/* 2: İtfaiye (Sağda) */}
        <g transform="translate(205, 70)">
          <rect x="-14" y="-9" width="28" height="18" rx="3" fill={RED} stroke={WHITE} strokeWidth="1.5" />
          <text x="0" y="4" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            2
          </text>
        </g>

        {/* 3: Polis (Üstte) */}
        <g transform="translate(110, 25)">
          <rect x="-9" y="-13" width="18" height="26" rx="3" fill={BLUE} stroke={WHITE} strokeWidth="1.5" />
          <text x="0" y="5" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            3
          </text>
        </g>

        {/* 4: Sivil Otomobil (Solda) */}
        <g transform="translate(50, 95)">
          <rect x="-13" y="-8" width="26" height="16" rx="3" fill={GRAY} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="4" fill={WHITE} fontSize="11" fontWeight="900" textAnchor="middle">
            4
          </text>
        </g>
      </g>
    ),
  },

  "kavsak-donel": {
    title: "Dönel kavşak geçiş önceliği şeması",
    viewBox: "0 0 200 160",
    wide: true,
    badge: "Dönel Kavşak",
    body: (
      <g>
        <rect x="0" y="0" width="200" height="160" fill={ROAD} />
        {/* Ortadaki Dönel Ada */}
        <circle cx="100" cy="80" r="32" fill="#0f172a" stroke={WHITE} strokeWidth="3" />
        <circle cx="100" cy="80" r="22" fill={DARK_BG} />

        {/* 1 No'lu Araç (Ada içinde, öncelikli) */}
        <g transform="translate(100, 36)">
          <rect x="-12" y="-7" width="24" height="14" rx="3" fill={CAR_BLUE} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="4" fill={WHITE} fontSize="10" fontWeight="900" textAnchor="middle">
            1
          </text>
        </g>

        {/* 2 No'lu Araç (Adaya girmek için bekleyen) */}
        <g transform="translate(100, 135)">
          <rect x="-7" y="-12" width="14" height="24" rx="3" fill={CAR_RED} stroke={WHITE} strokeWidth="1" />
          <text x="0" y="4" fill={WHITE} fontSize="10" fontWeight="900" textAnchor="middle">
            2
          </text>
        </g>
        <text x="100" y="84" fill={GREEN} fontSize="9" fontWeight="bold" textAnchor="middle">
          ADA İÇİ
        </text>
      </g>
    ),
  },

  "polis-dur": {
    title: "Trafik polisinin kol işareti: Bütün yönlere DUR",
    viewBox: "0 0 160 140",
    badge: "Polis: DUR",
    body: (
      <g>
        {/* Polis Gövdesi */}
        <circle cx="80" cy="40" r="14" fill="#fed7aa" stroke={WHITE} strokeWidth="2" />
        {/* Şapka */}
        <path d="M64 36 H96 V30 H64 Z" fill={WHITE} stroke={BLUE} strokeWidth="1.5" />
        <rect x="66" y="54" width="28" height="48" rx="4" fill={BLUE} />
        {/* Sağ Kol Havada Dik (DUR) */}
        <line x1="94" y1="58" x2="118" y2="15" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
        <circle cx="118" cy="14" r="4.5" fill={RED} />
        {/* Sol Kol Yanda Düz */}
        <line x1="66" y1="58" x2="52" y2="92" stroke="#fed7aa" strokeWidth="5" strokeLinecap="round" />
        <text x="80" y="125" fill={RED} fontSize="11" fontWeight="900" textAnchor="middle">
          BÜTÜN YÖNLERE DUR
        </text>
      </g>
    ),
  },

  "polis-gec": {
    title: "Trafik polisinin kol işareti: Kollar istikametine GEÇ",
    viewBox: "0 0 180 140",
    badge: "Polis: GEÇ",
    body: (
      <g>
        <circle cx="90" cy="40" r="14" fill="#fed7aa" stroke={WHITE} strokeWidth="2" />
        <path d="M74 36 H106 V30 H74 Z" fill={WHITE} stroke={BLUE} strokeWidth="1.5" />
        <rect x="76" y="54" width="28" height="48" rx="4" fill={BLUE} />
        {/* İki Kol İki Yana Açık */}
        <line x1="76" y1="62" x2="25" y2="62" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
        <line x1="104" y1="62" x2="155" y2="62" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
        <text x="90" y="122" fill={GREEN} fontSize="10" fontWeight="800" textAnchor="middle">
          Kollar yönü GEÇ · Ön/Arka DUR
        </text>
      </g>
    ),
  },

  "yol-cizgisi-kesik": {
    title: "Kesik ve devamlı yol çizgisi şeması",
    viewBox: "0 0 240 120",
    wide: true,
    badge: "Yol Çizgileri",
    body: (
      <g>
        <rect x="0" y="15" width="240" height="90" fill={ROAD} />
        {/* Yol Kenar Çizgileri */}
        <line x1="0" y1="20" x2="240" y2="20" stroke={WHITE} strokeWidth="3" />
        <line x1="0" y1="100" x2="240" y2="100" stroke={WHITE} strokeWidth="3" />
        {/* Yan Yana İki Çizgi: Sol Devamlı, Sağ Kesik */}
        <line x1="0" y1="56" x2="240" y2="56" stroke={WHITE} strokeWidth="3" />
        <line x1="0" y1="64" x2="240" y2="64" stroke={WHITE} strokeWidth="3" strokeDasharray="14 10" />

        <text x="60" y="44" fill={RED} fontSize="9" fontWeight="bold">
          Sollama YASAK (A tarafı)
        </text>
        <text x="60" y="85" fill={GREEN} fontSize="9" fontWeight="bold">
          Sollama SERBEST (B tarafı)
        </text>
      </g>
    ),
  },

  // ─────────────────────────────────────────────────────────────
  // 5. TRAFİK ADABI
  // ─────────────────────────────────────────────────────────────

  "adab-fermuar": {
    title: "Fermuar sistemi (Acil durum koridoru) şeması",
    viewBox: "0 0 260 140",
    wide: true,
    badge: "Fermuar Sistemi",
    body: (
      <g>
        <rect x="20" y="0" width="220" height="140" fill={ROAD} />
        {/* Şerit Çizgileri */}
        <line x1="90" y1="0" x2="90" y2="140" stroke={WHITE} strokeWidth="2" strokeDasharray="8 8" />
        <line x1="170" y1="0" x2="170" y2="140" stroke={WHITE} strokeWidth="2" strokeDasharray="8 8" />

        {/* Sol Şeritteki Araç Sola Yanaşmış */}
        <rect x="30" y="30" width="16" height="26" rx="3" fill={CAR_BLUE} />
        <line x1="38" y1="30" x2="32" y2="15" stroke={AMBER} strokeWidth="2" />

        {/* Sağ Şeritteki Araç Sağa Yanaşmış */}
        <rect x="214" y="30" width="16" height="26" rx="3" fill={CAR_YELLOW} />
        <line x1="222" y1="30" x2="228" y2="15" stroke={AMBER} strokeWidth="2" />

        {/* Ortadan Hızla İlerleyen Ambulans */}
        <g transform="translate(130, 80)">
          <rect x="-12" y="-18" width="24" height="36" rx="4" fill={WHITE} stroke={RED} strokeWidth="2" />
          <line x1="0" y1="-10" x2="0" y2="4" stroke={RED} strokeWidth="3" />
          <line x1="-7" y1="-3" x2="7" y2="-3" stroke={RED} strokeWidth="3" />
          <circle cx="-5" cy="-14" r="2" fill={BLUE} />
          <circle cx="5" cy="-14" r="2" fill={RED} />
        </g>
        <text x="130" y="130" fill={GREEN} fontSize="11" fontWeight="800" textAnchor="middle">
          Acil Kurtarma Koridoru
        </text>
      </g>
    ),
  },

  "adab-yaya-saygi": {
    title: "Yaya geçidinde yayaya saygı ve yol verme",
    viewBox: "0 0 240 120",
    wide: true,
    badge: "Yaya Önceliği",
    body: (
      <g>
        <rect x="0" y="15" width="240" height="90" fill={ROAD} />
        {/* Yaya Geçidi Çizgileri */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="110" y={22 + i * 14} width="35" height="7" rx="1" fill={WHITE} />
        ))}
        {/* Yaya Geçen İnsan */}
        <circle cx="127" cy="40" r="4" fill="#fed7aa" />
        <line x1="127" y1="44" x2="127" y2="60" stroke={WHITE} strokeWidth="3" />
        <line x1="127" y1="60" x2="122" y2="76" stroke={WHITE} strokeWidth="2.5" />
        <line x1="127" y1="60" x2="132" y2="76" stroke={WHITE} strokeWidth="2.5" />

        {/* Duran Araç */}
        <rect x="35" y="44" width="45" height="32" rx="4" fill={CAR_BLUE} stroke={WHITE} strokeWidth="1.5" />
        <text x="57" y="64" fill={WHITE} fontSize="9" fontWeight="bold" textAnchor="middle">
          DURDU
        </text>
      </g>
    ),
  },

  "adab-takip-mesafesi": {
    title: "Güvenli takip mesafesi (2 saniye kuralı)",
    viewBox: "0 0 260 110",
    wide: true,
    badge: "Takip Mesafesi",
    body: (
      <g>
        <rect x="0" y="20" width="260" height="70" fill={ROAD} />
        {/* Öndeki Araç */}
        <rect x="195" y="38" width="45" height="28" rx="4" fill={CAR_BLUE} stroke={WHITE} strokeWidth="1.5" />
        {/* Arkadaki Araç */}
        <rect x="20" y="38" width="45" height="28" rx="4" fill={CAR_RED} stroke={WHITE} strokeWidth="1.5" />
        {/* Güvenli Mesafe Oku */}
        <line x1="70" y1="52" x2="190" y2="52" stroke={AMBER} strokeWidth="2.5" strokeDasharray="4 4" />
        <text x="130" y="44" fill={AMBER} fontSize="10" fontWeight="900" textAnchor="middle">
          2 Saniye (88-89 Kuralı)
        </text>
        <text x="130" y="76" fill={WHITE} fontSize="9" textAnchor="middle" opacity="0.8">
          Hızın en az yarısı kadar metre
        </text>
      </g>
    ),
  },
};
