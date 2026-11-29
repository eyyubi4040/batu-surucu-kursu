import type { SignKey } from "../data/types";

/**
 * Vektörel trafik işaretleri — Karayolları Trafik Yönetmeliği standartlarına
 * yakın sadeleştirilmiş SVG çizimler. Tamamı tek dosyada, ağ isteği yok (offline).
 */

const RED = "#d71920";
const BLUE = "#1d5fbf";
const INK = "#111111";

type Kind = "warning" | "round" | "mandatory" | "info" | "custom";

function Warning({ children }: { children: React.ReactNode }) {
  return (
    <>
      <polygon points="50,9 93,85 7,85" fill="#fff" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
      {children}
    </>
  );
}

function Round({ children, fill = "#fff" }: { children?: React.ReactNode; fill?: string }) {
  return (
    <>
      <circle cx="50" cy="50" r="43" fill={fill} stroke={RED} strokeWidth="10" />
      {children}
    </>
  );
}

function Mandatory({ children }: { children: React.ReactNode }) {
  return (
    <>
      <circle cx="50" cy="50" r="46" fill={BLUE} stroke="#fff" strokeWidth="2" />
      {children}
    </>
  );
}

function Info({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect x="6" y="6" width="88" height="88" rx="10" fill={BLUE} stroke="#fff" strokeWidth="3" />
      {children}
    </>
  );
}

const Slash = ({ color = RED }: { color?: string }) => (
  <line x1="20" y1="20" x2="80" y2="80" stroke={color} strokeWidth="9" />
);

/** Yürüyen insan silüeti (yaklaşık 26 birim yükseklik) */
function Walker({ x, y, s = 1, color = INK }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="0" cy="-22" r="3.6" stroke="none" />
      <path d="M0 -17 L-1.5 -6" strokeWidth="5" fill="none" />
      <path d="M-1.5 -6 L-7 3 M-1.5 -6 L4 3" strokeWidth="4" fill="none" />
      <path d="M0 -15 L-6 -9 M0 -15 L6 -10" strokeWidth="3.2" fill="none" />
    </g>
  );
}

function Car({ x, y, color = INK, s = 1 }: { x: number; y: number; color?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <path d="M-11 -6 L-7 -14 H7 L11 -6 Z" />
      <rect x="-14" y="-7" width="28" height="11" rx="3" />
      <rect x="-12" y="3" width="6" height="5" rx="1.5" />
      <rect x="6" y="3" width="6" height="5" rx="1.5" />
    </g>
  );
}

