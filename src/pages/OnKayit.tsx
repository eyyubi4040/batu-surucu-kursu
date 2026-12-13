import { CalendarCheck, Clock, PhoneCall, Sparkles } from "lucide-react";
import { ApplicationForm } from "../components/ApplicationForm";
import { RequiredDocumentsCard } from "../components/RequiredDocumentsCard";
import { PageHero, Reveal, usePageMeta } from "../components/ui";
import { SITE } from "../config/site";

export default function OnKayit() {
  usePageMeta("Ücretsiz Ön Kayıt", "Batu Sürücü Kursu online ön kayıt formu. 1 dakikada başvur, danışmanımız seni arasın.");
  return (
    <>
      <PageHero
        theme="onkayit"
        eyebrow="1 dakikada başvur"
        title={<>Ehliyet yolculuğun <span className="text-gradient">burada başlıyor</span></>}
        description="Formu doldur, eğitim danışmanımız seni arayıp ders programı, belgeler ve ödeme seçenekleri hakkında bilgi versin. Ön kayıt ücretsizdir, hiçbir yükümlülük doğurmaz."
      />
      <div className="container-x grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal className="surface relative p-6 sm:p-10">
          <ApplicationForm kind="on-kayit" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4">
          {[
            { icon: PhoneCall, t: "Seni arayalım", d: "1 iş günü içinde danışmanımız dönüş yapar." },
            { icon: CalendarCheck, t: "Programını planla", d: "Teorik ve direksiyon derslerini sana göre ayarlarız." },
            { icon: Sparkles, t: "Hemen hazırlan", d: "Kayıt beklemeden e-sınav denemelerine başlayabilirsin." },
          ].map((s) => (
            <div key={s.t} className="surface flex gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/30">
                <s.icon className="size-5 text-brand-300" aria-hidden />
              </span>
              <div>
                <h2 className="font-bold">{s.t}</h2>
                <p className="text-sm text-white/60">{s.d}</p>
              </div>
            </div>
          ))}
          <div className="surface p-5">
            <h2 className="mb-3 flex items-center gap-2 font-bold"><Clock className="size-4 text-amber-brand" aria-hidden /> Çalışma saatleri</h2>
            <ul className="flex flex-col gap-2 text-sm">
              {SITE.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4"><span className="text-white/60">{h.day}</span><span className="text-right font-semibold">{h.time}</span></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <div className="container-x mt-12">
        <RequiredDocumentsCard />
      </div>
    </>
  );
}
