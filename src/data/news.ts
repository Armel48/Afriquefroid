import { images } from "./company";

export type NewsCategory = "Chantier" | "Expertise" | "International";

export interface NewsItem {
  id: string;
  title: string;
  category: NewsCategory;
  period: string;
  excerpt: string;
  body: string[];
  projectSlug?: string;
  image: string;
}

export const news: NewsItem[] = [
  {
    id: "cnrom-grand-bassam",
    title: "CNROM de Grand-Bassam : un lot CVC complet pour un établissement de santé",
    category: "Chantier",
    period: "Livraison récente",
    excerpt:
      "Climatisation, ventilation, traitement d'air, réseaux frigorifiques et aérauliques, centrales de traitement d'air et ventilation des cuisines : retour sur un lot technique mené de bout en bout.",
    body: [
      "Le CNROM de Grand-Bassam illustre la capacité d'Afrique Froid à prendre en charge un lot climatique complet sur un établissement de santé. Le périmètre couvrait la climatisation, la ventilation, le traitement d'air, les réseaux frigorifiques et aérauliques, les centrales de traitement d'air et la ventilation des cuisines.",
      "Sur ce type d'ouvrage, la coordination entre zones de soins, locaux techniques et cuisines est déterminante. Chaque réseau a été dimensionné et tracé pour rester exploitable et maintenable dans la durée.",
      "Ce projet confirme notre savoir-faire sur les environnements de santé, où la continuité de service et la qualité d'air sont des exigences non négociables.",
    ],
    projectSlug: "cnrom-grand-bassam",
    image: images.cnrom,
  },
  {
    id: "bloc-mankono-hepa",
    title: "Bloc opératoire de Mankono : filtration HEPA H14 et plafonds soufflants",
    category: "Chantier",
    period: "Livraison récente",
    excerpt:
      "Quatre cassettes 4 voies de 4 CV, deux caissons de ventilation et un plafond soufflant avec filtration HEPA H14 : le traitement d'air d'un bloc opératoire exigeant.",
    body: [
      "Pour le bloc opératoire de Mankono, l'enjeu était de garantir un air de qualité maîtrisée au-dessus de la zone opératoire. La solution combine plafonds soufflants, deux caissons de ventilation avec filtration HEPA H14 et quatre cassettes 4 voies de 4 CV pour le traitement thermique.",
      "La filtration HEPA H14 est la classe de référence pour les environnements médicaux sensibles : elle retient les particules les plus fines et participe directement à la maîtrise du risque infectieux.",
      "L'architecture retenue reste volontairement simple à exploiter, pour que les équipes locales puissent en assurer le suivi avec les moyens du bord.",
    ],
    projectSlug: "bloc-operatoire-mankono",
    image: images.mankono,
  },
  {
    id: "auchan-20-jours",
    title: "Grande distribution : un point de vente équipé en vingt jours",
    category: "Chantier",
    period: "Livraison récente",
    excerpt:
      "Pour Auchan, Afrique Froid a déployé des gainables haute pression statique Samsung en split à détente directe — chantier mené en vingt jours, en coactivité avec l'exploitation.",
    body: [
      "Équiper un point de vente en exploitation impose une organisation millimétrée : approvisionnements anticipés, phasage par zones, interventions hors horaires d'ouverture quand nécessaire.",
      "Le choix des gainables haute pression statique Samsung en split à détente directe permet une diffusion homogène sur la surface de vente, avec des unités intérieures dissimulées en plafond.",
      "Vingt jours entre le démarrage et la mise en service : un délai qui témoigne de la préparation en amont autant que de l'exécution sur site.",
    ],
    projectSlug: "auchan",
    image: images.auchan,
  },
  {
    id: "pavillon-lome",
    title: "Lomé : conception et installation VRV pour un pavillon présidentiel",
    category: "International",
    period: "Projet international",
    excerpt:
      "Afrique Froid intervient au Togo : un système VRV en gainables haute pression statique, conçu et installé pour un pavillon présidentiel à Lomé.",
    body: [
      "Ce projet mené à Lomé illustre la capacité d'Afrique Froid à exporter son savoir-faire en Afrique de l'Ouest, de la conception à la mise en service.",
      "Le pavillon a été équipé d'un système VRV alimentant des gainables haute pression statique, avec une diffusion étudiée pièce par pièce pour respecter les ouvrages de finition et les niveaux sonores attendus dans un lieu d'exception.",
      "Les projets institutionnels exigent une rigueur documentaire et une discrétion d'exécution particulières — deux dimensions que nos équipes cultivent chantier après chantier.",
    ],
    projectSlug: "pavillon-presidentiel-lome",
    image: images.pavillon,
  },
  {
    id: "exigences-medicales",
    title: "Filtration HEPA et plafonds soufflants : nos exigences en milieu médical",
    category: "Expertise",
    period: "Savoir-faire",
    excerpt:
      "Bloc opératoire, salle à environnement contrôlé : pourquoi la filtration HEPA H14 et la diffusion par plafond soufflant sont au cœur de nos conceptions hospitalières.",
    body: [
      "En milieu médical, l'air est un vecteur de maîtrise du risque. Notre approche repose sur trois piliers : un balayage aéraulique vertical de la zone sensible, une filtration terminale haute efficacité et un contrôle des flux entre locaux.",
      "Le plafond soufflant délivre un flux descendant homogène au-dessus de la zone opératoire, tandis que la filtration HEPA H14 retient les particules submicroniques en amont de la diffusion.",
      "Chaque conception est accompagnée d'un dossier d'exécution précis : débits, pressions, implantation des terminaux et consignes de maintenance, pour que la performance conçue soit la performance exploitée.",
    ],
    image: images.mankono,
  },
  {
    id: "vrv-ou-dd",
    title: "VRV ou détente directe : choisir la bonne architecture CVC",
    category: "Expertise",
    period: "Savoir-faire",
    excerpt:
      "28 CV en VRV pour un cabinet d'assurance, split à détente directe pour un supermarché : le choix d'architecture dépend de l'usage, des longueurs de liaisons et de l'exploitation visée.",
    body: [
      "Il n'existe pas de système universel. Un plateau de bureaux multi-zones avec de longues liaisons frigorifiques appellera un VRV, capable de piloter finement chaque unité intérieure. Une grande surface ouverte privilégiera la simplicité et la réactivité du split à détente directe en gainables.",
      "Nos études comparent les architectures sur des critères concrets : puissances réelles, longueurs et dénivelés admissibles, consommation en exploitation, maintenabilité et budget global.",
      "C'est cette lecture au cas par cas qui a conduit à retenir 28 CV en VRV Samsung pour un cabinet d'assurance, 20 CV en VRV + split Trane pour la CNPS de Man, et du split à détente directe pour Auchan.",
    ],
    image: images.cabinet,
  },
];
