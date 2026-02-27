# Portfolio Builder 

> **Status : En développement actif** — MVP fonctionnel, nouvelles fonctionnalités en cours d'intégration.

Un éditeur visuel de portfolios **no-code / low-code** qui génère du code propre et exportable en temps réel. Conçu pour que n'importe qui — développeur ou non — puisse créer un portfolio professionnel sans toucher à une ligne de code, tout en ayant la puissance d'un outil de développement derrière le rideau.

---

##  Vision du Projet

L'idée est simple : **Canva, mais pour les portfolios web**. Chaque élément que tu déplaces, redimensionnes ou styles sur le canvas génère du vrai code (HTML, CSS, React) en arrière-plan. Tu travailles visuellement, le système code intelligemment.

Tout point de la page est interactif. Un clic droit n'importe où ouvre un menu contextuel avec toutes les options disponibles : ajout d'éléments, imports, interactions, et bientôt — un assistant IA intégré.

---

##  Fonctionnalités Actuelles (MVP)

### Éditeur Visuel
- **Canvas libre** — drag & drop, redimensionnement, repositionnement libre de tous les éléments
- **Menu contextuel universel** — clic droit n'importe où pour accéder à toutes les options
- **Undo / Redo** — navigation complète dans l'historique des actions
- **Zoom & Navigation** — exploration fluide du canvas à toutes les échelles
- **Gestion des calques** — contrôle du z-index et de l'ordre des éléments

### Outils de Design
- Texte (styles de police, tailles, couleurs)
- Images (import local & URL)
- Vidéo & Audio (import / embed)
- Formes géométriques (cercle, carré, rectangle, triangle...)
- Pinceau & Dessin libre
- Palette de couleurs avec color picker et palettes prédéfinies
- Bibliothèque d'animations & effets CSS applicables en un clic

### Templates (10 disponibles)
| # | Template | Cible |
|---|----------|-------|
| 1 | Développeur Minimaliste | Dev / Ingénieur |
| 2 | Designer Créatif | UI/UX Designer |
| 3 | Photographe | Photographe |
| 4 | Artiste / Illustrateur | Artiste |
| 5 | Freelance Polyvalent | Tout profil |
| 6 | Agence / Studio | Équipe / Studio |
| 7 | CV Interactif | Tout profil |
| 8 | Architecte / 3D | Architecte / 3D Artist |
| 9 | Vidéaste / Motion Designer | Créateur vidéo |
| 10 | Startup / Produit | Fondateur / PM |

### Génération de Code & Export
- Génération HTML/CSS en temps réel depuis le canvas
- Prévisualisation live en iframe (mode édition ↔ mode preview)
- Export du code source complet (HTML / CSS / JS)
- Téléchargement en fichiers individuels
- Définition de liens et interactions entre éléments

### Gestion de Projets
- Sauvegarde automatique en base de données
- Nommage et renommage des projets
- Duplication et suppression avec confirmation
- Authentification utilisateur (OAuth)

---

##  Roadmap

### En cours
- [ ] Grille et guides d'alignement avancés
- [ ] Code responsive automatique (desktop / tablette / mobile)
- [ ] Export ZIP complet

### Prochaines versions
- [ ] **IA intégrée** — assistant contextuel via clic droit (génération, correction, suggestion)
- [ ] **Génération média par IA** — images et vidéos à partir d'une description
- [ ] **Interactions avancées** — définition de navigation par flèches visuelles entre éléments
- [ ] **Galerie communautaire** — partage et inspiration entre utilisateurs
- [ ] **Effets CSS / JS / Tailwind avancés** — bibliothèque d'interactions complète

---

## 🛠️ Stack Technique

| Couche | Technologies |
|--------|-------------|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4 |
| **UI Components** | shadcn/ui (Radix UI), Framer Motion |
| **Backend** | Node.js, Express, tRPC |
| **Base de données** | MySQL, Drizzle ORM |
| **Auth** | OAuth (JWT via jose) |
| **State & Data** | TanStack Query, React Hook Form, Zod |
| **Tests** | Vitest |
| **Stockage** | AWS S3 |

---

##  Lancer le Projet

```bash
# Installation des dépendances
pnpm install

# Lancer en développement
pnpm dev

# Build production
pnpm build

# Lancer en production
pnpm start

# Migrations base de données
pnpm db:push
```

**Variables d'environnement requises :**
```env
DATABASE_URL=mysql://...
```

---

##  Structure du Projet

```
├── client/          # Frontend React
│   └── src/
│       ├── components/   # Composants UI
│       ├── hooks/        # Hooks personnalisés
│       └── lib/          # Utilitaires
├── server/          # Backend Express + tRPC
│   └── _core/       # Point d'entrée serveur
├── shared/          # Types et schemas partagés
├── drizzle/         # Schémas et migrations DB
└── dist/            # Build de production
```

---

##  Philosophie

Ce projet est né d'un constat : les outils no-code comme Webflow sont puissants mais ont une courbe d'apprentissage qui suppose déjà des bases en développement. Portfolio Builder vise l'accessibilité totale sans sacrifier la qualité du code généré. Le but final est qu'un utilisateur non-technique puisse livrer un portfolio professionnel en moins d'une heure, pendant qu'un développeur puisse exporter un code propre et maintenable.

---

*Projet en développement actif — contributions et retours bienvenus.*
