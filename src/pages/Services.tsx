import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/services";
import { PageHero, Reveal, SectionHeading, CTASection } from "../components/ui";
import { serviceIcons } from "../components/icons";

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.replace("#", ""));
    if (el) {
      const t = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      return () => clearTimeout(t);
    }
  }, [hash]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <PageHero
        crumb="Services"
        label="Nos services"
        title={
          <>
            Sept expertises, <span className="text-frost">une chaîne maîtrisée.</span>
          </>
        }
        intro="Concevoir, installer, réguler, maintenir : chaque métier d'Afrique Froid s'inscrit dans une chaîne de valeur unique, du premier relevé au dernier réglage."
      >
        <div className="mt-8 flex flex-wrap gap-2.5">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              className="label-tech border border-white/20 px-4 py-2 text-[0.62rem] text-white/70 transition-all duration-300 hover:border-ice hover:text-ice"
            >
              {s.title}
            </button>
          ))}
        </div>
      </PageHero>

      {/* ——— Détail des services ——— */}
      <section className="relative bg-mist py-20 md:py-28">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[15rem_1fr]">
            {/* Rail latéral */}
            <aside className="hidden lg:block">
              <nav className="sticky top-32" aria-label="Sommaire des services">
                <p className="label-tech text-steel/70">Sommaire</p>
                <ul className="mt-4 space-y-1 border-l border-line">
                  {services.map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(s.id)}
                        className="link-under -ml-px block border-l-2 border-transparent py-1.5 pl-4 text-left text-sm font-medium text-steel transition-all hover:border-ice hover:text-ink"
                      >
                        {s.code} — {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-8 block bg-ink px-5 py-4 text-center text-sm font-semibold text-white transition-colors hover:bg-tech"
                >
                  Demander une étude
                </Link>
              </nav>
            </aside>

            {/* Sections */}
            <div className="space-y-14">
              {services.map((s, i) => {
                const Icon = serviceIcons[s.id];
                return (
                  <Reveal key={s.id}>
                    <article
                      id={s.id}
                      className="group relative scroll-mt-32 overflow-hidden border border-line bg-paper p-7 transition-all duration-500 hover:border-ice/60 md:p-10"
                    >
                      <div className="absolute top-0 left-0 h-full w-1 bg-ice opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                      <div className="grid gap-8 md:grid-cols-[1fr_16rem]">
                        <div>
                          <div className="flex items-center gap-4">
                            <span className="text-tech">
                              <Icon className="h-11 w-11" />
                            </span>
                            <span className="label-tech text-steel/60">{s.code}</span>
                          </div>
                          <h2 className="font-display mt-5 text-2xl font-bold tracking-tight text-ink md:text-3xl">
                            {s.title}
                          </h2>
                          <p className="mt-2 font-medium text-tech">{s.tagline}</p>
                          <p className="mt-4 max-w-2xl leading-relaxed text-steel">{s.description}</p>
                          <Link
                            to="/contact"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-tech transition-colors hover:text-ice"
                          >
                            Étudier ce besoin
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                        <div>
                          <p className="label-tech text-steel/70">Périmètre</p>
                          <ul className="mt-4 space-y-2.5">
                            {s.items.map((item) => (
                              <li key={item} className="flex items-center gap-3 text-sm text-steel">
                                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ice" aria-hidden="true" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {i === services.length - 1 && (
                        <p className="label-tech mt-8 border-t border-line pt-5 text-steel/60">
                          Contrat de maintenance, intervention ponctuelle ou parc complet : nous adaptons le format à votre organisation.
                        </p>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ——— Bandeau méthode ——— */}
      <section className="border-y border-line bg-paper py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-[1fr_auto] md:px-8">
          <Reveal>
            <SectionHeading
              kicker="Notre méthode"
              title={
                <>
                  Une installation performante commence par <span className="text-tech">une conception maîtrisée.</span>
                </>
              }
              text="Étude, dimensionnement, installation, mise en service, maintenance : découvrez notre processus en six étapes."
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              to="/realisations"
              className="group inline-flex items-center gap-2 bg-ink px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-tech"
            >
              Voir la méthode en œuvre
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
