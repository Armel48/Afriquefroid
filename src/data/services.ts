export type ServiceIcon =
  | "climate"
  | "ventilation"
  | "air"
  | "cold"
  | "control"
  | "install"
  | "maintenance";

export interface Service {
  id: ServiceIcon;
  code: string;
  title: string;
  tagline: string;
  description: string;
  items: string[];
}

export const services: Service[] = [
  {
    id: "climate",
    code: "S.01",
    title: "Climatisation",
    tagline: "Du split au chiller, l'architecture de froid adaptée à chaque bâtiment.",
    description:
      "Conception, fourniture et installation de systèmes de climatisation à détente directe ou indirecte, pour le résidentiel, le tertiaire et l'industrie.",
    items: [
      "Split & split gainable",
      "Cassettes 4 voies",
      "VRV / VRF",
      "Rooftop",
      "Chiller",
      "Détente directe",
      "Détente indirecte",
    ],
  },
  {
    id: "ventilation",
    code: "S.02",
    title: "Ventilation",
    tagline: "Des réseaux aérauliques dimensionnés pour un air maîtrisé.",
    description:
      "Ventilation mécanique, extraction et amenée d'air neuf, avec des réseaux aérauliques conçus pour la performance et la pérennité.",
    items: [
      "Ventilation mécanique",
      "Extraction",
      "Amenée d'air neuf",
      "Réseaux aérauliques",
      "Locaux techniques",
      "Cuisines professionnelles",
    ],
  },
  {
    id: "air",
    code: "S.03",
    title: "Traitement d'air",
    tagline: "La qualité d'air des environnements sensibles, sous contrôle.",
    description:
      "Centrales de traitement d'air ordinaires et hygiéniques, filtration haute efficacité et solutions dédiées aux établissements de santé.",
    items: [
      "Centrales de traitement d'air",
      "CTA hygiéniques",
      "Filtration",
      "Filtration HEPA",
      "Environnements sensibles",
      "Établissements de santé",
    ],
  },
  {
    id: "cold",
    code: "S.04",
    title: "Froid industriel",
    tagline: "Des installations frigorifiques fiables, du commercial à l'industriel.",
    description:
      "Chambres froides, installations frigorifiques commerciales et industrielles, avec une maintenance dédiée pour sécuriser la chaîne du froid.",
    items: [
      "Chambres froides",
      "Installations frigorifiques",
      "Froid commercial",
      "Froid industriel",
      "Maintenance frigorifique",
    ],
  },
  {
    id: "control",
    code: "S.05",
    title: "Régulation & automatisation",
    tagline: "Piloter la performance, consigne après consigne.",
    description:
      "Régulation HVAC, GTB et domotique pour un contrôle fin des équipements, des consommations et du confort.",
    items: [
      "Régulation HVAC",
      "Automatisation",
      "GTB",
      "Domotique",
      "Contrôle des équipements",
    ],
  },
  {
    id: "install",
    code: "S.06",
    title: "Installation & mise en service",
    tagline: "De l'étude au commissioning, un projet livré clé en main.",
    description:
      "Études, conception, dimensionnement, fourniture, installation et mise en service — jusqu'au troubleshooting des installations existantes.",
    items: [
      "Études & conception",
      "Dimensionnement",
      "Fourniture",
      "Installation",
      "Commissioning",
      "Troubleshooting",
    ],
  },
  {
    id: "maintenance",
    code: "S.07",
    title: "Maintenance & dépannage",
    tagline: "La disponibilité de vos installations, dans la durée.",
    description:
      "Maintenance préventive et curative, diagnostics et dépannage des parcs immobiliers et industriels, en Côte d'Ivoire et en Afrique de l'Ouest.",
    items: [
      "Maintenance préventive",
      "Maintenance curative",
      "Diagnostic",
      "Dépannage",
      "Parcs immobiliers & industriels",
    ],
  },
];
