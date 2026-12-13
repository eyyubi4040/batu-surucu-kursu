import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  Award,
  Bike,
  Bus,
  CalendarClock,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Compass,
  Crown,
  FileCheck2,
  Flame,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Timer,
  Trophy,
  Truck,
  Zap,
} from "lucide-react";
import { CDN } from "../config/site";

const heroSpring = { type: "spring" as const, stiffness: 220, damping: 28, mass: 0.9 };
const cls = (...v: (string | false | null | undefined)[]) => v.filter(Boolean).join(" ");

export type HeroVisualTheme = "kurumsal" | "ehliyet" | "sinav" | "yanlislarim" | "onkayit" | "iletisim";

interface FloatingVisual {
  id: string;
  pos: string;
  rotate: number;
  delay: number;
  dur: number;
  glow: string;
  size: string;
  content: ReactNode;
  mobileContent?: ReactNode;
}

const LEFT_POS = [
  "top-1 left-2 xl:left-6",
  "top-32 left-20 xl:left-28",
  "bottom-2 left-4 xl:left-10",
] as const;

const RIGHT_POS = [
  "top-2 right-2 xl:right-6",
  "top-32 right-20 xl:right-28",
  "bottom-2 right-4 xl:right-10",
] as const;

function MiniWheel() {
  return (
    <svg viewBox="0 0 64 64" className="size-12 drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]" fill="none" aria-hidden>
      <circle cx="32" cy="32" r="24" stroke="#94a3b8" strokeWidth="6" />
      <path d="M29.5 8.1 A24 24 0 0 1 34.5 8.1" stroke="#e11d2e" strokeWidth="6" />
      <path d="M11 31 H24 L26 35 H11 Z" fill="#64748b" />
      <path d="M53 31 H40 L38 35 H53 Z" fill="#64748b" />
      <path d="M29 39 L30 54 H34 L35 39 Z" fill="#64748b" />
      <circle cx="32" cy="32" r="9" fill="#0f172a" stroke="#e11d2e" strokeOpacity="0.7" strokeWidth="2" />
    </svg>
  );
}

