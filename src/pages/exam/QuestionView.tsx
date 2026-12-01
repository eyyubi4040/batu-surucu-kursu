import { motion } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { Question } from "../../data/types";
import { CATEGORY_META } from "../../data/types";
import { ExamVisual, isWideVisual } from "../../components/ExamVisual";
import { cx, spring } from "../../components/ui";

export const LETTERS = ["A", "B", "C", "D"] as const;

export function CategoryBadge({ q }: { q: Question }) {
  const m = CATEGORY_META[q.category];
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

export type OptionState = "idle" | "selected" | "correct" | "wrong" | "dim" | "missed";

export function optionStates(q: Question, picked: number | undefined, reveal: boolean): OptionState[] {
  return q.options.map((_, i) => {
    if (!reveal) return picked === i ? "selected" : "idle";
    if (i === q.answer) return picked === undefined ? "missed" : "correct";
    if (picked === i) return "wrong";
    return "dim";
  });
}

export function QuestionView({
  q,
  index,
  total,
  picked,
  reveal,
  onPick,
  study = false,
}: {
  q: Question;
  index: number;
  total: number;
  picked: number | undefined;
  reveal: boolean;
  onPick?: (i: number) => void;
  /** Çalışma görünümü: kullanıcı cevabı yok, sadece doğru cevap + çözüm */
  study?: boolean;
}) {
  const states = study ? optionStates(q, q.answer, true) : optionStates(q, picked, reveal);
  const headingId = `soru-${q.id}`;
  const visualKey = q.visual ?? q.sign;
  const wide = visualKey ? isWideVisual(visualKey) : false;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-white/50">
        <span className="font-bold text-white/80">Soru {index + 1}<span className="text-white/40"> / {total}</span></span>
        <CategoryBadge q={q} />
        {q.year && <span className="rounded-full bg-white/5 px-2.5 py-1">{q.year} e-sınav tarzı</span>}
      </div>

      <div
        className={cx(
          "flex gap-5",
          visualKey
            ? wide
              ? "flex-col items-stretch"
              : "flex-col items-center sm:flex-row sm:items-start"
            : "flex-col",
        )}
      >
        {visualKey && (
          <div className={wide ? "mx-auto w-full max-w-[540px]" : "shrink-0"}>
            <ExamVisual name={visualKey} />
          </div>
        )}
        <h2 id={headingId} className="text-lg leading-relaxed font-semibold tracking-normal sm:text-xl">
          {q.text}
        </h2>
      </div>

      <ul role="radiogroup" aria-labelledby={headingId} className="flex flex-col gap-2.5">
        {q.options.map((opt, i) => {
          const s = states[i];
          return (
            <li key={i}>
              <motion.button
                type="button"
                role="radio"
                aria-checked={picked === i}
                disabled={!onPick}
                onClick={() => onPick?.(i)}
                whileTap={onPick ? { scale: 0.98 } : undefined}
                transition={spring}
                className={cx(
                  "group flex min-h-14 w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left text-[15px] font-medium transition-colors sm:px-4 sm:text-base",
                  s === "idle" && "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]",
                  s === "selected" && "border-amber-brand/70 bg-amber-brand/10",
                  s === "correct" && "border-signal-green/70 bg-signal-green/15",
                  s === "missed" && "border-signal-green/70 border-dashed bg-signal-green/10",
                  s === "wrong" && "border-brand-400/70 bg-brand-500/15",
                  s === "dim" && "border-white/5 bg-transparent opacity-55",
                  !onPick && "cursor-default",
                )}
              >
                <span
                  className={cx(
                    "grid size-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold transition-colors",
                    s === "selected" ? "bg-amber-brand text-ink-950" : s === "correct" || s === "missed" ? "bg-signal-green text-white" : s === "wrong" ? "bg-brand-500 text-white" : "bg-white/10 text-white/80",
                  )}
                >
                  {LETTERS[i]}
                </span>
                <span className="flex-1">{opt}</span>
                {(s === "correct" || s === "missed") && <CheckCircle2 className="size-5 shrink-0 text-signal-green" aria-label="Doğru cevap" />}
                {s === "wrong" && <XCircle className="size-5 shrink-0 text-brand-400" aria-label="Senin cevabın, yanlış" />}
              </motion.button>
            </li>
          );
        })}
      </ul>

      {reveal && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className={cx(
            "rounded-2xl border p-4 text-sm leading-relaxed",
            study || picked === q.answer ? "border-signal-green/30 bg-signal-green/10" : "border-brand-500/30 bg-brand-500/10",
          )}
          aria-live="polite"
        >
          <p className="mb-1 font-bold">
            {study ? `Doğru cevap: ${LETTERS[q.answer]}` : picked === q.answer ? "Doğru! 🎉" : picked === undefined ? `Boş bıraktın — doğru cevap ${LETTERS[q.answer]}` : `Yanlış — doğru cevap ${LETTERS[q.answer]}`}
          </p>
          <p className="text-white/75">{q.explanation}</p>
        </motion.div>
      )}
    </div>
  );
}
