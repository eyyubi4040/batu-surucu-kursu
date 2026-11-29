import { Home, BookOpenCheck } from "lucide-react";
import { TrafficSign } from "../components/TrafficSign";
import { ButtonLink, usePageMeta } from "../components/ui";

export default function NotFound() {
  usePageMeta("Sayfa bulunamadı");
  return (
    <section className="container-x grid min-h-[80svh] place-items-center pt-24">
      <div className="flex flex-col items-center gap-6 text-center">
        <TrafficSign name="girisi-olmayan-yol" size={120} />
        <h1 className="text-4xl font-extrabold sm:text-5xl">Bu yol çıkmaz!</h1>
        <p className="max-w-md text-white/60">Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Seni doğru güzergâha yönlendirelim.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/"><Home className="size-4" aria-hidden /> Ana Sayfa</ButtonLink>
          <ButtonLink to="/sinav" variant="secondary"><BookOpenCheck className="size-4" aria-hidden /> e-Sınav Çöz</ButtonLink>
        </div>
      </div>
    </section>
  );
}
