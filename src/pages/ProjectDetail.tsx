import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { getProject, getNextProject } from "../data/projects";
import { company } from "../data/company";
import { Reveal, ButtonLink } from "../components/ui";
import NotFound from "./NotFound";

function MetaRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-white/10 py-3">
      <span className="label-tech text-white/40">{label}</span>
      <span className="text-right text-sm font-semibold text-white">{value}</span>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  if (!project) return <NotFound />;

  const next = getNextProject(project.slug);

  return (
    <>
      {/* ——— En-tête projet ——— */}
      <header className="noise relative overflow-hidden bg-ink pt-32 pb-14 text-white md:pt-44">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
          <nav aria-label="Fil d'Ariane" className="label-tech flex flex-wrap items-center gap-2 text-white/45">
            <Link to="/" className="transition-colors hover:text-ice">Accueil</Link>
            <span aria-hidden="true">/</span>
            <Link to="/realisations" className="transition-colors hover:text-ice">Réalisations</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ice">{project.ref}</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <p className="label-tech flex items-center gap-3 text-ice">
                <span className="h-px w-10 bg-ice/60" aria-hidden="true" />
                {project.sectorLabel} · {project.location}
              </p>
              <h1 className="font-display mt-5 text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
                {project.name}
              </h1>
              {project.highlight && (
                <p className="mt-5 inline-block border border-ice/40 bg-ice/10 px-4 py-2.5 text-sm font-medium text-frost">
                  {project.highlight}
                </p>
              )}
              <p className="mt-6 max-w-xl leading-relaxed text-white/65">{project.summary}</p>
            </div>

            <div className="border border-white/15 bg-abyss/60 p-6 backdrop-blur-sm">
              <p className="label-tech text-ice">Fiche projet</p>
              <div className="mt-4">
                <MetaRow label="Secteur" value={project.sectorLabel} />
                <MetaRow label="Localisation" value={project.location} />
                <MetaRow label="Technologie" value={project.technology} />
                <MetaRow label="Équipements" value={project.equipment} />
                <MetaRow label="Fabricant" value={project.manufacturer} />
                <MetaRow label="Puissance" value={project.power} />
                <MetaRow label="Durée" value={project.duration} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-ice/50 to-transparent" aria-hidden="true" />
      </header>

      {/* ——— Image principale ——— */}
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} — ${project.sectorLabel}`}
          className="h-[42vh] w-full object-cover md:h-[58vh]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" aria-hidden="true" />
        <span className="label-tech absolute bottom-5 left-5 bg-ink/75 px-3 py-1.5 text-white/85 backdrop-blur-sm">
          {project.ref} — Vue principale
        </span>
      </div>

      {/* ——— Corps ——— */}
      <section className="relative bg-mist py-20 md:py-24">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-14">
            <Reveal>
              <div>
                <p className="label-tech text-tech">Contexte</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-steel md:text-lg">{project.context}</p>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <p className="label-tech text-tech">Notre intervention</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-steel md:text-lg">{project.intervention}</p>
                <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {project.prestations.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm font-medium text-ink">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-ink text-ice">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <p className="label-tech text-tech">Technologies utilisées</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {project.technologies.map((t) => (
                    <li key={t} className="label-tech border border-ink/15 bg-paper px-3.5 py-2 text-[0.62rem] text-steel">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <p className="label-tech text-tech">Résultats & bénéfices</p>
                <ul className="mt-5 space-y-4">
                  {project.benefits.map((b) => (
                    <li key={b} className="flex gap-4 border-l-2 border-ice/60 pl-5 leading-relaxed text-steel">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Colonne latérale */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="noise relative overflow-hidden bg-ink p-7 text-white">
              <div className="blueprint absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="label-tech text-ice">Chiffres clés</p>
                <div className="mt-6 space-y-6">
                  {project.keyFigures.map((k) => (
                    <div key={k.label} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                      <p className="font-display text-4xl font-extrabold tracking-tight text-white">
                        {k.value}
                      </p>
                      <p className="mt-1 text-sm text-white/55">{k.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 border border-line bg-paper p-7">
              <p className="font-display text-lg font-bold tracking-tight text-ink">
                Vous avez un projet similaire ? Parlons-en.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Étude, dimensionnement, installation ou maintenance : notre équipe basée à Abidjan vous répond rapidement.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <ButtonLink to="/contact" className="justify-center">Demander une étude</ButtonLink>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center justify-center border border-ink/20 px-7 py-4 text-sm font-semibold text-ink transition-all hover:border-tech hover:text-tech"
                >
                  {company.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ——— Galerie ——— */}
      <section className="border-t border-line bg-paper py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="label-tech text-steel">Vues du projet</p>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { pos: "left", caption: "Vue d'ensemble" },
              { pos: "center", caption: "Cœur d'installation" },
              { pos: "right", caption: "Détail d'intégration" },
            ].map((v, i) => (
              <Reveal key={v.caption} delay={i * 0.08}>
                <figure className="group overflow-hidden border border-line">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.name} — ${v.caption}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.1s] group-hover:scale-105"
                      style={{ objectPosition: `${i * 50}% center` }}
                    />
                  </div>
                  <figcaption className="label-tech flex items-center justify-between px-4 py-3 text-steel">
                    {v.caption}
                    <span className="text-tech">{project.ref}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Projet suivant ——— */}
      <Link
        to={`/realisations/${next.slug}`}
        className="group relative block overflow-hidden bg-ink text-white"
        aria-label={`Projet suivant : ${next.name}`}
      >
        <img
          src={next.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8 md:py-20">
          <div>
            <p className="label-tech text-ice">Projet suivant</p>
            <p className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">{next.name}</p>
            <p className="mt-2 text-sm text-white/60">
              {next.sectorLabel} · {next.location}
            </p>
          </div>
          <span className="flex h-16 w-16 items-center justify-center border border-white/25 transition-all duration-300 group-hover:border-ice group-hover:bg-ice group-hover:text-ink">
            <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </>
  );
}
