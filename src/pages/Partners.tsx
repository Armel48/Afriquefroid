import { Link } from "react-router-dom";
import { ArrowUpRight, Info } from "lucide-react";
import { partners, partnerDisclaimer } from "../data/partners";
import { PageHero, Reveal, SectionHeading, CTASection } from "../components/ui";

export default function Partners() {
  return (
    <>
      <PageHero
        crumb="Partenaires"
        label="Partenaires technologiques"
        title={
          <>
            Les marques qui équipent <span className="text-frost">nos chantiers.</span>
          </>
        }
        intro="Nous sélectionnons les équipements au cas par cas, selon les contraintes de chaque projet. Voici les constructeurs dont les technologies ont été installées sur nos références publiées."
      />

      <section className="relative bg-mist py-20 md:py-28">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="space-y-6">
            {partners.map((partner, i) => (
              <Reveal key={partner.name} delay={i * 0.06}>
                <article className="group grid gap-8 border border-line bg-paper p-8 transition-all duration-500 hover:border-ice/60 hover:shadow-[0_28px_55px_-32px_rgba(8,126,164,0.5)] md:grid-cols-[auto_1.2fr_1fr] md:items-center md:p-10">
                  {/* Wordmark */}
                  <div className="flex items-center gap-5 md:block">
                    <span className="label-tech text-steel/50">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink transition-colors duration-500 group-hover:text-tech md:mt-3 md:text-4xl">
                      {partner.name}
                    </h2>
                  </div>

                  {/* Spécialités */}
                  <div>
                    <p className="max-w-md leading-relaxed text-steel">{partner.specialty}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {partner.technologies.map((t) => (
                        <li key={t} className="label-tech border border-line px-3 py-1.5 text-[0.6rem] text-steel">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Projets associés */}
                  <div className="md:border-l md:border-line md:pl-8">
                    <p className="label-tech text-steel/70">Projets équipés</p>
                    {partner.projectSlugs.length > 0 ? (
                      <ul className="mt-3 space-y-2.5">
                        {partner.projectSlugs.map((slug, j) => (
                          <li key={slug}>
                            <Link
                              to={`/realisations/${slug}`}
                              className="link-under inline-flex items-center gap-2 text-sm font-semibold text-tech"
                            >
                              {partner.projects[j]}
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm italic text-steel/70">
                        Technologies disponibles dans nos études multi-constructeurs.
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Avertissement */}
          <Reveal delay={0.1}>
            <div className="mt-12 flex gap-4 border border-tech/30 bg-deep/[0.04] p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-tech" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-steel">{partnerDisclaimer}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-[1fr_auto] md:px-8">
          <Reveal>
            <SectionHeading
              kicker="Étude multi-constructeurs"
              title={
                <>
                  Le bon équipement, <span className="text-tech">pas la marque par défaut.</span>
                </>
              }
              text="Chaque projet fait l'objet d'une comparaison technique et économique entre constructeurs compatibles avec vos contraintes."
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-ink px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-tech"
            >
              Discuter de mon projet
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
