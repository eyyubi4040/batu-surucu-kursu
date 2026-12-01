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

      {/* Üst Başlık + Sağ Üstte 3D Sürücü Belgesi & Evrak Vitrini */}
      <div className="relative flex flex-col justify-between gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-brand/35 bg-amber-brand/12 px-3 py-1 text-[11px] font-bold tracking-wider text-amber-brand uppercase">
            <FileCheck2 className="size-3.5" aria-hidden /> Kayıt Evrak Rehberi
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Sürücü Kursuna Kayıt İçin Gerekli Belgeler
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/65">
            Kursa gelmeden önce hazırladığınız evrakları aşağıdan işaretleyerek kontrol edebilirsiniz. e-Devlet
            belgeleriniz için ofisimizde de yardımcı oluyoruz.
          </p>
        </div>

        {/* Sağ Üst Görsel + Hazırlanan Sayacı */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end xl:flex-row xl:items-center">
          {/* 3D Eğimli Yeni Nesil T.C. Sürücü Belgesi + Evrak Dosyası Görseli */}
          <motion.div
            aria-hidden
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-32 w-60 shrink-0 select-none sm:h-34 sm:w-64"
          >
            {/* Arkadaki Onaylı Evrak Sayfası */}
            <div className="absolute top-0 right-1 h-28 w-44 rotate-6 rounded-2xl border border-white/15 bg-gradient-to-br from-white/12 to-white/[0.03] p-3 backdrop-blur-md shadow-xl">
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-14 rounded-full bg-white/30" />
                <span className="grid size-5 place-items-center rounded-full bg-signal-green/25 text-signal-green">
                  <Check className="size-3" />
                </span>
              </div>
              <div className="mt-2.5 flex flex-col gap-1.5">
                <div className="h-1.5 w-24 rounded-full bg-white/15" />
                <div className="h-1.5 w-20 rounded-full bg-white/12" />
                <div className="h-1.5 w-16 rounded-full bg-white/10" />
              </div>
            </div>

            {/* Öndeki Yeni Nesil T.C. Sürücü Belgesi Kartı */}
            <div className="absolute bottom-0 left-0 h-[116px] w-[204px] -rotate-3 overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-br from-[#f472b6]/30 via-[#1e293b]/95 to-[#38bdf8]/30 p-3 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.9),0_0_32px_-8px_rgba(245,158,11,0.3)] backdrop-blur-xl">
              {/* Holografik parlaklık */}
              <div className="pointer-events-none absolute -top-10 -right-8 size-28 rounded-full bg-gradient-to-br from-amber-brand/30 via-pink-400/20 to-sky-400/30 blur-xl" />
              {/* Üst Şerit: TR Rozeti + Başlık */}
              <div className="relative flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="grid h-5 w-7 place-items-center rounded bg-[#0e56b5] text-[9px] font-black tracking-wider text-white shadow-xs">
                    TR
                  </span>
                  <div className="leading-none">
                    <div className="text-[7px] font-bold tracking-widest text-white/60 uppercase">Türkiye Cumhuriyeti</div>
                    <div className="mt-0.5 text-[9.5px] font-extrabold tracking-wide text-white">SÜRÜCÜ BELGESİ</div>
                  </div>
                </div>
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-black text-amber-brand">B · A2</span>
              </div>

              {/* Orta Alan: Fotoğraf Silüeti + Çip + Bilgiler */}
              <div className="relative mt-2.5 flex items-center gap-2.5">
                {/* Biyometrik Fotoğraf Yuvası */}
                <div className="grid h-12 w-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/20 bg-gradient-to-b from-white/15 to-white/5">
                  <svg viewBox="0 0 36 44" className="size-8 text-white/60" fill="currentColor">
                    <circle cx="18" cy="14" r="7" />
                    <path d="M5 42 C5 31 11 25 18 25 C25 25 31 31 31 42 Z" />
                  </svg>
                </div>

                <div className="flex flex-1 flex-col gap-1.5">
                  {/* Altın Akıllı Çip + Bilgi Satırları */}
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-5.5 rounded-[3px] border border-amber-300/60 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 shadow-xs" />
                    <span className="text-[8px] font-bold tracking-wider text-white/50">BATU KURS</span>
                  </div>
                  <div className="h-1.5 w-24 rounded-full bg-white/35" />
                  <div className="h-1.5 w-16 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hazırlanan Sayacı */}
          <div
            className={cx(
              "flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2 transition-colors",
              checked.size === DOCS.length
                ? "border-signal-green/45 bg-signal-green/15"
                : "border-white/10 bg-white/[0.04]",
            )}
          >
            <span className="text-xs font-semibold text-white/65">
              {checked.size === DOCS.length ? "Tüm Evraklar Hazır" : "Hazırlanan:"}
            </span>
            <span className="text-sm font-extrabold text-signal-green tabular-nums">
              {checked.size} <span className="text-white/40">/ {DOCS.length}</span>
            </span>
          </div>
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
