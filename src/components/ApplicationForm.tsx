import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Loader2, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { LICENSES } from "../data/licenses";
import { SITE, whatsappLink } from "../config/site";
import { Button, ButtonLink, cx, softSpring } from "./ui";

type Kind = "on-kayit" | "iletisim";

/** Etkileşimden sonra aria-invalid'i görsel :user-invalid durumuyla senkronlar */
function syncInvalid(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  const el = e.currentTarget;
  el.setAttribute("aria-invalid", String(!el.checkValidity()));
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-white/85">
        {label}
      </label>
      {children}
      <p id={`${id}-hata`} className="hidden text-xs font-medium text-brand-300 group-has-[:user-invalid]:block">
        {error}
      </p>
      {hint && <p className="text-xs text-white/40 group-has-[:user-invalid]:hidden">{hint}</p>}
    </div>
  );
}

export function ApplicationForm({ kind = "on-kayit" }: { kind?: Kind }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [name, setName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    form.querySelectorAll<HTMLInputElement>("input,select,textarea").forEach((el) => {
      el.setAttribute("aria-invalid", String(!el.checkValidity()));
    });
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    setName(String(data.adSoyad ?? "").split(" ")[0]);
    setStatus("loading");
    try {
      const res = await fetch("/api/basvuru", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, tur: kind, kaynak: location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={softSpring} className="flex flex-col items-center gap-4 py-10 text-center" role="status">
        <span className="grid size-16 place-items-center rounded-full bg-signal-green/15 ring-1 ring-signal-green/40">
          <CheckCircle2 className="size-8 text-signal-green" aria-hidden />
        </span>
        <h3 className="text-2xl font-extrabold">Teşekkürler{name ? `, ${name}` : ""}!</h3>
        <p className="max-w-sm text-white/65">
          {kind === "on-kayit" ? "Ön kaydın bize ulaştı. Eğitim danışmanımız 1 iş günü içinde seni arayacak." : "Mesajın bize ulaştı. En kısa sürede dönüş yapacağız."}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <ButtonLink to="/sinav" variant="amber">Beklerken e-Sınav Çöz</ButtonLink>
          <Button type="button" variant="secondary" onClick={() => setStatus("idle")}>Yeni form</Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-describedby="form-kvkk">
      {/* Bot tuzağı */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>Web sitesi<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${kind}-ad`} label="Ad Soyad" error="Lütfen adınızı ve soyadınızı yazın.">
          <input
            id={`${kind}-ad`}
            name="adSoyad"
            className="field"
            required
            minLength={3}
            maxLength={80}
            autoComplete="name"
            placeholder="Adınız Soyadınız"
            onBlur={syncInvalid}
            aria-describedby={`${kind}-ad-hata`}
          />
        </Field>
        <Field id={`${kind}-tel`} label="Telefon" error="Geçerli bir cep telefonu girin (05XX XXX XX XX)." hint="Sizi bu numaradan arayacağız.">
          <input
            id={`${kind}-tel`}
            name="telefon"
            type="tel"
            inputMode="tel"
            className="field"
            required
            pattern="^(\+?90|0)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$"
            autoComplete="tel"
            placeholder="05XX XXX XX XX"
            onBlur={syncInvalid}
            aria-describedby={`${kind}-tel-hata`}
          />
        </Field>
      </div>

      {kind === "on-kayit" ? (
        <>
          <Field id="ok-sinif" label="Ehliyet sınıfı" error="Lütfen bir ehliyet sınıfı seçin.">
            <select id="ok-sinif" name="sinif" className="field appearance-none" required defaultValue="" onBlur={syncInvalid} aria-describedby="ok-sinif-hata">
              <option value="" disabled>Seçiniz</option>
              {LICENSES.map((l) => (
                <option key={l.title} value={`${l.code} — ${l.title}`}>{l.code} — {l.title}</option>
              ))}
              <option value="Emin değilim">Emin değilim, bilgi almak istiyorum</option>
            </select>
          </Field>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-semibold text-white/85">Size uygun ders zamanı</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {["Sabah", "Öğleden sonra", "Akşam", "Hafta sonu"].map((t, i) => (
                <label
                  key={t}
                  className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sm font-medium transition-colors has-[:checked]:border-amber-brand/70 has-[:checked]:bg-amber-brand/10 has-[:checked]:text-white hover:border-white/25"
                >
                  <input type="radio" name="zaman" value={t} defaultChecked={i === 0} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      ) : null}

      <Field id={`${kind}-not`} label={kind === "on-kayit" ? "Not (isteğe bağlı)" : "Mesajınız"} error="Lütfen mesajınızı yazın (en az 10 karakter).">
        <textarea
          id={`${kind}-not`}
          name="mesaj"
          rows={4}
          maxLength={1000}
          required={kind === "iletisim"}
          minLength={kind === "iletisim" ? 10 : undefined}
          className="field h-auto min-h-28 py-3"
          placeholder={kind === "on-kayit" ? "Sormak istediğiniz bir şey var mı?" : "Size nasıl yardımcı olabiliriz?"}
          onBlur={syncInvalid}
        />
      </Field>

      <label className="group flex cursor-pointer items-start gap-3 text-sm text-white/60">
        <input type="checkbox" name="kvkk" value="onaylandi" required className="mt-0.5 size-5 shrink-0 accent-[#e11d2e]" onBlur={syncInvalid} />
        <span id="form-kvkk">
          Kişisel verilerimin, başvurumun değerlendirilmesi amacıyla {SITE.name} tarafından KVKK kapsamında işlenmesini kabul ediyorum.
        </span>
      </label>

      {status === "error" && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-4 text-sm sm:flex-row sm:items-center">
          <p className="flex-1">Form şu anda gönderilemedi. WhatsApp üzerinden hemen yazabilirsiniz.</p>
          <ButtonLink to={whatsappLink()} variant="secondary"><MessageCircle className="size-4" aria-hidden /> WhatsApp</ButtonLink>
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === "loading"} className={cx("w-full")}>
        {status === "loading" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
        {status === "loading" ? "Gönderiliyor…" : kind === "on-kayit" ? "Ücretsiz Ön Kayıt Oluştur" : "Mesajı Gönder"}
      </Button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-white/40">
        <ShieldCheck className="size-3.5" aria-hidden /> Bilgileriniz üçüncü kişilerle paylaşılmaz.
      </p>
    </form>
  );
}