function MiniLicense() {
  return (
    <div className="flex h-12 w-18 flex-col justify-between rounded-xl border border-white/20 bg-gradient-to-br from-[#232b44] via-[#171d2f] to-[#2e141c] p-1.5 shadow-inner">
      <div className="flex items-center justify-between">
        <span className="rounded bg-[#1a56db] px-1 py-[1px] text-[7px] font-black text-white">TR</span>
        <span className="h-1.5 w-5 rounded-full bg-amber-brand/80" />
      </div>
      <div className="flex items-end gap-1.5">
        <span className="size-4 rounded bg-white/15" />
        <div className="flex flex-1 flex-col gap-1">
          <span className="h-1 w-full rounded-full bg-white/50" />
          <span className="h-1 w-2/3 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function MiniOpticBubble() {
  return (
    <div className="flex flex-col gap-1.5 w-16">
      <div className="flex items-center gap-1.5">
        <span className="grid size-4 place-items-center rounded bg-white/10 text-[9px] font-bold text-white/60">A</span>
        <span className="h-1.5 flex-1 rounded-full bg-white/15" />
      </div>
      <div className="flex items-center gap-1.5">
        <span className="grid size-4 place-items-center rounded bg-signal-green text-[9px] font-black text-white">B</span>
        <span className="h-1.5 flex-1 rounded-full bg-signal-green/70" />
      </div>
      <div className="flex items-center gap-1.5">
        <span className="grid size-4 place-items-center rounded bg-white/10 text-[9px] font-bold text-white/60">C</span>
        <span className="h-1.5 flex-1 rounded-full bg-white/15" />
      </div>
    </div>
  );
}

const THEME_VISUALS: Record<HeroVisualTheme, { left: FloatingVisual[]; right: FloatingVisual[] }> = {
  kurumsal: {
    left: [
      {
        id: "meb",
        pos: LEFT_POS[0],
        rotate: -9,
        delay: 0,
        dur: 5.2,
        glow: "rgba(31,168,72,0.34)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="size-9 text-signal-green" />
            <span className="text-[10px] font-extrabold tracking-wider text-signal-green uppercase">MEB Onaylı</span>
          </div>
        ),
        mobileContent: <ShieldCheck className="size-6 text-signal-green" />,
      },
      {
        id: "years",
        pos: LEFT_POS[1],
        rotate: 8,
        delay: 0.7,
        dur: 6.0,
        glow: "rgba(255,180,0,0.34)",
        size: "size-20",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-amber-brand">18+</span>
            <span className="mt-1 text-[10px] font-bold text-white/70 uppercase">Yıl</span>
          </div>
        ),
        mobileContent: <span className="text-sm font-black text-amber-brand">18+</span>,
      },
      {
        id: "grads",
        pos: LEFT_POS[2],
        rotate: -6,
        delay: 1.3,
        dur: 5.5,
        glow: "rgba(225,29,46,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1 leading-none">
            <GraduationCap className="size-7 text-brand-400" />
            <span className="text-xs font-extrabold text-white">4.800+</span>
          </div>
        ),
        mobileContent: <GraduationCap className="size-6 text-brand-400" />,
      },
    ],
    right: [
      {
        id: "pass",
        pos: RIGHT_POS[0],
        rotate: 9,
        delay: 0.3,
        dur: 5.6,
        glow: "rgba(31,168,72,0.34)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-signal-green">%94</span>
            <span className="mt-1 text-[10px] font-bold text-white/70 uppercase">Başarı</span>
          </div>
        ),
        mobileContent: <span className="text-sm font-black text-signal-green">%94</span>,
      },
      {
        id: "wheel",
        pos: RIGHT_POS[1],
        rotate: -8,
        delay: 1.0,
        dur: 6.2,
        glow: "rgba(225,29,46,0.32)",
        size: "size-22",
        content: <MiniWheel />,
      },
      {
        id: "stars",
        pos: RIGHT_POS[2],
        rotate: 7,
        delay: 1.5,
        dur: 5.4,
        glow: "rgba(255,180,0,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1 leading-none">
            <Star className="size-7 fill-amber-brand text-amber-brand" />
            <span className="text-xs font-extrabold text-white">4,9 Puan</span>
          </div>
        ),
        mobileContent: <Award className="size-6 text-amber-brand" />,
      },
    ],
  },

  ehliyet: {
    left: [
      {
        id: "class-b",
        pos: LEFT_POS[0],
        rotate: -10,
        delay: 0,
        dur: 5.2,
        glow: "rgba(225,29,46,0.38)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-3xl font-black text-brand-400">B</span>
            <span className="mt-1 flex items-center gap-1 text-[10px] font-bold text-white/75">
              <Car className="size-3" /> Otomobil
            </span>
          </div>
        ),
        mobileContent: <span className="text-lg font-black text-brand-400">B</span>,
      },
      {
        id: "class-a2",
        pos: LEFT_POS[1],
        rotate: 8,
        delay: 0.7,
        dur: 6.0,
        glow: "rgba(255,180,0,0.36)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-amber-brand">A2</span>
            <span className="mt-1 flex items-center gap-1 text-[10px] font-bold text-white/75">
              <Bike className="size-3" /> Motor
            </span>
          </div>
        ),
        mobileContent: <span className="text-base font-black text-amber-brand">A2</span>,
      },
      {
        id: "class-c",
        pos: LEFT_POS[2],
        rotate: -6,
        delay: 1.3,
        dur: 5.6,
        glow: "rgba(56,189,248,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-sky-400">C</span>
            <span className="mt-1 flex items-center gap-1 text-[10px] font-bold text-white/75">
              <Truck className="size-3" /> Kamyon
            </span>
          </div>
        ),
        mobileContent: <span className="text-base font-black text-sky-400">C</span>,
      },
    ],
    right: [
      {
        id: "license-card",
        pos: RIGHT_POS[0],
        rotate: 9,
        delay: 0.3,
        dur: 5.5,
        glow: "rgba(59,130,246,0.36)",
        size: "size-24",
        content: <MiniLicense />,
        mobileContent: <Car className="size-6 text-signal-green" />,
      },
      {
        id: "class-a",
        pos: RIGHT_POS[1],
        rotate: -8,
        delay: 1.0,
        dur: 6.1,
        glow: "rgba(31,168,72,0.34)",
        size: "size-20",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-signal-green">A</span>
            <span className="mt-1 text-[10px] font-bold text-white/70">Sınırsız</span>
          </div>
        ),
      },
      {
        id: "class-d",
        pos: RIGHT_POS[2],
        rotate: 7,
        delay: 1.5,
        dur: 5.4,
        glow: "rgba(168,85,247,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-purple-400">D</span>
            <span className="mt-1 flex items-center gap-1 text-[10px] font-bold text-white/75">
              <Bus className="size-3" /> Otobüs
            </span>
          </div>
        ),
      },
    ],
  },

  sinav: {
    left: [
      {
        id: "q500",
        pos: LEFT_POS[0],
        rotate: -9,
        delay: 0,
        dur: 5.3,
        glow: "rgba(255,180,0,0.36)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-amber-brand">500</span>
            <span className="mt-1 text-[10px] font-bold text-white/75 uppercase">MEB Soru</span>
          </div>
        ),
        mobileContent: <span className="text-sm font-black text-amber-brand">500</span>,
      },
      {
        id: "dur-sign",
        pos: LEFT_POS[1],
        rotate: 8,
        delay: 0.7,
        dur: 5.9,
        glow: "rgba(225,29,46,0.38)",
        size: "size-22",
        content: (
          <img
            src={`${CDN}/signs/tt-2.webp?v=4`}
            alt=""
            width={64}
            height={64}
            decoding="async"
            className="size-14 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
          />
        ),
        mobileContent: (
          <img src={`${CDN}/signs/tt-2.webp?v=4`} alt="" width={32} height={32} decoding="async" className="size-8 object-contain" />
        ),
      },
      {
        id: "timer45",
        pos: LEFT_POS[2],
        rotate: -6,
        delay: 1.3,
        dur: 5.5,
        glow: "rgba(225,29,46,0.32)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1 leading-none">
            <Timer className="size-7 text-brand-400" />
            <span className="font-mono text-xs font-extrabold text-white">45:00</span>
          </div>
        ),
        mobileContent: <Timer className="size-6 text-brand-400" />,
      },
    ],
    right: [
      {
        id: "pass70",
        pos: RIGHT_POS[0],
        rotate: 9,
        delay: 0.3,
        dur: 5.6,
        glow: "rgba(31,168,72,0.36)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center leading-none">
            <Trophy className="size-7 text-signal-green" />
            <span className="mt-1 text-xs font-extrabold text-white">70+ Baraj</span>
          </div>
        ),
        mobileContent: <Trophy className="size-6 text-signal-green" />,
      },
      {
        id: "optic",
        pos: RIGHT_POS[1],
        rotate: -8,
        delay: 1.0,
        dur: 6.2,
        glow: "rgba(31,168,72,0.30)",
        size: "size-22",
        content: <MiniOpticBubble />,
      },
      {
        id: "deneme20",
        pos: RIGHT_POS[2],
        rotate: 7,
        delay: 1.5,
        dur: 5.4,
        glow: "rgba(255,180,0,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1 leading-none">
            <Crown className="size-6 text-amber-brand" />
            <span className="text-xs font-extrabold text-white">20 Deneme</span>
          </div>
        ),
      },
    ],
  },

  yanlislarim: {
    left: [
      {
        id: "fix",
        pos: LEFT_POS[0],
        rotate: -9,
        delay: 0,
        dur: 5.2,
        glow: "rgba(31,168,72,0.36)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center gap-1">
            <CheckCircle2 className="size-9 text-signal-green" />
            <span className="text-[10px] font-extrabold text-signal-green uppercase">Pekiştir</span>
          </div>
        ),
        mobileContent: <CheckCircle2 className="size-6 text-signal-green" />,
      },
      {
        id: "loop",
        pos: LEFT_POS[1],
        rotate: 8,
        delay: 0.7,
        dur: 6.0,
        glow: "rgba(255,180,0,0.34)",
        size: "size-20",
        content: <RefreshCw className="size-8 text-amber-brand" />,
        mobileContent: <RefreshCw className="size-6 text-amber-brand" />,
      },
      {
        id: "streak",
        pos: LEFT_POS[2],
        rotate: -6,
        delay: 1.3,
        dur: 5.6,
        glow: "rgba(225,29,46,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1">
            <Flame className="size-8 text-brand-400" />
            <span className="text-[10px] font-bold text-white/75">Akıllı Tekrar</span>
          </div>
        ),
        mobileContent: <Flame className="size-6 text-brand-400" />,
      },
    ],
    right: [
      {
        id: "target100",
        pos: RIGHT_POS[0],
        rotate: 9,
        delay: 0.3,
        dur: 5.6,
        glow: "rgba(31,168,72,0.34)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center leading-none">
            <Target className="size-8 text-signal-green" />
            <span className="mt-1 text-xs font-extrabold text-white">Hedef %100</span>
          </div>
        ),
        mobileContent: <Target className="size-6 text-signal-green" />,
      },
      {
        id: "tip",
        pos: RIGHT_POS[1],
        rotate: -8,
        delay: 1.0,
        dur: 6.1,
        glow: "rgba(56,189,248,0.34)",
        size: "size-20",
        content: <Lightbulb className="size-8 text-sky-400" />,
      },
      {
        id: "spark",
        pos: RIGHT_POS[2],
        rotate: 7,
        delay: 1.5,
        dur: 5.4,
        glow: "rgba(255,180,0,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1">
            <Sparkles className="size-7 text-amber-brand" />
            <span className="text-[10px] font-bold text-white/75">Çözümlü</span>
          </div>
        ),
      },
    ],
  },

  onkayit: {
    left: [
      {
        id: "mini-ehliyet",
        pos: LEFT_POS[0],
        rotate: -9,
        delay: 0,
        dur: 5.4,
        glow: "rgba(59,130,246,0.36)",
        size: "size-24",
        content: <MiniLicense />,
        mobileContent: <FileCheck2 className="size-6 text-amber-brand" />,
      },
      {
        id: "fast1m",
        pos: LEFT_POS[1],
        rotate: 8,
        delay: 0.7,
        dur: 5.9,
        glow: "rgba(255,180,0,0.36)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1 leading-none">
            <Zap className="size-7 text-amber-brand" />
            <span className="text-xs font-extrabold text-white">1 Dakika</span>
          </div>
        ),
        mobileContent: <Zap className="size-6 text-amber-brand" />,
      },
      {
        id: "docs",
        pos: LEFT_POS[2],
        rotate: -6,
        delay: 1.3,
        dur: 5.5,
        glow: "rgba(31,168,72,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1">
            <ClipboardCheck className="size-8 text-signal-green" />
            <span className="text-[10px] font-bold text-white/75">Evrak Desteği</span>
          </div>
        ),
        mobileContent: <ClipboardCheck className="size-6 text-signal-green" />,
      },
    ],
    right: [
      {
        id: "free",
        pos: RIGHT_POS[0],
        rotate: 9,
        delay: 0.3,
        dur: 5.5,
        glow: "rgba(31,168,72,0.38)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-signal-green">₺0</span>
            <span className="mt-1 text-[10px] font-bold text-white/75 uppercase">Ücretsiz</span>
          </div>
        ),
        mobileContent: <span className="text-sm font-black text-signal-green">₺0</span>,
      },
      {
        id: "wa",
        pos: RIGHT_POS[1],
        rotate: -8,
        delay: 1.0,
        dur: 6.1,
        glow: "rgba(34,197,94,0.36)",
        size: "size-20",
        content: <MessageCircle className="size-8 text-signal-green" />,
        mobileContent: <MessageCircle className="size-6 text-signal-green" />,
      },
      {
        id: "schedule",
        pos: RIGHT_POS[2],
        rotate: 7,
        delay: 1.5,
        dur: 5.4,
        glow: "rgba(56,189,248,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1">
            <CalendarClock className="size-7 text-sky-400" />
            <span className="text-[10px] font-bold text-white/75">Esnek Saat</span>
          </div>
        ),
      },
    ],
  },

  iletisim: {
    left: [
      {
        id: "pin",
        pos: LEFT_POS[0],
        rotate: -9,
        delay: 0,
        dur: 5.3,
        glow: "rgba(225,29,46,0.38)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center gap-1">
            <MapPin className="size-9 text-brand-400" />
            <span className="text-[10px] font-extrabold text-white/80 uppercase">Merkez</span>
          </div>
        ),
        mobileContent: <MapPin className="size-6 text-brand-400" />,
      },
      {
        id: "wa-support",
        pos: LEFT_POS[1],
        rotate: 8,
        delay: 0.7,
        dur: 6.0,
        glow: "rgba(31,168,72,0.38)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1">
            <MessageCircle className="size-8 text-signal-green" />
            <span className="text-[10px] font-bold text-signal-green">WhatsApp</span>
          </div>
        ),
        mobileContent: <MessageCircle className="size-6 text-signal-green" />,
      },
      {
        id: "phone",
        pos: LEFT_POS[2],
        rotate: -6,
        delay: 1.3,
        dur: 5.5,
        glow: "rgba(255,180,0,0.36)",
        size: "size-20",
        content: <PhoneCall className="size-8 text-amber-brand" />,
        mobileContent: <PhoneCall className="size-6 text-amber-brand" />,
      },
    ],
    right: [
      {
        id: "hours",
        pos: RIGHT_POS[0],
        rotate: 9,
        delay: 0.3,
        dur: 5.6,
        glow: "rgba(56,189,248,0.34)",
        size: "size-24",
        content: (
          <div className="flex flex-col items-center gap-1 leading-none">
            <Clock3 className="size-7 text-sky-400" />
            <span className="font-mono text-xs font-extrabold text-white">08:30</span>
          </div>
        ),
        mobileContent: <Clock3 className="size-6 text-sky-400" />,
      },
      {
        id: "compass",
        pos: RIGHT_POS[1],
        rotate: -8,
        delay: 1.0,
        dur: 6.1,
        glow: "rgba(31,168,72,0.32)",
        size: "size-20",
        content: <Compass className="size-8 text-signal-green" />,
      },
      {
        id: "mail",
        pos: RIGHT_POS[2],
        rotate: 7,
        delay: 1.5,
        dur: 5.4,
        glow: "rgba(168,85,247,0.34)",
        size: "size-22",
        content: (
          <div className="flex flex-col items-center gap-1">
            <Mail className="size-7 text-purple-400" />
            <span className="text-[10px] font-bold text-white/75">Hızlı Yanıt</span>
          </div>
        ),
      },
    ],
  },
};

