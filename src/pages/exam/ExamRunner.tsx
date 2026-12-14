import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Flag,
  Grid3x3,
  LogOut,
  RotateCcw,
  Timer,
  Trophy,
  X,
  Frown,
  BookOpenCheck,
  CheckCircle2,
  XCircle,
  CircleDashed,
  Lock,
} from "lucide-react";
import type { Category, Question } from "../../data/types";
import { CATEGORY_META, EXAM_RULES } from "../../data/types";
import { buildDeneme, buildQuick, buildTopic, CATEGORIES, DENEME_COUNT, QUESTION_MAP, shuffle } from "../../data/questions";
import { recordAnswer, recordAttempt, useProgress, type Mode, type Attempt } from "../../lib/progress";
import { useStudentAccess, isExamLocked } from "../../lib/student";
import { StudentUnlockModal } from "../../components/StudentUnlockModal";
import { Button, ButtonLink, cx, softSpring, spring, usePageMeta } from "../../components/ui";
import { Logo } from "../../components/Layout";
import { getVisualImageUrl } from "../../components/ExamVisual";
import { QuestionView, LETTERS } from "./QuestionView";

type Props = { mode: Mode };

const fmt = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

interface Session {
  ids: string[];
  answers: Record<number, number>;
  flagged: number[];
  startedAt: number;
}

const sessionKey = (mode: Mode, key: string) => `batu:session:${mode}:${key}`;

function loadSession(mode: Mode, key: string): Session | null {
  try {
    const raw = localStorage.getItem(sessionKey(mode, key));
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    if (!s.ids?.every((id) => QUESTION_MAP.has(id))) return null;
    return s;
  } catch {
    return null;
  }
}

