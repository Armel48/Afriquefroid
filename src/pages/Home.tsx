import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { company, keyStats, processSteps, methodology, images } from "../data/company";
import { services } from "../data/services";
import { sectors } from "../data/sectors";
import { projects } from "../data/projects";
import { partners } from "../data/partners";
import { Reveal, LineReveal, SectionHeading, StatCounter, ButtonLink, Marquee, CTASection } from "../components/ui";
import { ServiceCard, SectorCard, ProjectCard, PartnerMark } from "../components/cards";

/* ————— Panneau de lecture technique (élément vivant) ————— */

function useLiveValues(reduced: boolean | null) {
  const [vals, setVals] = useState({ temp: 21.5, rh: 45, flow: 12400, pa: 250 });
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setVals({
        temp: Math.round((21.5 + (Math.random() - 0.5) * 0.6) * 10) / 10,
        rh: 45 + Math.round((Math.random() - 0.5) * 4),
        flow: 12400 + Math.round((Math.random() - 0.5) * 300),
        pa: 250 + Math.round((Math.random() - 0.5) * 16),
      });
    }, 2600);
    return () => clearInterval(id);
  }, [reduced]);
  return vals;
}

function ReadoutRow({ label, value, unit, pct }: { label: string; value: string; unit: string; pct: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="label-tech text-white/45">{label}</span>
        <span className="font-mono text-sm text-white tabular-nums">
          {value} <span className="text-ice/80">{unit}</span>
        </span>
      </div>
      <div className="mt-2 h-[3px] w-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-tech to-ice transition-all duration-1000 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function LiveReadout() {
  const reduced = useReducedMotion();
  const v = useLiveValues(reduced);
  return (
    <div className="relative hidden w-[21rem] border border-white/15 bg-abyss/80 p-6 backdrop-blur-sm lg:block">
      <div className="absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-ice" aria-hidden="true" />
      <div className="absolute -right-px -bottom-px h-4 w-4 border-r-2 border-b-2 border-ice" aria-hidden="true" />
      <div className="flex items-center justify-between">
        <p className="label-tech text-ice">Supervision CVC</p>
        <span className="flex items-center gap-2">
          <span className="animate-blink h-1.5 w-1.5 rounded-full bg-ice" aria-hidden="true" />
          <span className="label-tech text-white/40">EN LIGNE</span>
        </span>
      </div>
      <div className="mt-6 space-y-5">
        <ReadoutRow label="T° consigne" value={v.temp.toFixed(1)} unit="°C" pct={(v.temp / 30) * 100} />
        <ReadoutRow label="Hygrométrie" value={String(v.rh)} unit="% HR" pct={v.rh} />
        <ReadoutRow label="Débit d'air" value={v.flow.toLocaleString("fr-FR")} unit="m³/h" pct={(v.flow / 16000) * 100} />
        <ReadoutRow label="Pression statique" value={String(v.pa)} unit="Pa" pct={(v.pa / 350) * 100} />
      </div>
      <p className="label-tech mt-6 border-t border-white/10 pt-4 text-white/30">
        CTA-02 · Zone technique · {company.coordinates}
      </p>
    </div>
  );
}

/* ————— Page ————— */

export default function Home() {
  return (
    <>
      {/* ——— HERO ——— */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
        <img
          src={images.hero}
          alt="Ingénieurs Afrique Froid inspectant une installation HVAC en toiture"
          className="absolute inset-0 h-full w-full scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" aria-hidden="true" />
        <div className="blueprint absolute inset-0 opacity-70" aria-hidden="true" />

        <div className="noise relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-5 pt-36 pb-20 md:px-8 lg:grid-cols-[1.5fr_auto] lg:items-center lg:pt-40">
          <div>
            <p className="label-tech flex flex-wrap items-center gap-3 text-ice">
              <span className="h-px w-10 bg-ice/70" aria-hidden="true" />
              Génie climatique · {company.city}, {company.country}
              <span className="hidden text-white/35 sm:inline">{company.coordinates}</span>
            </p>
            <h1 className="font-display mt-6 text-[2.6rem] leading-[1.04] font-extrabold tracking-tight sm:text-6xl lg:text-[4.4rem]">
              <LineReveal lines={["L'expertise CVC au", "service des environ-", "nements exigeants."]} />
            </h1>
            <Reveal delay={0.55}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                Afrique Froid accompagne vos projets de climatisation, ventilation, traitement d'air et froid
                industriel — de l'étude à la maintenance.
              </p>
            </Reveal>
            <Reveal delay={0.7} className="mt-9 flex flex-wrap gap-4">
              <ButtonLink to="/realisations">Découvrir nos réalisations</ButtonLink>
              <ButtonLink to="/contact" variant="outline">Demander une étude</ButtonLink>
            </Reveal>
            <Reveal delay={0.85}>
              <p className="label-tech mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-white/40">
                Depuis {company.founded}
                <span className="h-1 w-1 rotate-45 bg-ice/70" aria-hidden="true" />
                {company.country}
                <span className="h-1 w-1 rotate-45 bg-ice/70" aria-hidden="true" />
                {company.region}
              </p>
            </Reveal>
          </div>
          <LiveReadout />
        </div>

        {/* Rail latéral */}
        <p
          className="label-tech absolute top-1/2 right-5 hidden -translate-y-1/2 rotate-90 text-white/30 xl:block"
          aria-hidden="true"
        >
          AFRIQUE FROID — {company.founded}
        </p>

        <a
          href="#introduction"
          className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 transition-colors hover:text-ice md:flex"
          aria-label="Aller à la section suivante"
        >
          <span className="label-tech text-[0.55rem]">Défiler</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* ——— Bandeau expertises ——— */}
      <div className="border-y border-white/10 bg-abyss py-4">
        <Marquee slow>
          {["Climatisation", "Ventilation", "Traitement d'air", "Froid industriel", "Régulation & GTB", "Installation", "Mise en service", "Maintenance"].map(
            (w) => (
              <span key={w} className="label-tech mx-6 flex items-center gap-6 text-white/45">
                {w}
                <span className="h-1.5 w-1.5 rotate-45 bg-ice/60" aria-hidden="true" />
              </span>
            ),
          )}
        </Marquee>
      </div>

      {/* ——— INTRODUCTION ——— */}
      <section id="introduction" className="relative overflow-hidden bg-mist py-24 md:py-32">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <SectionHeading
                kicker="Qui nous sommes"
                title={
                  <>
                    Une expertise technique <span className="text-tech">pensée pour vos projets.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl leading-relaxed text-steel">
                Afrique Froid SARL accompagne les acteurs du résidentiel, du tertiaire, de l'industrie, de la
                santé et des infrastructures dans la conception, l'installation, la mise en service et la
                maintenance de solutions CVC performantes.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={images.about}
                  alt="Technicien Afrique Froid dans une chaufferie auprès d'une centrale de traitement d'air"
                  loading="lazy"
                  className="h-24 w-36 border border-line object-cover"
                />
                <p className="label-tech leading-relaxed text-steel">
                  Siège : Marcory Zone 4, Abidjan
                  <br />
                  <span className="text-tech">{company.employees} collaborateurs</span>
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <ol className="border-t border-line">
              {methodology.map((m, i) => (
                <li key={m.step}>
                  <Reveal delay={i * 0.07}>
                    <div className="group flex items-baseline gap-6 border-b border-line py-6 transition-all duration-300 hover:border-ice/60 hover:pl-3">
                      <span className="label-tech text-tech">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-tech">
                          {m.step}
                        </h3>
                        <p className="mt-1 text-sm text-steel">{m.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal delay={0.4}>
              <Link to="/a-propos" className="link-under mt-8 inline-flex items-center gap-2 font-semibold text-tech">
                Mieux nous connaître
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— EXPERTISES ——— */}
      <section className="relative bg-mist pb-24 md:pb-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Nos expertises"
                title={
                  <>
                    Sept métiers, <span className="text-tech">une seule exigence.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-tech hover:text-tech"
              >
                Tous nos services
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.08} className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <ServiceCard service={s} tall={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— CHIFFRES ——— */}
      <section className="noise relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-tech/20 blur-[140px]" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              dark
              kicker="Repères"
              title={
                <>
                  Afrique Froid <span className="text-frost">en chiffres.</span>
                </>
              }
              text="Des repères concrets, issus de notre histoire et de nos chantiers — sans promesse que nous ne puissions tenir."
            />
          </Reveal>
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {keyStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className={i >= 3 ? "lg:mt-10" : ""}>
                <StatCounter value={s.value} suffix={s.suffix} label={s.label} sub={s.sub} big={s.big} delay={i * 0.1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— RÉALISATIONS ——— */}
      <section className="relative bg-mist py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                kicker="Références"
                title={
                  <>
                    Des projets qui <span className="text-tech">parlent pour nous.</span>
                  </>
                }
                text="Santé, tertiaire, retail, infrastructures : chaque référence est un chantier réel, mené de l'étude à la mise en service."
              />
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                to="/realisations"
                className="group inline-flex items-center gap-2 border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-tech hover:text-tech"
              >
                Voir toutes nos réalisations
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {projects.slice(0, 5).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.1}>
                <ProjectCard project={p} wide={i === 0} />
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <Link
                to="/realisations"
                className="group relative flex aspect-[4/3] flex-col items-start justify-between overflow-hidden bg-deep p-7 transition-colors duration-500 hover:bg-tech md:p-8"
              >
                <span className="label-tech text-ice">+ {projects.length - 5} autres projets</span>
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                    Voir toutes nos réalisations
                  </p>
                  <span className="mt-6 inline-flex h-12 w-12 items-center justify-center border border-white/30 text-white transition-all duration-300 group-hover:border-ink group-hover:bg-ice group-hover:text-ink">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— SECTEURS ——— */}
      <section className="border-t border-line bg-paper py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              kicker="Secteurs d'intervention"
              title={
                <>
                  Une expertise adaptée à <span className="text-tech">chaque environnement.</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.slice(0, 6).map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.08}>
                <SectorCard sector={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— PROCESS ——— */}
      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              dark
              kicker="Méthode"
              title={
                <>
                  De l'étude à <span className="text-frost">la performance.</span>
                </>
              }
              text="Une installation performante commence par une conception maîtrisée. Voici comment nous menons chaque projet."
            />
          </Reveal>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {processSteps.map((step, i) => (
              <li key={step.num}>
                <Reveal delay={i * 0.09}>
                  <div className="group relative lg:pt-10">
                    <div className="absolute top-0 left-0 hidden h-px w-full bg-white/15 lg:block" aria-hidden="true">
                      <span className="absolute -top-[3px] left-0 h-[7px] w-[7px] rotate-45 bg-ice/70 transition-all duration-500 group-hover:scale-150 group-hover:bg-ice" />
                    </div>
                    <span className="font-display text-4xl font-extrabold text-white/15 transition-colors duration-500 group-hover:text-ice/60 lg:text-5xl">
                      {step.num}
                    </span>
                    <h3 className="font-display mt-4 text-base font-bold tracking-tight text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— PARTENAIRES ——— */}
      <section className="border-b border-line bg-mist py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="label-tech text-center text-steel">
              Nos partenaires technologiques — marques équipant nos projets
            </p>
          </Reveal>
          <div className="mt-10">
            <Marquee>
              {partners.map((p) => (
                <PartnerMark key={p.name} name={p.name} className="mx-10 !text-ink/45 hover:!text-tech" />
              ))}
            </Marquee>
          </div>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-steel/70">
              Marques dont les équipements ont été installés sur nos chantiers publiés. Voir la page{" "}
              <Link to="/partenaires" className="link-under font-semibold text-tech">Partenaires</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ——— CTA FINAL ——— */}
      <CTASection />
    </>
  );
}
