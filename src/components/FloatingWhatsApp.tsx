import { motion } from "motion/react";
import { SITE, whatsappLink } from "../config/site";
import { spring } from "./ui";

export function WhatsAppIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.12 19.76 7.85 19L7.55 18.82L4.43 19.64L5.26 16.59L5.06 16.27C4.23 14.95 3.79 13.45 3.79 11.91C3.79 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15ZM16.57 14.37C16.32 14.24 15.1 13.64 14.87 13.56C14.64 13.48 14.48 13.44 14.31 13.69C14.15 13.94 13.67 14.5 13.52 14.67C13.38 14.83 13.23 14.85 12.98 14.73C12.73 14.6 11.93 14.34 10.98 13.49C10.24 12.83 9.74 12.01 9.6 11.76C9.45 11.51 9.58 11.38 9.71 11.25C9.82 11.14 9.96 10.96 10.08 10.82C10.21 10.68 10.25 10.58 10.33 10.41C10.41 10.25 10.37 10.1 10.31 9.98C10.25 9.85 9.76 8.65 9.55 8.16C9.35 7.67 9.15 7.74 9 7.73C8.86 7.72 8.7 7.72 8.53 7.72C8.36 7.72 8.1 7.78 7.87 8.03C7.65 8.28 7.02 8.86 7.02 10.05C7.02 11.23 7.88 12.38 8 12.54C8.12 12.7 9.7 15.13 12.12 16.17C12.7 16.41 13.14 16.56 13.5 16.67C14.07 16.85 14.59 16.83 15 16.77C15.46 16.7 16.42 16.19 16.62 15.62C16.82 15.04 16.82 14.55 16.76 14.45C16.7 14.35 16.55 14.29 16.3 14.17L16.57 14.37Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const defaultText = `Merhaba ${SITE.name}, ehliyet kursu ve ön kayıt hakkında bilgi almak istiyorum.`;

  return (
    <aside aria-label="Hızlı WhatsApp İletişim" className="fixed right-4 bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] z-40 lg:right-7 lg:bottom-7">
      <motion.a
        href={whatsappLink(defaultText)}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={spring}
        className="group relative flex items-center gap-3 rounded-full bg-gradient-to-tr from-[#1ea952] to-[#25D366] p-3.5 text-white shadow-[0_12px_32px_-4px_rgba(37,211,102,0.6)] ring-2 ring-white/20 transition-shadow hover:shadow-[0_16px_40px_-2px_rgba(37,211,102,0.8)] focus:outline-none focus:ring-4 focus:ring-signal-green/50"
        aria-label="WhatsApp üzerinden mesaj gönderin"
      >
        {/* Radar ping animasyonu (yalnızca masaüstünde; mobilde sabit katman yeniden çizimini önler) */}
        <span
          className="pointer-events-none absolute inset-0 -z-10 hidden rounded-full bg-[#25D366] opacity-30 animate-ping lg:block"
          aria-hidden="true"
        />

        {/* WhatsApp İkonu */}
        <WhatsAppIcon className="size-7 shrink-0 text-white drop-shadow-sm" />

        {/* Masaüstünde zarif etiket / tooltip */}
        <div className="hidden items-center gap-2 pr-2.5 font-bold text-xs tracking-tight lg:flex">
          <span className="size-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
          <span>WhatsApp Destek</span>
        </div>
      </motion.a>
    </aside>
  );
}
