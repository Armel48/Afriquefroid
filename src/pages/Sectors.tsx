import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { sectors } from "../data/sectors";
import { projects } from "../data/projects";
import { PageHero, Reveal, SectionHeading, CTASection } from "../components/ui";
import { sectorIcons } from "../components/icons";

export default function Sectors() {
  return (
    <>
      <PageHero
        crumb="Secteurs"
        label="Secteurs d'intervention"
        title={
          <>
            Chaque environnement a <span className="text-frost">ses exigences.</span>
          </>
        }
        intro="De la salle d'opération au supermarché, du plateau tertiaire au pavillon institutionnel : nous adaptons l'architecture CVC à l'usage réel du bâtiment."
      />

      <section className="relative bg-mist py-20 md:py-28">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl space-y-8 px-5 md:px-8">
          {sectors.map((sector, i) => {
            const Icon = sectorIcons[sector.id];
            const related = projects.filter((p) => p.sectorId === sector.id);
            const flip = i % 2 === 1;
            return (
              <Reveal key={sector.id} delay={0.05}>
                <article
                  className={`group grid overflow-hidden border border-line bg-paper transition-all duration-500 hover:border-ice/60 hover:shadow-[0_30px_60px_-35px_rgba(8,126,164,0.5)] md:grid-cols-[1fr_1.35fr] ${
                    flip ? "md:[direction:rtl]" : ""
                  }`}
                >
                  {/* Panneau sombre */}
                  <div className="noise relative flex flex-col justify-between overflow-hidden bg-ink p-8 text-white [direction:ltr] md:p-10">
                    <div className="blueprint absolute inset-0" aria-hidden="true" />
                    <div className="relative">
                      <div className="flex items-start justify-between">
                        <span className="text-ice transition-transform duration-500 group-hover:scale-110">
                          <Icon className="h-12 w-12" />
                        </span>
                        <span className="font-display text-6xl font-extrabold text-white/8">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h2 className="font-display mt-10 text-2xl font-bold tracking-tight md:text-3xl">{sector.name}</h2>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">{sector.tagline}</p>
                    </div>
                    <div className="relative mt-10">
                      <p className="label-tech text-ice/80">Expertises mobilisées</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {sector.services.map((s) => (
                          <li key={s} className="label-tech border border-white/15 px-2.5 py-1.5 text-[0.58rem] text-white/70">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Panneau clair */}
                  <div className="flex flex-col justify-center p-8 [direction:ltr] md:p-10">
                    <p className="max-w-xl leading-relaxed text-steel">{sector.description}</p>
                    <div className="mt-7 grid gap-8 sm:grid-cols-2">
                      <div>
                        <p className="label-tech text-steel/70">Environnements couverts</p>
                        <ul className="mt-3 space-y-2.5">
                          {sector.environments.map((e) => (
                            <li key={e} className="flex items-center gap-2.5 text-sm text-steel">
                              <Check className="h-3.5 w-3.5 shrink-0 text-tech" aria-hidden="true" />
                              {e}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {related.length > 0 && (
                        <div>
                          <p className="label-tech text-steel/70">Références du secteur</p>
                          <ul className="mt-3 space-y-2.5">
                            {related.map((p) => (
                              <li key={p.slug}>
                                <Link
                                  to={`/realisations/${p.slug}`}
                                  className="link-under inline-flex items-center gap-2 text-sm font-semibold text-tech"
                                >
                                  {p.name}
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ——— Bandeau synthèse ——— */}
      <section className="border-t border-line bg-paper py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-[1fr_auto] md:px-8">
          <Reveal>
            <SectionHeading
              kicker="Votre secteur n'est pas listé ?"
              title={
                <>
                  Parlons de vos contraintes, <span className="text-tech">nous trouverons la solution.</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-ink px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-tech"
            >
              Décrire mon projet
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