export default function ExamRunner({ mode }: Props) {
  const params = useParams();
  const navigate = useNavigate();
  const progress = useProgress();
  const { isUnlocked } = useStudentAccess();
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);

  const key = mode === "deneme" ? String(params.no ?? "1") : mode === "konu" ? String(params.kategori ?? "trafik") : mode;
  const isExam = mode === "deneme";
  const denemeNo = Number(params.no);
  const isLocked = isExam && isExamLocked(denemeNo, isUnlocked);
  const invalid =
    (mode === "deneme" && !(denemeNo >= 1 && denemeNo <= DENEME_COUNT)) ||
    (mode === "konu" && !CATEGORIES.includes(key as Category));

  const title =
    mode === "deneme"
      ? `Deneme Sınavı ${key}`
      : mode === "konu"
        ? `${CATEGORY_META[key as Category]?.label ?? "Konu"} Testi`
        : mode === "hizli"
          ? "Hızlı Test"
          : "Yanlış Tekrarı";
  usePageMeta(title);

  // Soruları bir kez oluştur (deneme için kaldığın yerden devam)
  const [initial] = useState(() => {
    if (invalid) return { questions: [] as Question[], session: null as Session | null };
    if (isExam) {
      const s = loadSession(mode, key);
      if (s) return { questions: s.ids.map((id) => QUESTION_MAP.get(id)!), session: s };
      return { questions: buildDeneme(denemeNo), session: null };
    }
    if (mode === "konu") return { questions: buildTopic(key as Category), session: null };
    if (mode === "hizli") return { questions: buildQuick(20), session: null };
    const ids = Object.keys(progress.wrong).filter((id) => QUESTION_MAP.has(id));
    return { questions: shuffle(ids.map((id) => QUESTION_MAP.get(id)!)), session: null };
  });
  const questions = initial.questions;
  const total = questions.length;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>(initial.session?.answers ?? {});
  const [flagged, setFlagged] = useState<Set<number>>(new Set(initial.session?.flagged ?? []));
  const [startedAt] = useState(initial.session?.startedAt ?? Date.now());
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState<Attempt | null>(null);
  const [gridOpen, setGridOpen] = useState(false);
  const [dir, setDir] = useState(1);
  const confirmRef = useRef<HTMLDialogElement>(null);
  const exitRef = useRef<HTMLDialogElement>(null);

  const elapsed = (now - startedAt) / 1000;
  const remaining = EXAM_RULES.durationMinutes * 60 - elapsed;
  const answeredCount = Object.keys(answers).length;

  // Zamanlayıcı
  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [finished]);

  // Sonraki 2 sorunun görselini arka planda önceden önbelleğe al (0ms geçiş)
  useEffect(() => {
    if (finished || isLocked || !questions.length) return;
    const nextSlices = [questions[index + 1], questions[index + 2]];
    for (const q of nextSlices) {
      const url = getVisualImageUrl(q?.visual);
      if (url) {
        const img = new Image();
        img.decoding = "async";
        img.src = url;
      }
    }
  }, [index, questions, finished, isLocked]);

  // Deneme oturumunu sakla
  useEffect(() => {
    if (!isExam || finished || invalid) return;
    const s: Session = { ids: questions.map((q) => q.id), answers, flagged: [...flagged], startedAt };
    localStorage.setItem(sessionKey(mode, key), JSON.stringify(s));
  }, [answers, flagged, finished, isExam, invalid, key, mode, questions, startedAt]);

  // Sekmeyi kapatma uyarısı
  useEffect(() => {
    if (finished || answeredCount === 0) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [finished, answeredCount]);

  const finish = useCallback(() => {
    if (finished) return;
    let correct = 0;
    let wrong = 0;
    const byCat: Attempt["byCat"] = {};
    questions.forEach((q, i) => {
      const a = answers[i];
      const bc = (byCat[q.category] ??= { c: 0, t: 0 });
      bc.t++;
      if (a === q.answer) {
        correct++;
        bc.c++;
      } else if (a !== undefined) wrong++;
      if (a !== undefined) recordAnswer(q.id, a === q.answer, mode);
    });
    const attempt: Attempt = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      mode,
      key,
      date: Date.now(),
      correct,
      wrong,
      empty: total - correct - wrong,
      total,
      score: total ? Math.round((correct / total) * 100) : 0,
      durationSec: Math.round((Date.now() - startedAt) / 1000),
      byCat,
    };
    recordAttempt(attempt);
    if (isExam) localStorage.removeItem(sessionKey(mode, key));
    setFinished(attempt);
    confirmRef.current?.close();
    window.scrollTo({ top: 0 });
  }, [answers, finished, isExam, key, mode, questions, startedAt, total]);

  // Süre bitti
  useEffect(() => {
    if (isExam && !finished && remaining <= 0 && total > 0) finish();
  }, [finish, finished, isExam, remaining, total]);

  const go = useCallback(
    (i: number) => {
      if (i < 0 || i >= total) return;
      setDir(i > index ? 1 : -1);
      setIndex(i);
      setGridOpen(false);
    },
    [index, total],
  );

  const pick = useCallback(
    (opt: number) => {
      if (finished) return;
      setAnswers((a) => ({ ...a, [index]: opt }));
    },
    [finished, index],
  );

  // Klavye kısayolları
  useEffect(() => {
    if (finished) return;
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,dialog[open]")) return;
      const k = e.key.toLowerCase();
      const map: Record<string, number> = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      if (k in map) pick(map[k]);
      else if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [finished, go, index, pick]);

  const q = questions[index];
  const progressPct = total ? (answeredCount / total) * 100 : 0;

  if (invalid || total === 0) {
    return (
      <EmptyState
        title={mode === "tekrar" ? "Yanlış sorun yok 🎉" : "Sınav bulunamadı"}
        text={mode === "tekrar" ? "Henüz yanlış yaptığın bir soru yok. Bir deneme çöz, yanlışların burada birikir." : "Aradığın sınav mevcut değil."}
      />
    );
  }

  if (isLocked) {
    return (
      <div className="grid min-h-[100svh] place-items-center bg-ink-900 px-4 py-12">
        <div className="surface flex max-w-md flex-col items-center gap-5 p-8 text-center rounded-3xl border border-white/15 shadow-2xl">
          <div className="grid size-16 place-items-center rounded-2xl bg-amber-brand/15 text-amber-brand border border-amber-brand/30">
            <Lock className="size-8" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-brand uppercase tracking-wider">Kursiyer Özel Deneme</span>
            <h1 className="mt-1 text-2xl font-extrabold text-white">Deneme {denemeNo} Kilitli</h1>
          </div>
          <p className="text-sm text-white/65 leading-relaxed">
            Deneme 1 tüm ziyaretçilerimize açık ücretsiz demomuzdur. Deneme 2-20 sınavlarına yalnızca <b className="text-white">Batu Sürücü Kursu kayıtlı kursiyerleri</b> erişebilir.
          </p>
          <div className="flex flex-col gap-2.5 w-full mt-2">
            <Button type="button" onClick={() => setUnlockModalOpen(true)} className="w-full justify-center">
              Kursiyer Girişi Yap & Kilidi Aç
            </Button>
            <ButtonLink to="/sinav/deneme/1" variant="secondary" className="w-full justify-center">
              Deneme 1 Demo'yu Çöz
            </ButtonLink>
            <ButtonLink to="/sinav" variant="ghost" className="w-full justify-center text-xs text-white/50">
              e-Sınav Merkezine Dön
            </ButtonLink>
          </div>
        </div>

        <StudentUnlockModal
          isOpen={unlockModalOpen}
          onClose={() => setUnlockModalOpen(false)}
          targetDenemeNo={denemeNo}
        />
      </div>
    );
  }

  if (finished) {
    return <Result attempt={finished} questions={questions} answers={answers} title={title} mode={mode} denemeNo={denemeNo} />;
  }

  return (
    <div className="flex min-h-[100svh] flex-col bg-ink-900">
      {/* Üst bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-950/96 lg:bg-ink-900/85 lg:backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-4">
          <button
            type="button"
            onClick={() => (answeredCount ? exitRef.current?.showModal() : navigate("/sinav"))}
            className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5"
            aria-label="Sınavdan çık"
          >
            <X className="size-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{title}</p>
            <p className="text-xs text-white/50">
              {answeredCount}/{total} cevaplandı
            </p>
          </div>
          <div
            className={cx(
              "flex h-11 items-center gap-2 rounded-xl px-3 font-mono text-sm font-bold tabular-nums",
              isExam && remaining < 300 ? "bg-brand-500/20 text-brand-300" : "bg-white/5 text-white/85",
            )}
            role="timer"
            aria-label={isExam ? "Kalan süre" : "Geçen süre"}
          >
            <Timer className="size-4" aria-hidden />
            {isExam ? fmt(remaining) : fmt(elapsed)}
          </div>
          <button
            type="button"
            onClick={() => setGridOpen(true)}
            className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5"
            aria-label="Soru listesini aç"
          >
            <Grid3x3 className="size-5" />
          </button>
        </div>
        <div className="h-1 bg-white/5">
          <motion.div className="h-full bg-gradient-to-r from-brand-500 to-amber-brand" animate={{ width: `${progressPct}%` }} transition={spring} />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-5xl flex-1 gap-6 px-4 py-6 lg:grid-cols-[1fr_260px] lg:py-10">
        {/* Soru */}
        <div className="flex flex-col">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -24 }}
              transition={spring}
            >
              <QuestionView q={q} index={index} total={total} picked={answers[index]} reveal={false} onPick={pick} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Masaüstü yan panel */}
        <aside className="hidden lg:block">
          <div className="surface sticky top-24 flex flex-col gap-4 p-4">
            <QuestionGrid questions={questions} answers={answers} flagged={flagged} current={index} reveal={false} onGo={go} />
            <Button type="button" onClick={() => confirmRef.current?.showModal()} className="w-full">
              {isExam ? "Sınavı Bitir" : "Testi Bitir"}
            </Button>
          </div>
        </aside>
      </div>

      {/* Alt kontrol çubuğu */}
      <footer className="safe-bottom sticky bottom-0 z-30 border-t border-white/10 bg-ink-950/96 lg:bg-ink-900/90 lg:backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3">
          <Button type="button" variant="secondary" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Önceki soru">
            <ArrowLeft className="size-4" aria-hidden /> <span className="hidden sm:inline">Önceki</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() =>
              setFlagged((f) => {
                const n = new Set(f);
                if (n.has(index)) n.delete(index);
                else n.add(index);
                return n;
              })
            }
            aria-pressed={flagged.has(index)}
            className={cx("px-2.5 sm:px-4", flagged.has(index) && "text-amber-brand")}
          >
            <Flag className={cx("size-4 shrink-0", flagged.has(index) && "fill-current")} aria-hidden />
            <span className="whitespace-nowrap text-xs sm:text-sm">{flagged.has(index) ? "İşaretli" : "Sonra bak"}</span>
          </Button>
          <div className="flex-1" />
          {index === total - 1 ? (
            <Button type="button" onClick={() => confirmRef.current?.showModal()}>
              {isExam ? "Sınavı Bitir" : "Testi Bitir"} <Trophy className="size-4" aria-hidden />
            </Button>
          ) : (
            <Button type="button" onClick={() => go(index + 1)} variant="primary">
              Sonraki <ArrowRight className="size-4" aria-hidden />
            </Button>
          )}
        </div>
      </footer>

      {/* Mobil soru listesi */}
      <AnimatePresence>
        {gridOpen && (
          <motion.div className="fixed inset-0 z-40 flex items-end bg-black/60 backdrop-blur-sm lg:items-center lg:justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGridOpen(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Soru listesi"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={spring}
              onClick={(e) => e.stopPropagation()}
              className="safe-bottom w-full rounded-t-3xl border border-white/10 bg-ink-850 p-5 lg:max-w-md lg:rounded-3xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold">Sorular</h2>
                <button type="button" onClick={() => setGridOpen(false)} className="grid size-10 place-items-center rounded-xl bg-white/5" aria-label="Kapat">
                  <X className="size-5" />
                </button>
              </div>
              <QuestionGrid questions={questions} answers={answers} flagged={flagged} current={index} reveal={false} onGo={go} />
              <Button type="button" onClick={() => { setGridOpen(false); confirmRef.current?.showModal(); }} className="mt-4 w-full">
                {isExam ? "Sınavı Bitir" : "Testi Bitir"}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        ref={confirmRef}
        title={isExam ? "Sınavı bitirmek istiyor musun?" : "Testi bitirmek istiyor musun?"}
        text={
          total - answeredCount > 0
            ? `${total - answeredCount} boş sorun var. Boş sorular yanlış sayılmaz ama puan da getirmez.`
            : "Tüm soruları cevapladın. Sonuçlarını ve cevap anahtarını görmeye hazırsın!"
        }
        confirm="Bitir ve Sonucu Gör"
        onConfirm={finish}
      />
      <ConfirmDialog
        ref={exitRef}
        title="Sınavdan çıkılsın mı?"
        text={isExam ? "İlerlemen kaydedildi; aynı denemeye döndüğünde kaldığın yerden devam edebilirsin." : "Bu testteki ilerlemen sonuç olarak kaydedilmeyecek."}
        confirm="Çık"
        onConfirm={() => navigate("/sinav")}
        danger
      />
    </div>
  );
}

