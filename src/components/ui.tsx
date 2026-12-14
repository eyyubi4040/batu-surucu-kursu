import { motion, type HTMLMotionProps } from "motion/react";
import { Link } from "react-router";
import { useEffect, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { HeroFloatingVisuals, HeroMobileVisualStrip, type HeroVisualTheme } from "./PageHeroVisuals";

export const spring = { type: "spring" as const, stiffness: 360, damping: 28 } as const;
export const softSpring = { type: "spring" as const, stiffness: 260, damping: 28 } as const;

const MotionLink = motion.create(Link);

type Variant = "primary" | "secondary" | "ghost" | "amber";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex select-none items-center justify-center gap-2 rounded-xl font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50";
const variants: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white shadow-[0_8px_24px_-8px_rgba(225,29,46,.7),inset_0_1px_0_rgba(255,255,255,.25)] hover:bg-brand-400",
  secondary: "border border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-white/30 hover:bg-white/10",
  ghost: "text-white/80 hover:bg-white/5 hover:text-white",
  amber:
    "bg-amber-brand text-ink-950 shadow-[0_8px_24px_-8px_rgba(255,180,0,.6),inset_0_1px_0_rgba(255,255,255,.4)] hover:brightness-110",
};
const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base sm:h-14 sm:px-8",
};

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: { variant?: Variant; size?: Size } & HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
      className={cx(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export function ButtonLink({
  to,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
}: {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls = cx(base, variants[variant], sizes[size], className);
  if (external || /^(https?:|tel:|mailto:)/.test(to)) {
    return (
      <motion.a
        href={to}
        target={to.startsWith("http") ? "_blank" : undefined}
        rel={to.startsWith("http") ? "noopener noreferrer" : undefined}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={spring}
        className={cls}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <MotionLink to={to} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={spring} className={cls}>
      {children}
    </MotionLink>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const C = motion[as];
  return (
    <C
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ ...softSpring, delay }}
      className={className}
    >
      {children}
    </C>
  );
}

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
export const staggerChild = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: softSpring },
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cx("mb-12 flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start")}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="max-w-2xl text-base text-white/60 sm:text-lg">{description}</p>}
    </Reveal>
  );
}

export function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
      <Loader2 className="size-8 animate-spin text-brand-400" aria-hidden />
      <span className="sr-only">Yükleniyor…</span>
    </div>
  );
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title.includes("Batu") ? title : `${title} | Batu Sürücü Kursu`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}

export function PageHero({
  eyebrow,
  title,
  description,
  theme,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  theme?: HeroVisualTheme;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-glow-red pointer-events-none absolute -top-36 left-1/2 size-[680px] -translate-x-1/2 rounded-full" aria-hidden />
      <div className="container-x relative">
        {theme && <HeroFloatingVisuals theme={theme} />}
        <div className={cx("relative z-10 mx-auto flex flex-col items-center gap-6 text-center", theme ? "max-w-2xl" : "max-w-4xl")}>
          {theme && <HeroMobileVisualStrip theme={theme} />}
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={softSpring} className="eyebrow">
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...softSpring, delay: 0.05 }}
            className="max-w-4xl text-4xl font-extrabold sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: 0.1 }}
              className="max-w-2xl text-base text-white/60 sm:text-lg"
            >
              {description}
            </motion.p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
