import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, company } from "../data/company";
import { BrandMark } from "./icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-white/10 bg-ink/95 shadow-[0_10px_40px_-20px_rgba(5,19,34,0.9)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Bandeau technique supérieur */}
        <div
          className={`hidden overflow-hidden border-b border-white/10 transition-all duration-500 lg:block ${
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-2">
            <p className="label-tech text-white/40">
              {company.headquarters} · {company.coordinates}
            </p>
            <p className="label-tech text-white/40">
              <a href={company.phoneHref} className="transition-colors hover:text-ice">{company.phone}</a>
              <span className="mx-3 text-ice/50" aria-hidden="true">|</span>
              <a href={`mailto:${company.email}`} className="transition-colors hover:text-ice">{company.email}</a>
            </p>
          </div>
        </div>

        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8" aria-label="Navigation principale">
          <Link to="/" className="group flex items-center gap-3 text-white" aria-label="Afrique Froid — Accueil">
            <BrandMark className="h-10 w-10 text-white/85 transition-colors group-hover:text-ice" />
            <span className="leading-none">
              <span className="font-display block text-[0.95rem] font-bold tracking-wide">
                AFRIQUE <span className="text-ice">FROID</span>
              </span>
              <span className="label-tech mt-1 block text-[0.55rem] text-white/45">Génie climatique · CVC</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `link-under relative pb-1 text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-ice" : "text-white/75 hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden bg-ice px-5 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:bg-frost hover:shadow-[0_8px_30px_-10px_rgba(25,181,216,0.8)] md:inline-block"
            >
              Demander une étude
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-ice hover:text-ice lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="blueprint absolute inset-0" aria-hidden="true" />
            <nav className="relative z-10 flex flex-1 flex-col justify-center px-8" aria-label="Menu mobile">
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={reduced ? undefined : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className={({ isActive }) =>
                        `font-display flex items-baseline gap-4 py-2.5 text-3xl font-bold tracking-tight transition-colors ${
                          isActive ? "text-ice" : "text-white hover:text-frost"
                        }`
                      }
                    >
                      <span className="label-tech text-ice/60">{String(i + 1).padStart(2, "0")}</span>
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={reduced ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 border-t border-white/10 pt-6"
              >
                <Link to="/contact" className="inline-block bg-ice px-6 py-3.5 text-sm font-semibold text-ink">
                  Demander une étude
                </Link>
                <p className="label-tech mt-6 text-white/40">
                  {company.phone}
                  <br />
                  {company.email}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
