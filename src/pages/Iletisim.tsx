import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ApplicationForm } from "../components/ApplicationForm";
import { ButtonLink, PageHero, Reveal, usePageMeta } from "../components/ui";
import { SITE, whatsappLink } from "../config/site";

export default function Iletisim() {
  usePageMeta("İletişim", `${SITE.name} iletişim bilgileri, adres, telefon ve yol tarifi.`);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;
  return (
    <>
      <PageHero
        theme="iletisim"
        eyebrow="İletişim"
        title={<>Sorularını <span className="text-gradient">yanıtlamaya hazırız</span></>}
        description="Ara, yaz ya da kursumuza uğra. Ehliyet sınıfları, fiyatlar ve dönem tarihleri hakkında tüm bilgileri paylaşalım."
      >
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={SITE.phoneHref} size="lg"><Phone className="size-5" aria-hidden /> Hemen Ara</ButtonLink>
          <ButtonLink to={whatsappLink()} size="lg" variant="secondary"><MessageCircle className="size-5 text-signal-green" aria-hidden /> WhatsApp</ButtonLink>
        </div>
      </PageHero>

      <div className="container-x grid gap-6 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Phone, t: "Telefon", v: SITE.phone, href: SITE.phoneHref },
              { icon: Mail, t: "E-posta", v: SITE.email, href: `mailto:${SITE.email}` },
              { icon: MapPin, t: "Adres", v: SITE.address },
              { icon: Clock, t: "Hafta içi", v: SITE.hours[0].time },
            ].map((c) => {
              const inner = (
                <>
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/30">
                    <c.icon className="size-5 text-brand-300" aria-hidden />
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-white/40 uppercase">{c.t}</span>
                  <span className="font-semibold break-words">{c.v}</span>
                </>
              );
              return c.href ? (
                <a key={c.t} href={c.href} className="surface flex flex-col gap-2 p-5 transition-colors hover:border-white/25">{inner}</a>
              ) : (
                <div key={c.t} className="surface flex flex-col gap-2 p-5">{inner}</div>
              );
            })}
          </div>
          <div className="surface overflow-hidden p-0">
            <iframe
              title={`${SITE.name} harita konumu`}
              src={mapSrc}
              className="h-80 w-full grayscale-[0.4] invert-[0.9] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="surface p-6 sm:p-10">
          <h2 className="mb-6 text-2xl font-extrabold">Bize yazın</h2>
          <ApplicationForm kind="iletisim" />
        </Reveal>
      </div>
    </>
  );
}
