import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, Trash2, CheckCircle2 } from "lucide-react";
import { CATEGORY_META, type Category } from "../../data/types";
import { CATEGORIES, QUESTION_MAP } from "../../data/questions";
import { clearWrong, useProgress } from "../../lib/progress";
import { ButtonLink, PageHero, cx, spring, usePageMeta } from "../../components/ui";
import { QuestionView } from "./QuestionView";

export default function Yanlislarim() {
  usePageMeta("Yanlış Defterim", "Ehliyet e-sınav denemelerinde yanlış yaptığın soruları çözümleriyle tekrar et.");
  const p = useProgress();
  const [cat, setCat] = useState<Category | "hepsi">("hepsi");
  const items = Object.entries(p.wrong)
    .map(([id, count]) => ({ q: QUESTION_MAP.get(id), count }))
    .filter((x): x is { q: NonNullable<typeof x.q>; count: number } => !!x.q)
    .sort((a, b) => b.count - a.count);
  const filtered = cat === "hepsi" ? items : items.filter((x) => x.q.category === cat);

  return (
    <>
      <PageHero
        theme="yanlislarim"
        eyebrow="Yanlış Defteri"
        title={<>Yanlışların, <span className="text-gradient">en iyi öğretmenin</span></>}
        description="Deneme ve testlerde yanlış yaptığın ya da boş bıraktığın sorular burada toplanır. Tekrar testinde doğru cevapladığında listeden düşer."
      >
        {items.length > 0 && (
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/sinav/tekrar" size="lg" variant="amber">
              <RotateCcw className="size-5" aria-hidden /> {items.length} Soruyu Tekrar Çöz
            </ButtonLink>
            <button
              type="button"
              onClick={() => confirm("Yanlış defteri temizlensin mi?") && clearWrong()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-white/60 hover:bg-white/5 hover:text-white sm:h-14"
            >
              <Trash2 className="size-4" aria-hidden /> Defteri temizle
            </button>
          </div>
        )}
      </PageHero>

      <div className="container-x max-w-4xl">
        {items.length === 0 ? (
          <div className="surface flex flex-col items-center gap-4 p-10 text-center">
            <CheckCircle2 className="size-12 text-signal-green" aria-hidden />
            <h2 className="text-2xl font-extrabold">Defterin tertemiz!</h2>
            <p className="max-w-md text-white/60">Henüz yanlış yaptığın bir soru yok. Bir deneme sınavı çöz; yanlışların otomatik olarak buraya eklenir.</p>
            <ButtonLink to="/sinav/deneme/1">Deneme 1'i Başlat</ButtonLink>
          </div>
        ) : (
          <>
            <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto" role="tablist" aria-label="Konu filtresi">
              {(["hepsi", ...CATEGORIES] as const).map((c) => {
                const n = c === "hepsi" ? items.length : items.filter((x) => x.q.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={cat === c}
                    onClick={() => setCat(c)}
                    className={cx(
                      "h-10 shrink-0 rounded-xl border px-4 text-sm font-semibold transition-colors",
                      cat === c ? "border-white bg-white text-ink-900" : "border-white/10 bg-white/5 text-white/70 hover:text-white",
                    )}
                  >
                    {c === "hepsi" ? "Tümü" : CATEGORY_META[c].short} ({n})
                  </button>
                );
              })}
            </div>
            <ul className="flex flex-col gap-4">
              <AnimatePresence initial={false}>
                {filtered.map(({ q, count }, i) => (
                  <motion.li
                    key={q.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={spring}
                    className="surface relative p-5 sm:p-6"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-brand-500/15 px-2.5 py-1 text-[11px] font-bold text-brand-300">{count}× yanlış</span>
                      <button
                        type="button"
                        onClick={() => clearWrong(q.id)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-white/50 hover:bg-white/5 hover:text-white"
                      >
                        <CheckCircle2 className="size-4" aria-hidden /> Öğrendim
                      </button>
                    </div>
                    <QuestionView q={q} index={i} total={filtered.length} picked={undefined} reveal study />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </>
        )}
      </div>
    </>
  );
}