function QuestionGrid({
  questions,
  answers,
  flagged,
  current,
  reveal,
  onGo,
}: {
  questions: Question[];
  answers: Record<number, number>;
  flagged: Set<number>;
  current: number;
  reveal: boolean;
  onGo: (i: number) => void;
}) {
  return (
    <div>
      <ol className="grid max-h-[50vh] grid-cols-8 gap-1.5 overflow-y-auto p-0.5 lg:max-h-[calc(100svh-260px)] lg:grid-cols-5">
        {questions.map((q, i) => {
          const a = answers[i];
          const state = a === undefined ? "empty" : reveal ? (a === q.answer ? "ok" : "bad") : "done";
          return (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onGo(i)}
                aria-current={i === current ? "step" : undefined}
                aria-label={`Soru ${i + 1}${a !== undefined ? ", cevaplandı" : ", boş"}${flagged.has(i) ? ", işaretli" : ""}`}
                className={cx(
                  "relative grid h-10 w-full place-items-center rounded-lg text-xs font-bold transition-colors",
                  state === "empty" && "bg-white/5 text-white/60 hover:bg-white/10",
                  state === "done" && "bg-amber-brand/20 text-amber-brand",
                  state === "ok" && "bg-signal-green/20 text-signal-green",
                  state === "bad" && "bg-brand-500/20 text-brand-300",
                  i === current && "ring-2 ring-white",
                )}
              >
                {i + 1}
                {flagged.has(i) && <span className="absolute top-1 right-1 size-1.5 rounded-full bg-amber-brand" aria-hidden />}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-white/50">
        <span className="flex items-center gap-1"><span className="size-2.5 rounded bg-white/10" />Boş</span>
        {reveal ? (
          <>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded bg-signal-green/60" />Doğru</span>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded bg-brand-500/60" />Yanlış</span>
          </>
        ) : (
          <>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded bg-amber-brand/60" />Cevaplandı</span>
            <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-amber-brand" />İşaretli</span>
          </>
        )}
      </div>
    </div>
  );
}

function ConfirmDialog({
  ref,
  title,
  text,
  confirm,
  onConfirm,
  danger,
}: {
  ref: React.RefObject<HTMLDialogElement | null>;
  title: string;
  text: string;
  confirm: string;
  onConfirm: () => void;
  danger?: boolean;
}) {
  const tid = useId();
  return (
    <dialog
      ref={ref}
      {...({ closedby: "any" } as object)}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[min(92vw,420px)] rounded-3xl border border-white/10 bg-ink-850 p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      aria-labelledby={tid}
    >
      <div className="flex flex-col gap-4 p-6">
        <h2 id={tid} className="text-xl font-bold">{title}</h2>
        <p className="text-sm text-white/65">{text}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Button type="button" variant="secondary" onClick={() => ref.current?.close()} autoFocus>
            Vazgeç
          </Button>
          <Button type="button" onClick={onConfirm} className={danger ? "bg-white/10 shadow-none hover:bg-white/20" : undefined}>
            {danger ? <LogOut className="size-4" aria-hidden /> : null}
            {confirm}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid min-h-[100svh] place-items-center px-4">
      <div className="surface flex max-w-md flex-col items-center gap-4 p-8 text-center">
        <Link to="/" aria-label="Ana sayfa"><Logo className="h-16" /></Link>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        <p className="text-white/60">{text}</p>
        <div className="flex gap-2">
          <ButtonLink to="/sinav">e-Sınav Merkezi</ButtonLink>
          <ButtonLink to="/sinav/deneme/1" variant="secondary">Deneme 1</ButtonLink>
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ score, pass }: { score: number; pass: boolean }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid size-40 place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r={r} stroke="rgba(255,255,255,.08)" strokeWidth="10" fill="none" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          stroke={pass ? "#1fa848" : "#e11d2e"}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (score / 100) * c }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="text-center">
        <div className="text-5xl font-black tabular-nums">{score}</div>
        <div className="text-xs font-semibold text-white/50">PUAN</div>
      </div>
    </div>
  );
}

function Result({
  attempt,
  questions,
  answers,
  title,
  mode,
  denemeNo,
}: {
  attempt: Attempt;
  questions: Question[];
  answers: Record<number, number>;
  title: string;
  mode: Mode;
  denemeNo: number;
}) {
  const [filter, setFilter] = useState<"hepsi" | "yanlis" | "bos" | "dogru">("yanlis");
  const pass = attempt.score >= EXAM_RULES.passScore;
  const list = questions
    .map((q, i) => ({ q, i, a: answers[i] }))
    .filter(({ q, a }) =>
      filter === "hepsi" ? true : filter === "yanlis" ? a !== undefined && a !== q.answer : filter === "bos" ? a === undefined : a === q.answer,
    );

  const nextDeneme = mode === "deneme" && denemeNo < DENEME_COUNT ? `/sinav/deneme/${denemeNo + 1}` : null;

  return (
    <div className="min-h-[100svh] bg-ink-900 pb-16">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <Link to="/sinav" className="flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden /> e-Sınav Merkezi
          </Link>
          <Link to="/" aria-label="Ana sayfa"><Logo className="h-10" /></Link>
        </div>
      </header>

      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-8">
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={softSpring} className="surface relative overflow-hidden p-6 sm:p-10">
          <div className={cx("pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full blur-[100px]", pass ? "bg-signal-green/30" : "bg-brand-500/30")} aria-hidden />
          <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <ScoreRing score={attempt.score} pass={pass} />
            <div className="flex flex-1 flex-col gap-3">
              <p className="text-sm font-semibold text-white/50">{title}</p>
              <h1 className="flex items-center justify-center gap-2 text-3xl font-extrabold sm:justify-start sm:text-4xl">
                {mode === "deneme" ? (pass ? <>Tebrikler, geçtin! <Trophy className="size-8 text-amber-brand" aria-hidden /></> : <>Biraz daha çalışma <Frown className="size-8 text-brand-400" aria-hidden /></>) : attempt.score >= 70 ? "Harika gidiyorsun!" : "Tekrar etmeye değer"}
              </h1>
              <p className="text-white/60">
                {mode === "deneme"
                  ? pass
                    ? "Gerçek sınavda da bu performansla barajı rahatça geçersin."
                    : `Baraj puanı ${EXAM_RULES.passScore}. Yanlışlarını incele, tekrar testini çöz.`
                  : `Bu testte ${attempt.total} sorudan ${attempt.correct} tanesini doğru cevapladın.`}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-signal-green/10 p-3"><CheckCircle2 className="mx-auto size-5 text-signal-green" aria-hidden /><div className="text-xl font-extrabold">{attempt.correct}</div><div className="text-xs text-white/50">Doğru</div></div>
                <div className="rounded-2xl bg-brand-500/10 p-3"><XCircle className="mx-auto size-5 text-brand-400" aria-hidden /><div className="text-xl font-extrabold">{attempt.wrong}</div><div className="text-xs text-white/50">Yanlış</div></div>
                <div className="rounded-2xl bg-white/5 p-3"><CircleDashed className="mx-auto size-5 text-white/50" aria-hidden /><div className="text-xl font-extrabold">{attempt.empty}</div><div className="text-xs text-white/50">Boş</div></div>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="surface p-6">
          <h2 className="mb-4 text-lg font-bold">Konu bazlı performans</h2>
          <ul className="flex flex-col gap-4">
            {(Object.keys(attempt.byCat) as Category[]).map((c) => {
              const v = attempt.byCat[c]!;
              const pct = Math.round((v.c / v.t) * 100);
              return (
                <li key={c}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold">{CATEGORY_META[c].label}</span><span className="text-white/60 tabular-nums">{v.c}/{v.t} · %{pct}</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div className="h-full rounded-full" style={{ background: CATEGORY_META[c].color }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ ...softSpring, delay: 0.2 }} />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-white/40">Süre: {fmt(attempt.durationSec)} dk</p>
        </section>

        <div className="flex flex-col gap-2 sm:flex-row">
          {attempt.wrong + attempt.empty > 0 && <ButtonLink to="/sinav/tekrar" variant="amber"><RotateCcw className="size-4" aria-hidden /> Yanlışlarını Tekrar Çöz</ButtonLink>}
          {nextDeneme && <ButtonLink to={nextDeneme}>Sonraki Deneme <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
          <ButtonLink to="/sinav" variant="secondary"><BookOpenCheck className="size-4" aria-hidden /> Tüm Sınavlar</ButtonLink>
        </div>

        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Cevap anahtarı & çözümler</h2>
            <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-xl bg-white/5 p-1" role="tablist" aria-label="Soru filtresi">
              {(
                [
                  ["yanlis", `Yanlış (${attempt.wrong})`],
                  ["bos", `Boş (${attempt.empty})`],
                  ["dogru", `Doğru (${attempt.correct})`],
                  ["hepsi", "Tümü"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={filter === k}
                  onClick={() => setFilter(k)}
                  className={cx("h-10 shrink-0 rounded-lg px-3 text-sm font-semibold transition-colors", filter === k ? "bg-white text-ink-900" : "text-white/60 hover:text-white")}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          {list.length === 0 ? (
            <p className="surface p-6 text-center text-white/60">Bu filtrede soru yok.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {list.map(({ q, i, a }) => (
                <li key={q.id} className="surface p-5 sm:p-6">
                  <QuestionView q={q} index={i} total={questions.length} picked={a} reveal />
                  {a !== undefined && a !== q.answer && (
                    <p className="sr-only">Senin cevabın {LETTERS[a]}, doğru cevap {LETTERS[q.answer]}.</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
