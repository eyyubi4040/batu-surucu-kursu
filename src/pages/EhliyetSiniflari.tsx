import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { IMAGES } from "../config/site";
import { LICENSES } from "../data/licenses";
import { useStudentAccess } from "../lib/student";
import { ButtonLink, PageHero, Reveal, spring, staggerChild, staggerParent, usePageMeta } from "../components/ui";
import { RequiredDocumentsCard } from "../components/RequiredDocumentsCard";
import { CtaBanner } from "../components/CtaBanner";

export default function EhliyetSiniflari() {
  usePageMeta("Ehliyet Sınıfları", "B, B otomatik, A, A1, A2, M, BE, C ve D sınıfı ehliyet kursu. Yaş şartları ve eğitim içerikleri.");
  const { isUnlocked } = useStudentAccess();
  return (
    <>
      <PageHero
        theme="ehliyet"
        eyebrow="Ehliyet Sınıfları"
        title={<>İhtiyacına uygun <span className="text-gradient">ehliyet sınıfını</span> seç</>}
        description="Tüm sınıflarda MEB müfredatına uygun teorik eğitim, sınav güzergâhında direksiyon dersleri ve ücretsiz e-sınav hazırlık sistemi."
      />
      <div className="container-x">
        {/* Görsel Sınıf Vitrini */}
        <div className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="surface group relative overflow-hidden rounded-3xl border border-white/10 p-2 shadow-xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-ink-850">
              <img
                src={IMAGES.trainingFleet}
                alt="B Sınıfı Otomobil Eğitimi"
                width={960}
                height={644}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">B Sınıfı Otomobil Eğitimi</h3>
                  <p className="text-xs text-white/65">Manuel & Otomatik Vites Seçenekleri</p>
                </div>
                <span className="rounded-full bg-brand-500/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                  Çift Pedallı
                </span>
              </div>
            </div>
          </div>

          <div className="surface group relative overflow-hidden rounded-3xl border border-white/10 p-2 shadow-xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-ink-850">
              <img
                src={IMAGES.motorcycleCourse}
                alt="A ve A2 Motosiklet Eğitimi"
                width={960}
                height={644}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">A / A1 / A2 Motosiklet Eğitimi</h3>
                  <p className="text-xs text-white/65">Tam Korumalı Ekipman & Özel Slalom Parkuru</p>
                </div>
                <span className="rounded-full bg-amber-brand/90 px-3 py-1 text-xs font-bold text-ink-950 backdrop-blur-xs">
                  Özel Pist
                </span>
              </div>
            </div>
          </div>
        </div>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {LICENSES.map((l) => (
            <motion.li key={l.title} variants={staggerChild} whileHover={{ y: -2 }} transition={spring} className="surface relative flex flex-col gap-5 overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl" style={{ background: `${l.accent}26` }} aria-hidden />
              {l.popular && <span className="absolute top-5 right-5 rounded-full bg-amber-brand px-2.5 py-1 text-[11px] font-bold text-ink-950">En çok tercih</span>}
              <div className="relative flex items-center gap-4">
                <span className="grid size-16 place-items-center rounded-2xl text-3xl font-black" style={{ background: `${l.accent}22`, color: l.accent, boxShadow: `inset 0 0 0 1px ${l.accent}55` }}>
                  {l.code}
                </span>
                <div>
                  <h2 className="text-xl font-bold">{l.title}</h2>
                  <p className="text-sm text-white/50">Minimum yaş: {l.age}</p>
                </div>
              </div>
              <p className="relative text-white/65">{l.description}</p>
              <p className="relative rounded-xl bg-white/5 px-3 py-2 text-sm text-white/70"><b className="text-white">Kullanabileceğin araçlar:</b> {l.vehicle}</p>
              <ul className="relative flex flex-col gap-2 text-sm text-white/75">
                {l.features.map((f) => (
                  <li key={f} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0" style={{ color: l.accent }} aria-hidden />{f}</li>
                ))}
              </ul>
              {!isUnlocked && (
                <ButtonLink to="/on-kayit" variant="secondary" className="relative mt-auto">
                  {l.code} sınıfı için ön kayıt <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              )}
            </motion.li>
          ))}
        </motion.ul>
        <Reveal className="mt-6 text-center text-xs text-white/40">
          Yaş şartları ve sınıf kapsamları 2918 sayılı Karayolları Trafik Kanunu'na göredir. Güncel koşullar için kursumuzla iletişime geçin.
        </Reveal>
        <RequiredDocumentsCard className="mt-16" />
      </div>
      <CtaBanner />
    </>
  );
}
