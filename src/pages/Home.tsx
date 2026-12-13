import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  CalendarCheck,
  Car,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Medal,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Timer,
  TrendingUp,
  Users,
  WifiOff,
  XCircle,
} from "lucide-react";
import { Link } from "react-router";
import { CDN, IMAGES, MEB_LINKS, QUESTION_COUNT_LABEL, SITE } from "../config/site";
import { LICENSES } from "../data/licenses";
import { StoreBadges } from "../components/StoreBadges";
import { DriverLicenseVisual, RequiredDocumentsCard } from "../components/RequiredDocumentsCard";
import { CtaBanner } from "../components/CtaBanner";
import { useStudentAccess } from "../lib/student";
import {
  ButtonLink,
  Reveal,
  SectionHeading,
  cx,
  softSpring,
  spring,
  staggerChild,
  staggerParent,
  usePageMeta,
} from "../components/ui";

const SAMPLE = {
  text: "Şekildeki trafik işaretinin anlamı nedir?",
  options: ["Yol ver", "Dur", "Girişi olmayan yol", "Park etmek yasaktır"],
  answer: 1,
  explanation: "Kırmızı sekizgen DUR levhasında sürücü mutlaka durmalı, ana yoldaki araçlara geçiş hakkı vermelidir.",
};

function SampleQuestion() {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="surface group relative w-full max-w-md rounded-3xl border border-white/20 bg-ink-950/80 p-6 sm:p-7 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
      {/* Glow ambient highlight */}
      <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-500/20 to-amber-brand/20 blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />

      <div className="relative">
        <div className="mb-4 flex items-center justify-between text-xs font-semibold text-white/50">
          <span className="flex items-center gap-1.5 font-bold text-amber-brand">
            <Sparkles className="size-3.5 text-amber-brand" aria-hidden /> Canlı e-Sınav Simülatörü
          </span>
          <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/70">
            <Timer className="size-3.5 text-brand-400" aria-hidden /> 44:12
          </span>
        </div>

        <div className="mb-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
          <img
            src={`${CDN}/signs/tt-2.webp?v=4`}
            alt="Dur trafik levhası"
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="size-16 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
          />
          <p className="text-sm font-semibold leading-snug text-white sm:text-base">{SAMPLE.text}</p>
        </div>

        <ul className="flex flex-col gap-2.5">
          {SAMPLE.options.map((o, i) => {
            const state = picked === null ? "idle" : i === SAMPLE.answer ? "correct" : picked === i ? "wrong" : "dim";
            return (
              <li key={o}>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  transition={spring}
                  disabled={picked !== null}
                  onClick={() => setPicked(i)}
                  className={cx(
                    "flex min-h-12 w-full items-center gap-3 rounded-2xl border px-3.5 text-left text-sm font-medium transition-all",
                    state === "idle" && "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.08]",
                    state === "correct" && "border-signal-green/70 bg-signal-green/20 font-semibold text-white",
                    state === "wrong" && "border-brand-400/70 bg-brand-500/20 text-white",
                    state === "dim" && "border-white/5 opacity-45",
                  )}
                >
                  <span
                    className={cx(
                      "grid size-8 shrink-0 place-items-center rounded-xl text-xs font-extrabold transition-colors",
                      state === "correct"
                        ? "bg-signal-green text-white"
                        : state === "wrong"
                          ? "bg-brand-500 text-white"
                          : "bg-white/10 text-white/80",
                    )}
                  >
                    {"ABCD"[i]}
                  </span>
                  <span className="flex-1">{o}</span>
                  {state === "correct" && <CheckCircle2 className="size-5 shrink-0 text-signal-green" aria-label="Doğru" />}
                  {state === "wrong" && <XCircle className="size-5 shrink-0 text-brand-400" aria-label="Yanlış" />}
                </motion.button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite">
          {picked !== null && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={softSpring} className="mt-4 flex flex-col gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-white/80">
                <span className="mb-0.5 block font-bold text-signal-green">Mevzuat Açıklaması:</span>
                {SAMPLE.explanation}
              </div>
              <Link
                to="/sinav"
                className="inline-flex items-center justify-between rounded-xl border border-amber-brand/30 bg-amber-brand/15 px-3.5 py-2.5 text-xs font-bold text-amber-brand transition-colors hover:bg-amber-brand/25"
              >
                <span>500 MEB sorusuyla sınava hazırlan</span>
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

const HERO_SLIDES = [
  {
    src: IMAGES.heroBgCockpit,
    alt: "Batu Sürücü Kursu Modern Kokpit ve Gün Batımı Sürüş Deneyimi",
    label: "Modern Kokpit",
    objectPosition: "object-center",
  },
  {
    src: IMAGES.heroDriver,
    alt: "Batu Sürücü Kursu Birebir Direksiyon Eğitimi ve Uzman Eğitmen",
    label: "Birebir Eğitim",
    objectPosition: "object-[70%_center] sm:object-center",
  },
  {
    src: IMAGES.heroBgHighway,
    alt: "Batu Sürücü Kursu Özel Eğitim Parkuru ve Trafik Dubaları",
    label: "Özel Parkur",
    objectPosition: "object-[65%_center] sm:object-center",
  },
] as const;

const HERO_SLIDE_MS = 5500;

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 80]);
  const { isUnlocked, studentInfo } = useStudentAccess();
  const [slideIdx, setSlideIdx] = useState(0);

  // İlk çizimi (LCP) hiç yavaşlatmadan diğer 2 hero görselini arka planda önceden önbelleğe al
  useEffect(() => {
    const timer = window.setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((s) => {
        const img = new Image();
        img.decoding = "async";
        img.src = s.src;
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Otomatik sinematik geçiş (5.5 saniyede bir)
  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [slideIdx]);

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <section className="relative min-h-[92svh] sm:min-h-[100svh] overflow-hidden flex flex-col justify-center pt-[calc(8.5rem+env(safe-area-inset-top,0px))] pb-24 sm:pt-36 sm:pb-28">
      {/* 1. Tüm üst kısmı kapsayan 3 görselli sinematik Ken Burns arka plan geçişi */}
      <div className="absolute inset-0 z-0 bg-ink-950">
        <motion.div style={{ y }} className="relative size-full">
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={activeSlide.src}
              src={activeSlide.src}
              alt={activeSlide.alt}
              width={1280}
              height={714}
              fetchPriority={slideIdx === 0 ? "high" : "auto"}
              decoding="async"
              initial={{ opacity: 0, scale: 1.09 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0, scale: 1.0 }}
              transition={{
                opacity: { duration: 1.15, ease: "easeInOut" },
                scale: { duration: 6.2, ease: "easeOut" },
              }}
              className={cx("absolute inset-0 size-full object-cover", activeSlide.objectPosition)}
            />
          </AnimatePresence>
        </motion.div>
        {/* Dengeli karartma degrade katmanları — sol metin ultra net, sağ görsel canlı */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-950/65" />
        <div className="absolute inset-0 bg-ink-950/15" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-15" aria-hidden />
      </div>

      {/* 2. Hero İçerik Alanı */}
      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Sol: Güçlü Başlık & Değer Önerisi */}
        <motion.div variants={staggerParent} initial="hidden" animate="show" className="flex max-w-2xl flex-col items-start gap-6">
          <motion.span variants={staggerChild} className="eyebrow border-white/20 bg-ink-950/60 backdrop-blur-md">
            <BadgeCheck className="size-3.5" aria-hidden /> {SITE.city} · MEB onaylı sürücü kursu
          </motion.span>
          <motion.h1 variants={staggerChild} className="text-[2.6rem] font-extrabold sm:text-6xl lg:text-7xl drop-shadow-md">
            Ehliyetini <span className="text-gradient">ilk denemede</span> al.
          </motion.h1>
          <motion.p variants={staggerChild} className="max-w-xl text-base text-white/80 sm:text-lg drop-shadow-sm">
            Uzman eğitmenler, yeni model eğitim araçları ve cebindeki <b className="text-white">ücretsiz e-sınav simülatörü</b>
            {" "}ile sınava hazır hissetmeden direksiyona oturmazsın.
          </motion.p>
          <motion.div variants={staggerChild} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {isUnlocked ? (
              <ButtonLink to="/trafik-levhalari" size="lg">
                122 Trafik Levhası <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            ) : (
              <ButtonLink to="/on-kayit" size="lg">
                Ücretsiz Ön Kayıt <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            )}
            <ButtonLink to="/sinav" size="lg" variant="secondary" className="bg-ink-950/60 backdrop-blur-md">
              <BookOpenCheck className="size-5 text-amber-brand" aria-hidden /> e-Sınav Çöz
            </ButtonLink>
          </motion.div>
          <motion.ul variants={staggerChild} className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
            <li className="flex items-center gap-2">
              <span className="flex text-amber-brand" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </span>
              <span><b className="text-white">4,9</b> öğrenci puanı</span>
            </li>
            <li className="flex items-center gap-2"><TrendingUp className="size-4 text-signal-green" aria-hidden /><b className="text-white">%{SITE.stats.passRate}</b> sınav başarısı</li>
            <li className="flex items-center gap-2"><Users className="size-4 text-brand-400" aria-hidden /><b className="text-white">{SITE.stats.graduates.toLocaleString("tr-TR")}+</b> mezun</li>
          </motion.ul>
        </motion.div>

        {/* Sağ: 3D Yüzen Yeni Nesil T.C. Sürücü Belgesi Vitrini */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...softSpring, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <DriverLicenseVisual size="lg" holderName={isUnlocked ? studentInfo.name : undefined} />
        </motion.div>
      </div>

      {/* 3. Alt İnteraktif Slayt Seçici & İlerleme Çubuğu */}
      <div className="container-x relative z-10 mt-10 sm:mt-14">
        <div
          className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-white/12 bg-ink-950/60 p-1.5 backdrop-blur-xl"
          role="tablist"
          aria-label="Hero görsel seçici"
        >
          {HERO_SLIDES.map((s, i) => {
            const active = i === slideIdx;
            return (
              <button
                key={s.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSlideIdx(i)}
                className={cx(
                  "relative flex items-center gap-2 overflow-hidden rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  active ? "bg-white/12 text-white" : "text-white/55 hover:text-white/85",
                )}
              >
                <span className={cx("tabular-nums text-[10px] font-bold", active ? "text-amber-brand" : "text-white/35")}>
                  0{i + 1}
                </span>
                <span>{s.label}</span>
                {active && (
                  <motion.span
                    key={`bar-${slideIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: HERO_SLIDE_MS / 1000, ease: "linear" }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-brand-400 to-amber-brand"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { v: `${SITE.stats.graduates.toLocaleString("tr-TR")}+`, l: "Mezun sürücü", icon: GraduationCap },
    { v: `%${SITE.stats.passRate}`, l: "Sınav başarı oranı", icon: Medal },
    { v: `${SITE.stats.years} yıl`, l: "Eğitim tecrübesi", icon: CalendarCheck },
    { v: `${SITE.stats.instructors}`, l: "Uzman eğitmen", icon: Users },
  ];
  return (
    <section aria-label="Rakamlarla Batu" className="container-x">
      <motion.ul
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="surface grid grid-cols-2 divide-white/10 overflow-hidden lg:grid-cols-4 lg:divide-x"
      >
        {items.map((s) => (
          <motion.li key={s.l} variants={staggerChild} className="flex flex-col items-center gap-2 p-6 text-center sm:p-8">
            <s.icon className="size-6 text-brand-400" aria-hidden />
            <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">{s.v}</span>
            <span className="text-sm text-white/55">{s.l}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

function FleetAndFacilities() {
  return (
    <section className="container-x cv-auto pt-28" aria-labelledby="filo-tesisler">
      <SectionHeading
        eyebrow="Donanım & Tesislerimiz"
        title={<>Direksiyon sınavına <span className="text-gradient">en modern araçlarla</span> hazırlan</>}
        description="Batu Sürücü Kursu'nda eski veya yıpranmış araçlar bulunmaz. Tümü düzenli bakımlı, klimalı ve MEB standartlarında çift pedallı güvenlik donanımına sahiptir."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {/* Card 1: Filo */}
        <div className="surface group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 p-2 transition-colors hover:border-white/20">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-ink-850">
            <img
              src={IMAGES.trainingFleet}
              alt="Batu Sürücü Kursu Eğitim Araç Filosu"
              width={960}
              height={644}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-brand-500/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
              2024 Model Filo
            </span>
          </div>
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="text-lg font-bold">Çift Pedallı Güvenli Araçlar</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              Eğitmen kontrollü çift debriyaj ve fren sistemiyle trafikte heyecan ve panik yapmadan, tam emniyetle öğrenirsiniz.
            </p>
          </div>
        </div>

        {/* Card 2: Özel Pist */}
        <div className="surface group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 p-2 transition-colors hover:border-white/20">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-ink-850">
            <img
              src={IMAGES.motorcycleCourse}
              alt="Motosiklet ve Araç Direksiyon Eğitim Parkuru"
              width={960}
              height={644}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-amber-brand/90 px-3 py-1 text-xs font-bold text-ink-950 backdrop-blur-xs">
              Özel Eğitim Parkuru
            </span>
          </div>
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="text-lg font-bold">L Park & Slalom Pisti</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              Trafiğe kapalı özel alanda L park, 25 metre geri gitme, yokuşta kalkış ve motosiklet slalom manevralarını eksiksiz prova edin.
            </p>
          </div>
        </div>

        {/* Card 3: Akıllı Sınıflar */}
        <div className="surface group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 p-2 transition-colors hover:border-white/20">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-ink-850">
            <img
              src={IMAGES.drivingClassroom}
              alt="Teknolojik Akıllı Teori Sınıfı"
              width={960}
              height={644}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-signal-green/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
              Akıllı Sınıflar
            </span>
          </div>
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="text-lg font-bold">İnteraktif Teori Eğitimi</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              Büyük ekranlar ve görsel animasyonlar eşliğinde ilk yardım, motor tekniği ve trafik adabı dersleriyle sınava eksiksiz hazırlık.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExamFeature() {
  const cards = [
    { icon: ClipboardList, t: "20 Deneme Sınavı", d: "Gerçek e-sınav formatı: 50 soru, 45 dakika, 70 baraj puanı. Konu dağılımı MEB ile birebir.", big: true },
    { icon: Target, t: "Konu Testleri", d: "Trafik, ilk yardım, motor ve trafik adabı — zayıf olduğun konuya odaklan." },
    { icon: XCircle, t: "Yanlış Defteri", d: "Yanlış yaptığın her soru otomatik kaydedilir, tekrar testinde karşına çıkar." },
    { icon: WifiOff, t: "İnternetsiz Çalışır", d: "Uygulamayı yükle, otobüste bile çevrimdışı soru çöz." },
    { icon: HeartPulse, t: "Çözümlü Sorular", d: "Her sorunun altında neden doğru olduğunu anlatan kısa açıklama." },
  ];
  return (
    <section className="container-x pt-28">
      <SectionHeading
        eyebrow="Ücretsiz e-Sınav Sistemi"
        title={<>Çıkmış soru tarzında <span className="text-gradient">{QUESTION_COUNT_LABEL} soru</span>, gerçek sınav deneyimi</>}
        description="MEB e-sınav formatında hazırlanmış soru bankamızla sınav gününden önce yüzlerce kez prova yap. Kayıt gerekmez, hemen başla."
      />
      <motion.ul
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2"
      >
        {cards.map((c) => (
          <motion.li
            key={c.t}
            variants={staggerChild}
            whileHover={{ y: -2 }}
            transition={spring}
            className={cx(
              "surface group relative flex flex-col gap-3 overflow-hidden p-6",
              c.big && "md:col-span-2 lg:row-span-2 lg:p-8",
            )}
          >
            {c.big && <div className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-brand-500/20 blur-3xl" aria-hidden />}
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/30">
              <c.icon className="size-6" aria-hidden />
            </span>
            <h3 className={cx("font-bold", c.big ? "text-2xl sm:text-3xl" : "text-lg")}>{c.t}</h3>
            <p className="text-sm text-white/60 sm:text-base">{c.d}</p>
            {c.big && (
              <div className="relative mt-auto flex flex-col gap-5 pt-4">
                <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-white/10 bg-ink-850">
                  <img
                    src={IMAGES.examStudy}
                    alt="Batu Sürücü Kursu e-Sınav Çalışma Deneyimi"
                    width={960}
                    height={644}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-xs">
                    📱 Telefon, tablet ve bilgisayarda kesintisiz prova
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  {[
                    ["23", "Trafik"],
                    ["12", "İlk Yardım"],
                    ["9", "Araç Tekniği"],
                    ["6", "Trafik Adabı"],
                  ].map(([n, l]) => (
                    <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <div className="text-xl font-extrabold">{n}</div>
                      <div className="text-white/50">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <ButtonLink to="/sinav/deneme/1">Deneme 1'i Başlat <ArrowRight className="size-4" aria-hidden /></ButtonLink>
                  <ButtonLink to="/sinav" variant="secondary">Tüm Sınavlar</ButtonLink>
                </div>
              </div>
            )}
          </motion.li>
        ))}
      </motion.ul>
      <Reveal className="mt-4">
        <a
          href={MEB_LINKS.deneme}
          target="_blank"
          rel="noopener noreferrer"
          className="surface group flex flex-col items-start gap-4 p-5 transition-colors hover:border-white/25 sm:flex-row sm:items-center"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30">
            <ShieldCheck className="size-6" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block font-bold">MEB'in resmî e-Sınav denemesini de çöz</span>
            <span className="block text-sm text-white/55">Bizim sorularla hazırlan, gerçek sınav ekranını MEB'in kendi deneme uygulamasında gör.</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-300">
            esinavdeneme.meb.gov.tr <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </a>
      </Reveal>
    </section>
  );
}

function Licenses() {
  return (
    <section className="container-x pt-28">
      <SectionHeading
        eyebrow="Ehliyet Sınıfları"
        title="Hangi ehliyete ihtiyacın varsa, eğitimi burada"
        description="Otomobilden motosiklete, kamyondan otobüse; MEB müfredatına uygun, sınav odaklı eğitim programları."
      />
      <motion.ul
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {LICENSES.slice(0, 4).map((l) => (
          <motion.li key={l.title} variants={staggerChild} whileHover={{ y: -2 }} transition={spring} className="surface relative flex flex-col gap-4 p-6">
            {l.popular && (
              <span className="absolute top-4 right-4 rounded-full bg-amber-brand px-2.5 py-1 text-[11px] font-bold text-ink-950">En çok tercih</span>
            )}
            <span
              className="grid size-14 place-items-center rounded-2xl text-2xl font-black"
              style={{ background: `${l.accent}22`, color: l.accent, boxShadow: `inset 0 0 0 1px ${l.accent}55` }}
            >
              {l.code}
            </span>
            <div>
              <h3 className="text-lg font-bold">{l.title}</h3>
              <p className="text-sm text-white/50">{l.age} · {l.vehicle}</p>
            </div>
            <p className="text-sm text-white/65">{l.description}</p>
          </motion.li>
        ))}
      </motion.ul>
      <Reveal className="mt-8 flex justify-center">
        <ButtonLink to="/ehliyet-siniflari" variant="secondary">Tüm sınıfları incele <ArrowRight className="size-4" aria-hidden /></ButtonLink>
      </Reveal>
    </section>
  );
}

function Process() {
  const steps = [
    { icon: FileCheck2, t: "Ön Kayıt & Evrak", d: "Online ön kaydını bırak, gerekli belgeleri birlikte tamamlayalım." },
    { icon: BookOpenCheck, t: "Teorik Eğitim", d: "Trafik, ilk yardım, motor ve trafik adabı derslerini uzman eğitmenlerle al." },
    { icon: ClipboardList, t: "e-Sınav", d: "Deneme sistemimizle hazırlan, MEB e-sınavını 70+ puanla geç." },
    { icon: Car, t: "Direksiyon & Belge", d: "Sınav güzergâhında direksiyon eğitimi al, ehliyetini teslim al." },
  ];
  return (
    <section className="container-x pt-28">
      <SectionHeading eyebrow="Süreç" title="4 adımda ehliyet sahibi ol" description="Her adımda yanındayız; ne yapacağını bilmediğin tek bir an bile olmaz." />
      <motion.ol
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((s, i) => (
          <motion.li key={s.t} variants={staggerChild} className="surface relative flex flex-col gap-4 p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                <s.icon className="size-6 text-amber-brand" aria-hidden />
              </span>
              <span className="text-5xl font-black text-white/[0.06]">0{i + 1}</span>
            </div>
            <h3 className="text-lg font-bold">{s.t}</h3>
            <p className="text-sm text-white/60">{s.d}</p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: ShieldCheck, t: "MEB Onaylı Eğitim", d: "Resmî müfredat, sertifikalı eğitmen kadrosu." },
    { icon: Car, t: "Yeni Model Araçlar", d: "Çift pedallı, bakımlı ve klimalı eğitim araçları." },
    { icon: Clock3, t: "Esnek Ders Saatleri", d: "Okul ve iş saatlerine uygun direksiyon planı." },
    { icon: Target, t: "Sınav Güzergâhı", d: "Direksiyon derslerini gerçek sınav parkurunda yap." },
    { icon: Users, t: "Birebir İlgi", d: "Her kursiyere ilerleme takibi ve kişisel geri bildirim." },
    { icon: BadgeCheck, t: "Şeffaf Fiyat", d: "Sürpriz ücret yok; kayıtta her şey net." },
  ];
  return (
    <section className="container-x pt-28">
      <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <SectionHeading
            align="left"
            eyebrow="Neden Batu?"
            title={<>Direksiyona <span className="text-gradient">güvenle</span> otur</>}
            description={`${SITE.stats.years} yıldır ${SITE.city}'de binlerce sürücü yetiştirdik. Fark; sabırlı eğitmenler, sınav odaklı program ve teknolojiyle destekli hazırlık.`}
          />

          {/* Şık İnteraktif Spor Direksiyon Vitrini */}
          <Reveal className="surface group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-white/10 p-5">
            <div
              className="pointer-events-none absolute -top-12 -left-12 size-44 rounded-full bg-brand-500/18 blur-3xl transition-opacity group-hover:opacity-100"
              aria-hidden
            />
            <motion.div
              whileHover={{ rotate: -18, scale: 1.04 }}
              animate={{ rotate: [0, -7, 0, 7, 0] }}
              transition={{
                rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                scale: spring,
              }}
              className="relative grid size-24 shrink-0 place-items-center"
              aria-hidden
            >
              <svg viewBox="0 0 120 120" className="size-full drop-shadow-[0_10px_22px_rgba(0,0,0,0.65)]" fill="none">
                <defs>
                  <linearGradient id="wheel-rim" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="45%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="wheel-spoke" x1="20" y1="50" x2="100" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                  <radialGradient id="wheel-hub" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#0b0f17" />
                  </radialGradient>
                </defs>

                {/* Dış direksiyon simidi */}
                <circle cx="60" cy="60" r="48" stroke="url(#wheel-rim)" strokeWidth="12" />
                <circle cx="60" cy="60" r="53.5" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
                <circle cx="60" cy="60" r="42.5" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />

                {/* 12 yönü kırmızı spor merkez şeridi */}
                <path d="M56.5 12.2 A48 48 0 0 1 63.5 12.2" stroke="#e11d2e" strokeWidth="12" strokeLinecap="butt" />

                {/* 9 ve 3 yönü güvenli tutuş vurguları */}
                <path d="M12.5 52 A48 48 0 0 0 12.5 68" stroke="#f59e0b" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
                <path d="M107.5 52 A48 48 0 0 1 107.5 68" stroke="#f59e0b" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />

                {/* 3 kollu metalik iskelet */}
                <path d="M18 57 H44 L48 64 H18 Z" fill="url(#wheel-spoke)" />
                <path d="M102 57 H76 L72 64 H102 Z" fill="url(#wheel-spoke)" />
                <path d="M54 74 L56 104 H64 L66 74 Z" fill="url(#wheel-spoke)" />

                {/* Orta airbag göbeği */}
                <circle cx="60" cy="60" r="18" fill="url(#wheel-hub)" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
                <circle cx="60" cy="60" r="12" stroke="#e11d2e" strokeOpacity="0.55" strokeWidth="1.5" />
                <text
                  x="60"
                  y="62.5"
                  fill="#ffffff"
                  fontSize="6.5"
                  fontWeight="900"
                  letterSpacing="0.8"
                  textAnchor="middle"
                  fontFamily="system-ui, sans-serif"
                >
                  BATU
                </text>
              </svg>
            </motion.div>

            <div className="relative flex flex-col gap-1">
              <span className="text-[11px] font-bold tracking-wider text-amber-brand uppercase">
                9:15 Güvenli Tutuş
              </span>
              <p className="text-sm font-bold text-white">Çift pedallı, klimalı yeni model eğitim araçları</p>
              <p className="text-xs leading-relaxed text-white/55">
                İlk dersten sınav gününe kadar gerçek sınav parkurunda sakin ve birebir direksiyon eğitimi.
              </p>
            </div>
          </Reveal>
        </div>
        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {items.map((it) => (
            <motion.li key={it.t} variants={staggerChild} whileHover={{ y: -2 }} transition={spring} className="surface flex gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/30">
                <it.icon className="size-5 text-brand-300" aria-hidden />
              </span>
              <div>
                <h3 className="font-bold">{it.t}</h3>
                <p className="text-sm text-white/60">{it.d}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function Testimonials() {
  const list = [
    { n: "Elif K.", c: "B sınıfı · 2026", t: "Deneme sınavlarını uygulamadan her gün çözdüm, e-sınavdan 92 aldım. Direksiyon hocam çok sabırlıydı, ilk seferde geçtim." },
    { n: "Mert A.", c: "A2 sınıfı · 2026", t: "Motosiklet eğitimi pistte çok detaylıydı. Kayıttan belgeye kadar her şey planlı ve hızlı ilerledi." },
    { n: "Zeynep D.", c: "B otomatik · 2025", t: "Çalışan biri olarak ders saatlerini bana göre ayarlamaları büyük kolaylıktı. Kesinlikle tavsiye ederim." },
  ];
  return (
    <section className="container-x pt-28">
      <SectionHeading eyebrow="Kursiyerlerimiz" title="Onlar başardı, sıra sende" />
      <motion.ul
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 md:grid-cols-3"
      >
        {list.map((r) => (
          <motion.li key={r.n} variants={staggerChild} className="surface flex flex-col gap-5 p-6">
            <span className="flex text-amber-brand" aria-label="5 üzerinden 5 yıldız">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" aria-hidden />)}
            </span>
            <blockquote className="flex-1 text-white/80">“{r.t}”</blockquote>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-amber-brand text-sm font-bold">{r.n[0]}</span>
              <div>
                <div className="text-sm font-bold">{r.n}</div>
                <div className="text-xs text-white/50">{r.c}</div>
              </div>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

function AppPromo() {
  return (
    <section className="container-x pt-28">
      <div className="surface relative grid items-center gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-2">
        <div className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-brand-500/25 blur-[100px]" aria-hidden />
        <Reveal className="relative flex flex-col items-start gap-5">
          <span className="eyebrow">Mobil Uygulama</span>
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">Ehliyet hazırlığın artık cebinde</h2>
          <p className="text-white/65 sm:text-lg">
            Batu Kurs uygulamasını telefonuna yükle; deneme sınavları, yanlış defterin ve ilerleme istatistiklerin her an yanında. İnternet olmasa bile çalışır.
          </p>
          <ul className="flex flex-col gap-2 text-sm text-white/75">
            {["Tek dokunuşla ana ekrandan aç", "Çevrimdışı soru çözme", "İlerlemen cihazında güvende"].map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-signal-green" aria-hidden />{t}</li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <StoreBadges />
            <ButtonLink to="/sinav" variant="secondary" size="lg">Tarayıcıda Dene</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative flex justify-center">
          <div className="relative w-[260px] rounded-[44px] border border-white/15 bg-ink-950 p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,.9)]">
            <div className="absolute top-3 left-1/2 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-ink-950" aria-hidden />
            <div className="flex flex-col gap-3 overflow-hidden rounded-[34px] bg-gradient-to-b from-ink-800 to-ink-900 p-4 pt-9">
              <div className="flex items-center justify-between text-[11px] text-white/60">
                <span>Deneme 3</span><span className="rounded-full bg-brand-500/20 px-2 py-0.5 font-bold text-brand-300">31:08</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[46%] rounded-full bg-brand-500" /></div>
              <div className="flex justify-center py-2">
                <img
                  src={`${CDN}/signs/t-26.webp?v=4`}
                  alt=""
                  aria-hidden
                  width={84}
                  height={84}
                  loading="lazy"
                  decoding="async"
                  className="size-[84px] object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                />
              </div>
              <p className="text-[13px] font-semibold leading-snug">Şekildeki trafik işaretinin anlamı nedir?</p>
              {["Kontrollü demiryolu geçidi", "Kontrolsüz demiryolu geçidi", "Tünel", "Yol çalışması"].map((o, i) => (
                <div key={o} className={cx("flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[12px]", i === 1 ? "border-signal-green/60 bg-signal-green/15" : "border-white/10 bg-white/[0.03]")}>
                  <span className="grid size-5 place-items-center rounded-md bg-white/10 text-[10px] font-bold">{"ABCD"[i]}</span>{o}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "Ehliyet e-sınavı kaç sorudan oluşuyor?", a: "MEB e-sınavı 50 sorudan oluşur ve süre 45 dakikadır. Başarılı sayılmak için 100 üzerinden en az 70 puan (35 doğru) almanız gerekir. Sorular Trafik ve Çevre (23), İlk Yardım (12), Araç Tekniği (9) ve Trafik Adabı (6) konularından gelir." },
  { q: "Kayıt için hangi belgeler gerekiyor?", a: "T.C. kimlik kartı, en az ilkokul mezuniyetini gösteren öğrenim belgesi, sürücü olur sağlık raporu ve biyometrik fotoğraf yeterlidir. Belgelerin hazırlanmasında kayıt sırasında size yol gösteriyoruz." },
  { q: "Kaç sınav hakkım var?", a: "Teorik (e-sınav) ve direksiyon sınavları için ayrı ayrı 4'er hakkınız bulunur. Deneme sistemimizle ilk hakkınızda geçmeniz için hazırlanırsınız." },
  { q: "Buradaki sorular gerçek sınavda çıkar mı?", a: "Soru bankamız, MEB e-sınavlarında en sık sorulan konu ve soru kalıplarına göre hazırlanmış özgün sorulardan oluşur; aynı formatta çalışmak sınavdaki soru tiplerine hâkim olmanızı sağlar. MEB'in resmî deneme kitapçıklarını da e-Sınav merkezimizdeki bağlantıdan çözebilirsiniz." },
  { q: "Ödeme seçenekleri neler?", a: "Peşin ve taksitli ödeme seçeneklerimiz mevcuttur. Güncel fiyat ve kampanyalar için bizi arayın veya ön kayıt formunu doldurun, sizi hemen arayalım." },
];

function Faq() {
  return (
    <section className="container-x pt-28">
      <SectionHeading eyebrow="Sık Sorulanlar" title="Aklındaki soruların cevapları" />
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {FAQ.map((f) => (
          <Reveal key={f.q}>
            <details className="surface group p-0 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-white/50 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-6 pb-6 text-white/65">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function InteractiveQuiz() {
  return (
    <section className="container-x pt-28" aria-labelledby="canli-soru-deneyimi">
      <Reveal>
        <div className="surface relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-6 sm:p-12 shadow-2xl">
          {/* Ambient glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 size-80 rounded-full bg-amber-brand/10 blur-[100px]" aria-hidden />
          <div className="pointer-events-none absolute -bottom-20 -left-20 size-80 rounded-full bg-brand-500/15 blur-[100px]" aria-hidden />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Sol Taraf: Tanıtım ve Çağrı */}
            <div className="flex flex-col items-start gap-4">
              <span className="eyebrow border-amber-brand/30 bg-amber-brand/10 text-amber-brand">
                <Sparkles className="size-3.5 text-amber-brand" /> Canlı Sınav Provası
              </span>
              <h2 id="canli-soru-deneyimi" className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Bilgini <span className="text-gradient">hemen test et</span>, sınavı ilk seferde kazan.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                MEB e-sınav formatındaki sorularımızın kalitesini doğrudan deneyimle. Yan taraftaki örnek soruda şıkkını seç, anında resmî mevzuat açıklamasını gör.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-signal-green" />
                  <span>500 MEB Tarzı Soru</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-signal-green" />
                  <span>20 Gerçek Deneme</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-signal-green" />
                  <span>Ayrıntılı Çözümler</span>
                </div>
              </div>

              <div className="mt-4 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <ButtonLink to="/sinav/deneme/1" size="lg" variant="amber">
                  Deneme 1 Demo'yu Başlat <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink to="/sinav" size="lg" variant="secondary">
                  Tüm Sınav Arşivi
                </ButtonLink>
              </div>
            </div>

            {/* Sağ Taraf: Canlı Örnek Test Kutusu (Masaüstü ve Mobilde) */}
            <div className="flex w-full justify-center">
              <SampleQuestion />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  usePageMeta("Batu Sürücü Kursu | Ehliyet Kursu & e-Sınav Çıkmış Sorular");
  return (
    <>
      <Hero />
      <Stats />
      <FleetAndFacilities />
      <ExamFeature />
      <Licenses />
      <Process />
      <section className="container-x pt-20">
        <RequiredDocumentsCard />
      </section>
      <WhyUs />
      <AppPromo />
      <Testimonials />
      <Faq />
      <InteractiveQuiz />
      <CtaBanner />
    </>
  );
}
