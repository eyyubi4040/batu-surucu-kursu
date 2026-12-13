import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Flame,
  HeartPulse,
  History,
  Lock,
  RotateCcw,
  Shuffle,
  Sparkles,
  Timer,
  Wrench,
  Handshake,
  TrafficCone,
  Zap,
  Landmark,
  ExternalLink,
} from "lucide-react";
import { IMAGES, MEB_LINKS } from "../../config/site";
import { CATEGORY_META, EXAM_RULES, type Category } from "../../data/types";
import { ALL_QUESTIONS, byCategory, CATEGORIES, DENEME_COUNT, DISJOINT_EXAMS } from "../../data/questions";
import { bestScore, resetProgress, useProgress } from "../../lib/progress";
import { useStudentAccess, isExamLocked } from "../../lib/student";
import { StudentUnlockModal } from "../../components/StudentUnlockModal";
import { ButtonLink, PageHero, Reveal, cx, spring, staggerChild, staggerParent, usePageMeta } from "../../components/ui";
import { InstallAppButton } from "../../components/InstallApp";

const CAT_ICON: Record<Category, typeof TrafficCone> = {
  trafik: TrafficCone,
  ilkyardim: HeartPulse,
  motor: Wrench,
  adab: Handshake,
};

const MODE_LABEL = { deneme: "Deneme", konu: "Konu testi", hizli: "Hızlı test", tekrar: "Yanlış tekrarı" } as const;

