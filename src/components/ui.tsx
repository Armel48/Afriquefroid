import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { company, images } from "../data/company";

/* ————— Apparition au scroll ————— */

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ————— Titre de ligne masquée (signature) ————— */

export function LineReveal({ lines, className }: { lines: string[]; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="block will-change-transform"
            initial={reduced ? { y: 0 } : { y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ————— En-tête de section ————— */

export function SectionHeading({
  kicker,
  title,
  text,
  dark = false,
  className = "",
}: {
  kicker: string;
  title: ReactNode;
  text?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={`label-tech flex items-center gap-3 ${dark ? "text-ice" : "text-tech"}`}>
        <span className={`h-px w-10 ${dark ? "bg-ice/60" : "bg-tech/60"}`} aria-hidden="true" />
        {kicker}
      </p>
      <h2
        className={`font-display mt-4 text-3xl leading-[1.08] font-bold tracking-tight md:text-[2.75rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {text && <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-white/65" : "text-steel"}`}>{text}</p>}
    </div>
  );
}

/* ————— Compteur animé ————— */

export function StatCounter({
  value,
  suffix = "",
  label,
  sub,
  big = false,
  delay = 0,
  dark = true,
}: {
  value: number;
  suffix?: string;
  label: string;
  sub?: string;
  big?: boolean;
  delay?: number;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, delay, reduced]);

  return (
    <div ref={ref} className="group">
      <div
        className={`font-display font-extrabold tracking-tight tabular-nums ${
          big ? "text-5xl md:text-7xl" : "text-4xl md:text-5xl"
        } ${dark ? "text-white" : "text-ink"}`}
      >
        {display}
        <span className="text-ice">{suffix}</span>
      </div>
      <div className={`mt-3 h-px w-10 bg-ice/70 transition-all duration-500 group-hover:w-16 ${dark ? "" : "bg-tech/70"}`} aria-hidden="true" />
      <p className={`label-tech mt-3 ${dark ? "text-white/85" : "text-ink"}`}>{label}</p>
      {sub && <p className={`mt-1 text-sm ${dark ? "text-white/45" : "text-steel"}`}>{sub}</p>}
    </div>
  );
}

/* ————— Boutons ————— */

export function ButtonLink({
  to,
  children,
  variant = "primary",
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-ice text-ink hover:bg-frost shadow-[0_8px_30px_-10px_rgba(25,181,216,0.7)]",
    outline:
      "border border-white/25 text-white hover:border-ice hover:text-ice",
    light:
      "border border-ink/20 text-ink hover:border-tech hover:text-tech",
  }[variant];

  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold tracking-wide transition-all duration-300 ${styles} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
    </Link>
  );
}

/* ————— En-tête de page interne ————— */

export function PageHero({
  label,
  title,
  intro,
  children,
  crumb,
}: {
  label: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
  crumb: string;
}) {
  return (
    <header className="noise relative overflow-hidden bg-ink pt-32 pb-16 text-white md:pt-44 md:pb-20">
      <div className="blueprint absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 -right-40 h-[34rem] w-[34rem] rounded-full bg-tech/15 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <nav aria-label="Fil d'Ariane" className="label-tech flex items-center gap-2 text-white/45">
          <Link to="/" className="transition-colors hover:text-ice">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span className="text-ice">{crumb}</span>
        </nav>
        <p className="label-tech mt-8 flex items-center gap-3 text-ice">
          <span className="h-px w-10 bg-ice/60" aria-hidden="true" />
          {label}
        </p>
        <h1 className="font-display mt-5 max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">{intro}</p>}
        {children}
      </div>
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-ice/50 to-transparent" aria-hidden="true" />
    </header>
  );
}

/* ————— CTA final ————— */

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-abyss text-white">
      <img
        src={images.hero}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.16]"
      />
      <div className="blueprint absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/70 via-transparent to-abyss/80" aria-hidden="true" />
      <div className="noise relative z-10 mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
          <Reveal>
            <p className="label-tech text-ice">Prochain projet</p>
            <h2 className="font-display mt-5 text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
              Un projet CVC ?<br />
              <span className="text-frost">Parlons-en.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
              Notre équipe vous accompagne dans l'étude et la mise en œuvre de solutions adaptées à vos
              contraintes techniques — à Abidjan et partout en Afrique de l'Ouest.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col gap-4 md:items-end">
            <ButtonLink to="/contact">Demander une étude</ButtonLink>
            <ButtonLink to="/contact" variant="outline">Nous contacter</ButtonLink>
          </Reveal>
        </div>
        <p className="label-tech mt-16 border-t border-white/10 pt-6 text-white/35">
          {company.name} — {company.headquarters} · {company.coordinates}
        </p>
      </div>
    </section>
  );
}

/* ————— Marquee ————— */

export function Marquee({ children, slow = false }: { children: ReactNode; slow?: boolean }) {
  return (
    <div className="mask-fade-x overflow-hidden">
      <div className={`flex w-max items-center ${slow ? "animate-marquee-slow" : "animate-marquee"}`}>
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
