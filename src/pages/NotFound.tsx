import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";
import { company } from "../data/company";

export default function NotFound() {
  return (
    <section className="noise relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
      <div className="blueprint absolute inset-0" aria-hidden="true" />
      <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-tech/20 blur-[140px]" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-16 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="label-tech text-ice">Erreur système</p>
            <p className="font-display mt-6 text-[6rem] leading-none font-extrabold tracking-tight md:text-[10rem]">
              4<span className="text-ice">0</span>4
            </p>
            <h1 className="font-display mt-4 text-2xl font-bold tracking-tight md:text-4xl">
              Point de consigne introuvable.
            </h1>
            <p className="mt-5 max-w-md leading-relaxed text-white/60">
              La page demandée n'existe pas ou a été déplacée. Vérifiez l'adresse, ou revenez à l'accueil pour
              reprendre la main sur votre navigation.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/"
                className="group inline-flex items-center gap-3 bg-ice px-7 py-4 text-sm font-semibold text-ink transition-all hover:bg-frost"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Retour à l'accueil
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-white/25 px-7 py-4 text-sm font-semibold transition-all hover:border-ice hover:text-ice"
              >
                Nous contacter
              </Link>
            </div>
          </div>

          {/* Console de diagnostic */}
          <div className="border border-white/15 bg-abyss/70 p-6 font-mono text-sm backdrop-blur-sm">
            <p className="label-tech text-white/40">Diagnostic</p>
            <ul className="mt-4 space-y-2.5 text-white/70">
              <li>
                <span className="text-ice">&gt;</span> recherche de la ressource demandée…
              </li>
              <li>
                <span className="text-ice">&gt;</span> statut : <span className="text-frost">introuvable (404)</span>
              </li>
              <li>
                <span className="text-ice">&gt;</span> dérive de consigne : <span className="text-frost">hors plage</span>
              </li>
              <li>
                <span className="text-ice">&gt;</span> action corrective : redirection proposée
              </li>
            </ul>
            <p className="label-tech mt-6 border-t border-white/10 pt-4 text-white/30">
              {company.name} — {company.headquarters}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
