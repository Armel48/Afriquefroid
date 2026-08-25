import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/projects";
import { PageHero, Reveal, CTASection } from "../components/ui";
import { ProjectCard } from "../components/cards";

export default function Projects() {
  const [filter, setFilter] = useState<string>("Tous");
  const reduced = useReducedMotion();

  const sectorLabels = useMemo(
    () => ["Tous", ...Array.from(new Set(projects.map((p) => p.sectorLabel)))],
    [],
  );

  const filtered = filter === "Tous" ? projects : projects.filter((p) => p.sectorLabel === filter);

  return (
    <>
      <PageHero
        crumb="Réalisations"
        label="Nos réalisations"
        title={
          <>
            Des chantiers réels, <span className="text-frost">documentés.</span>
          </>
        }
        intro="Chaque projet présenté ici correspond à une intervention réelle d'Afrique Froid : prestations, technologies et chiffres clés sont ceux de nos publications."
      >
        <div className="mt-8 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtrer par secteur">
          {sectorLabels.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setFilter(label)}
              aria-pressed={filter === label}
              className={`label-tech border px-4 py-2 text-[0.62rem] transition-all duration-300 ${
                filter === label
                  ? "border-ice bg-ice text-ink"
                  : "border-white/20 text-white/70 hover:border-ice hover:text-ice"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="relative bg-mist py-16 md:py-24">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="label-tech text-steel">
              <span className="text-tech">{String(filtered.length).padStart(2, "0")}</span> projet{filtered.length > 1 ? "s" : ""} — {filter === "Tous" ? "tous secteurs" : filter}
            </p>
          </Reveal>
          <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.article
                  layout
                  key={p.slug}
                  initial={reduced ? undefined : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={i % 3 === 0 && filtered.length > 2 ? "md:col-span-2" : ""}
                >
                  <ProjectCard project={p} wide={i % 3 === 0 && filtered.length > 2} />
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="label-tech mt-10 text-steel/60">
            Les visuels illustrent la typologie des ouvrages — les photographies officielles des chantiers sont disponibles sur demande.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
