import { lazy, Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpenCheck,
  Car,
  Home,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Smartphone,
  X,
  Clock,
  CircleUserRound,
  Crown,
  TrafficCone,
} from "lucide-react";
import { LOGO, SITE, whatsappLink } from "../config/site";
import { prefetchRoute } from "../lib/routePrefetch";
import { useStudentAccess } from "../lib/student";
import { ButtonLink, cx, spring } from "./ui";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { StoreBadges } from "./StoreBadges";

const StudentUnlockModal = lazy(() =>
  import("./StudentUnlockModal").then((m) => ({ default: m.StudentUnlockModal })),
);

const NAV = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/kurumsal", label: "Kurumsal" },
  { to: "/ehliyet-siniflari", label: "Ehliyet Sınıfları" },
  { to: "/sinav", label: "e-Sınav Çöz" },
  { to: "/trafik-levhalari", label: "Trafik Levhaları" },
  { to: "/iletisim", label: "İletişim" },
];

export function Logo({ className = "h-11", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={LOGO.sm}
      srcSet={`${LOGO.sm} 280w, ${LOGO.md} 560w`}
      sizes="140px"
      alt="Batu Sürücü Kursu"
      width={280}
      height={146}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={cx("w-auto object-contain", className)}
      decoding="async"
    />
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { pathname } = useLocation();
  const { isUnlocked } = useStudentAccess();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4 pt-[calc(env(safe-area-inset-top,0px)+1rem)] sm:pt-4">
      <div
        className={cx(
          "mx-auto flex h-14 sm:h-[72px] max-w-7xl items-center justify-between rounded-2xl border px-3 transition-colors duration-200 sm:px-4",
          scrolled || open
            ? "border-white/12 bg-ink-950/96 shadow-[0_16px_40px_-16px_rgba(0,0,0,.85)] lg:bg-ink-900/85 lg:backdrop-blur-xl"
            : "border-white/10 bg-ink-950/90 shadow-lg lg:bg-ink-950/55 lg:backdrop-blur-md",
        )}
      >
        <Link
          to="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center cursor-pointer transition-opacity hover:opacity-90"
          aria-label="Batu Sürücü Kursu ana sayfa"
        >
          <Logo className="h-9 sm:h-12" eager />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              onMouseEnter={() => prefetchRoute(n.to)}
              onPointerDown={() => prefetchRoute(n.to)}
              onClick={(e) => {
                if (n.to === "/" && pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={({ isActive }) =>
                cx(
                  "relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
                  isActive ? "text-white" : "text-white/60 hover:text-white",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 rounded-xl bg-white/[0.07]" />
                  )}
                  <span className="relative">{n.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-white/80 hover:text-white xl:flex"
          >
            <Phone className="size-4 text-brand-400" aria-hidden /> {SITE.phone}
          </a>
          {isUnlocked ? (
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-brand/40 bg-gradient-to-r from-amber-brand/20 via-amber-brand/15 to-amber-brand/10 px-3 py-1.5 text-xs font-extrabold text-amber-brand shadow-[0_0_20px_-6px_rgba(245,158,11,0.5)] transition-all hover:border-amber-brand/70 hover:bg-amber-brand/25 sm:px-4 sm:py-2 sm:text-sm cursor-pointer"
            >
              <Crown className="size-3.5 sm:size-4 shrink-0" aria-hidden />
              <span>Elit Kursiyer</span>
            </button>
          ) : (
            <ButtonLink to="/on-kayit" size="sm" className="px-3.5 py-1.5 text-xs font-bold sm:px-5 sm:py-2.5 sm:text-sm">
              Ön Kayıt Ol
            </ButtonLink>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 sm:size-11 lg:hidden cursor-pointer"
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          >
            {open ? <X className="size-4 sm:size-5" /> : <Menu className="size-4 sm:size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobil-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/12 bg-ink-950/98 p-3 shadow-2xl lg:hidden"
            aria-label="Mobil menü"
          >
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.to === "/"}
                    onPointerDown={() => prefetchRoute(n.to)}
                    onClick={(e) => {
                      setOpen(false);
                      if (n.to === "/" && pathname === "/") {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={({ isActive }) =>
                      cx(
                        "flex h-12 items-center rounded-xl px-4 font-semibold cursor-pointer",
                        isActive ? "bg-white/[0.07] text-white" : "text-white/70",
                      )
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {isUnlocked ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setAccountOpen(true);
                  }}
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-amber-brand/40 bg-amber-brand/15 px-4 text-sm font-extrabold text-amber-brand transition-colors hover:bg-amber-brand/25 cursor-pointer"
                >
                  <Crown className="size-4 shrink-0" aria-hidden />
                  <span>Elit Kursiyer</span>
                </button>
              ) : (
                <ButtonLink to="/on-kayit">Ön Kayıt Ol</ButtonLink>
              )}
              <ButtonLink to={SITE.phoneHref} variant="secondary">
                <Phone className="size-4" aria-hidden /> Ara
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {accountOpen && (
        <Suspense fallback={null}>
          <StudentUnlockModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}

const TABS = [
  { to: "/", label: "Ana Sayfa", icon: Home, end: true },
  { to: "/trafik-levhalari", label: "Levhalar", icon: TrafficCone },
  { to: "/sinav", label: "e-Sınav", icon: BookOpenCheck, primary: true },
  { to: "/ehliyet-siniflari", label: "Sınıflar", icon: Car },
  { to: "/on-kayit", label: "Kayıt", icon: CircleUserRound },
];

function MobileTabBar() {
  const { pathname } = useLocation();
  const { isUnlocked } = useStudentAccess();
  const tabs = isUnlocked
    ? [
        ...TABS.slice(0, 4),
        { to: "/iletisim", label: "İletişim", icon: MapPin },
      ]
    : TABS;
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-ink-950/98 shadow-[0_-8px_24px_rgba(0,0,0,0.75)] lg:hidden pb-[max(0.5rem,env(safe-area-inset-bottom,0.5rem))]"
      aria-label="Hızlı erişim"
    >
      <ul className="mx-auto grid h-14 max-w-md grid-cols-5 items-center">
        {tabs.map((t) => (
          <li key={t.to} className="flex">
            <NavLink
              to={t.to}
              end={t.end}
              onPointerDown={() => prefetchRoute(t.to)}
              onClick={(e) => {
                if (t.to === "/" && pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={({ isActive }) =>
                cx(
                  "flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer",
                  isActive ? "text-white" : "text-white/50",
                )
              }
            >
              {({ isActive }) =>
                t.primary ? (
                  <>
                    <span
                      className={cx(
                        "-mt-6 grid size-12 place-items-center rounded-2xl border-4 border-ink-900 bg-brand-500 shadow-[0_8px_20px_-6px_rgba(225,29,46,.8)]",
                        isActive && "bg-brand-400",
                      )}
                    >
                      <t.icon className="size-5 text-white" aria-hidden />
                    </span>
                    {t.label}
                  </>
                ) : (
                  <>
                    <t.icon className={cx("size-5", isActive && "text-brand-400")} aria-hidden />
                    {t.label}
                  </>
                )
              }
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  const { pathname } = useLocation();
  const { isUnlocked } = useStudentAccess();
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-ink-950 pb-28 lg:pb-6">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="self-start cursor-pointer transition-opacity hover:opacity-90"
            aria-label="Batu Sürücü Kursu ana sayfa"
          >
            <Logo className="h-16" />
          </Link>
          <p className="text-sm text-white/55">
            {SITE.city}'in güvenilir sürücü kursu. Uzman eğitmenler, modern araç filosu ve ücretsiz e-sınav hazırlık sistemiyle ehliyetine bir adım daha yakınsın.
          </p>
          <div className="flex gap-2">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
              aria-label="WhatsApp"
            >
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold tracking-wide text-white/40 uppercase">Kurs</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li><Link className="hover:text-white" to="/kurumsal">Hakkımızda</Link></li>
            <li><Link className="hover:text-white" to="/ehliyet-siniflari">Ehliyet Sınıfları</Link></li>
            {!isUnlocked && <li><Link className="hover:text-white" to="/on-kayit">Ön Kayıt</Link></li>}
            <li><Link className="hover:text-white" to="/iletisim">İletişim</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold tracking-wide text-white/40 uppercase">e-Sınav</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li><Link className="hover:text-white" to="/sinav">Deneme Sınavları</Link></li>
            <li><Link className="hover:text-white" to="/sinav/hizli">Hızlı Test</Link></li>
            <li><Link className="hover:text-white" to="/trafik-levhalari">Trafik Levhaları & Kartlar</Link></li>
            <li><Link className="hover:text-white" to="/sinav/yanlislarim">Yanlışlarım</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold tracking-wide text-white/40 uppercase">İletişim</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />{SITE.address}</li>
            <li><a className="flex gap-3 hover:text-white" href={SITE.phoneHref}><Phone className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />{SITE.phone}</a></li>
            <li><a className="flex gap-3 hover:text-white" href={`mailto:${SITE.email}`}><Mail className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />{SITE.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />{SITE.hours[0].day}: {SITE.hours[0].time}</li>
          </ul>
        </div>
      </div>

      {/* Mobil Uygulama & Mağaza Rozetleri Vitrini */}
      <div className="container-x pb-12">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-ink-900 via-ink-850 to-ink-900 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex flex-col gap-1.5 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-brand flex items-center justify-center md:justify-start gap-1.5">
              <Smartphone className="size-3.5" /> Batu Kurs Mobil Deneyimi
            </span>
            <h4 className="text-lg font-bold text-white">e-Sınav Hazırlığı Cebinizde</h4>
            <p className="text-xs text-white/60 max-w-md">
              iOS ve Android cihazlarınızda çevrimdışı deneme çözme, soru analizleri ve anlık sınav simülasyonu.
            </p>
          </div>
          <StoreBadges />
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/40 md:flex-row md:pr-56 lg:pr-64">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır. MEB onaylı özel motorlu taşıt sürücüleri kursu.
          </p>

          <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-white/70 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.06] shrink-0">
            <span className="font-medium text-white/60">Tasarım:</span>
            <a
              href="https://kirsehirwebdesign.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center transition-transform hover:scale-105"
              title="Kırşehir Web Design — Web Tasarım & Dijital Çözümler"
            >
              <img
                src={LOGO.agency}
                alt="Kırşehir Web Design"
                className="h-6 sm:h-7 w-auto object-contain brightness-125 drop-shadow"
                width={135}
                height={28}
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <>
      <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-ink-900">
        İçeriğe geç
      </a>
      <ScrollToTop />
      <Header />
      <main id="icerik">
        <Outlet />
      </main>
      <Footer />
      <MobileTabBar />
      <FloatingWhatsApp />
    </>
  );
}
