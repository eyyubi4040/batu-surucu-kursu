import { useEffect, useRef, useState } from "react";
import { Download, Share, SquarePlus, X } from "lucide-react";
import { Button, cx } from "./ui";

/**
 * Uygulamayı yükle düğmesi — aşamalı geliştirme:
 * 1) navigator.install() (Web Install API)  2) beforeinstallprompt (Chromium)
 * 3) iOS Safari için "Ana Ekrana Ekle" yönergesi. Desteklenmiyorsa gizli kalır.
 */

interface BIPEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferred: BIPEvent | null = null;
const subs = new Set<() => void>();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as BIPEvent;
    subs.forEach((s) => s());
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    subs.forEach((s) => s());
  });
}

const isStandalone = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true);

const isIOS = () => typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);

const supportsWebInstall = () =>
  typeof Navigator !== "undefined" && typeof (Navigator.prototype as unknown as { install?: unknown }).install === "function";

export function InstallAppButton({ compact = false, className }: { compact?: boolean; className?: string }) {
  const [, force] = useState(0);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const s = () => force((n) => n + 1);
    subs.add(s);
    return () => {
      subs.delete(s);
    };
  }, []);

  if (isStandalone()) return null;
  const available = supportsWebInstall() || !!deferred || isIOS();
  if (!available) return null;

  async function onClick() {
    if (busy) return;
    if (supportsWebInstall()) {
      setBusy(true);
      try {
        // Kullanıcı etkileşimi sırasında doğrudan çağrılmalı
        await (navigator as unknown as { install: () => Promise<void> }).install();
        setStatus("Uygulama yüklendi.");
      } catch (err) {
        setStatus((err as Error).name === "AbortError" ? "Yükleme iptal edildi." : "Yükleme başlatılamadı.");
      } finally {
        setBusy(false);
      }
      return;
    }
    if (deferred) {
      await deferred.prompt();
      const { outcome } = await deferred.userChoice;
      setStatus(outcome === "accepted" ? "Uygulama yüklendi." : "Yükleme iptal edildi.");
      deferred = null;
      force((n) => n + 1);
      return;
    }
    dialogRef.current?.showModal();
  }

  return (
    <>
      <Button
        type="button"
        variant={compact ? "secondary" : "amber"}
        size={compact ? "md" : "lg"}
        onClick={onClick}
        aria-disabled={busy || undefined}
        className={className}
      >
        <Download className="size-4" aria-hidden />
        {compact ? "Uygulamayı Yükle" : "Mobil Uygulamayı Yükle"}
      </Button>
      <p role="status" className="sr-only">
        {status}
      </p>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(92vw,420px)] rounded-3xl border border-white/10 bg-ink-850 p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-labelledby="ios-install-title"
      >
        <div className="flex flex-col gap-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="ios-install-title" className="text-xl font-bold">
              iPhone'a Uygulama Olarak Ekle
            </h2>
            <button type="button" onClick={() => dialogRef.current?.close()} className="grid size-10 place-items-center rounded-xl bg-white/5" aria-label="Kapat">
              <X className="size-5" />
            </button>
          </div>
          <ol className="flex flex-col gap-3 text-sm text-white/75">
            <li className={cx("flex items-center gap-3 rounded-2xl bg-white/5 p-4")}>
              <Share className="size-5 shrink-0 text-brand-400" aria-hidden /> Safari'de alttaki <b className="text-white">Paylaş</b> simgesine dokunun.
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
              <SquarePlus className="size-5 shrink-0 text-brand-400" aria-hidden /> <b className="text-white">Ana Ekrana Ekle</b> seçeneğini seçin.
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
              <Download className="size-5 shrink-0 text-brand-400" aria-hidden /> <b className="text-white">Ekle</b>'ye dokunun — Batu Kurs ana ekranınızda!
            </li>
          </ol>
        </div>
      </dialog>
    </>
  );
}
