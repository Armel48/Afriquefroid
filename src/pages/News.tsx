import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { news, type NewsItem } from "../data/news";
import { PageHero, Reveal, CTASection } from "../components/ui";

function ArticleCard({ item, index }: { item: NewsItem; index: number }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  return (
    <article className="group flex flex-col overflow-hidden border border-line bg-paper transition-all duration-500 hover:border-ice/60 hover:shadow-[0_28px_55px_-32px_rgba(8,126,164,0.5)]">
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.1s] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden="true" />
        <span
          className={`label-tech absolute top-4 left-4 px-3 py-1.5 text-[0.58rem] ${
            item.category === "Chantier"
              ? "bg-ice text-ink"
              : item.category === "International"
                ? "bg-white text-ink"
                : "bg-ink text-ice border border-ice/40"
          }`}
        >
          {item.category}
        </span>
        <span className="label-tech absolute right-4 bottom-4 text-white/80">{item.period}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h2 className="font-display text-xl leading-snug font-bold tracking-tight text-ink md:text-2xl">
          {item.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-steel">{item.excerpt}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={reduced ? undefined : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduced ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-4 border-t border-line pt-5 mt-5">
                {item.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-sm leading-relaxed text-steel">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="inline-flex items-center gap-2 text-sm font-semibold text-tech transition-colors hover:text-ice"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center border border-tech/40 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
              aria-hidden="true"
            >
              <Plus className="h-3.5 w-3.5" />
            </span>
            {open ? "Réduire" : "Lire la suite"}
          </button>
          {item.projectSlug && (
            <Link
              to={`/realisations/${item.projectSlug}`}
              className="link-under inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-tech"
            >
              Voir le projet
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
      <span className="label-tech border-t border-line px-6 py-3 text-steel/50 md:px-7">
        Réf. ACT-{String(index + 1).padStart(2, "0")} — {item.period}
      </span>
    </article>
  );
}

export default function News() {
  return (
    <>
      <PageHero
        crumb="Actualités"
        label="Actualités"
        title={
          <>
            Chantiers, savoir-faire <span className="text-frost">& terrain.</span>
          </>
        }
        intro="Retours de chantiers, notes d'expertise et projets internationaux : ce que nos équipes font, racontent et apprennent — sans effet d'annonce."
      />

      <section className="relative bg-mist py-16 md:py-24">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="label-tech text-steel">
              <span className="text-tech">{String(news.length).padStart(2, "0")}</span> publications
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {news.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 0.08}>
                <ArticleCard item={item} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
