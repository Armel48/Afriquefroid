/** Informations officielles Afrique Froid SARL — issues des publications publiques. */

const IMG = "https://image.qwenlm.ai/generated-images";

export const images = {
  hero: `${IMG}/1c59262c-757e-4e3c-a59b-f0c96103335e/_result.png`,
  about: `${IMG}/305a5754-40bc-49e1-8db1-f08470c311aa/_result.png`,
  cnrom: `${IMG}/b348124b-99c5-43d4-a965-fc9cd3c63847/_result.png`,
  mankono: `${IMG}/5f4b13a6-cb11-4d3a-b904-f8a6116f98ee/_result.png`,
  auchan: `${IMG}/bb7bc177-feb4-4a5e-8657-c5f4c92687f6/_result.png`,
  cabinet: `${IMG}/04674812-8a4c-43fd-a6ff-5aba8d17ba2b/_result.png`,
  cnpsMan: `${IMG}/00b6f219-0599-4245-aba5-a3e749f76dcd/_result.png`,
  pavillon: `${IMG}/9150c2e0-f2b4-482a-b2d7-11da0cf20ea0/_result.png`,
  tsunami: `${IMG}/d0bf140d-6c7e-472b-bfec-fde6bdab2a7e/_result.png`,
  byblos: `${IMG}/27b0991b-adbe-46af-9079-600af0d1190f/_result.png`,
};

export const company = {
  name: "Afrique Froid SARL",
  shortName: "Afrique Froid",
  slogan: "Des solutions CVC conçues pour les environnements les plus exigeants.",
  sloganAlt: "L'expertise CVC au service des environnements exigeants.",
  positioning:
    "Expert en génie climatique, climatisation, ventilation, traitement d'air et froid industriel en Afrique de l'Ouest.",
  founded: 2016,
  headquarters: "Abidjan, Marcory, Côte d'Ivoire",
  addressLines: ["Marcory Zone 4", "21 BP 384 Abidjan 21"],
  city: "Abidjan",
  country: "Côte d'Ivoire",
  phone: "+225 27 21 51 40 72",
  phoneHref: "tel:+2252721514072",
  email: "info@afriquefroid.com",
  sector: "HVAC / Climatisation / Réfrigération / Génie climatique",
  employees: "11–50",
  capital: "239 000 000 FCFA",
  rccm: "CI-ABJ-03-2023-M-10094",
  coordinates: "5.2849° N — 3.9836° O",
  linkedin: "https://www.linkedin.com/company/afrique-froid-sarl",
  region: "Afrique de l'Ouest",
};

export const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/services", label: "Services" },
  { to: "/secteurs", label: "Secteurs" },
  { to: "/realisations", label: "Réalisations" },
  { to: "/actualites", label: "Actualités" },
  { to: "/contact", label: "Contact" },
];

/** Afrique Froid en chiffres — données publiées. */
export const keyStats = [
  { value: 2016, suffix: "", label: "Année de création", sub: "Abidjan, Côte d'Ivoire", big: true },
  { value: 239, suffix: " M", label: "Capital social déclaré", sub: "FCFA", big: true },
  { value: 50, suffix: "", label: "Collaborateurs", sub: "effectif 11–50", big: true },
  { value: 250, suffix: " CV", label: "Puissance d'un projet VRV", sub: "détente directe", big: false },
  { value: 28, suffix: " CV", label: "Projet VRV", sub: "cabinet d'assurance", big: false },
  { value: 20, suffix: " CV", label: "Projet CNPS Man", sub: "VRV + split", big: false },
];

export const processSteps = [
  {
    num: "01",
    title: "Analyse du besoin",
    text: "Visite sur site, relevés et compréhension fine de vos contraintes d'usage, d'exploitation et de maintenance.",
  },
  {
    num: "02",
    title: "Étude & conception",
    text: "Choix des architectures CVC, plans d'exécution et spécifications adaptées à votre environnement.",
  },
  {
    num: "03",
    title: "Dimensionnement",
    text: "Bilans thermiques et aérauliques, calculs de puissances, sélection des équipements et des réseaux.",
  },
  {
    num: "04",
    title: "Installation",
    text: "Pose des équipements, tirage des réseaux frigorifiques et aérauliques dans le respect des règles de l'art.",
  },
  {
    num: "05",
    title: "Mise en service",
    text: "Commissioning, réglages, essais et mesures jusqu'à l'atteinte des performances contractuelles.",
  },
  {
    num: "06",
    title: "Maintenance",
    text: "Préventif, curatif et dépannage pour garantir la disponibilité et la longévité de vos installations.",
  },
];

export const methodology = [
  { step: "Étudier", text: "Bilans thermiques, relevés sur site, analyse des contraintes." },
  { step: "Concevoir", text: "Architectures CVC, plans et spécifications d'exécution." },
  { step: "Installer", text: "Pose soignée des équipements et des réseaux." },
  { step: "Mettre en service", text: "Réglages, essais et mesures de performance." },
  { step: "Maintenir", text: "Préventif et curatif, sur site et à distance." },
];
