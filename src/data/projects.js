import { asset } from "@/lib/asset";
import { splitLocale } from "@/lib/locale";
import { projectEnglish } from "@/data/project-en";

export const projectDetails = {
  wasto: {
    local: true,
    year: "2026",
    cover: asset("projects/wasto.webp"),
    title:
      "Wast'O — application citoyenne de tri des déchets (déployée pour la CINOR)",
    tag: "Développeur",
    tagline:
      "Chatbot IA intégré, scanner de code-barres, parcours d'onboarding, maintenance et debug.",
    category: "personnel",
    schematic: "nodes",
    stack: ["Chatbot IA", "Code-barres", "Onboarding", "Maintenance"],
    context:
      "Wast'O est une application citoyenne de tri des déchets, déployée pour la CINOR. J'y suis intervenu comme développeur : chatbot IA intégré, scanner de code-barres, parcours d'onboarding, puis maintenance et debug.",
    objectives: [
      "Intégrer le chatbot IA à l'application",
      "Développer le scanner de code-barres",
      "Construire le parcours d'onboarding",
      "Assurer la maintenance et le debug",
    ],
    skills: [
      "Intégration d'un chatbot",
      "Lecture de code-barres",
      "Parcours d'onboarding",
      "Debug et maintenance",
    ],
    results: [
      "Application déployée pour la CINOR",
      "Chatbot, scanner et onboarding livrés",
    ],
    nextSteps: ["Poursuivre la maintenance du parcours citoyen"],
    architecture: "Chatbot · scan · onboarding",
    perf: "Déployée",
    tests: "Maintenance",
  },
  "S.I.N.D.I.A": {
    title: "S.I.N.D.I.A",
    tag: "Assistant IA local",
    tagline:
      "Le LLM comprend, une couche déterministe décide, les outils exécutent et la mémoire ancre les réponses.",
    category: "personnel",
    schematic: "nodes",
    cover: asset("projects/S.I.N.D.I.A.webp"),
    stack: ["Python", "FastAPI", "React", "Ollama"],
    context:
      "S.I.N.D.I.A est un assistant local. Le modèle de langage comprend la demande, une couche déterministe (ensembles, relations, routage) décide, les outils exécutent (code, calcul, PDF) et la mémoire ancre les réponses : PostgreSQL, RAG avec Qdrant, Neo4j.",
    objectives: [
      "Séparer compréhension, décision et exécution",
      "Router chaque demande par une couche déterministe",
      "Exécuter des outils : code, calcul, PDF",
      "Ancrer les réponses dans SQL, un index RAG et un graphe",
    ],
    skills: ["Orchestration LLM locale", "Couche déterministe", "Outils et mémoire"],
    results: [
      "Chaîne Entrée, Déterminisme, Outils, Mémoire",
      "Inférence locale avec Ollama",
      "Mémoire PostgreSQL, Qdrant et Neo4j",
    ],
    nextSteps: ["Étendre les outils", "Affiner le routage déterministe"],
    architecture: "Entrée → Déterminisme → Outils → Mémoire",
    perf: "Ollama local",
    tests: "Atelier",
  },
  "01-rag-knowledge-bot": {
    title: "RAG Knowledge Bot",
    tag: "RAG & citations",
    tagline:
      "Chatbot de recherche documentaire : chaque réponse cite sa source.",
    category: "personnel",
    schematic: "chart",
    cover: asset("projects/01-rag-knowledge-bot.webp"),
    stack: ["Python", "FastAPI", "React", "Qdrant", "Ollama"],
    context:
      "Chatbot de recherche documentaire. Les fichiers (PDF, Markdown, HTML) sont découpés, transformés en embeddings et indexés dans Qdrant. Le prompt impose les citations : chaque affirmation renvoie vers une source et une page. Le widget web est en React et TypeScript, les modèles tournent en local via Ollama.",
    objectives: [
      "Découper les documents en segments récupérables",
      "Indexer les embeddings dans Qdrant",
      "Répondre à partir des extraits les plus proches",
      "Citer la source et la page de chaque affirmation",
    ],
    skills: ["RAG", "Embeddings", "FastAPI", "React"],
    results: [
      "Pipeline documents, découpe, embeddings, Qdrant, citations",
      "Widget web intégrable",
      "Modèles et embeddings locaux via Ollama",
    ],
    nextSteps: ["Élargir les formats de documents", "Affiner le découpage"],
    architecture: "Docs → Chunks → Qdrant → Citations",
    perf: "Ollama local",
    tests: "Atelier",
  },
  "chatbot-architectures-showcase": {
    title: "Chatbot Architectures",
    tag: "Architectures de chatbots",
    tagline:
      "Cinq paradigmes : RAG cité, agent SQL, omnicanal, bot local, agent neuro-symbolique.",
    category: "personnel",
    schematic: "nodes",
    cover: asset("projects/chatbot-architectures-showcase.webp"),
    stack: ["Docker", "Qdrant", "PostgreSQL", "Redis"],
    context:
      "Porte d'entrée d'une collection d'architectures de chatbots, avec une infra Docker partagée (Qdrant, PostgreSQL, Redis). Chaque paradigme a son dépôt. Les démos RAG à citations et agent SQL sont livrées ; l'omnicanal, le bot local et l'agent neuro-symbolique sont prévus.",
    objectives: [
      "Comparer des architectures de chatbot de production",
      "Partager Qdrant, PostgreSQL et Redis",
      "Garder une architecture par dépôt",
      "Documenter les citations sourcées et les tools",
    ],
    skills: ["Architecture", "Docker", "RAG", "Agents"],
    results: [
      "Carte de cinq paradigmes",
      "Infra Docker partagée",
      "Démos RAG et agent SQL",
    ],
    nextSteps: ["Livrer l'omnicanal, le bot local et l'agent neuro-symbolique"],
    architecture: "Hub · Docker Compose",
    perf: "Local",
    tests: "Démos",
  },
  "kasa-project": {
    title: "Kasa",
    tag: "Application React",
    tagline:
      "SPA de location immobilière : routage dynamique, galerie et composants réutilisables.",
    category: "formation",
    schematic: "bars",
    stack: ["React", "React Router", "Vite", "TypeScript"],
    context:
      "Kasa modernise une plateforme de location entre particuliers. Le brief imposait une SPA React fidèle aux maquettes.",
    objectives: [
      "Découper l'interface en composants réutilisables",
      "Router les pages Logement, À propos et 404",
      "Consommer une source de données logements",
      "Garantir un rendu responsive",
    ],
    skills: [
      "Architecture de composants React",
      "Routage",
      "Intégration de maquettes",
    ],
    results: [
      "SPA complète avec routes dynamiques",
      "Galerie et collapses accessibles",
    ],
    nextSteps: ["Tests de routing", "Optimiser le LCP"],
    architecture: "SPA · React Router",
    perf: "Vite",
    tests: "À brancher",
    snippet:
      "const { id } = useParams(); return <LodgingCard housing={getById(id)} />;",
  },
  ArgentBank: {
    title: "Argent Bank",
    tag: "Application bancaire",
    tagline:
      "Front-end bancaire : authentification JWT, état global et routes protégées.",
    category: "formation",
    schematic: "nodes",
    stack: ["React", "Redux", "REST API", "JWT"],
    context:
      "Argent Bank avait besoin d'une application bancaire moderne branchée sur une API REST.",
    objectives: [
      "Implémenter le flux JWT",
      "Centraliser l'état utilisateur",
      "Mettre à jour le profil",
      "Protéger les routes privées",
    ],
    skills: ["État global", "Appels API", "Sécurité front"],
    results: [
      "Parcours login → profil opérationnel",
      "Session cohérente au rechargement",
    ],
    nextSteps: ["CRUD des transactions", "Tests d'intégration auth"],
    architecture: "Redux · JWT",
    perf: "Routes lazy",
    tests: "Manuels",
    snippet: "dispatch(loginUser({ email, password }));",
  },
  "Simulateur-Physique-Vaisseau": {
    title: "Simulateur DSTV-80",
    tag: "Simulation 3D",
    tagline:
      "Simulateur web 3D : mécanique classique, trajectoires orbitales Terre–Mars et plans d'ingénierie.",
    category: "personnel",
    schematic: "chart",
    stack: ["TypeScript", "React Three Fiber", "Physique"],
    context:
      "Projet personnel d'exploration : visualiser la physique (tir parabolique, circulaire, MRUA) et un vaisseau interplanétaire DSTV-80.",
    objectives: [
      "Quatre modes de simulation interactive",
      "Trajectoire Hohmann Terre–Mars",
      "Export de plans SVG/PNG",
      "Interface bilingue FR/EN",
    ],
    skills: ["Rendu 3D", "Modélisation physique", "i18n"],
    results: [
      "Modes de simulation opérationnels",
      "Télémétrie temps réel",
      "Δv Hohmann documenté (6,80 km/s)",
    ],
    nextSteps: ["Scénarios de mission supplémentaires", "Tests des solveurs"],
    architecture: "R3F · TypeScript",
    perf: "Temps réel",
    tests: "Atelier",
  },
  "Booster-Simulator": {
    title: "Booster Simulator",
    tag: "Simulation & RL",
    tagline:
      "Atterrissage vertical 6-DOF d'un booster : PID + Soft Actor-Critic, inférence C++ à 60 FPS.",
    category: "personnel",
    schematic: "chart",
    stack: ["C++", "OpenGL", "PyTorch", "Reinforcement Learning"],
    context:
      "Simuler l'atterrissage d'un booster type Falcon sous vent violent, en entraînant un agent SAC puis en l'exportant vers un moteur C++ léger.",
    objectives: [
      "Modèle physique 6-DOF (masse variable, traînée, grid fins)",
      "Contrôle hybride PID + SAC",
      "Curriculum d'apprentissage en 6 étapes",
      "Rendu OpenGL temps réel",
    ],
    skills: ["Physique numérique", "RL", "C++ / OpenGL"],
    results: [
      "Autopilote capable de gérer des vents extrêmes",
      "Poids PyTorch exportés vers un réseau C++ custom",
      "Simulation RK4 à 60 FPS",
    ],
    nextSteps: ["Élargir le domaine de vent", "Interface de replay"],
    architecture: "Python train · C++ runtime",
    perf: "60 FPS",
    tests: "Curriculum SAC",
  },
};
export function detailsToProject(repoName, details, githubUrl, year) {
  const locales = splitLocale(details, projectEnglish[repoName]);
  return {
    id: repoName,
    title: details.title,
    tagline: locales.fr.tagline,
    tag: locales.fr.tag,
    schematic: details.schematic,
    category: details.category,
    year,
    stack: locales.fr.stack,
    context: locales.fr.context,
    objectives: locales.fr.objectives,
    skills: locales.fr.skills,
    results: locales.fr.results,
    nextSteps: locales.fr.nextSteps,
    architecture: locales.fr.architecture,
    perf: locales.fr.perf,
    tests: locales.fr.tests,
    snippet: details.snippet,
    locales,
    cover: Object.hasOwn(details, "cover")
      ? details.cover || undefined
      : asset(`projects/${repoName}.webp`),
    links: {
      ...(githubUrl ? { github: githubUrl } : {}),
      ...(details.demo ? { demo: details.demo } : {}),
    },
  };
}
export const projectOrder = [
  "wasto",
  "S.I.N.D.I.A",
  "01-rag-knowledge-bot",
  "chatbot-architectures-showcase",
  "Booster-Simulator",
  "kasa-project",
  "ArgentBank",
  "Simulateur-Physique-Vaisseau",
];
export function sortProjects(projects) {
  const rank = new Map(projectOrder.map((id, index) => [id, index]));
  return projects
    .filter((project) => rank.has(project.id))
    .sort((a, b) => rank.get(a.id) - rank.get(b.id));
}
const schematics = ["bars", "nodes", "chart", "buffer"];
export function fallbackProject(
  repoName,
  githubUrl,
  language,
  description,
  year,
) {
  const index = repoName.length % schematics.length;
  const title = repoName.replaceAll("_", " ").replaceAll("-", " ");
  const locales = {
    fr: {
      tagline: description ?? `Dépôt GitHub ${repoName}.`,
      tag: language ?? "GitHub",
      stack: language ? [language] : ["GitHub"],
      context: description ?? "Projet public hébergé sur GitHub.",
      objectives: ["Consulter le dépôt pour le détail des objectifs"],
      skills: language ? [language] : ["Développement"],
      results: ["Code source public"],
      nextSteps: ["Enrichir la fiche depuis le README"],
      architecture: language ?? "N/A",
      perf: "N/A",
      tests: "N/A",
    },
    en: {
      tagline: description ?? `GitHub repository ${repoName}.`,
      tag: language ?? "GitHub",
      stack: language ? [language] : ["GitHub"],
      context: description ?? "Public project hosted on GitHub.",
      objectives: ["See the repository for the detailed objectives"],
      skills: language ? [language] : ["Development"],
      results: ["Public source code"],
      nextSteps: ["Expand this sheet from the README"],
      architecture: language ?? "N/A",
      perf: "N/A",
      tests: "N/A",
    },
  };
  return {
    id: repoName,
    title,
    ...locales.fr,
    schematic: schematics[index] ?? "bars",
    category: "personnel",
    year,
    locales,
    cover: asset(`projects/${repoName}.webp`),
    links: { github: githubUrl },
  };
}
export const fallbackProjects = sortProjects(
  Object.entries(projectDetails).map(([repoName, details]) =>
    detailsToProject(
      repoName,
      details,
      details.local ? null : `https://github.com/vinapol/${repoName}`,
      details.year ?? "2026",
    ),
  ),
);
