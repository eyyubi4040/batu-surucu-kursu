import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  MessageCircle,
  Sparkles,
  Unlock,
  X,
  ArrowRight,
} from "lucide-react";
import { whatsappLink } from "../config/site";
import { useStudentAccess } from "../lib/student";
import { Button, spring } from "./ui";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  targetDenemeNo?: number;
  context?: "deneme" | "levha";
}

export function StudentUnlockModal({ isOpen, onClose, targetDenemeNo, context = "deneme" }: Props) {
  const { isUnlocked, studentInfo, unlock, lock } = useStudentAccess();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    (document.activeElement as HTMLElement | null)?.blur?.();
    setError(null);
    if (!code.trim()) {
      setError("Lütfen kursiyer kodunuzu veya kayıtlı telefon numaranızı giriniz.");
      return;
    }

    setLoading(true);
    const res = await unlock(code);
    setLoading(false);
    if (res.success) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setCode("");
        onClose();
      }, 1200);
    } else {
      setError(res.message ?? "Geçersiz kod.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
            aria-hidden
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="unlock-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={spring}
            className="surface relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-ink-900 p-6 sm:p-8 shadow-2xl"
          >
            {/* Kapat butonu */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white transition-colors"
              aria-label="Kapat"
            >
              <X className="size-5" />
            </button>

            {isUnlocked ? (
              <div className="flex flex-col items-center gap-4 text-center py-4">
                <div className="grid size-16 place-items-center rounded-2xl bg-signal-green/15 text-signal-green border border-signal-green/30">
                  <CheckCircle2 className="size-8" />
                </div>
                <div>
                  <h3 id="unlock-title" className="text-2xl font-bold text-white">
                    {studentInfo.name && studentInfo.name !== "Kayıtlı Kursiyer"
                      ? `Hoş geldiniz, ${studentInfo.name} 🎉`
                      : "Elit Kursiyer Erişimi Aktif 🎉"}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    Tüm deneme sınavları (2-20), 122 resmî KGM trafik levhası ve çıkmış soru havuzu kullanımınıza açıktır.
                  </p>
                </div>
                <div className="mt-2 flex flex-col sm:flex-row gap-3 w-full">
                  <Button type="button" onClick={onClose} className="flex-1">
                    {context === "levha" ? "Levhalara Devam Et" : "Sınavlara Devam Et"}
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => lock()} className="text-xs">
                    Çıkış Yap
                  </Button>
                </div>
              </div>
            ) : success ? (
              <div className="flex flex-col items-center gap-4 text-center py-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={spring}
                  className="grid size-16 place-items-center rounded-2xl bg-signal-green/20 text-signal-green border border-signal-green/40"
                >
                  <Unlock className="size-8" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white">Kilitler Açıldı!</h3>
                <p className="text-sm text-white/70">
                  Tüm denemeler başarıyla aktif edildi. Yönlendiriliyorsunuz...
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3.5">
                  <div className="grid size-12 place-items-center rounded-2xl bg-amber-brand/15 text-amber-brand border border-amber-brand/30">
                    <Lock className="size-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-brand uppercase tracking-wider">
                      {context === "levha"
                        ? "122 KGM Levhası · Kursiyer Özel"
                        : targetDenemeNo
                          ? `Deneme ${targetDenemeNo} · Kursiyer Özel`
                          : "Kursiyer Özel Alan"}
                    </span>
                    <h3 id="unlock-title" className="text-xl font-bold text-white sm:text-2xl">
                      {context === "levha" ? "Tüm Levhaların Kilidini Aç" : "Tüm Denemelerin Kilidini Aç"}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-white/65 leading-relaxed">
                  {context === "levha" ? (
                    <>
                      <b className="text-white">16 temel trafik levhası</b> tüm ziyaretçilerimize açık ücretsiz demomuzdur.{" "}
                      Kalan <b className="text-white">106 resmî KGM levhası</b>, sınırsız levha testi ve 20 deneme sınavı{" "}
                      <b className="text-white">Batu Sürücü Kursu kayıtlı kursiyerlerine</b> özel olarak sunulmaktadır.
                    </>
                  ) : (
                    <>
                      <b className="text-white">Deneme 1</b> tüm ziyaretçilerimize açık ücretsiz demomuzdur.{" "}
                      Diğer 19 resmî deneme sınavı, 122 trafik levhası ve MEB çıkmış soru arşivi{" "}
                      <b className="text-white">Batu Sürücü Kursu kayıtlı kursiyerlerine</b> özel olarak sunulmaktadır.
                    </>
                  )}
                </p>

                {/* Aktivasyon Formu */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <label htmlFor="student-code" className="text-xs font-semibold text-white/75">
                    Kursiyer Aktivasyon Kodu veya Kayıtlı Telefon Numaranız
                  </label>
                  <div className="relative">
                    <input
                      id="student-code"
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Aktivasyon kodu"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-amber-brand focus:outline-none focus:ring-1 focus:ring-amber-brand"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-brand-300 rounded-xl bg-brand-500/15 border border-brand-500/25 p-2.5">
                      {error}
                    </p>
                  )}

                  <Button type="submit" disabled={loading} className="w-full justify-center">
                    {loading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Doğrulanıyor...
                      </>
                    ) : (
                      <>
                        <KeyRound className="size-4" /> Kodu Doğrula ve Kilidi Aç
                      </>
                    )}
                  </Button>
                </form>

                {/* Henüz kayıtlı değilseniz */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col gap-3 text-xs">
                  <div className="flex items-center gap-2 font-bold text-white">
                    <Sparkles className="size-4 text-amber-brand" />
                    <span>Şifrenizi bilmiyor musunuz veya henüz kayıt olmadınız mı?</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={whatsappLink(
                        `Merhaba, Batu Sürücü Kursu e-sınav sistemindeki denemelerin kilidini açmak için şifre almak istiyorum.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-signal-green/30 bg-signal-green/10 py-2.5 px-3 font-semibold text-signal-green hover:bg-signal-green/20 transition-colors"
                    >
                      <MessageCircle className="size-3.5" /> WhatsApp'tan İste
                    </a>
                    <Link
                      to="/on-kayit"
                      onClick={onClose}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-brand-500/30 bg-brand-500/10 py-2.5 px-3 font-semibold text-brand-300 hover:bg-brand-500/20 transition-colors"
                    >
                      <span>Ön Kayıt Ol</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
