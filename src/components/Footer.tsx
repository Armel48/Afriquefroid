import { Link } from "react-router-dom";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { company } from "../data/company";
import { services } from "../data/services";
import { BrandMark } from "./icons";

export default function Footer() {
  return (
    <footer className="noise relative overflow-hidden bg-abyss text-white">
      <div className="blueprint absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-16 pb-8 md:px-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* Marque */}
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Afrique Froid — Accueil">
              <BrandMark className="h-11 w-11 text-white/85" />
              <span className="leading-none">
                <span className="font-display block text-base font-bold tracking-wide">
                  AFRIQUE <span className="text-ice">FROID</span>
                </span>
                <span className="label-tech mt-1 block text-[0.55rem] text-white/45">SARL · {company.headquarters}</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              Expert en génie climatique, climatisation, ventilation et froid industriel — de l'étude à la
              maintenance, en Côte d'Ivoire et en Afrique de l'Ouest.
            </p>
            <p className="label-tech mt-6 text-ice/70">{company.slogan}</p>
          </div>

          {/* Navigation */}
          <nav aria-label="Plan du site">
            <p className="label-tech text-white/40">Navigation</p>
            <ul className="mt-5 space-y-3">
              {[
                { to: "/", label: "Accueil" },
                { to: "/a-propos", label: "À propos" },
                { to: "/services", label: "Services" },
                { to: "/realisations", label: "Réalisations" },
                { to: "/partenaires", label: "Partenaires" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-under text-sm text-white/70 transition-colors hover:text-ice">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Expertises */}
          <nav aria-label="Nos expertises">
            <p className="label-tech text-white/40">Expertises</p>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to="/services" className="link-under text-sm text-white/70 transition-colors hover:text-ice">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="label-tech text-white/40">Contact</p>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                <span>
                  {company.addressLines[0]}
                  <br />
                  {company.addressLines[1]}
                  <br />
                  {company.country}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                <a href={company.phoneHref} className="link-under transition-colors hover:text-ice">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="link-under transition-colors hover:text-ice">
                  {company.email}
                </a>
              </li>
            </ul>
            <a
              href={company.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Afrique Froid sur LinkedIn"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/70 transition-all duration-300 hover:border-ice hover:text-ice"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/40">© 2026 {company.name}. Tous droits réservés.</p>
          <p className="label-tech text-[0.6rem] text-white/30">
            RCCM {company.rccm} · Capital {company.capital} · {company.employees} collaborateurs
          </p>
        </div>
      </div>
    </footer>
  );
}
