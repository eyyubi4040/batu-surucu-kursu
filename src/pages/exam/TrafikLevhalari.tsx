import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Eye,
  Flame,
  KeyRound,
  Layers,
  Lock,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Unlock,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import {
  SIGN_GROUP_META,
  TRAFFIC_SIGNS,
  signImageUrl,
  type SignGroup,
  type TrafficSignInfo,
} from "../../data/traffic-signs";
import {
  FREE_SIGN_QUIZ_LIMIT,
  FREE_SIGN_SLUGS,
  isSignLocked,
  useStudentAccess,
} from "../../lib/student";
import { StudentUnlockModal } from "../../components/StudentUnlockModal";
import { Button, ButtonLink, cx, softSpring, spring, usePageMeta } from "../../components/ui";

type Mode = "kart" | "test" | "katalog";
type GroupFilter = "all" | SignGroup;

const STORAGE_KEY = "batu:learned-signs:v1";

function loadLearned(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x) => typeof x === "string")) : new Set();
  } catch {
    return new Set();
  }
}

function saveLearned(set: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // depolama devre dışıysa sessiz geç
  }
}

const GROUPS: SignGroup[] = ["tehlike", "tanzim", "bilgi", "park"];

function shuffleList<T>(list: T[]): T[] {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function GroupPill({ group }: { group: SignGroup }) {
  const m = SIGN_GROUP_META[group];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
      style={{ background: `${m.color}1f`, color: m.color, boxShadow: `inset 0 0 0 1px ${m.color}40` }}
    >
      <span className="size-1.5 rounded-full" style={{ background: m.color }} aria-hidden />
      {m.short}
    </span>
  );
}