const SIGNS: Record<SignKey, { kind: Kind; title: string; body: React.ReactNode }> = {
  "tehlikeli-viraj-saga": {
    kind: "warning",
    title: "Sağa tehlikeli viraj",
    body: (
      <Warning>
        <path d="M43 77 V63 C43 52 58 52 58 41 V34" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </Warning>
    ),
  },
  "tehlikeli-viraj-sola": {
    kind: "warning",
    title: "Sola tehlikeli viraj",
    body: (
      <Warning>
        <path d="M57 77 V63 C57 52 42 52 42 41 V34" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </Warning>
    ),
  },
  "kaygan-yol": {
    kind: "warning",
    title: "Kaygan yol",
    body: (
      <Warning>
        <Car x={50} y={52} s={0.85} />
        <path d="M40 78 C34 72 46 68 40 62 M60 78 C54 72 66 68 60 62" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </Warning>
    ),
  },
  "yaya-gecidi-uyari": {
    kind: "warning",
    title: "Yaya geçidi",
    body: (
      <Warning>
        <Walker x={50} y={70} s={1.05} />
        <path d="M34 77 H40 M44 77 H50 M54 77 H60 M64 77 H68" stroke={INK} strokeWidth="3" />
      </Warning>
    ),
  },
  "okul-gecidi": {
    kind: "warning",
    title: "Okul geçidi",
    body: (
      <Warning>
        <Walker x={42} y={76} s={1.05} />
        <Walker x={59} y={77} s={0.8} />
      </Warning>
    ),
  },
  "yol-calismasi": {
    kind: "warning",
    title: "Yol çalışması",
    body: (
      <Warning>
        <Walker x={45} y={74} s={1} />
        <path d="M52 62 L62 74" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M56 77 Q64 66 72 77 Z" fill={INK} />
      </Warning>
    ),
  },
  "kontrolsuz-demiryolu": {
    kind: "warning",
    title: "Kontrolsüz demiryolu geçidi",
    body: (
      <Warning>
        <g fill={INK}>
          <rect x="30" y="58" width="34" height="14" rx="2" />
          <rect x="52" y="46" width="14" height="14" rx="1.5" />
          <rect x="34" y="50" width="5" height="9" />
          <circle cx="36" cy="75" r="4" />
          <circle cx="48" cy="75" r="4" />
          <circle cx="60" cy="75" r="4" />
          <path d="M64 72 L72 76 V64 L66 64 Z" />
        </g>
      </Warning>
    ),
  },
  "kontrollu-demiryolu": {
    kind: "warning",
    title: "Kontrollü demiryolu geçidi",
    body: (
      <Warning>
        <g fill={INK}>
          <rect x="28" y="52" width="44" height="7" rx="1.5" />
          <rect x="28" y="64" width="44" height="7" rx="1.5" />
          <rect x="32" y="48" width="5" height="30" />
          <rect x="63" y="48" width="5" height="30" />
        </g>
      </Warning>
    ),
  },
  "kontrolsuz-kavsak": {
    kind: "warning",
    title: "Kontrolsüz kavşak",
    body: (
      <Warning>
        <path d="M37 46 L63 76 M63 46 L37 76" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </Warning>
    ),
  },
  "isikli-isaret-cihazi": {
    kind: "warning",
    title: "Işıklı işaret cihazı",
    body: (
      <Warning>
        <rect x="42" y="38" width="16" height="42" rx="4" fill={INK} />
        <circle cx="50" cy="47" r="4.5" fill="#ef2b2d" />
        <circle cx="50" cy="59" r="4.5" fill="#f7b500" />
        <circle cx="50" cy="71" r="4.5" fill="#1fa848" />
      </Warning>
    ),
  },
  "iki-yonlu-trafik": {
    kind: "warning",
    title: "İki yönlü trafik",
    body: (
      <Warning>
        <path d="M42 78 V46 M36 52 L42 42 L48 52" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M58 42 V74 M52 68 L58 78 L64 68" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </Warning>
    ),
  },
  dikkat: {
    kind: "warning",
    title: "Dikkat",
    body: (
      <Warning>
        <rect x="46" y="38" width="8" height="28" rx="3" fill={INK} />
        <circle cx="50" cy="74" r="4.5" fill={INK} />
      </Warning>
    ),
  },
  "daralan-kaplama": {
    kind: "warning",
    title: "Her iki taraftan daralan kaplama",
    body: (
      <Warning>
        <path d="M36 78 V66 L44 54 V40 M64 78 V66 L56 54 V40" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </Warning>
    ),
  },
  "egimli-yol-inis": {
    kind: "warning",
    title: "Tehlikeli eğim (iniş)",
    body: (
      <Warning>
        <path d="M24 78 H76 L24 52 Z" fill={INK} />
        <text x="58" y="58" fontSize="13" fontWeight="800" fill={INK} textAnchor="middle" fontFamily="Arial, sans-serif">%10</text>
      </Warning>
    ),
  },
  "yol-ver": {
    kind: "custom",
    title: "Yol ver",
    body: <polygon points="7,14 93,14 50,90" fill="#fff" stroke={RED} strokeWidth="9" strokeLinejoin="round" />,
  },
  dur: {
    kind: "custom",
    title: "Dur",
    body: (
      <>
        <polygon points="31,4 69,4 96,31 96,69 69,96 31,96 4,69 4,31" fill={RED} stroke="#fff" strokeWidth="3" />
        <text x="50" y="61" fontSize="30" fontWeight="900" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">DUR</text>
      </>
    ),
  },
  "girisi-olmayan-yol": {
    kind: "custom",
    title: "Girişi olmayan yol",
    body: (
      <>
        <circle cx="50" cy="50" r="46" fill={RED} />
        <rect x="18" y="42" width="64" height="16" fill="#fff" />
      </>
    ),
  },
  "tasit-trafigine-kapali": { kind: "round", title: "Taşıt trafiğine kapalı yol", body: <Round /> },
  "park-yasak": {
    kind: "round",
    title: "Park etmek yasaktır",
    body: (
      <>
        <Round fill={BLUE} />
        <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="10" />
      </>
    ),
  },
  "duraklama-ve-park-yasak": {
    kind: "round",
    title: "Duraklamak ve park etmek yasaktır",
    body: (
      <>
        <Round fill={BLUE} />
        <path d="M22 22 L78 78 M78 22 L22 78" stroke={RED} strokeWidth="10" />
      </>
    ),
  },
  "hiz-siniri-50": {
    kind: "round",
    title: "Azami hız sınırı 50 km/s",
    body: (
      <Round>
        <text x="50" y="63" fontSize="38" fontWeight="900" fill={INK} textAnchor="middle" fontFamily="Arial, sans-serif">50</text>
      </Round>
    ),
  },
  "sola-donulmez": {
    kind: "round",
    title: "Sola dönülmez",
    body: (
      <Round>
        <path d="M58 76 V50 Q58 42 50 42 H38" fill="none" stroke={INK} strokeWidth="8" />
        <polygon points="40,30 26,42 40,54" fill={INK} />
        <Slash />
      </Round>
    ),
  },
  "saga-donulmez": {
    kind: "round",
    title: "Sağa dönülmez",
    body: (
      <Round>
        <path d="M42 76 V50 Q42 42 50 42 H62" fill="none" stroke={INK} strokeWidth="8" />
        <polygon points="60,30 74,42 60,54" fill={INK} />
        <Slash />
      </Round>
    ),
  },
  "u-donusu-yasak": {
    kind: "round",
    title: "U dönüşü yapılmaz",
    body: (
      <Round>
        <path d="M60 76 V44 Q60 30 48 30 Q36 30 36 44 V58" fill="none" stroke={INK} strokeWidth="7" />
        <polygon points="26,56 46,56 36,70" fill={INK} />
        <Slash />
      </Round>
    ),
  },
  "gecme-yasagi": {
    kind: "round",
    title: "Öndeki taşıtı geçmek yasaktır",
    body: (
      <Round>
        <Car x={36} y={54} color={RED} s={0.75} />
        <Car x={64} y={54} color={INK} s={0.75} />
      </Round>
    ),
  },
  "korna-yasak": {
    kind: "round",
    title: "Korna çalmak yasaktır",
    body: (
      <Round>
        <path d="M30 44 H40 L62 32 V68 L40 56 H30 Z" fill={INK} />
        <Slash />
      </Round>
    ),
  },
  "mecburi-sag": {
    kind: "mandatory",
    title: "İleriden sağa mecburi yön",
    body: (
      <Mandatory>
        <path d="M24 50 H62" stroke="#fff" strokeWidth="11" />
        <polygon points="58,32 80,50 58,68" fill="#fff" />
      </Mandatory>
    ),
  },
  "mecburi-ileri": {
    kind: "mandatory",
    title: "İleri mecburi yön",
    body: (
      <Mandatory>
        <path d="M50 80 V42" stroke="#fff" strokeWidth="11" />
        <polygon points="32,44 50,20 68,44" fill="#fff" />
      </Mandatory>
    ),
  },
  "donel-kavsak": {
    kind: "mandatory",
    title: "Ada etrafında dönünüz",
    body: (
      <Mandatory>
        <g fill="none" stroke="#fff" strokeWidth="7">
          <path d="M33 38 A22 22 0 0 1 62 30" />
          <path d="M72 52 A22 22 0 0 1 56 72" />
          <path d="M38 70 A22 22 0 0 1 28 46" />
        </g>
        <g fill="#fff">
          <polygon points="58,22 72,34 56,40" />
          <polygon points="62,72 46,78 52,62" />
          <polygon points="20,50 28,36 36,50" />
        </g>
      </Mandatory>
    ),
  },
  "ana-yol": {
    kind: "custom",
    title: "Ana yol",
    body: (
      <>
        <rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="#fff" stroke={INK} strokeWidth="2" />
        <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" fill="#f7c600" />
      </>
    ),
  },
  "ana-yol-sonu": {
    kind: "custom",
    title: "Ana yol sonu",
    body: (
      <>
        <rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="#fff" stroke={INK} strokeWidth="2" />
        <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" fill="#f7c600" />
        <line x1="22" y1="78" x2="78" y2="22" stroke={INK} strokeWidth="6" />
      </>
    ),
  },
  "park-yeri": {
    kind: "info",
    title: "Park yeri",
    body: (
      <Info>
        <text x="50" y="73" fontSize="62" fontWeight="900" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">P</text>
      </Info>
    ),
  },
  hastane: {
    kind: "info",
    title: "Hastane",
    body: (
      <Info>
        <text x="50" y="73" fontSize="62" fontWeight="900" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">H</text>
      </Info>
    ),
  },
  "yaya-gecidi-bilgi": {
    kind: "info",
    title: "Yaya geçidi",
    body: (
      <Info>
        <polygon points="50,16 86,82 14,82" fill="#fff" />
        <Walker x={50} y={70} s={1} />
        <path d="M34 77 H40 M44 77 H50 M54 77 H60 M64 77 H68" stroke={INK} strokeWidth="3" />
      </Info>
    ),
  },
  "cikmaz-yol": {
    kind: "info",
    title: "Çıkmaz yol",
    body: (
      <Info>
        <rect x="42" y="36" width="16" height="46" fill="#fff" />
        <rect x="26" y="22" width="48" height="14" fill={RED} />
      </Info>
    ),
  },
  "tek-yonlu-yol": {
    kind: "info",
    title: "Tek yönlü yol",
    body: (
      <Info>
        <path d="M50 84 V40" stroke="#fff" strokeWidth="12" />
        <polygon points="30,42 50,16 70,42" fill="#fff" />
      </Info>
    ),
  },
  "ilk-yardim": {
    kind: "info",
    title: "İlk yardım",
    body: (
      <Info>
        <rect x="20" y="20" width="60" height="60" rx="4" fill="#fff" />
        <path d="M50 30 V70 M30 50 H70" stroke={RED} strokeWidth="12" />
      </Info>
    ),
  },
};

export function signTitle(key: SignKey) {
  return SIGNS[key]?.title ?? "Trafik işareti";
}

export function TrafficSign({
  name,
  size = 120,
  className,
  decorative = false,
}: {
  name: SignKey;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const sign = SIGNS[name];
  if (!sign) return null;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Trafik işareti görseli"}
      style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,.25))" }}
    >
      {sign.body}
    </svg>
  );
}
