import { company, images, keyStats } from "../data/company";
import { PageHero, Reveal, SectionHeading, StatCounter, ButtonLink } from "../components/ui";

const milestones = [
  {
    year: "2016",
    title: "Création à Abidjan",
    text: "Afrique Froid SARL est fondée à Marcory, Abidjan, avec une conviction : le génie climatique ouest-africain mérite un niveau d'exigence international.",
  },
  {
    year: "2023",
    title: "Immatriculation RCCM",
    text: `Enregistrement au Registre du Commerce sous le numéro ${company.rccm}, avec un capital social déclaré de ${company.capital}.`,
  },
  {
    year: "Aujourd'hui",
    title: "Côte d'Ivoire & Afrique de l'Ouest",
    text: "Des interventions qui s'étendent au-delà des frontières, du CNROM de Grand-Bassam au pavillon présidentiel de Lomé, au Togo.",
  },
];

const values = [
  {
    num: "01",
    title: "Précision technique",
    text: "Bilans thermiques, dimensionnements et plans d'exécution : chaque décision de conception est documentée, justifiée et vérifiable.",
  },
  {
    num: "02",
    title: "Fiabilité d'exécution",
    text: "Des chantiers organisés, des délais tenus, des installations pensées pour durer — et pour rester maintenables par vos équipes.",
  },
  {
    num: "03",
    title: "Culture du service",
    text: "De la mise en service à la maintenance, notre engagement ne s'arrête pas à la réception : la performance doit durer.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumb="À propos"
        label="L'entreprise"
        title={
          <>
            L'ingénierie climatique, <span className="text-frost">notre métier.</span>
          </>
        }
        intro="Afrique Froid SARL est une entreprise de génie climatique basée à Abidjan. Nous concevons, installons, mettons en service et maintenons des solutions CVC pour les environnements les plus exigeants d'Afrique de l'Ouest."
      />

      {/* ——— Présentation ——— */}
      <section className="relative overflow-hidden bg-mist py-24 md:py-28">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <Reveal>
            <div className="relative">
              <img
                src={images.about}
                alt="Ingénieur Afrique Froid dans une salle de machines CVC, plans en main"
                loading="lazy"
                className="w-full border border-line object-cover"
              />
              <div className="absolute -bottom-5 -left-3 hidden border border-ice/40 bg-ink px-6 py-5 text-white md:block">
                <p className="label-tech text-ice">Siège social</p>
                <p className="font-display mt-2 text-sm font-bold">
                  {company.addressLines[0]} — {company.city}
                </p>
                <p className="label-tech mt-1 text-[0.6rem] text-white/45">{company.coordinates}</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                kicker="Notre histoire"
                title={
                  <>
                    Une entreprise d'ingénierie, <span className="text-tech">pas un installateur de plus.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-steel">
                Depuis {company.founded}, Afrique Froid intervient là où la technique ne tolère pas
                l'approximation : blocs opératoires, pavillons institutionnels, plateaux tertiaires, surfaces de
                vente en exploitation. Notre positionnement est celui d'une entreprise d'ingénierie CVC capable de
                porter des projets résidentiels, tertiaires, industriels, hospitaliers et d'infrastructures.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 leading-relaxed text-steel">
                De l'étude au commissioning, nous maîtrisons la chaîne complète : conception, dimensionnement,
                fourniture, installation, mise en service, régulation et maintenance. Une maîtrise verticale qui
                garantit la cohérence — et la responsabilité — de bout en bout.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7">
                {[
                  ["Création", String(company.founded)],
                  ["Collaborateurs", company.employees],
                  ["Capital social", company.capital],
                  ["RCCM", company.rccm],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label-tech text-steel/70">{k}</dt>
                    <dd className="mt-1.5 text-sm font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Valeurs ——— */}
      <section className="border-t border-line bg-paper py-24 md:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              kicker="Ce qui nous guide"
              title={
                <>
                  Trois exigences, <span className="text-tech">sur chaque chantier.</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 0.1} className="bg-paper">
                <div className="group h-full p-8 transition-colors duration-500 hover:bg-ink md:p-10">
                  <span className="font-display text-5xl font-extrabold text-line transition-colors duration-500 group-hover:text-ice/40">
                    {v.num}
                  </span>
                  <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-ink transition-colors duration-500 group-hover:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel transition-colors duration-500 group-hover:text-white/60">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Jalons ——— */}
      <section className="noise relative overflow-hidden bg-ink py-24 text-white md:py-28">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal>
                <SectionHeading
                  dark
                  kicker="Le parcours"
                  title={
                    <>
                      Des jalons <span className="text-frost">qui structurent.</span>
                    </>
                  }
                  text="Une croissance maîtrisée, adossée à des fondations solides et à des références vérifiables."
                />
              </Reveal>
              <Reveal delay={0.15} className="mt-10 space-y-6">
                {keyStats.slice(0, 3).map((s) => (
                  <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} sub={s.sub} delay={0.2} />
                ))}
              </Reveal>
            </div>
            <ol className="relative border-l border-white/15 pl-8 md:pl-12">
              {milestones.map((m, i) => (
                <li key={m.year} className="relative pb-14 last:pb-0">
                  <span className="absolute top-1.5 -left-[2.44rem] h-3 w-3 rotate-45 border border-ice bg-ink md:-left-[3.44rem]" aria-hidden="true" />
                  <Reveal delay={i * 0.12}>
                    <p className="label-tech text-ice">{m.year}</p>
                    <h3 className="font-display mt-2 text-2xl font-bold tracking-tight">{m.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-white/60">{m.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ——— Slogan + CTA ——— */}
      <section className="border-b border-line bg-mist py-20 md:py-24">
        <div className="mx-auto w-full max-w-5xl px-5 text-center md:px-8">
          <Reveal>
            <p className="label-tech text-tech">Notre conviction</p>
            <blockquote className="font-display mt-6 text-2xl leading-snug font-bold tracking-tight text-ink md:text-4xl">
              « {company.slogan} »
            </blockquote>
            <p className="label-tech mt-6 text-steel">— {company.name}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/realisations">Voir nos réalisations</ButtonLink>
            <ButtonLink to="/contact" variant="light">Nous contacter</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