// ───────────────────── 1. İNTERAKTİF KART ÇALIŞMASI (FLASHCARD) ─────────────────────
function FlashcardStudy({
  items,
  learned,
  isUnlocked,
  onOpenUnlock,
  onMarkLearned,
  onResetLearned,
}: {
  items: TrafficSignInfo[];
  learned: Set<string>;
  isUnlocked: boolean;
  onOpenUnlock: () => void;
  onMarkLearned: (slug: string, isLearned: boolean) => void;
  onResetLearned: () => void;
}) {
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);

  // Kilitliyken ücretsiz demo levhaları her zaman listenin başında yer alır
  const orderedItems = useMemo(() => {
    if (isUnlocked) return items;
    const free = items.filter((s) => !isSignLocked(s.slug, false));
    const locked = items.filter((s) => isSignLocked(s.slug, false));
    return [...free, ...locked];
  }, [items, isUnlocked]);

  const [deck, setDeck] = useState<TrafficSignInfo[]>(orderedItems);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const filtered = onlyUnlearned ? orderedItems.filter((s) => !learned.has(s.slug)) : orderedItems;
    setDeck(filtered);
    setIdx(0);
    setRevealed(false);
  }, [orderedItems, onlyUnlearned]);

  const current = deck[idx];
  const currentLocked = current ? isSignLocked(current.slug, isUnlocked) : false;
  const learnedInGroup = useMemo(() => items.filter((s) => learned.has(s.slug)).length, [items, learned]);
  const pct = items.length ? Math.round((learnedInGroup / items.length) * 100) : 0;

  // Sonraki 3 levha görselini arka planda önceden yükle (anında kart geçişi)
  useEffect(() => {
    if (!deck.length) return;
    for (let offset = 1; offset <= 3; offset++) {
      const next = deck[(idx + offset) % deck.length];
      if (!next || isSignLocked(next.slug, isUnlocked)) continue;
      const img = new Image();
      img.decoding = "async";
      img.src = signImageUrl(next.slug);
    }
  }, [deck, idx, isUnlocked]);

  const go = useCallback(
    (delta: number) => {
      if (!deck.length) return;
      setRevealed(false);
      setIdx((i) => (i + delta + deck.length) % deck.length);
    },
    [deck.length],
  );

  const handleDecision = useCallback(
    (know: boolean) => {
      if (!current || currentLocked) return;
      onMarkLearned(current.slug, know);
      setRevealed(false);
      if (onlyUnlearned && know) {
        const nextDeck = deck.filter((s) => s.slug !== current.slug);
        setDeck(nextDeck);
        setIdx((i) => (nextDeck.length ? i % nextDeck.length : 0));
      } else {
        setIdx((i) => (deck.length ? (i + 1) % deck.length : 0));
      }
    },
    [current, currentLocked, deck, onMarkLearned, onlyUnlearned],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (currentLocked) onOpenUnlock();
        else setRevealed((r) => !r);
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "ArrowLeft") {
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, currentLocked, onOpenUnlock]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      {/* İlerleme & Kontrol Çubuğu */}
      <div className="surface flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-bold text-white">
              Öğrenilen: <span className="text-signal-green tabular-nums">{learnedInGroup}</span>
              <span className="text-white/45 tabular-nums"> / {items.length}</span>
            </span>
            <span className="rounded-full bg-white/8 px-2.5 py-0.5 text-xs font-bold text-white/70 tabular-nums">
              %{pct}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyUnlearned((v) => !v)}
              className={cx(
                "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer",
                onlyUnlearned
                  ? "border-amber-brand/60 bg-amber-brand/15 text-amber-brand"
                  : "border-white/10 bg-white/5 text-white/70 hover:text-white",
              )}
            >
              <Sparkles className="size-3.5" aria-hidden />
              <span>Sadece Bilmediklerim</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDeck((d) => {
                  if (isUnlocked) return shuffleList(d);
                  const free = d.filter((s) => !isSignLocked(s.slug, false));
                  const locked = d.filter((s) => isSignLocked(s.slug, false));
                  return [...shuffleList(free), ...shuffleList(locked)];
                });
                setIdx(0);
                setRevealed(false);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/70 transition-colors hover:text-white cursor-pointer"
            >
              <Shuffle className="size-3.5" aria-hidden />
              <span>Karıştır</span>
            </button>
            {learnedInGroup > 0 && (
              <button
                type="button"
                onClick={onResetLearned}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/55 transition-colors hover:text-brand-300 cursor-pointer"
                title="Öğrenme ilerlemesini sıfırla"
              >
                <RotateCcw className="size-3.5" aria-hidden />
              </button>
            )}
          </div>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 via-amber-brand to-signal-green"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={spring}
          />
        </div>
      </div>

      {/* Ana Levha Kartı */}
      {!current ? (
        <div className="surface flex flex-col items-center gap-4 p-10 text-center">
          <div className="grid size-16 place-items-center rounded-2xl border border-signal-green/30 bg-signal-green/15 text-signal-green">
            <CheckCircle2 className="size-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Harika! Bu kategorideki tüm levhaları öğrendin</h3>
          <p className="max-w-md text-sm text-white/60">
            İstersen tüm levhaları tekrar gözden geçirebilir veya Hızlı Levha Testi ile kendini sınayabilirsin.
          </p>
          <Button type="button" onClick={() => setOnlyUnlearned(false)}>
            Tüm Levhaları Göster
          </Button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={spring}
            className="surface relative overflow-hidden rounded-3xl border border-white/12 p-6 sm:p-8"
          >
            {/* Üst Bilgi Şeridi */}
            <div className="mb-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-white/8 px-2.5 py-1 text-xs font-bold text-white/80 tabular-nums">
                  {idx + 1} / {deck.length}
                </span>
                <GroupPill group={current.group} />
              </div>
              {currentLocked ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-brand/35 bg-amber-brand/15 px-2.5 py-1 text-[11px] font-bold text-amber-brand">
                  <Lock className="size-3" aria-hidden /> Kursiyer Özel
                </span>
              ) : learned.has(current.slug) ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-signal-green/35 bg-signal-green/15 px-2.5 py-1 text-[11px] font-bold text-signal-green">
                  <Check className="size-3.5" aria-hidden /> Öğrenildi
                </span>
              ) : (
                !isUnlocked && (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white/60">
                    Ücretsiz Demo
                  </span>
                )
              )}
            </div>

            {currentLocked ? (
              /* Kilitli Kursiyer Kartı */
              <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-2xl border border-amber-brand/25 bg-gradient-to-b from-[#161c27] to-[#0b0f16] px-6 py-10 text-center">
                <div className="relative grid size-36 place-items-center">
                  <img
                    src={signImageUrl(current.slug)}
                    alt=""
                    aria-hidden
                    width={160}
                    height={160}
                    className="size-36 object-contain opacity-35 blur-md select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="grid size-16 place-items-center rounded-2xl border border-amber-brand/40 bg-ink-950/90 text-amber-brand shadow-2xl">
                      <Lock className="size-7" />
                    </div>
                  </div>
                </div>
                <div className="max-w-md">
                  <h3 className="text-lg font-extrabold text-white sm:text-xl">
                    Kayıtlı Kursiyerlere Özel Levha
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                    İlk {FREE_SIGN_SLUGS.size} temel levha ücretsiz demomuzdur. Kalan{" "}
                    <b className="text-white">{TRAFFIC_SIGNS.length - FREE_SIGN_SLUGS.size} resmî KGM levhası</b>{" "}
                    ve 20 deneme sınavını kursiyer aktivasyon kodunuzla anında açabilirsiniz.
                  </p>
                </div>
                <Button type="button" onClick={onOpenUnlock} className="w-full max-w-xs justify-center">
                  <KeyRound className="size-4" aria-hidden /> Aktivasyon Kodu ile Aç
                </Button>
              </div>
            ) : (
              <>
                {/* Levha Görseli — Tıklayınca anlamı açılır */}
                <button
                  type="button"
                  onClick={() => setRevealed((r) => !r)}
                  className="group mx-auto flex w-full flex-col items-center gap-5 rounded-2xl border border-white/8 bg-gradient-to-b from-[#161c27] to-[#0b0f16] px-6 py-8 transition-colors hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-brand cursor-pointer"
                >
                  <img
                    src={signImageUrl(current.slug)}
                    alt={revealed ? current.name : "Trafik işaret levhası"}
                    width={200}
                    height={200}
                    className="size-44 object-contain transition-transform duration-300 group-hover:scale-105 sm:size-52"
                    style={{ filter: "drop-shadow(0 16px 28px rgba(0,0,0,.55))" }}
                  />
                  {!revealed && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-bold text-white/85">
                      <Eye className="size-4 text-amber-brand" aria-hidden />
                      Anlamını görmek için dokun <span className="hidden text-white/45 sm:inline">(Boşluk)</span>
                    </span>
                  )}
                </button>

                {/* Açılan Anlam Bölümü */}
                <AnimatePresence initial={false}>
                  {revealed && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={spring}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 rounded-2xl border border-amber-brand/25 bg-amber-brand/[0.07] p-5 text-center">
                        <span className="inline-block rounded-md bg-white/10 px-2 py-0.5 text-xs font-extrabold tracking-wider text-amber-brand">
                          KGM {current.code}
                        </span>
                        <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">{current.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-[15px]">{current.meaning}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            {/* Alt Eylem Butonları */}
            <div className="mt-6 flex flex-col gap-3">
              {!currentLocked &&
                (revealed ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleDecision(false)}
                      className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-brand-500/35 bg-brand-500/12 px-4 py-3 text-sm font-bold text-brand-300 transition-colors hover:bg-brand-500/20 cursor-pointer"
                    >
                      <RotateCcw className="size-4" aria-hidden />
                      <span>Tekrar Et</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(true)}
                      className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-signal-green/40 bg-signal-green/18 px-4 py-3 text-sm font-bold text-signal-green transition-colors hover:bg-signal-green/28 cursor-pointer"
                    >
                      <CheckCircle2 className="size-4" aria-hidden />
                      <span>Biliyorum</span>
                    </button>
                  </div>
                ) : (
                  <Button type="button" onClick={() => setRevealed(true)} className="w-full justify-center">
                    <Eye className="size-4" aria-hidden /> Anlamını Göster
                  </Button>
                ))}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="size-4" aria-hidden /> Önceki
                </button>
                <span className="hidden text-[11px] text-white/35 sm:inline">Klavye: ← / → geçiş · Boşluk çevir</span>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  Sonraki <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

