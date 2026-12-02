import { ArrowRight } from "lucide-react";
import { SITE } from "../config/site";
import { useStudentAccess } from "../lib/student";
import { ButtonLink, Reveal } from "./ui";

export function CtaBanner() {
  const { isUnlocked } = useStudentAccess();
  if (isUnlocked) return null;
  return (
    <section className="container-x cv-auto pt-28">
      <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-[#ff6a00] p-8 text-center sm:p-14">
        <div className="road-lines animate-road pointer-events-none absolute inset-y-0 left-8 w-1 opacity-20" aria-hidden />
        <div className="road-lines animate-road pointer-events-none absolute inset-y-0 right-8 w-1 opacity-20" aria-hidden />
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-5xl">Yeni dönem kayıtları başladı</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/85 sm:text-lg">
          Kontenjan dolmadan yerini ayırt. Ön kaydını bırak, 1 iş günü içinde seni arayalım.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/on-kayit" size="lg" variant="amber">
            Hemen Ön Kayıt Ol <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
          <ButtonLink to={SITE.phoneHref} size="lg" variant="secondary">
            {SITE.phone}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