export function HeroFloatingVisuals({ theme }: { theme: HeroVisualTheme }) {
  const { left, right } = THEME_VISUALS[theme];
  return (
    <>
      {/* Sol Yüzen Görseller (Masaüstü) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-64 lg:block xl:w-72" aria-hidden>
        {left.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.82, rotate: item.rotate - 4 }}
            animate={{ opacity: 1, scale: 1, rotate: item.rotate, y: [0, -9, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: item.delay * 0.35 },
              scale: { ...heroSpring, delay: item.delay * 0.35 },
              y: { duration: item.dur, repeat: Infinity, ease: "easeInOut", delay: item.delay },
            }}
            className={cls(
              "absolute grid place-items-center rounded-3xl border border-white/12 bg-white/[0.04] p-3 backdrop-blur-md",
              item.pos,
              item.size,
            )}
            style={{ boxShadow: `0 20px 50px -15px rgba(0,0,0,0.85), 0 0 36px -10px ${item.glow}` }}
          >
            {item.content}
          </motion.div>
        ))}
      </div>

      {/* Sağ Yüzen Görseller (Masaüstü) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-64 lg:block xl:w-72" aria-hidden>
        {right.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.82, rotate: item.rotate + 4 }}
            animate={{ opacity: 1, scale: 1, rotate: item.rotate, y: [0, -9, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: item.delay * 0.35 },
              scale: { ...heroSpring, delay: item.delay * 0.35 },
              y: { duration: item.dur, repeat: Infinity, ease: "easeInOut", delay: item.delay },
            }}
            className={cls(
              "absolute grid place-items-center rounded-3xl border border-white/12 bg-white/[0.04] p-3 backdrop-blur-md",
              item.pos,
              item.size,
            )}
            style={{ boxShadow: `0 20px 50px -15px rgba(0,0,0,0.85), 0 0 36px -10px ${item.glow}` }}
          >
            {item.content}
          </motion.div>
        ))}
      </div>
    </>
  );
}

export function HeroMobileVisualStrip({ theme }: { theme: HeroVisualTheme }) {
  const { left, right } = THEME_VISUALS[theme];
  const picks = [left[0], left[1], right[0], left[2]];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={heroSpring}
      className="flex items-center justify-center gap-2.5 lg:hidden"
      aria-hidden
    >
      {picks.map((item, idx) => (
        <motion.div
          key={item.id}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.4 + idx * 0.5, repeat: Infinity, ease: "easeInOut", delay: idx * 0.35 }}
          className="grid size-13 place-items-center rounded-2xl border border-white/12 bg-white/[0.05] p-2 backdrop-blur-md shadow-lg"
          style={{
            transform: `rotate(${idx % 2 === 0 ? -4 : 4}deg)`,
            boxShadow: `0 12px 24px -10px rgba(0,0,0,0.75), 0 0 22px -8px ${item.glow}`,
          }}
        >
          {item.mobileContent ?? item.content}
        </motion.div>
      ))}
    </motion.div>
  );
}