// ───────────────────── 2. HIZLI LEVHA TESTİ (MİNİ QUIZ) ─────────────────────
interface QuizRound {
  target: TrafficSignInfo;
  options: TrafficSignInfo[];
}

function makeRound(pool: TrafficSignInfo[], prevSlug?: string): QuizRound {
  const candidates = pool.length > 1 ? pool.filter((s) => s.slug !== prevSlug) : pool;
  const target = candidates[Math.floor(Math.random() * candidates.length)];
  const sameGroup = TRAFFIC_SIGNS.filter(
    (s) => s.slug !== target.slug && s.group === target.group && s.name !== target.name,
  );
  const others = TRAFFIC_SIGNS.filter(
    (s) => s.slug !== target.slug && s.group !== target.group && s.name !== target.name,
  );
  const distractors: TrafficSignInfo[] = [];
  const usedNames = new Set([target.name]);
  for (const s of [...shuffleList(sameGroup), ...shuffleList(others)]) {
    if (!usedNames.has(s.name)) {
      usedNames.add(s.name);
      distractors.push(s);
      if (distractors.length === 3) break;
    }
  }
  return { target, options: shuffleList([target, ...distractors]) };
}

function SignQuickQuiz({
  items,
  isUnlocked,
  onOpenUnlock,
}: {
  items: TrafficSignInfo[];
  isUnlocked: boolean;
  onOpenUnlock: () => void;
}) {
  const activePool = useMemo(() => {
    if (isUnlocked) return items;
    const free = items.filter((s) => !isSignLocked(s.slug, false));
    return free.length ? free : items.slice(0, 4);
  }, [items, isUnlocked]);

  const [round, setRound] = useState<QuizRound>(() => makeRound(activePool));
  const [picked, setPicked] = useState<string | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0, best: 0 });

  useEffect(() => {
    setRound(makeRound(activePool));
    setPicked(null);
  }, [activePool]);

  const reachedDemoLimit = !isUnlocked && stats.total >= FREE_SIGN_QUIZ_LIMIT && picked === null;

  const choose = (slug: string) => {
    if (picked) return;
    setPicked(slug);
    const ok = slug === round.target.slug;
    setStats((s) => {
      const nextStreak = ok ? s.streak + 1 : 0;
      return {
        correct: s.correct + (ok ? 1 : 0),
        total: s.total + 1,
        streak: nextStreak,
        best: Math.max(s.best, nextStreak),
      };
    });
  };

  const next = () => {
    setRound((r) => makeRound(activePool, r.target.slug));
    setPicked(null);
  };

  const LETTERS = ["A", "B", "C", "D"] as const;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      {/* Skor Çubuğu */}
      <div className="grid grid-cols-3 gap-3">
        <div className="surface flex flex-col items-center gap-1 p-3.5 text-center">
          <span className="text-[11px] font-semibold text-white/50">Doğru</span>
          <span className="text-xl font-extrabold text-signal-green tabular-nums">
            {stats.correct} <span className="text-sm font-semibold text-white/40">/ {stats.total}</span>
          </span>
        </div>
        <div className="surface flex flex-col items-center gap-1 p-3.5 text-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/50">
            <Flame className="size-3.5 text-amber-brand" aria-hidden /> Seri
          </span>
          <span className="text-xl font-extrabold text-amber-brand tabular-nums">{stats.streak}</span>
        </div>
        <div className="surface flex flex-col items-center gap-1 p-3.5 text-center">
          <span className="text-[11px] font-semibold text-white/50">
            {isUnlocked ? "En İyi Seri" : "Ücretsiz Hak"}
          </span>
          <span className="text-xl font-extrabold text-white tabular-nums">
            {isUnlocked ? stats.best : `${Math.max(0, FREE_SIGN_QUIZ_LIMIT - stats.total)} / ${FREE_SIGN_QUIZ_LIMIT}`}
          </span>
        </div>
      </div>

      {reachedDemoLimit ? (
        <div className="surface flex flex-col items-center gap-5 rounded-3xl border border-amber-brand/30 p-8 text-center sm:p-10">
          <div className="grid size-16 place-items-center rounded-2xl border border-amber-brand/40 bg-amber-brand/15 text-amber-brand">
            <Lock className="size-8" />
          </div>
          <div className="max-w-md">
            <span className="text-xs font-bold tracking-wider text-amber-brand uppercase">Ücretsiz Demo Tamamlandı</span>
            <h3 className="mt-1.5 text-2xl font-extrabold text-white">
              {stats.correct} / {stats.total} Doğru Yaptın!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Tüm <b className="text-white">122 resmî KGM trafik levhası</b> ile sınırsız hızlı levha testi çözmek için
              kursiyer aktivasyon kodunuzu girin.
            </p>
          </div>
          <div className="flex w-full max-w-sm flex-col gap-2.5 sm:flex-row">
            <Button type="button" onClick={onOpenUnlock} className="flex-1 justify-center">
              <KeyRound className="size-4" aria-hidden /> Kilidi Aç
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setStats({ correct: 0, total: 0, streak: 0, best: 0 });
                setRound(makeRound(activePool));
              }}
              className="justify-center"
            >
              Demoyu Tekrarla
            </Button>
          </div>
        </div>
      ) : (
        <div className="surface flex flex-col gap-5 rounded-3xl border border-white/12 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-white/55 uppercase">
              Bu trafik levhasının anlamı nedir?
            </span>
            <GroupPill group={round.target.group} />
          </div>

          <div className="mx-auto grid size-44 place-items-center rounded-3xl border border-white/10 bg-gradient-to-b from-[#161c27] to-[#0b0f16] p-5 sm:size-48">
            <img
              src={signImageUrl(round.target.slug)}
              alt="Trafik levhası"
              width={160}
              height={160}
              className="size-36 object-contain sm:size-40"
              style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,.5))" }}
            />
          </div>

          <div className="flex flex-col gap-2.5">
            {round.options.map((opt, i) => {
              const isTarget = opt.slug === round.target.slug;
              const isPicked = picked === opt.slug;
              const state = !picked ? "idle" : isTarget ? "correct" : isPicked ? "wrong" : "dim";

              return (
                <motion.button
                  key={opt.slug}
                  type="button"
                  disabled={Boolean(picked)}
                  onClick={() => choose(opt.slug)}
                  whileTap={!picked ? { scale: 0.98 } : undefined}
                  transition={spring}
                  className={cx(
                    "flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors sm:text-[15px]",
                    state === "idle" &&
                      "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06] cursor-pointer",
                    state === "correct" && "border-signal-green/70 bg-signal-green/15 text-white",
                    state === "wrong" && "border-brand-400/70 bg-brand-500/15 text-white",
                    state === "dim" && "border-white/5 bg-transparent opacity-45",
                  )}
                >
                  <span
                    className={cx(
                      "grid size-8 shrink-0 place-items-center rounded-xl text-xs font-extrabold",
                      state === "correct"
                        ? "bg-signal-green text-white"
                        : state === "wrong"
                          ? "bg-brand-500 text-white"
                          : "bg-white/10 text-white/80",
                    )}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="flex-1">{opt.name}</span>
                  {state === "correct" && <CheckCircle2 className="size-5 shrink-0 text-signal-green" />}
                  {state === "wrong" && <XCircle className="size-5 shrink-0 text-brand-400" />}
                </motion.button>
              );
            })}
          </div>

          {picked && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div className="text-sm leading-relaxed text-white/80">
                <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-xs font-extrabold text-amber-brand">
                  {round.target.code}
                </span>
                {round.target.meaning}
              </div>
              <Button type="button" onClick={next} className="w-full justify-center">
                {!isUnlocked && stats.total >= FREE_SIGN_QUIZ_LIMIT ? (
                  <>
                    Sonucu Gör <ArrowRight className="size-4" aria-hidden />
                  </>
                ) : (
                  <>
                    Sonraki Levha <ArrowRight className="size-4" aria-hidden />
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}

// ───────────────────── 3. TÜM LEVHALAR KATALOĞU ─────────────────────
function SignCatalog({
  items,
  learned,
  isUnlocked,
  onOpenUnlock,
  onToggleLearned,
}: {
  items: TrafficSignInfo[];
  learned: Set<string>;
  isUnlocked: boolean;
  onOpenUnlock: () => void;
  onToggleLearned: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<TrafficSignInfo | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    const list = !q
      ? items
      : items.filter(
          (s) =>
            s.name.toLocaleLowerCase("tr").includes(q) ||
            s.code.toLocaleLowerCase("tr").includes(q) ||
            s.meaning.toLocaleLowerCase("tr").includes(q),
        );
    if (isUnlocked) return list;
    // Ziyaretçiler ücretsiz açık levhaları en başta görsün, altında kilitli levhalar gelsin
    return [
      ...list.filter((s) => !isSignLocked(s.slug, false)),
      ...list.filter((s) => isSignLocked(s.slug, false)),
    ];
  }, [items, query, isUnlocked]);

  const unlockedCount = useMemo(
    () => filtered.filter((s) => !isSignLocked(s.slug, isUnlocked)).length,
    [filtered, isUnlocked],
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="relative mx-auto w-full max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Levha adı veya KGM kodu ara (örn: viraj, TT-2, park)..."
          className="h-12 w-full rounded-2xl border border-white/12 bg-white/[0.04] pr-4 pl-11 text-sm text-white placeholder:text-white/40 focus:border-amber-brand focus:outline-none focus:ring-1 focus:ring-amber-brand"
        />
      </div>

      <p className="text-center text-xs text-white/50">
        {isUnlocked
          ? `${filtered.length} resmî KGM trafik işaret levhası açık · Detaylı anlam için levhaya dokunun`
          : `${unlockedCount} ücretsiz demo · ${filtered.length - unlockedCount} kursiyer özel levha`}
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((s) => {
          const locked = isSignLocked(s.slug, isUnlocked);
          const isLearned = !locked && learned.has(s.slug);
          return (
            <motion.button
              key={s.slug}
              type="button"
              whileHover={{ y: -3 }}
              transition={spring}
              onClick={() => (locked ? onOpenUnlock() : setSelected(s))}
              className={cx(
                "surface group relative flex flex-col items-center gap-3 rounded-2xl border p-4 text-center transition-colors cursor-pointer",
                locked
                  ? "border-white/8 hover:border-amber-brand/40"
                  : isLearned
                    ? "border-signal-green/35"
                    : "border-white/10 hover:border-white/25",
              )}
            >
              <span className="absolute top-2.5 left-2.5 rounded-md bg-white/8 px-1.5 py-0.5 text-[10px] font-bold text-white/60">
                {s.code}
              </span>
              {locked ? (
                <span
                  className="absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full border border-amber-brand/35 bg-amber-brand/15 text-amber-brand"
                  title="Kursiyer Özel"
                >
                  <Lock className="size-3" />
                </span>
              ) : (
                isLearned && (
                  <span
                    className="absolute top-2.5 right-2.5 grid size-5 place-items-center rounded-full bg-signal-green/20 text-signal-green"
                    title="Öğrenildi"
                  >
                    <Check className="size-3" />
                  </span>
                )
              )}

              <div className="relative mt-3 grid size-24 place-items-center sm:size-28">
                <img
                  src={signImageUrl(s.slug)}
                  alt={locked ? "Kursiyer özel trafik levhası" : s.name}
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  className={cx(
                    "size-24 object-contain transition-transform duration-300 sm:size-26",
                    locked ? "opacity-40 blur-[6px] select-none" : "group-hover:scale-105",
                  )}
                  style={{ filter: locked ? undefined : "drop-shadow(0 8px 16px rgba(0,0,0,.4))" }}
                />
                {locked && (
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="rounded-full border border-amber-brand/40 bg-ink-950/85 px-2.5 py-1 text-[10px] font-bold text-amber-brand shadow-lg backdrop-blur-xs">
                      Şifreyle Aç
                    </span>
                  </span>
                )}
              </div>

              <span
                className={cx(
                  "line-clamp-2 text-xs font-bold leading-snug sm:text-[13px]",
                  locked ? "text-white/45" : "text-white/90",
                )}
              >
                {locked ? "Kursiyer Özel Levha" : s.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Levha Detay Modalı */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={spring}
              className="surface relative z-10 flex w-full max-w-md flex-col items-center gap-5 rounded-3xl border border-white/15 bg-ink-900 p-6 text-center shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/65 hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>

              <div className="flex items-center gap-2">
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-extrabold text-amber-brand">
                  KGM {selected.code}
                </span>
                <GroupPill group={selected.group} />
              </div>

              <div className="grid size-44 place-items-center rounded-3xl border border-white/10 bg-gradient-to-b from-[#161c27] to-[#0b0f16] p-4">
                <img
                  src={signImageUrl(selected.slug)}
                  alt={selected.name}
                  width={160}
                  height={160}
                  className="size-36 object-contain"
                  style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,.5))" }}
                />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-white">{selected.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{selected.meaning}</p>
              </div>

              <div className="flex w-full gap-2.5">
                <Button
                  type="button"
                  variant={learned.has(selected.slug) ? "secondary" : "primary"}
                  onClick={() => onToggleLearned(selected.slug)}
                  className="flex-1 justify-center"
                >
                  <CheckCircle2 className="size-4" aria-hidden />
                  {learned.has(selected.slug) ? "Öğrenildi İşaretli" : "Öğrendim Olarak İşaretle"}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const HERO_SIGNS_LEFT = [
  { slug: "tt-2", pos: "top-6 left-2 xl:left-6", size: "size-20 xl:size-24", rotate: -7, delay: 0, dur: 5.4, glow: "rgba(239,68,68,0.28)" },
  { slug: "t-11", pos: "top-[46%] left-16 xl:left-28", size: "size-[76px] xl:size-22", rotate: 6, delay: 0.4, dur: 6.2, glow: "rgba(245,158,11,0.24)" },
  { slug: "b-38", pos: "bottom-2 left-4 xl:left-10", size: "size-[72px] xl:size-20", rotate: -5, delay: 0.8, dur: 5.8, glow: "rgba(250,204,21,0.25)" },
] as const;

const HERO_SIGNS_RIGHT = [
  { slug: "tt-29a", pos: "top-6 right-2 xl:right-6", size: "size-20 xl:size-24", rotate: 7, delay: 0.2, dur: 5.6, glow: "rgba(239,68,68,0.28)" },
  { slug: "tt-37", pos: "top-[46%] right-16 xl:right-28", size: "size-[76px] xl:size-22", rotate: -6, delay: 0.6, dur: 6.0, glow: "rgba(59,130,246,0.30)" },
  { slug: "b-15", pos: "bottom-2 right-4 xl:right-10", size: "size-[72px] xl:size-20", rotate: 5, delay: 1.0, dur: 5.2, glow: "rgba(59,130,246,0.26)" },
] as const;

const MOBILE_HERO_SIGNS = ["t-11", "tt-2", "tt-37", "b-38"] as const;

// ───────────────────── ANA SAYFA ─────────────────────
export default function TrafikLevhalari() {
  usePageMeta(
    "Trafik İşaret Levhaları ve Anlamları — Kart Çalışması & Test",
    "Karayolları Genel Müdürlüğü (KGM) standartlarına göre 122 resmî trafik işaret levhasını tek tek bilgi kartları, hızlı levha testi ve tam rehber ile öğrenin.",
  );

  const { isUnlocked } = useStudentAccess();
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("kart");
  const [group, setGroup] = useState<GroupFilter>("all");
  const [learned, setLearned] = useState<Set<string>>(loadLearned);

  const openUnlock = useCallback(() => setUnlockModalOpen(true), []);

  const markLearned = useCallback((slug: string, isLearned: boolean) => {
    setLearned((prev) => {
      const next = new Set(prev);
      if (isLearned) next.add(slug);
      else next.delete(slug);
      saveLearned(next);
      return next;
    });
  }, []);

  const toggleLearned = useCallback((slug: string) => {
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      saveLearned(next);
      return next;
    });
  }, []);

  const resetLearned = useCallback(() => {
    const empty = new Set<string>();
    setLearned(empty);
    saveLearned(empty);
  }, []);

  const items = useMemo(
    () => (group === "all" ? TRAFFIC_SIGNS : TRAFFIC_SIGNS.filter((s) => s.group === group)),
    [group],
  );

  const counts = useMemo(
    () => ({
      all: TRAFFIC_SIGNS.length,
      tehlike: TRAFFIC_SIGNS.filter((s) => s.group === "tehlike").length,
      tanzim: TRAFFIC_SIGNS.filter((s) => s.group === "tanzim").length,
      bilgi: TRAFFIC_SIGNS.filter((s) => s.group === "bilgi").length,
      park: TRAFFIC_SIGNS.filter((s) => s.group === "park").length,
    }),
    [],
  );

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -top-32 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" aria-hidden />
        <div className="pointer-events-none absolute top-24 left-[12%] hidden size-72 rounded-full bg-amber-brand/10 blur-[100px] lg:block" aria-hidden />
        <div className="pointer-events-none absolute top-24 right-[12%] hidden size-72 rounded-full bg-sky-500/12 blur-[100px] lg:block" aria-hidden />

        <div className="container-x relative">
          {/* Sol Yüzen KGM Levhaları (Masaüstü) */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-64 lg:block xl:w-72" aria-hidden>
            {HERO_SIGNS_LEFT.map((s) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, scale: 0.82, rotate: s.rotate - 4 }}
                animate={{ opacity: 1, scale: 1, rotate: s.rotate, y: [0, -9, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: s.delay * 0.35 },
                  scale: { ...softSpring, delay: s.delay * 0.35 },
                  y: { duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay },
                }}
                className={cx(
                  "absolute grid place-items-center rounded-3xl border border-white/12 bg-white/[0.04] p-3 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]",
                  s.pos,
                )}
                style={{ boxShadow: `0 20px 50px -15px rgba(0,0,0,0.85), 0 0 36px -10px ${s.glow}` }}
              >
                <img
                  src={signImageUrl(s.slug)}
                  alt=""
                  width={96}
                  height={96}
                  className={cx("object-contain select-none", s.size)}
                  style={{ filter: "drop-shadow(0 8px 16px rgba(0,0,0,.45))" }}
                />
              </motion.div>
            ))}
          </div>

          {/* Sağ Yüzen KGM Levhaları (Masaüstü) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-64 lg:block xl:w-72" aria-hidden>
            {HERO_SIGNS_RIGHT.map((s) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, scale: 0.82, rotate: s.rotate + 4 }}
                animate={{ opacity: 1, scale: 1, rotate: s.rotate, y: [0, -9, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: s.delay * 0.35 },
                  scale: { ...softSpring, delay: s.delay * 0.35 },
                  y: { duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay },
                }}
                className={cx(
                  "absolute grid place-items-center rounded-3xl border border-white/12 bg-white/[0.04] p-3 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]",
                  s.pos,
                )}
                style={{ boxShadow: `0 20px 50px -15px rgba(0,0,0,0.85), 0 0 36px -10px ${s.glow}` }}
              >
                <img
                  src={signImageUrl(s.slug)}
                  alt=""
                  width={96}
                  height={96}
                  className={cx("object-contain select-none", s.size)}
                  style={{ filter: "drop-shadow(0 8px 16px rgba(0,0,0,.45))" }}
                />
              </motion.div>
            ))}
          </div>

          {/* Merkez Hero İçeriği */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            {/* Mobil Canlı Levha Vitrini */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={softSpring}
              className="flex items-center justify-center gap-2.5 lg:hidden"
              aria-hidden
            >
              {MOBILE_HERO_SIGNS.map((slug, idx) => (
                <div
                  key={slug}
                  className="grid size-13 place-items-center rounded-2xl border border-white/12 bg-white/[0.05] p-2 backdrop-blur-md shadow-lg"
                  style={{ transform: `rotate(${idx % 2 === 0 ? -4 : 4}deg)` }}
                >
                  <img src={signImageUrl(slug)} alt="" width={40} height={40} className="size-9 object-contain" />
                </div>
              ))}
            </motion.div>

            <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={softSpring} className="eyebrow">
              Resmî KGM Standart Seti · {TRAFFIC_SIGNS.length} Levha
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: 0.05 }}
              className="text-4xl font-extrabold sm:text-5xl lg:text-6xl"
            >
              Trafik İşaret <span className="text-gradient">Levhaları</span> & Kart Çalışması
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: 0.1 }}
              className="max-w-xl text-base text-white/65 sm:text-lg"
            >
              Karayolları Genel Müdürlüğü standart trafik levhalarını tek tek karşınıza çıkan bilgi kartlarıyla ezberleyin,
              hızlı testle pekiştirin.
            </motion.p>

            {/* Çalışma Modu Seçici */}
            <div className="mt-2 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md">
              {[
                { id: "kart" as const, label: "Kart Çalışması", icon: Layers },
                { id: "test" as const, label: "Hızlı Levha Testi", icon: Zap },
                { id: "katalog" as const, label: `Tüm Levhalar (${TRAFFIC_SIGNS.length})`, icon: BookOpen },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={cx(
                    "inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold transition-all cursor-pointer",
                    mode === tab.id
                      ? "bg-brand-500 text-white shadow-lg shadow-brand-500/25"
                      : "text-white/70 hover:bg-white/8 hover:text-white",
                  )}
                >
                  <tab.icon className="size-4" aria-hidden />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container-x flex flex-col gap-8 pb-20">
        {/* Kursiyer Erişim Durum Bandı */}
        {isUnlocked ? (
          <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 rounded-2xl border border-signal-green/30 bg-signal-green/10 px-4 py-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 font-semibold text-signal-green">
              <Unlock className="size-4 shrink-0" aria-hidden />
              <span>Elit Kursiyer Aktif · {TRAFFIC_SIGNS.length} resmî KGM levhasının tamamı açık</span>
            </div>
            <button
              type="button"
              onClick={openUnlock}
              className="shrink-0 font-bold text-white/70 underline-offset-4 hover:text-white hover:underline cursor-pointer"
            >
              Hesap
            </button>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-3 rounded-2xl border border-amber-brand/30 bg-amber-brand/[0.08] px-4 py-3.5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <div className="hidden size-10 shrink-0 place-items-center rounded-xl border border-amber-brand/30 bg-amber-brand/15 text-amber-brand sm:grid">
                <Lock className="size-5" aria-hidden />
              </div>
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-white">
                  {FREE_SIGN_SLUGS.size} / {TRAFFIC_SIGNS.length} temel levha ücretsiz demo olarak açık
                </p>
                <p className="text-white/65">
                  Kalan {TRAFFIC_SIGNS.length - FREE_SIGN_SLUGS.size} levhayı ve 20 denemeyi kursiyer kodunuzla tek
                  seferde açın.
                </p>
              </div>
            </div>
            <Button type="button" size="sm" onClick={openUnlock} className="shrink-0">
              <KeyRound className="size-4" aria-hidden /> Kilidi Aç
            </Button>
          </div>
        )}

        {/* Kategori Filtresi */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setGroup("all")}
            className={cx(
              "h-10 rounded-xl border px-3.5 text-xs font-bold transition-colors cursor-pointer sm:text-sm",
              group === "all"
                ? "border-white/30 bg-white/12 text-white"
                : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white",
            )}
          >
            Tümü ({counts.all})
          </button>
          {GROUPS.map((g) => {
            const m = SIGN_GROUP_META[g];
            const active = group === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={cx(
                  "inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-colors cursor-pointer sm:text-sm",
                  active ? "text-white" : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white",
                )}
                style={active ? { background: `${m.color}24`, borderColor: `${m.color}70` } : undefined}
              >
                <span className="size-2 rounded-full" style={{ background: m.color }} aria-hidden />
                <span>
                  {m.short} ({counts[g]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Aktif Mod İçeriği */}
        {mode === "kart" && (
          <FlashcardStudy
            items={items}
            learned={learned}
            isUnlocked={isUnlocked}
            onOpenUnlock={openUnlock}
            onMarkLearned={markLearned}
            onResetLearned={resetLearned}
          />
        )}
        {mode === "test" && (
          <SignQuickQuiz items={items} isUnlocked={isUnlocked} onOpenUnlock={openUnlock} />
        )}
        {mode === "katalog" && (
          <SignCatalog
            items={items}
            learned={learned}
            isUnlocked={isUnlocked}
            onOpenUnlock={openUnlock}
            onToggleLearned={toggleLearned}
          />
        )}

        {/* Alt Yönlendirme CTA */}
        <section className="surface mx-auto mt-4 flex w-full max-w-4xl flex-col items-center justify-between gap-6 rounded-3xl border border-white/12 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <div>
            <span className="text-xs font-bold tracking-wider text-amber-brand uppercase">Sınav Provasına Hazır mısın?</span>
            <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
              Levhaları öğrendiysen MEB Deneme Sınavı ile test et
            </h2>
            <p className="mt-1 text-sm text-white/60">
              50 soru, 45 dakika ve çözümlü analizlerle gerçek e-sınav deneyimi.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <ButtonLink to="/sinav/deneme/1">
              <ClipboardList className="size-4" aria-hidden /> Deneme Başlat
            </ButtonLink>
            <ButtonLink to="/sinav" variant="secondary">
              e-Sınav Merkezi
            </ButtonLink>
          </div>
        </section>
      </div>

      <StudentUnlockModal
        isOpen={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        context="levha"
      />
    </>
  );
}