export default function SinavHub() {
  usePageMeta(
    "e-Sınav Soru Bankası & Deneme Sınavları",
    "Ehliyet e-sınavına MEB formatında ücretsiz deneme sınavlarıyla hazırlan: 50 soru, 45 dakika, çözümlü sorular, yanlış analizi ve MEB resmî deneme bağlantısı.",
  );
  const p = useProgress();
  const { isUnlocked } = useStudentAccess();
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<number | null>(null);

  const wrongCount = Object.keys(p.wrong).length;
  const seenIds = Object.keys(p.seen);
  const totalAnswered = Object.values(p.seen).reduce((s, v) => s + v.c + v.w, 0);
  const totalCorrect = Object.values(p.seen).reduce((s, v) => s + v.c, 0);
  const accuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const denemeler = p.attempts.filter((a) => a.mode === "deneme");
  const avg = denemeler.length ? Math.round(denemeler.reduce((s, a) => s + a.score, 0) / denemeler.length) : 0;
  const last = denemeler.slice(0, 8).reverse();

  const catAccuracy = (c: Category) => {
    let cc = 0;
    let tt = 0;
    for (const q of byCategory(c)) {
      const s = p.seen[q.id];
      if (s) {
        cc += s.c;
        tt += s.c + s.w;
      }
    }
    return tt ? Math.round((cc / tt) * 100) : null;
  };

  return (
    <>
      <PageHero
        theme="sinav"
        eyebrow="Ücretsiz · Kayıt gerektirmez"
        title={<>e-Sınav <span className="text-gradient">Soru Bankası</span> & Deneme Merkezi</>}
        description={`MEB e-sınav formatında ${ALL_QUESTIONS.length} çözümlü soru. ${EXAM_RULES.totalQuestions} soru, ${EXAM_RULES.durationMinutes} dakika, ${EXAM_RULES.passScore} baraj puanı — gerçek sınavın birebir provası.`}
      >
        <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <ButtonLink to="/sinav/deneme/1" size="lg">
            <ClipboardList className="size-5" aria-hidden /> Deneme Sınavı Başlat
          </ButtonLink>
          <ButtonLink to="/sinav/hizli" size="lg" variant="secondary">
            <Zap className="size-5 text-amber-brand" aria-hidden /> 20 Soruluk Hızlı Test
          </ButtonLink>
          <ButtonLink to="/trafik-levhalari" size="lg" variant="secondary">
            <TrafficCone className="size-5 text-brand-400" aria-hidden /> 122 Trafik Levhası (Kartlar)
          </ButtonLink>
        </div>
      </PageHero>

      <div className="container-x flex flex-col gap-16">
        {/* İstatistik paneli */}
        <section aria-labelledby="istatistik">
          <h2 id="istatistik" className="sr-only">İstatistiklerin</h2>
          <motion.ul variants={staggerParent} initial="hidden" animate="show" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { icon: CheckCircle2, v: totalAnswered, l: "Çözülen soru", c: "text-signal-green" },
              { icon: BarChart3, v: `%${accuracy}`, l: "Doğruluk oranı", c: "text-amber-brand" },
              { icon: Flame, v: denemeler.length, l: "Tamamlanan deneme", c: "text-brand-400" },
              { icon: Sparkles, v: avg || "–", l: "Deneme ortalaması", c: "text-sky-400" },
            ].map((s) => (
              <motion.li key={s.l} variants={staggerChild} className="surface flex flex-col gap-2 p-5">
                <s.icon className={cx("size-5", s.c)} aria-hidden />
                <span className="text-3xl font-extrabold tabular-nums">{s.v}</span>
                <span className="text-sm text-white/55">{s.l}</span>
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-3 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
            <div className="surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold">Son deneme puanların</h3>
                <span className="text-xs text-white/40">Baraj: {EXAM_RULES.passScore}</span>
              </div>
              {last.length ? (
                <div className="relative flex h-36 items-end gap-2">
                  <div className="absolute inset-x-0 border-t border-dashed border-amber-brand/40" style={{ bottom: `${EXAM_RULES.passScore}%` }} aria-hidden />
                  {last.map((a) => (
                    <div key={a.id} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <span className="text-[11px] font-bold tabular-nums text-white/70">{a.score}</span>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${a.score}%` }}
                        transition={spring}
                        className={cx("w-full max-w-10 rounded-t-lg", a.score >= EXAM_RULES.passScore ? "bg-signal-green/80" : "bg-brand-500/80")}
                        title={`Deneme ${a.key}: ${a.score}`}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="grid h-36 place-items-center rounded-2xl border border-dashed border-white/10 text-center text-sm text-white/45">
                  İlk denemeni çöz, gelişim grafiğin burada oluşsun.
                </p>
              )}
            </div>
            <div className="surface flex flex-col gap-4 p-5">
              <h3 className="font-bold">Konu başarın</h3>
              {CATEGORIES.map((c) => {
                const acc = catAccuracy(c);
                return (
                  <div key={c}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-white/75">{CATEGORY_META[c].short}</span>
                      <span className="tabular-nums text-white/50">{acc === null ? "–" : `%${acc}`}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full rounded-full transition-all" style={{ width: `${acc ?? 0}%`, background: CATEGORY_META[c].color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Hızlı erişim */}
        <section className="grid gap-3 md:grid-cols-3" aria-label="Hızlı erişim">
          <QuickCard to="/sinav/hizli" icon={Shuffle} title="Hızlı Test" text="Tüm konulardan rastgele 20 soruyla kendini sına." accent="#ffb400" />
          <QuickCard
            to={wrongCount ? "/sinav/tekrar" : "/sinav/yanlislarim"}
            icon={RotateCcw}
            title="Yanlış Tekrarı"
            text={wrongCount ? `${wrongCount} yanlış soru seni bekliyor.` : "Yanlış yaptığın sorular burada birikir."}
            accent="#e11d2e"
            badge={wrongCount || undefined}
          />
          <QuickCard to="/sinav/yanlislarim" icon={History} title="Yanlış Defteri" text="Yanlışlarını çözümleriyle birlikte incele." accent="#2563eb" />
        </section>

        {/* Görsel Motivasyon Kartı */}
        <Reveal>
          <div className="surface group relative overflow-hidden rounded-3xl border border-white/10 p-2 shadow-2xl">
            <div className="relative aspect-[21/9] sm:aspect-[24/8] overflow-hidden rounded-2xl">
              <img
                src={IMAGES.examStudy}
                alt="e-Sınav Hazırlığı"
                width={1200}
                height={400}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/60 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex max-w-lg flex-col justify-center gap-2 p-6 sm:p-8">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/20 px-3 py-1 text-xs font-bold text-brand-300">
                  <Sparkles className="size-3.5 text-amber-brand" /> 500 MEB Tarzı Soru · 20 Deneme
                </span>
                <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                  Sınav gününden önce yüzlerce kez prova yap
                </h3>
                <p className="line-clamp-2 text-xs text-white/70 sm:text-sm">
                  Mobil cihazında, tablette ve bilgisayarda internet olmadan da soru çöz; yanlış defteriyle eksiklerini kapat.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* MEB resmî deneme */}
        <Reveal>
          <a
            href={MEB_LINKS.deneme}
            target="_blank"
            rel="noopener noreferrer"
            className="surface group relative flex flex-col gap-5 overflow-hidden p-6 transition-colors hover:border-white/25 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-sky-500/15 blur-3xl" aria-hidden />
            <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30">
              <Landmark className="size-7" aria-hidden />
            </span>
            <span className="relative flex-1">
              <span className="mb-1 inline-block rounded-full bg-sky-500/15 px-2.5 py-1 text-[11px] font-bold text-sky-300">Resmî kaynak</span>
              <span className="block text-xl font-extrabold">MEB e-Sınav Deneme Uygulaması</span>
              <span className="block text-sm text-white/55">
                Sınav gününden önce Millî Eğitim Bakanlığı'nın resmî deneme kitapçıklarını, gerçek e-sınav ekranında çöz. Sorular MEB'e aittir ve MEB'in sitesinde açılır.
              </span>
            </span>
            <span className="relative inline-flex h-12 items-center gap-2 self-start rounded-xl bg-sky-500 px-5 text-sm font-bold text-white sm:self-center">
              MEB Denemesine Git <ExternalLink className="size-4" aria-hidden />
            </span>
          </a>
        </Reveal>

        {/* Denemeler */}
        <section aria-labelledby="denemeler">
          <Reveal className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2">
              <h2 id="denemeler" className="text-2xl font-extrabold sm:text-3xl">Deneme Sınavları</h2>
              <p className="text-white/55">
                Her deneme 50 soru ve gerçek sınav konu dağılımıyla hazırlanır. Deneme 1 herkese açık demomuzdur.
              </p>
            </div>
            {isUnlocked ? (
              <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-signal-green/30 bg-signal-green/15 px-3.5 py-2 text-xs font-bold text-signal-green">
                <CheckCircle2 className="size-4" />
                <span>Elit Kursiyer Aktif (20 Deneme Açık)</span>
              </div>
            ) : (
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden rounded-xl border border-signal-green/30 bg-signal-green/10 px-3 py-1.5 text-xs font-bold text-signal-green sm:inline-block">
                  Deneme 1 Ücretsiz Demo
                </span>
                <button
                  type="button"
                  onClick={() => setUnlockModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/15"
                >
                  <Lock className="size-3.5 text-amber-brand" />
                  <span>Kursiyer Girişi Yap</span>
                </button>
              </div>
            )}
          </Reveal>
          <motion.ol
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
          >
            {Array.from({ length: DENEME_COUNT }, (_, i) => i + 1).map((n) => {
              const best = bestScore(p.attempts, "deneme", String(n));
              const inProgress = typeof localStorage !== "undefined" && !!localStorage.getItem(`batu:session:deneme:${n}`);
              const locked = isExamLocked(n, isUnlocked);

              return (
                <motion.li key={n} variants={staggerChild}>
                  {locked ? (
                    <button
                      type="button"
                      onClick={() => setUnlockTarget(n)}
                      className="block h-full w-full text-left cursor-pointer"
                    >
                      <motion.div
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={spring}
                        className="surface group relative flex h-full flex-col gap-3 p-5 border-white/10 hover:border-amber-brand/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold tracking-wide text-white/40 uppercase">Deneme</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-brand/15 px-2 py-0.5 text-[11px] font-bold text-amber-brand">
                            <Lock className="size-3" /> Kursiyer Özel
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-4xl font-black text-white/45 group-hover:text-white transition-colors">
                            {String(n).padStart(2, "0")}
                          </span>
                          <span className="grid size-8 place-items-center rounded-xl bg-white/5 text-white/40 group-hover:bg-amber-brand/20 group-hover:text-amber-brand transition-colors">
                            <Lock className="size-4" />
                          </span>
                        </div>
                        <span className="mt-auto flex items-center justify-between text-xs text-white/50">
                          <span className="flex items-center gap-1"><ClipboardList className="size-3.5" aria-hidden />50 soru</span>
                          <span className="text-amber-brand font-bold text-[11px] group-hover:underline">Kilidi Aç →</span>
                        </span>
                      </motion.div>
                    </button>
                  ) : (
                    <Link to={`/sinav/deneme/${n}`} className="block h-full">
                      <motion.div
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={spring}
                        className={cx(
                          "surface flex h-full flex-col gap-3 p-5 hover:border-white/20",
                          n === 1 && !isUnlocked && "border-signal-green/40 bg-signal-green/[0.04]",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold tracking-wide text-white/40 uppercase">Deneme</span>
                          {n === 1 && !isUnlocked ? (
                            <span className="rounded-full bg-signal-green/20 px-2 py-0.5 text-[11px] font-bold text-signal-green">
                              Ücretsiz Demo
                            </span>
                          ) : best !== null ? (
                            <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-bold", best >= EXAM_RULES.passScore ? "bg-signal-green/15 text-signal-green" : "bg-brand-500/15 text-brand-300")}>
                              En iyi {best}
                            </span>
                          ) : inProgress ? (
                            <span className="rounded-full bg-amber-brand/15 px-2 py-0.5 text-[11px] font-bold text-amber-brand">Devam et</span>
                          ) : n <= DISJOINT_EXAMS ? (
                            <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-white/50">Özgün set</span>
                          ) : null}
                        </div>
                        <span className="text-4xl font-black">{String(n).padStart(2, "0")}</span>
                        <span className="mt-auto flex items-center gap-3 text-xs text-white/50">
                          <span className="flex items-center gap-1"><ClipboardList className="size-3.5" aria-hidden />50 soru</span>
                          <span className="flex items-center gap-1"><Timer className="size-3.5" aria-hidden />45 dk</span>
                        </span>
                      </motion.div>
                    </Link>
                  )}
                </motion.li>
              );
            })}
          </motion.ol>
        </section>

        {/* Konu testleri */}
        <section aria-labelledby="konular">
          <Reveal className="mb-6 flex flex-col gap-2">
            <h2 id="konular" className="text-2xl font-extrabold sm:text-3xl">Konu Testleri</h2>
            <p className="text-white/55">Konuya özel soruları çöz; testi bitirdiğinde tüm cevap ve çözümleri incele.</p>
          </Reveal>
          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CATEGORIES.map((c) => {
              const Icon = CAT_ICON[c];
              const m = CATEGORY_META[c];
              const count = byCategory(c).length;
              const seen = byCategory(c).filter((q) => p.seen[q.id]).length;
              return (
                <motion.li key={c} variants={staggerChild}>
                  <Link to={`/sinav/konu/${c}`} className="block h-full">
                    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={spring} className="surface flex h-full flex-col gap-4 p-6 hover:border-white/20">
                      <span className="grid size-12 place-items-center rounded-2xl" style={{ background: `${m.color}22`, color: m.color, boxShadow: `inset 0 0 0 1px ${m.color}55` }}>
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-bold">{m.label}</h3>
                        <p className="text-sm text-white/50">{count} soru · sınavda {m.perExam} soru</p>
                      </div>
                      <div className="mt-auto">
                        <div className="mb-1 flex justify-between text-xs text-white/45"><span>İlerleme</span><span>{seen}/{count}</span></div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                          <div className="h-full rounded-full" style={{ width: `${(seen / count) * 100}%`, background: m.color }} />
                        </div>
                      </div>
                      <span className="flex items-center gap-1 text-sm font-bold" style={{ color: m.color }}>
                        Teste başla <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </motion.div>
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>
        </section>

        {/* Geçmiş */}
        {p.attempts.length > 0 && (
          <section aria-labelledby="gecmis">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 id="gecmis" className="text-2xl font-extrabold">Son çözdüklerin</h2>
              <button
                type="button"
                onClick={() => confirm("Tüm ilerleme ve istatistikler silinsin mi?") && resetProgress()}
                className="h-10 rounded-xl px-3 text-sm font-semibold text-white/50 hover:bg-white/5 hover:text-white"
              >
                Sıfırla
              </button>
            </div>
            <ul className="surface divide-y divide-white/5">
              {p.attempts.slice(0, 8).map((a) => (
                <li key={a.id} className="flex items-center gap-4 p-4">
                  <span className={cx("grid size-12 shrink-0 place-items-center rounded-xl text-lg font-extrabold tabular-nums", a.score >= 70 ? "bg-signal-green/15 text-signal-green" : "bg-brand-500/15 text-brand-300")}>
                    {a.score}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">
                      {MODE_LABEL[a.mode]} {a.mode === "deneme" ? a.key : a.mode === "konu" ? `· ${CATEGORY_META[a.key as Category]?.short ?? ""}` : ""}
                    </p>
                    <p className="text-xs text-white/45">
                      {a.correct} D · {a.wrong} Y · {a.empty} B — {new Date(a.date).toLocaleString("tr-TR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-white/40">
              <Lock className="size-3.5" aria-hidden /> İlerlemen yalnızca bu cihazda saklanır.
            </p>
          </section>
        )}

        <Reveal className="surface flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
          <div className="flex-1">
            <h2 className="text-xl font-extrabold">Uygulamayı yükle, internetsiz çalış</h2>
            <p className="text-sm text-white/55">Ana ekranına ekle; tüm sorular çevrimdışı da açılır.</p>
          </div>
          <InstallAppButton />
        </Reveal>
        {seenIds.length === 0 && <span className="sr-only">Henüz soru çözülmedi.</span>}
      </div>

      <StudentUnlockModal
        isOpen={unlockModalOpen || unlockTarget !== null}
        onClose={() => {
          setUnlockModalOpen(false);
          setUnlockTarget(null);
        }}
        targetDenemeNo={unlockTarget ?? undefined}
      />
    </>
  );
}

function QuickCard({
  to,
  icon: Icon,
  title,
  text,
  accent,
  badge,
}: {
  to: string;
  icon: typeof Shuffle;
  title: string;
  text: string;
  accent: string;
  badge?: number;
}) {
  return (
    <Link to={to} className="block">
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={spring} className="surface relative flex items-center gap-4 p-5 hover:border-white/20">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl" style={{ background: `${accent}22`, color: accent }}>
          <Icon className="size-6" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold">{title}</h3>
          <p className="text-sm text-white/55">{text}</p>
        </div>
        {badge ? <span className="grid h-7 min-w-7 place-items-center rounded-full bg-brand-500 px-2 text-xs font-bold">{badge}</span> : <ArrowRight className="size-5 text-white/30" aria-hidden />}
      </motion.div>
    </Link>
  );
}
