import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "../data/services";
import type { Sector } from "../data/sectors";
import type { Project } from "../data/projects";
import { serviceIcons } from "./icons";
import { sectorIcons } from "./icons";

/* ————— Carte service ————— */

export function ServiceCard({ service, tall = false }: { service: Service; tall?: boolean }) {
  const Icon = serviceIcons[service.id];
  return (
    <Link
      to={`/services#${service.id}`}
      className={`group relative flex flex-col overflow-hidden border border-line bg-paper p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-ice/70 hover:shadow-[0_24px_50px_-24px_rgba(8,126,164,0.45)] md:p-8 ${
        tall ? "md:row-span-2" : ""
      }`}
    >
      <div className="absolute top-0 left-0 h-[3px] w-0 bg-ice transition-all duration-500 group-hover:w-full" aria-hidden="true" />
      <div className="flex items-start justify-between">
        <span className="text-tech transition-colors duration-500 group-hover:text-ice">
          <Icon className="h-10 w-10" />
        </span>
        <span className="label-tech text-steel/60">{service.code}</span>
      </div>
      <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-ink md:text-2xl">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-steel">{service.tagline}</p>
      {tall && <p className="mt-4 text-sm leading-relaxed text-steel">{service.description}</p>}
      <ul className="mt-5 flex flex-wrap gap-2">
        {service.items.slice(0, tall ? 6 : 3).map((item) => (
          <li key={item} className="label-tech border border-line px-2.5 py-1.5 text-[0.6rem] text-steel transition-colors group-hover:border-ice/40">
            {item}
          </li>
        ))}
        {service.items.length > (tall ? 6 : 3) && (
          <li className="label-tech px-1 py-1.5 text-[0.6rem] text-tech">+{service.items.length - (tall ? 6 : 3)}</li>
        )}
      </ul>
      <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-semibold text-tech transition-colors group-hover:text-ice">
        En savoir plus
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

/* ————— Carte secteur ————— */

export function SectorCard({ sector, index }: { sector: Sector; index: number }) {
  const Icon = sectorIcons[sector.id];
  return (
    <Link
      to="/secteurs"
      className="group relative flex flex-col border border-line bg-paper p-6 transition-all duration-500 hover:border-ice/70 hover:bg-ink md:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="text-tech transition-colors duration-500 group-hover:text-ice">
          <Icon className="h-9 w-9" />
        </span>
        <span className="label-tech text-steel/50 transition-colors group-hover:text-white/40">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-ink transition-colors duration-500 group-hover:text-white">
        {sector.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-steel transition-colors duration-500 group-hover:text-white/60">
        {sector.tagline}
      </p>
      <span className="mt-5 flex items-center gap-2 text-xs font-semibold text-tech transition-colors group-hover:text-ice">
        Découvrir
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

/* ————— Carte projet ————— */

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <Link
      to={`/realisations/${project.slug}`}
      className={`group relative block overflow-hidden bg-ink ${wide ? "md:col-span-2" : ""}`}
    >
      <div className={`relative overflow-hidden ${wide ? "aspect-[16/10] md:aspect-[21/10]" : "aspect-[4/3]"}`}>
        <img
          src={project.image}
          alt={`${project.name} — ${project.sectorLabel}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent transition-opacity duration-500" aria-hidden="true" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-ice/10 mix-blend-overlay" aria-hidden="true" />
        <span className="label-tech absolute top-4 right-4 bg-ink/70 px-3 py-1.5 text-white/90 backdrop-blur-sm">
          {project.ref}
        </span>
        <div className="absolute right-0 bottom-0 left-0 p-6 md:p-7">
          <p className="label-tech flex items-center gap-3 text-ice">
            <span className="h-px w-8 bg-ice/70" aria-hidden="true" />
            {project.sectorLabel}
          </p>
          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {project.name}
          </h3>
          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-sm text-white/60">{project.location}</p>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 text-white transition-all duration-300 group-hover:border-ice group-hover:bg-ice group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ————— Marque partenaire (bloc texte) ————— */

export function PartnerMark({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      className={`font-display flex items-center gap-3 whitespace-nowrap text-lg font-bold tracking-tight text-white/55 transition-colors duration-300 hover:text-ice md:text-xl ${className}`}
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-ice/70" aria-hidden="true" />
      {name}
    </span>
  );
}
