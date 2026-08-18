export interface Partner {
  name: string;
  specialty: string;
  technologies: string[];
  projects: string[];
  projectSlugs: string[];
}

/** Marques dont les équipements ont été utilisés sur des projets publiés. */
export const partners: Partner[] = [
  {
    name: "Samsung",
    specialty: "Systèmes à détente directe et VRV pour le retail et le tertiaire.",
    technologies: ["Split à détente directe", "Gainables haute & moyenne pression statique", "VRV"],
    projects: ["Auchan", "Cabinet d'assurance"],
    projectSlugs: ["auchan", "cabinet-assurance"],
  },
  {
    name: "Trane",
    specialty: "Solutions VRV, splits et cassettes pour le tertiaire et l'administration.",
    technologies: ["VRV", "Split", "Cassettes 4 voies"],
    projects: ["CNPS — Man"],
    projectSlugs: ["cnps-man"],
  },
  {
    name: "Daikin",
    specialty: "Technologies VRV/VRF et traitement d'air pour les projets exigeants.",
    technologies: ["VRV / VRF", "Gainables", "Centrales de traitement d'air"],
    projects: [],
    projectSlugs: [],
  },
  {
    name: "Midea",
    specialty: "Splits, cassettes et solutions de climatisation multi-segments.",
    technologies: ["Split", "Cassettes", "Gainables"],
    projects: [],
    projectSlugs: [],
  },
  {
    name: "Systemair",
    specialty: "Ventilation et composants aérauliques pour réseaux performants.",
    technologies: ["Caissons de ventilation", "Extraction", "Composants aérauliques"],
    projects: [],
    projectSlugs: [],
  },
];

export const partnerDisclaimer =
  "Les marques citées appartiennent à leurs propriétaires respectifs. Afrique Froid SARL est un intégrateur indépendant : la mention d'une marque reflète des équipements utilisés sur ses projets et ne constitue pas un partenariat commercial officiel.";
