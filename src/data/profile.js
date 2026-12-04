import { asset } from "@/lib/asset";

export const profile = {
  firstName: "Moïse",
  lastName: "Techer",
  role: "Développeur React & intégrateur IA",
  location: "Paris, Île-de-France",
  stackHighlights: ["React", "TypeScript", "Python", "RAG", "LLM locaux"],
  headline:
    "Des applications web React, avec des assistants IA qui citent leurs sources.",
  summary:
    "Développeur freelance à Paris. Je construis des applications React et TypeScript, et j'y ajoute des chatbots RAG, des agents IA et des LLM locaux.",
  philosophyQuote:
    "La clarté d'un système ne provient pas de l'accumulation d'éléments décoratifs, mais de l'élimination rigoureuse de toute friction inutile.",
  philosophyBody: [
    "Mon travail privilégie la lisibilité typographique, des espacements réguliers et un HTML sémantique : chaque composant a une raison d'exister, chaque interaction un état clavier.",
    "Je découpe, j'estime, je documente. Même réflexe dans le code : données séparées de l'UI, états d'erreur visibles, lecteurs d'écran traités comme des utilisateurs premiers.",
  ],
  email: "techermoisearhel@gmail.com",
  cvUrl: asset("cv-moise-techer.pdf"),
  githubHandle: "vinapol",
  linkedinHandle: "moïse-techer",
  offersUrl: "https://vinapol.github.io/site-offre/",
  links: [
    { id: "github", label: "GitHub", href: "https://github.com/vinapol" },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mo%C3%AFse-techer-36a168328",
    },
    { id: "email", label: "Email", href: "mailto:techermoisearhel@gmail.com" },
    {
      id: "offers",
      label: "Offres",
      href: "https://vinapol.github.io/site-offre/",
    },
  ],
  principles: [
    {
      title: "Contrat de lecture",
      body: "Contraste supérieur à 4.5:1 (AA) pour tous les textes fondamentaux.",
    },
    {
      title: "Zéro friction",
      body: "Données isolées, composants réutilisables, états d'erreur explicites.",
    },
  ],
};
export const navItems = [
  { id: "projets", href: "#projets", label: "Projets" },
  { id: "philosophie", href: "#philosophie", label: "Philosophie" },
  { id: "parcours", href: "#parcours", label: "Parcours" },
];
