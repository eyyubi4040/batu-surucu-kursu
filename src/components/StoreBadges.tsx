import { useState, useRef, useEffect } from "react";
import { Share, SquarePlus, X, Smartphone, CheckCircle2 } from "lucide-react";
import { cx } from "./ui";

export function AppleLogo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.68C20.07 16.76 19.68 18.14 18.71 19.5ZM15.97 4.71C16.55 4.01 16.94 3.03 16.83 2.05C15.99 2.08 14.97 2.61 14.37 3.31C13.84 3.92 13.38 4.92 13.51 5.88C14.45 5.95 15.4 5.4 15.97 4.71Z" />
    </svg>
  );
}

export function GooglePlayLogo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M3.609 1.814L13.792 12 3.61 22.186A2.213 2.213 0 0 1 3 20.612V3.388c0-.6.224-1.154.609-1.574z" fill="#00D2FF" />
      <path d="M17.202 8.59L13.792 12l3.41 3.41 3.84-2.217a1.412 1.412 0 0 0 0-2.384l-3.84-2.219z" fill="#FFCE00" />
      <path d="M3.609 1.814L13.792 12l3.41-3.41L7.25 2.058c-.99-.571-2.277-.45-3.641-.244z" fill="#00F076" />
      <path d="M13.792 12L3.609 22.186c1.364.206 2.651.327 3.641-.244l9.952-6.532-3.41-3.41z" fill="#FF3A44" />
    </svg>
  );
}

interface BIPEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredPrompt: BIPEvent | null = null;
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e as BIPEvent;
  });
}

export function StoreBadges({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState<"ios" | "android">("ios");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const isIOSDevice = typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIOSDevice) setActiveTab("ios");
    else setActiveTab("android");
  }, []);

  async function handleAppleClick() {
    setActiveTab("ios");
    dialogRef.current?.showModal();
  }

  async function handleAndroidClick() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      deferredPrompt = null;
      return;
    }
    setActiveTab("android");
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className={cx("flex flex-wrap items-center gap-3", className)}>
        {/* App Store Badge */}
        <button
          type="button"
          onClick={handleAppleClick}
          className="group relative flex items-center gap-3 rounded-2xl border border-white/15 bg-ink-950/90 px-4 py-2.5 text-left text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-[1.03] hover:border-white/35 hover:bg-black active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
          aria-label="App Store'dan İndir — iPhone & iPad için Batu Kurs Uygulaması"
        >
          <AppleLogo className="size-7 shrink-0 text-white transition-transform group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold leading-none text-white/60 tracking-wider">
              Download on the
            </span>
            <span className="text-sm font-extrabold leading-tight tracking-tight text-white">
              App Store
            </span>
          </div>
        </button>

        {/* Google Play Badge */}
        <button
          type="button"
          onClick={handleAndroidClick}
          className="group relative flex items-center gap-3 rounded-2xl border border-white/15 bg-ink-950/90 px-4 py-2.5 text-left text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-[1.03] hover:border-white/35 hover:bg-black active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
          aria-label="Google Play'den Alın — Android için Batu Kurs Uygulaması"
        >
          <GooglePlayLogo className="size-7 shrink-0 transition-transform group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold leading-none text-white/60 tracking-wider">
              GET IT ON
            </span>
            <span className="text-sm font-extrabold leading-tight tracking-tight text-white">
              Google Play
            </span>
          </div>
        </button>
      </div>

      {/* Kurulum Rehberi Modalı */}
      <dialog
        ref={dialogRef}
        className="m-auto w-[min(94vw,460px)] rounded-3xl border border-white/15 bg-ink-900 p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-md"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-labelledby="store-install-title"
      >
        <div className="flex flex-col p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-xl bg-amber-brand/15 text-amber-brand">
                <Smartphone className="size-5" />
              </span>
              <div>
                <h3 id="store-install-title" className="text-lg font-bold text-white">
                  Batu Kurs Uygulamasını Yükle
                </h3>
                <p className="text-xs text-white/60">
                  Mağazaya gerek olmadan tek dokunuşla ana ekrana ekle
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="grid size-9 place-items-center rounded-xl bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Sekmeler (iOS & Android) */}
          <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab("ios")}
              className={cx(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 transition-all cursor-pointer",
                activeTab === "ios"
                  ? "bg-white text-ink-950 shadow"
                  : "text-white/60 hover:text-white",
              )}
            >
              <AppleLogo className="size-4 shrink-0" /> iPhone / iPad
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("android")}
              className={cx(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 transition-all cursor-pointer",
                activeTab === "android"
                  ? "bg-white text-ink-950 shadow"
                  : "text-white/60 hover:text-white",
              )}
            >
              <GooglePlayLogo className="size-4 shrink-0" /> Android / Chrome
            </button>
          </div>

          {/* Adımlar */}
          <div className="mt-5 flex flex-col gap-3 text-xs leading-relaxed text-white/80">
            {activeTab === "ios" ? (
              <ol className="flex flex-col gap-2.5">
                <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-amber-brand/20 font-bold text-amber-brand text-xs">
                    1
                  </span>
                  <div className="flex-1 leading-normal">
                    <b className="text-white">Chrome kullanıyorsanız:</b> Adres çubuğundaki <b className="text-white">Paylaş</b> (<Share className="inline size-3.5 text-amber-brand" />) veya sağ alttaki <b className="text-white">üç noktaya (•••)</b> dokunun.<br />
                    <b className="text-white">Safari kullanıyorsanız:</b> Alt ortadaki <b className="text-white">Paylaş</b> (<Share className="inline size-3.5 text-amber-brand" />) simgesine dokunun.
                  </div>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-amber-brand/20 font-bold text-amber-brand text-xs">
                    2
                  </span>
                  <div className="flex-1">
                    Açılan menüde aşağı kaydırıp <b className="text-white">"Ana Ekrana Ekle"</b> (<SquarePlus className="inline size-3.5 text-amber-brand" />) seçeneğine dokunun.
                  </div>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-amber-brand/20 font-bold text-amber-brand text-xs">
                    3
                  </span>
                  <div className="flex-1">
                    Sağ üst köşedeki <b className="text-white">"Ekle"</b> butonuna dokunun. Batu Kurs uygulamanız ana ekranda hazır!
                  </div>
                </li>
              </ol>
            ) : (
              <ol className="flex flex-col gap-2.5">
                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-signal-green/20 font-bold text-signal-green text-xs">
                    1
                  </span>
                  <div className="flex-1">
                    Tarayıcınızın sağ üst köşesindeki <b className="text-white">üç nokta (⋮)</b> simgesine dokunun.
                  </div>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-signal-green/20 font-bold text-signal-green text-xs">
                    2
                  </span>
                  <div className="flex-1">
                    <b className="text-white">"Uygulamayı Yükle"</b> veya <b className="text-white">"Ana Ekrana Ekle"</b> seçeneğine dokunun.
                  </div>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-signal-green/20 font-bold text-signal-green text-xs">
                    3
                  </span>
                  <div className="flex-1">
                    Onaylayın; Batu Kurs telefonunuza tam ekran uygulama olarak yüklenecektir!
                  </div>
                </li>
              </ol>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-white/50">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-signal-green" /> Çevrimdışı test desteği
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-signal-green" /> Sıfır depolama yükü
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
