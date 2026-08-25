import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { company } from "../data/company";
import { PageHero, Reveal } from "../components/ui";

const projectTypes = [
  "Climatisation",
  "Ventilation",
  "Traitement d'air",
  "Froid industriel",
  "Régulation / GTB",
  "Maintenance & dépannage",
  "Autre",
];

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  type: string;
  message: string;
}

const empty: FormState = { name: "", company: "", email: "", phone: "", type: projectTypes[0], message: "" };

const inputClass =
  "w-full border border-line bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-steel/50 transition-all duration-300 focus:border-tech focus:outline-none focus:ring-2 focus:ring-tech/15";

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Veuillez indiquer votre nom.";
    if (!form.email.trim()) next.email = "Veuillez indiquer votre email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Adresse email invalide.";
    if (!form.message.trim()) next.message = "Décrivez brièvement votre projet.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Simulation d'envoi — à brancher sur votre backend / CRM.
    setSent(true);
  };

  return (
    <>
      <PageHero
        crumb="Contact"
        label="Contact"
        title={
          <>
            Parlons de <span className="text-frost">votre projet.</span>
          </>
        }
        intro="Étude, installation, maintenance ou simple question technique : notre équipe basée à Marcory, Abidjan, vous répond."
      >
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Phone, label: "Téléphone", value: company.phone, href: company.phoneHref },
            { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
            { icon: MapPin, label: "Siège", value: `${company.addressLines[0]} — ${company.city}`, href: undefined },
          ].map((c) => (
            <div key={c.label} className="border border-white/15 bg-abyss/50 p-5">
              <c.icon className="h-5 w-5 text-ice" aria-hidden="true" />
              <p className="label-tech mt-3 text-white/45">{c.label}</p>
              {c.href ? (
                <a href={c.href} className="mt-1 block text-sm font-semibold text-white transition-colors hover:text-ice">
                  {c.value}
                </a>
              ) : (
                <p className="mt-1 text-sm font-semibold text-white">{c.value}</p>
              )}
            </div>
          ))}
        </div>
      </PageHero>

      <section className="relative bg-mist py-16 md:py-24">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1.4fr_1fr]">
          {/* ——— Formulaire ——— */}
          <Reveal>
            <div className="border border-line bg-paper p-7 md:p-10">
              {sent ? (
                <div className="flex flex-col items-start py-10" role="status">
                  <span className="flex h-14 w-14 items-center justify-center bg-ink text-ice">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 className="font-display mt-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">
                    Demande enregistrée.
                  </h2>
                  <p className="mt-3 max-w-md leading-relaxed text-steel">
                    Merci {form.name.split(" ")[0]}. Votre demande « {form.type} » a bien été prise en compte.
                    Notre équipe revient vers vous à l'adresse <strong className="text-ink">{form.email}</strong> dans
                    les meilleurs délais.
                  </p>
                  <p className="label-tech mt-6 text-steel/60">
                    Réf. demande : AF-{new Date().getFullYear()}-{String(Math.floor(100 + Math.random() * 900))}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(empty);
                      setSent(false);
                    }}
                    className="mt-8 border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-tech hover:text-tech"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Demander une étude</h2>
                    <span className="label-tech text-steel/60">Réponse rapide</span>
                  </div>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="label-tech mb-2 block text-steel">
                        Nom complet *
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Awa Koné"
                        className={inputClass}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="company" className="label-tech mb-2 block text-steel">
                        Entreprise
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={set("company")}
                        placeholder="Nom de votre structure"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="label-tech mb-2 block text-steel">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="vous@entreprise.com"
                        className={inputClass}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="label-tech mb-2 block text-steel">
                        Téléphone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+225 …"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="type" className="label-tech mb-2 block text-steel">
                        Type de projet
                      </label>
                      <select id="type" value={form.type} onChange={set("type")} className={inputClass}>
                        {projectTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="label-tech mb-2 block text-steel">
                        Votre projet *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Contexte, surfaces, contraintes, échéances…"
                        className={`${inputClass} resize-y`}
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-steel/70">* Champs obligatoires. Vos données ne sont jamais cédées à des tiers.</p>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3 bg-ice px-8 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:bg-frost hover:shadow-[0_8px_30px_-10px_rgba(25,181,216,0.8)]"
                    >
                      Envoyer ma demande
                      <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* ——— Coordonnées & carte ——— */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="noise relative overflow-hidden bg-ink p-7 text-white">
                <div className="blueprint absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <p className="label-tech text-ice">{company.name}</p>
                  <p className="font-display mt-4 text-xl font-bold tracking-tight">
                    {company.addressLines[0]}
                    <br />
                    {company.addressLines[1]}
                  </p>
                  <p className="label-tech mt-4 text-white/45">
                    {company.coordinates}
                    <br />
                    RCCM {company.rccm}
                  </p>
                  <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    <a href={company.phoneHref} className="link-under flex items-center gap-3 text-sm font-semibold">
                      <Phone className="h-4 w-4 text-ice" aria-hidden="true" /> {company.phone}
                    </a>
                    <a href={`mailto:${company.email}`} className="link-under flex items-center gap-3 text-sm font-semibold">
                      <Mail className="h-4 w-4 text-ice" aria-hidden="true" /> {company.email}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="border border-line bg-paper p-2">
                <iframe
                  title="Localisation Afrique Froid — Marcory Zone 4, Abidjan"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-4.0036%2C5.2749%2C-3.9636%2C5.2949&layer=mapnik&marker=5.2849%2C-3.9836"
                  className="h-72 w-full border-0"
                  loading="lazy"
                />
                <p className="label-tech px-4 py-3 text-steel/70">Marcory Zone 4 — Abidjan, {company.country}</p>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="border border-line bg-paper p-5 text-sm leading-relaxed text-steel">
                Pour toute urgence de dépannage CVC ou frigorifique, privilégiez l'appel direct :{" "}
                <a href={company.phoneHref} className="font-semibold text-tech">
                  {company.phone}
                </a>
                .
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
