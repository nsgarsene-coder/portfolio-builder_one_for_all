import type { TemplateInfo, CanvasData, CanvasElement } from "./types";

function makeId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function createDefaultCanvasData(overrides?: Partial<CanvasData["settings"]>, elements?: CanvasElement[]): CanvasData {
  return {
    elements: elements ?? [],
    pages: [{ id: makeId(), name: "Home", elementIds: [], order: 0 }],
    globalStyles: {},
    settings: {
      width: 1440,
      height: 900,
      backgroundColor: "#0f0f1a",
      fontFamily: "Inter",
      ...overrides,
    },
  };
}

export const TEMPLATES: TemplateInfo[] = [
  {
    id: "dev-minimal",
    name: "Developpeur Minimaliste",
    description: "Un portfolio epure et moderne pour les developpeurs, avec une mise en page centree sur les projets et les competences techniques.",
    category: "Developpement",
    thumbnail: "",
    tags: ["dev", "minimaliste", "code", "tech"],
  },
  {
    id: "designer-creative",
    name: "Designer Creatif",
    description: "Un portfolio vibrant et colore pour les designers, mettant en avant les realisations visuelles avec de grandes images.",
    category: "Design",
    thumbnail: "",
    tags: ["design", "creatif", "couleurs", "UI/UX"],
  },
  {
    id: "photographer",
    name: "Photographe",
    description: "Un portfolio en plein ecran avec une galerie immersive pour mettre en valeur les photographies.",
    category: "Photographie",
    thumbnail: "",
    tags: ["photo", "galerie", "plein ecran", "immersif"],
  },
  {
    id: "artist-illustrator",
    name: "Artiste / Illustrateur",
    description: "Un portfolio artistique avec un style de grille asymetrique pour presenter les illustrations et oeuvres d'art.",
    category: "Art",
    thumbnail: "",
    tags: ["art", "illustration", "creatif", "galerie"],
  },
  {
    id: "freelance",
    name: "Freelance Polyvalent",
    description: "Un portfolio professionnel et polyvalent avec des sections pour les services, temoignages et contact.",
    category: "Business",
    thumbnail: "",
    tags: ["freelance", "services", "professionnel", "polyvalent"],
  },
  {
    id: "agency-studio",
    name: "Agence / Studio",
    description: "Un portfolio d'agence avec une presentation d'equipe, des etudes de cas et une section clients.",
    category: "Business",
    thumbnail: "",
    tags: ["agence", "studio", "equipe", "clients"],
  },
  {
    id: "cv-interactive",
    name: "CV Interactif",
    description: "Un CV en ligne interactif avec une timeline, des competences animees et des sections telechargeable.",
    category: "Personnel",
    thumbnail: "",
    tags: ["CV", "resume", "interactif", "timeline"],
  },
  {
    id: "architect-3d",
    name: "Architecte / 3D",
    description: "Un portfolio elegant pour les architectes et artistes 3D avec de grandes images et des descriptions de projets.",
    category: "Architecture",
    thumbnail: "",
    tags: ["architecture", "3D", "projets", "elegant"],
  },
  {
    id: "videographer",
    name: "Videaste / Motion Designer",
    description: "Un portfolio centre sur la video avec des integrations de lecteurs et des showreels en arriere-plan.",
    category: "Video",
    thumbnail: "",
    tags: ["video", "motion", "showreel", "animation"],
  },
  {
    id: "startup-product",
    name: "Startup / Produit",
    description: "Un portfolio de type landing page pour presenter un produit ou une startup avec des sections hero, features et CTA.",
    category: "Startup",
    thumbnail: "",
    tags: ["startup", "produit", "landing", "SaaS"],
  },
];

