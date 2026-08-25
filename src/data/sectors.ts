export type SectorIcon =
  | "health"
  | "tertiary"
  | "industry"
  | "hospitality"
  | "retail"
  | "residential"
  | "infrastructure";

export interface Sector {
  id: SectorIcon;
  name: string;
  tagline: string;
  description: string;
  environments: string[];
  services: string[];
}

export const sectors: Sector[] = [
  {
    id: "health",
    name: "Santé",
    tagline: "Des environnements à risque maîtrisé, où l'air est un enjeu vital.",
    description:
      "Traitement d'air contrôlé, filtration haute efficacité et pressions différentielles pour les espaces de soins les plus critiques.",
    environments: ["Hôpitaux", "Blocs opératoires", "Centres médicaux", "Salles à environnement contrôlé"],
    services: ["Traitement d'air", "Filtration HEPA", "Ventilation", "Climatisation"],
  },
  {
    id: "tertiary",
    name: "Tertiaire",
    tagline: "Le confort thermique comme standard de vos espaces de travail.",
    description:
      "Systèmes VRV et gainables intégrés avec discrétion pour les bureaux, immeubles et administrations.",
    environments: ["Bureaux", "Immeubles", "Administrations", "Cabinets professionnels"],
    services: ["Climatisation VRV", "Gainables", "Régulation", "Maintenance"],
  },
  {
    id: "industry",
    name: "Industrie",
    tagline: "Des process au frais, des locaux techniques sous contrôle.",
    description:
      "Froid industriel, ventilation des locaux techniques et climatiseurs de process pour les environnements productifs.",
    environments: ["Installations industrielles", "Locaux techniques", "Process & production"],
    services: ["Froid industriel", "Ventilation", "Régulation", "Maintenance"],
  },
  {
    id: "hospitality",
    name: "Hôtellerie & restauration",
    tagline: "Un confort silencieux, au service de l'expérience client.",
    description:
      "Climatisation discrète et ventilation des cuisines pour les hôtels, restaurants et espaces de réception.",
    environments: ["Hôtels", "Restaurants", "Espaces de réception"],
    services: ["Climatisation", "Ventilation cuisines", "Confort thermique"],
  },
  {
    id: "retail",
    name: "Grande distribution",
    tagline: "Des surfaces de vente fraîches, des délais d'intervention courts.",
    description:
      "Équipement rapide de points de vente en gainables haute pression statique et froid commercial.",
    environments: ["Supermarchés", "Grandes surfaces", "Locaux commerciaux"],
    services: ["Split à détente directe", "Gainables HP", "Froid commercial"],
  },
  {
    id: "residential",
    name: "Résidentiel",
    tagline: "Le haut standing commence par un air intérieur maîtrisé.",
    description:
      "Solutions gainables et VRV pour les villas, résidences et immeubles résidentiels exigeants.",
    environments: ["Immeubles résidentiels", "Villas", "Résidences haut standing"],
    services: ["Split gainable", "VRV résidentiel", "Domotique"],
  },
  {
    id: "infrastructure",
    name: "Infrastructures",
    tagline: "Des projets institutionnels menés avec rigueur documentaire.",
    description:
      "Aéroports, bâtiments publics et projets institutionnels, en conception-installation jusqu'à la mise en service.",
    environments: ["Aéroports", "Infrastructures publiques", "Projets institutionnels"],
    services: ["Études & conception", "VRV", "Commissioning"],
  },
];
