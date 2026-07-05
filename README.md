# Portfolio Personnel

Ce projet est un portfolio personnel moderne et rapide, développé avec **Next.js** (Pages Router), **React**, et **TypeScript**. Il utilise **Sass** pour le style et **Biome** pour le linting et le formatage du code.

## 🚀 Démarrage Rapide

### Prérequis

Assurez-vous d'avoir [Node.js](https://nodejs.org/) (v18+) ou [Bun](https://bun.sh/) installé sur votre machine.

### Installation

Installez les dépendances du projet :

```bash
# Avec npm
npm install

# Avec bun
bun install
```

### Développement

Lancez le serveur de développement local :

```bash
# Avec npm
npm run dev

# Avec bun
bun run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur pour voir le résultat.

### Production

Pour compiler le projet pour la production :

```bash
# Avec npm
npm run build
npm run start

# Avec bun
bun run build
bun run start
```

---

## 🛠️ Qualité du Code

Le projet utilise **Biome** pour maintenir un code propre et bien formaté.

- **Vérifier les erreurs (Linting) :**
  ```bash
  npm run lint # ou bun run lint
  ```
- **Formater automatiquement le code :**
  ```bash
  npm run format # ou bun run format
  ```

---

## 📁 Structure du Projet

```text
src/
├── components/       # Composants globaux réutilisables (Header, Footer, etc.)
├── pages/            # Pages de l'application (Router Next.js)
│   ├── index/        # Sections spécifiques de la page d'accueil (Summary, Projects)
│   ├── legal/        # Mentions légales
│   └── privacy/      # Politique de confidentialité
└── styles/           # Fichiers de styles globaux et modules Sass
```