export function getTemplateCanvasData(templateId: string): CanvasData {
  switch (templateId) {
    case "dev-minimal":
      return createDefaultCanvasData(
        { backgroundColor: "#0a0a0f", fontFamily: "Space Grotesk" },
        [
          { id: makeId(), type: "section", x: 0, y: 0, width: 1440, height: 500, rotation: 0, opacity: 1, zIndex: 0, locked: false, visible: true, props: { label: "Hero" }, styles: { backgroundColor: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }, children: [] },
          { id: makeId(), type: "text", x: 200, y: 150, width: 1040, height: 80, rotation: 0, opacity: 1, zIndex: 1, locked: false, visible: true, props: { content: "John Doe", tag: "h1" }, styles: { fontSize: "64px", fontWeight: "700", color: "#ffffff", textAlign: "center", fontFamily: "Space Grotesk" }, children: [] },
          { id: makeId(), type: "text", x: 300, y: 250, width: 840, height: 40, rotation: 0, opacity: 1, zIndex: 2, locked: false, visible: true, props: { content: "Full-Stack Developer", tag: "p" }, styles: { fontSize: "24px", fontWeight: "400", color: "#8b5cf6", textAlign: "center" }, children: [] },
          { id: makeId(), type: "section", x: 0, y: 520, width: 1440, height: 400, rotation: 0, opacity: 1, zIndex: 3, locked: false, visible: true, props: { label: "Projects" }, styles: { backgroundColor: "#111118", padding: "60px" }, children: [] },
          { id: makeId(), type: "text", x: 100, y: 550, width: 400, height: 50, rotation: 0, opacity: 1, zIndex: 4, locked: false, visible: true, props: { content: "Projets", tag: "h2" }, styles: { fontSize: "36px", fontWeight: "600", color: "#ffffff" }, children: [] },
          { id: makeId(), type: "shape", x: 100, y: 630, width: 380, height: 250, rotation: 0, opacity: 1, zIndex: 5, locked: false, visible: true, props: { shapeType: "rectangle", label: "Projet 1" }, styles: { backgroundColor: "#1a1a2e", borderRadius: "12px", border: "1px solid #2a2a3e" }, children: [] },
          { id: makeId(), type: "shape", x: 530, y: 630, width: 380, height: 250, rotation: 0, opacity: 1, zIndex: 6, locked: false, visible: true, props: { shapeType: "rectangle", label: "Projet 2" }, styles: { backgroundColor: "#1a1a2e", borderRadius: "12px", border: "1px solid #2a2a3e" }, children: [] },
          { id: makeId(), type: "shape", x: 960, y: 630, width: 380, height: 250, rotation: 0, opacity: 1, zIndex: 7, locked: false, visible: true, props: { shapeType: "rectangle", label: "Projet 3" }, styles: { backgroundColor: "#1a1a2e", borderRadius: "12px", border: "1px solid #2a2a3e" }, children: [] },
        ]
      );
    case "designer-creative":
      return createDefaultCanvasData(
        { backgroundColor: "#faf5ff", fontFamily: "Inter" },
        [
          { id: makeId(), type: "section", x: 0, y: 0, width: 1440, height: 600, rotation: 0, opacity: 1, zIndex: 0, locked: false, visible: true, props: { label: "Hero" }, styles: { background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center" }, children: [] },
          { id: makeId(), type: "text", x: 100, y: 200, width: 600, height: 100, rotation: 0, opacity: 1, zIndex: 1, locked: false, visible: true, props: { content: "Creative Designer", tag: "h1" }, styles: { fontSize: "72px", fontWeight: "800", color: "#ffffff" }, children: [] },
          { id: makeId(), type: "text", x: 100, y: 320, width: 500, height: 60, rotation: 0, opacity: 1, zIndex: 2, locked: false, visible: true, props: { content: "I craft beautiful digital experiences", tag: "p" }, styles: { fontSize: "22px", color: "rgba(255,255,255,0.85)" }, children: [] },
          { id: makeId(), type: "shape", x: 800, y: 100, width: 500, height: 400, rotation: 0, opacity: 1, zIndex: 3, locked: false, visible: true, props: { shapeType: "circle" }, styles: { backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "50%" }, children: [] },
        ]
      );
    case "photographer":
      return createDefaultCanvasData(
        { backgroundColor: "#000000", fontFamily: "Inter" },
        [
          { id: makeId(), type: "section", x: 0, y: 0, width: 1440, height: 900, rotation: 0, opacity: 1, zIndex: 0, locked: false, visible: true, props: { label: "Fullscreen Hero" }, styles: { backgroundColor: "#111111" }, children: [] },
          { id: makeId(), type: "text", x: 100, y: 400, width: 600, height: 80, rotation: 0, opacity: 1, zIndex: 1, locked: false, visible: true, props: { content: "Capturing Moments", tag: "h1" }, styles: { fontSize: "56px", fontWeight: "300", color: "#ffffff", letterSpacing: "4px", textTransform: "uppercase" }, children: [] },
          { id: makeId(), type: "shape", x: 100, y: 500, width: 80, height: 3, rotation: 0, opacity: 1, zIndex: 2, locked: false, visible: true, props: { shapeType: "line" }, styles: { backgroundColor: "#ffffff" }, children: [] },
        ]
      );
    default:
      return createDefaultCanvasData();
  }
}
