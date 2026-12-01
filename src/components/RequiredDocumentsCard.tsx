import { useState } from "react";
import { motion } from "motion/react";
import {
  Camera,
  Check,
  CreditCard,
  Droplets,
  FileCheck2,
  GraduationCap,
  Info,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { whatsappLink } from "../config/site";
import { Reveal, cx, spring } from "./ui";

const DOCS = [
  {
    id: "kimlik",
    icon: CreditCard,
    title: "T.C. Kimlik Kartı",
    detail: "Kimlik kartınızın aslı veya önlü arkalı fotokopisi.",
    tag: "Zorunlu",
  },
  {
    id: "fotograf",
    icon: Camera,
    title: "2 Adet Biyometrik Fotoğraf",
    detail: "Son 6 ay içinde çekilmiş, biyometrik standartlara uygun fotoğraf.",
    tag: "Zorunlu",
  },
  {
    id: "saglik",
    icon: Stethoscope,
    title: "Sürücü Olur Sağlık Raporu",
    detail: "Aile hekiminden ücretsiz veya yetkili sağlık kuruluşundan alınır.",
    tag: "Aile Hekimi",
  },
  {
    id: "ogrenim",
    icon: GraduationCap,
    title: "Öğrenim Belgesi (Diploma)",
    detail: "En az ilkokul diploması, mezuniyet belgesi veya güncel öğrenci belgesi.",
    tag: "e-Devlet",
  },
  {
    id: "sicil",
    icon: ShieldCheck,
    title: "Adli Sicil (Sabıka) Kaydı",
    detail: "Resmî kuruma verilmek üzere e-Devlet üzerinden anında barkodlu alınır.",
    tag: "e-Devlet",
  },
  {
    id: "kan",
    icon: Droplets,
    title: "Kan Grubu Bilgisi",
    detail: "Kan grubu kartı veya beyanı (sağlık raporunda yazılıysa ayrıca gerekmez).",
    tag: "Zorunlu",
  },
] as const;

export function RequiredDocumentsCard({ className = "" }: { className?: string }) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <Reveal
      className={cx(
        "surface relative overflow-hidden rounded-3xl border border-white/12 p-6 sm:p-8 lg:p-10",
        className,
      )}
    >
      {/* Yumuşak radyal ışık haznesi */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-amber-brand/12 blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-brand-500/10 blur-[90px]"
        aria-hidden
      />

      {/* Üst Başlık */}
      <div className="relative flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-brand/35 bg-amber-brand/12 px-3 py-1 text-[11px] font-bold tracking-wider text-amber-brand uppercase">
            <FileCheck2 className="size-3.5" aria-hidden /> Kayıt Evrak Rehberi
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Sürücü Kursuna Kayıt İçin Gerekli Belgeler
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-white/65">
            Kursa gelmeden önce hazırladığınız evrakları aşağıdan işaretleyerek kontrol edebilirsiniz. e-Devlet
            belgeleriniz için ofisimizde de yardımcı oluyoruz.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2 sm:self-end">
          <span className="text-xs font-semibold text-white/60">Hazırlanan:</span>
          <span className="text-sm font-extrabold text-signal-green tabular-nums">
            {checked.size} <span className="text-white/40">/ {DOCS.length}</span>
          </span>
        </div>
      </div>

      {/* 6 Belge Kartı Grid */}
      <div className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DOCS.map((doc) => {
          const done = checked.has(doc.id);
          return (
            <motion.button
              key={doc.id}
              type="button"
              onClick={() => toggle(doc.id)}
              whileTap={{ scale: 0.98 }}
              transition={spring}
              className={cx(
                "group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors cursor-pointer",
                done
                  ? "border-signal-green/45 bg-signal-green/10"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]",
              )}
            >
              <span
                className={cx(
                  "grid size-11 shrink-0 place-items-center rounded-xl border transition-colors",
                  done
                    ? "border-signal-green/50 bg-signal-green text-white"
                    : "border-white/10 bg-white/[0.05] text-amber-brand",
                )}
              >
                {done ? <Check className="size-5" aria-hidden /> : <doc.icon className="size-5" aria-hidden />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className={cx("text-sm font-bold", done ? "text-signal-green line-through" : "text-white")}>
                    {doc.title}
                  </h3>
                  <span
                    className={cx(
                      "rounded-md px-1.5 py-0.5 text-[10px] font-bold",
                      doc.tag === "e-Devlet"
                        ? "bg-sky-500/15 text-sky-300"
                        : doc.tag === "Aile Hekimi"
                          ? "bg-signal-green/15 text-signal-green"
                          : "bg-white/8 text-white/60",
                    )}
                  >
                    {doc.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/60">{doc.detail}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Alt Bilgi Notu + WhatsApp Destek */}
      <div className="relative mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-white/65">
          <Info className="mt-0.5 size-4 shrink-0 text-amber-brand" aria-hidden />
          <p>
            <b className="text-white">Ek durumlar:</b> 18 yaş altı (A1 / M sınıfı) adaylar için{" "}
            <b className="text-white/90">veli muvafakatnamesi</b>, mevcut ehliyetine yeni sınıf ekletecek adaylar için{" "}
            <b className="text-white/90">mevcut sürücü belgesi fotokopisi</b> yeterlidir.
          </p>
        </div>
        <a
          href={whatsappLink("Merhaba, sürücü kursuna kayıt için gerekli belgeler hakkında bilgi almak istiyorum.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-signal-green/35 bg-signal-green/12 px-4 text-xs font-bold text-signal-green transition-colors hover:bg-signal-green/20"
        >
          <MessageCircle className="size-4" aria-hidden />
          <span>Evraklar Hakkında Sor</span>
        </a>
      </div>
    </Reveal>
  );
}
