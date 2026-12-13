import { Link } from "react-router";
import { motion } from "motion/react";
import { Award, Car, Eye, HeartHandshake, Rocket, ShieldCheck, Users } from "lucide-react";
import { IMAGES, LOGO, SITE } from "../config/site";
import { PageHero, Reveal, SectionHeading, spring, staggerChild, staggerParent, usePageMeta } from "../components/ui";
import { CtaBanner } from "../components/CtaBanner";

export default function Kurumsal() {
  usePageMeta("Kurumsal", `${SITE.name} hakkında: misyonumuz, vizyonumuz, eğitim anlayışımız ve araç filomuz.`);
  const values = [
    { icon: ShieldCheck, t: "Güvenlik önce gelir", d: "Her derste defansif sürüş alışkanlığı kazandırırız; amacımız sadece sınavı geçmek değil, ömür boyu güvenli sürücü olmak." },
    { icon: HeartHandshake, t: "Sabır ve saygı", d: "Heyecanlanan, korkan, ilk kez direksiyona geçen herkes için sakin ve destekleyici bir ortam." },
    { icon: Rocket, t: "Teknolojiyle hazırlık", d: "Kendi geliştirdiğimiz e-sınav simülatörü ve mobil uygulamamızla teoriyi her yerde çalış." },
    { icon: Award, t: "Sonuç odaklılık", d: `%${SITE.stats.passRate} sınav başarı oranımız, sınav odaklı programımızın kanıtı.` },
  ];
  return (
    <>
      <PageHero
        theme="kurumsal"
        eyebrow="Kurumsal"
        title={<>{SITE.stats.years} yıldır <span className="text-gradient">{SITE.city}'in yollarında</span></>}
        description={`${SITE.name}, MEB onaylı özel motorlu taşıt sürücüleri kursu olarak binlerce kursiyeri güvenli sürücü olarak trafiğe kazandırdı.`}
      />
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="group relative flex flex-col gap-4">
          <div className="surface relative overflow-hidden rounded-3xl border border-white/10 p-2 shadow-2xl">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-850">
              <img
                src={IMAGES.drivingClassroom}
                alt="Batu Sürücü Kursu Akıllı Sınıfı"
                width={960}
                height={644}
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
              <Link to="/" className="absolute top-4 left-4 z-10 transition-transform hover:scale-105" aria-label="Batu Sürücü Kursu ana sayfa">
                <img
                  src={LOGO.sm}
                  alt="Batu Sürücü Kursu"
                  width={140}
                  height={73}
                  decoding="async"
                  className="h-9 w-auto drop-shadow-md"
                />
              </Link>
              <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-xs">
                Modern Teori ve Simülasyon Sınıfları
              </span>
            </div>
          </div>
          <div className="surface relative overflow-hidden rounded-3xl border border-white/10 p-2">
            <div className="relative aspect-[21/9] overflow-hidden rounded-2xl bg-ink-850">
              <img
                src={IMAGES.trainingFleet}
                alt="Batu Sürücü Kursu Eğitim Filosu"
                width={960}
                height={644}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-brand-500/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                2024 Model Çift Pedallı Eğitim Filomuz
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Biz kimiz?</h2>
          <p className="text-white/65">
            {SITE.name}; deneyimli eğitmen kadrosu, düzenli bakımlı eğitim araçları ve sınav odaklı müfredatıyla {SITE.city}'de sürücü adaylarının ilk tercihi olmayı hedefler. Teorik derslerden direksiyon sınavına kadar her adımda kursiyerlerimizin yanındayız.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface p-5">
              <Rocket className="mb-3 size-6 text-brand-400" aria-hidden />
              <h3 className="font-bold">Misyonumuz</h3>
              <p className="text-sm text-white/60">Trafik kurallarını bilen, saygılı ve sorumluluk sahibi sürücüler yetiştirerek yollarımızı daha güvenli hâle getirmek.</p>
            </div>
            <div className="surface p-5">
              <Eye className="mb-3 size-6 text-amber-brand" aria-hidden />
              <h3 className="font-bold">Vizyonumuz</h3>
              <p className="text-sm text-white/60">Teknolojiyi eğitimle buluşturan, bölgenin en yenilikçi ve en çok tavsiye edilen sürücü kursu olmak.</p>
            </div>
          </div>
        </Reveal>
      </div>

      <section className="container-x pt-28">
        <SectionHeading eyebrow="Değerlerimiz" title="Eğitim anlayışımız" />
        <motion.ul variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <motion.li key={v.t} variants={staggerChild} whileHover={{ y: -2 }} transition={spring} className="surface flex flex-col gap-3 p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-500/15 ring-1 ring-brand-500/30">
                <v.icon className="size-6 text-brand-300" aria-hidden />
              </span>
              <h3 className="font-bold">{v.t}</h3>
              <p className="text-sm text-white/60">{v.d}</p>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      <section className="container-x pt-28">
        <div className="surface grid gap-6 p-8 sm:grid-cols-3 sm:p-12">
          {[
            { icon: Users, v: `${SITE.stats.instructors}`, l: "Sertifikalı eğitmen" },
            { icon: Car, v: "Yeni model", l: "Çift pedallı eğitim araçları" },
            { icon: Award, v: `${SITE.stats.graduates.toLocaleString("tr-TR")}+`, l: "Mezun kursiyer" },
          ].map((s) => (
            <Reveal key={s.l} className="flex flex-col items-center gap-2 text-center">
              <s.icon className="size-7 text-amber-brand" aria-hidden />
              <span className="text-3xl font-extrabold">{s.v}</span>
              <span className="text-sm text-white/55">{s.l}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
