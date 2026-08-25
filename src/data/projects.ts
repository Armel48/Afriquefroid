import { images } from "./company";

export interface KeyFigure {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  name: string;
  ref: string;
  sectorId: string;
  sectorLabel: string;
  location: string;
  technology?: string;
  equipment?: string;
  manufacturer?: string;
  duration?: string;
  power?: string;
  image: string;
  summary: string;
  highlight?: string;
  context: string;
  intervention: string;
  prestations: string[];
  technologies: string[];
  keyFigures: KeyFigure[];
  benefits: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "cnrom-grand-bassam",
    name: "CNROM — Grand-Bassam",
    ref: "PRJ-01",
    sectorId: "health",
    sectorLabel: "Santé",
    location: "Grand-Bassam, Côte d'Ivoire",
    technology: "CTA · Réseaux aérauliques & frigorifiques",
    image: images.cnrom,
    summary:
      "Lot CVC complet pour un établissement de santé : climatisation, ventilation, traitement d'air et réseaux, jusqu'aux cuisines professionnelles.",
    context:
      "Le CNROM de Grand-Bassam est un établissement de santé dont les exigences d'exploitation imposent un traitement d'air rigoureux et une continuité de service sans compromis. Les installations devaient couvrir des usages variés — zones de soins, locaux techniques et cuisines — avec des contraintes thermiques et aérauliques propres à chacun.",
    intervention:
      "Afrique Froid a pris en charge le lot climatique dans sa globalité : production de froid, distribution aéraulique, ventilation des cuisines et raccordements frigorifiques. Chaque zone a été traitée selon son usage, avec des réseaux dimensionnés pour la maintenance et l'évolutivité du bâtiment.",
    prestations: [
      "Climatisation",
      "Ventilation",
      "Traitement d'air",
      "Réseaux frigorifiques",
      "Réseaux aérauliques",
      "Centrales de traitement d'air",
      "Ventilation des cuisines",
    ],
    technologies: ["Centrales de traitement d'air", "Réseaux aérauliques galvanisés", "Réseaux frigorifiques", "Extraction cuisines"],
    keyFigures: [
      { value: "07", label: "Prestations intégrées" },
      { value: "CTA", label: "Centrales de traitement d'air" },
      { value: "100%", label: "Lot CVC couvert" },
    ],
    benefits: [
      "Une chaîne CVC complète, de la production à la diffusion",
      "Des cuisines ventilées conformes aux usages d'un établissement de santé",
      "Des réseaux pensés pour l'exploitation et la maintenance",
    ],
    featured: true,
  },
  {
    slug: "bloc-operatoire-mankono",
    name: "Bloc opératoire — Mankono",
    ref: "PRJ-02",
    sectorId: "health",
    sectorLabel: "Santé",
    location: "Mankono, Côte d'Ivoire",
    technology: "Plafonds soufflants · Filtration HEPA H14",
    equipment: "4 cassettes 4 voies · 2 caissons de ventilation",
    image: images.mankono,
    summary:
      "Traitement d'air pour environnement médical exigeant : plafonds soufflants, filtration HEPA H14 et climatisation redondante pour un bloc opératoire.",
    highlight: "Traitement d'air pour environnement médical exigeant",
    context:
      "Un bloc opératoire concentre les exigences les plus strictes du génie climatique : qualité microbiologique de l'air, balayage aéraulique de la zone opératoire, maîtrise des températures et redondance des équipements. Le projet de Mankono devait répondre à ces impératifs avec des moyens adaptés au contexte local.",
    intervention:
      "La salle a été équipée de plafonds soufflants au-dessus de la zone opératoire, alimentés par deux caissons de ventilation intégrant une filtration HEPA H14. Quatre cassettes 4 voies de 4 CV assurent le traitement thermique de la salle, avec une répartition étudiée pour éviter tout flux parasite sur le site opératoire.",
    prestations: [
      "Climatisation",
      "Ventilation",
      "Traitement d'air",
      "4 cassettes 4 voies de 4 CV",
      "2 caissons de ventilation",
      "Plafonds soufflants",
      "Filtration HEPA H14",
    ],
    technologies: ["Filtration HEPA H14", "Plafonds soufflants", "Cassettes 4 voies 4 CV", "Caissons de ventilation"],
    keyFigures: [
      { value: "H14", label: "Classe de filtration HEPA" },
      { value: "04", label: "Cassettes 4 voies de 4 CV" },
      { value: "02", label: "Caissons de ventilation" },
    ],
    benefits: [
      "Un air de classe maîtrisée au-dessus de la zone opératoire",
      "Un balayage aéraulique conçu pour limiter la contamination particulaire",
      "Une architecture simple à exploiter et à maintenir",
    ],
    featured: true,
  },
  {
    slug: "auchan",
    name: "Auchan",
    ref: "PRJ-03",
    sectorId: "retail",
    sectorLabel: "Grande distribution",
    location: "Côte d'Ivoire",
    technology: "Split à détente directe",
    equipment: "Gainables haute pression statique",
    manufacturer: "Samsung",
    duration: "20 jours",
    image: images.auchan,
    summary:
      "Climatisation d'un point de vente en gainables haute pression statique Samsung, livrée en vingt jours, exploitation incluse.",
    context:
      "La grande distribution impose deux contraintes majeures : un confort homogène sur de grands volumes ouverts, et des délais d'intervention très courts pour ne pas pénaliser l'exploitation du point de vente.",
    intervention:
      "Afrique Froid a déployé une architecture split à détente directe basée sur des unités gainables haute pression statique Samsung, permettant une diffusion d'air régulière sur l'ensemble de la surface de vente. Le chantier a été organisé pour cohabiter avec l'activité du site.",
    prestations: [
      "Étude & dimensionnement",
      "Fourniture des équipements",
      "Installation",
      "Mise en service",
    ],
    technologies: ["Split à détente directe", "Gainables haute pression statique", "Samsung"],
    keyFigures: [
      { value: "20", label: "Jours de chantier" },
      { value: "HP", label: "Haute pression statique" },
      { value: "DD", label: "Détente directe" },
    ],
    benefits: [
      "Un point de vente climatisé sans interruption d'exploitation",
      "Une diffusion homogène sur grand volume",
      "Un délai de livraison maîtrisé",
    ],
    featured: true,
  },
  {
    slug: "cabinet-assurance",
    name: "Cabinet d'assurance",
    ref: "PRJ-04",
    sectorId: "tertiary",
    sectorLabel: "Tertiaire",
    location: "Côte d'Ivoire",
    technology: "VRV",
    equipment: "Gainables moyenne pression statique",
    manufacturer: "Samsung",
    duration: "60 jours",
    power: "28 CV",
    image: images.cabinet,
    summary:
      "Système VRV Samsung de 28 CV en gainables moyenne pression statique pour des plateaux de bureaux haut standing.",
    context:
      "Un cabinet d'assurance attend de son environnement de travail une température stable, un fonctionnement silencieux et une intégration invisible dans les plafonds. Le projet combinait plusieurs plateaux de bureaux aux occupations variables.",
    intervention:
      "L'architecture retenue est un système VRV Samsung de 28 CV alimentant des unités gainables moyenne pression statique, réparties par zones d'occupation. La régulation permet un pilotage fin poste par poste, tout en conservant une exploitation centralisée.",
    prestations: [
      "Étude thermique",
      "Fourniture & installation VRV",
      "Réseau de gaines",
      "Régulation par zones",
      "Mise en service",
    ],
    technologies: ["VRV", "Gainables moyenne pression statique", "Samsung", "Régulation zonale"],
    keyFigures: [
      { value: "28", label: "CV — puissance VRV" },
      { value: "60", label: "Jours de chantier" },
      { value: "MP", label: "Moyenne pression statique" },
    ],
    benefits: [
      "Un confort stable et silencieux sur l'ensemble des plateaux",
      "Une intégration totalement invisible dans les faux plafonds",
      "Un pilotage par zones adapté aux occupations variables",
    ],
    featured: true,
  },
  {
    slug: "cnps-man",
    name: "CNPS — Man",
    ref: "PRJ-05",
    sectorId: "tertiary",
    sectorLabel: "Administration / Tertiaire",
    location: "Man, Côte d'Ivoire",
    technology: "VRV + Split",
    equipment: "Cassettes 4 voies",
    manufacturer: "Trane",
    duration: "30 jours",
    power: "20 CV",
    image: images.cnpsMan,
    summary:
      "Architecture mixte VRV et split Trane de 20 CV en cassettes 4 voies pour un bâtiment administratif régional.",
    context:
      "Les bâtiments administratifs régionaux combinent bureaux, guichets d'accueil du public et locaux annexes, avec des besoins de climatisation hétérogènes. Le projet de la CNPS à Man devait concilier robustesse, simplicité d'exploitation et budget maîtrisé.",
    intervention:
      "Afrique Froid a mis en œuvre une architecture hybride : un système VRV complété par des splits, avec une diffusion en cassettes 4 voies Trane particulièrement adaptée aux volumes de bureaux et d'accueil. L'ensemble a été livré en trente jours.",
    prestations: [
      "Étude & dimensionnement",
      "Fourniture Trane",
      "Installation VRV + split",
      "Mise en service",
    ],
    technologies: ["VRV", "Split", "Cassettes 4 voies", "Trane"],
    keyFigures: [
      { value: "20", label: "CV — puissance installée" },
      { value: "30", label: "Jours de chantier" },
      { value: "4V", label: "Cassettes 4 voies" },
    ],
    benefits: [
      "Une couverture complète des espaces d'accueil et de bureaux",
      "Une exploitation simple pour les équipes du site",
      "Un calendrier respecté sur un bâtiment occupé",
    ],
    featured: true,
  },
  {
    slug: "pavillon-presidentiel-lome",
    name: "Pavillon présidentiel — Lomé",
    ref: "PRJ-06",
    sectorId: "infrastructure",
    sectorLabel: "Infrastructure institutionnelle",
    location: "Lomé, Togo",
    technology: "VRV",
    equipment: "Gainables haute pression statique",
    image: images.pavillon,
    summary:
      "Conception et installation d'un système VRV en gainables haute pression statique pour un pavillon présidentiel au Togo.",
    context:
      "Un pavillon présidentiel impose un niveau de finition et de discrétion exceptionnel : équipements invisibles, fonctionnement silencieux, fiabilité absolue. Le projet, mené à Lomé, illustrait la capacité d'Afrique Froid à intervenir hors de Côte d'Ivoire.",
    intervention:
      "De la conception à l'installation, Afrique Froid a piloté un système VRV alimentant des unités gainables haute pression statique, intégrées dans les ouvrages de plafond du pavillon. Chaque salon et suite a fait l'objet d'une étude de diffusion spécifique.",
    prestations: ["Conception", "Études d'exécution", "Fourniture", "Installation", "Mise en service"],
    technologies: ["VRV", "Gainables haute pression statique", "Diffusion sur mesure"],
    keyFigures: [
      { value: "VRV", label: "Architecture retenue" },
      { value: "HP", label: "Haute pression statique" },
      { value: "Togo", label: "Intervention à l'international" },
    ],
    benefits: [
      "Un confort invisible, à la hauteur du standing du lieu",
      "Une conception sur mesure, pièce par pièce",
      "Une capacité d'intervention confirmée en Afrique de l'Ouest",
    ],
    featured: true,
  },
  {
    slug: "tsunami-restaurant",
    name: "Tsunami Restaurant",
    ref: "PRJ-07",
    sectorId: "hospitality",
    sectorLabel: "Restauration",
    location: "Côte d'Ivoire",
    image: images.tsunami,
    summary:
      "Climatisation et ventilation d'un restaurant, avec un soin particulier porté au confort thermique, à la qualité d'air et à l'intégration architecturale.",
    context:
      "Un restaurant combine des charges thermiques fortes — cuisines, affluence, baies vitrées — et une exigence esthétique totale : aucun équipement ne doit troubler l'ambiance du lieu.",
    intervention:
      "L'étude a porté autant sur la performance que sur l'intégration : diffusion discrète, niveaux sonores maîtrisés en salle, extraction et compensation adaptées aux cuisines. Le résultat : un air sain et une température stable, sans que la technique ne se voie ni ne s'entende.",
    prestations: [
      "Climatisation",
      "Ventilation",
      "Confort thermique",
      "Qualité de l'air",
      "Intégration architecturale",
    ],
    technologies: ["Diffusion discrète", "Acoustique maîtrisée", "Ventilation cuisines"],
    keyFigures: [
      { value: "Salle", label: "+ cuisines traitées" },
      { value: "QAI", label: "Qualité d'air suivie" },
      { value: "Sur mesure", label: "Intégration architecturale" },
    ],
    benefits: [
      "Un confort thermique stable en service continu",
      "Des nuisances sonores maîtrisées en salle",
      "Une intégration respectueuse du parti architectural",
    ],
    featured: false,
  },
  {
    slug: "byblos-hotel",
    name: "Byblos Hôtel",
    ref: "PRJ-08",
    sectorId: "hospitality",
    sectorLabel: "Hôtellerie",
    location: "Côte d'Ivoire",
    image: images.byblos,
    summary:
      "Travaux de climatisation pour un établissement hôtelier, au service du confort des chambres et des espaces communs.",
    context:
      "L'hôtellerie juge une installation climatique à deux critères : le silence en chambre et la disponibilité permanente. Les travaux menés au Byblos Hôtel répondaient à ces deux exigences, dans un établissement en exploitation.",
    intervention:
      "Afrique Froid a réalisé les travaux de climatisation de l'établissement : remplacement et mise à niveau des équipements, réglages de diffusion en chambre et dans les espaces communs, avec une organisation de chantier compatible avec l'accueil des clients.",
    prestations: ["Travaux de climatisation", "Réglages & mise au point", "Chantier en site occupé"],
    technologies: ["Climatisation hôtelière", "Diffusion en chambre"],
    keyFigures: [
      { value: "Hôtel", label: "Établissement en exploitation" },
      { value: "24/7", label: "Disponibilité visée" },
      { value: "0", label: "Interruption d'accueil" },
    ],
    benefits: [
      "Un sommeil préservé par des installations silencieuses",
      "Des travaux menés sans perturber les clients",
      "Une exploitation simplifiée pour l'équipe technique",
    ],
    featured: false,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
