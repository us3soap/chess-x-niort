#!/bin/bash

# ============================================
# create_docs.sh - Création de la documentation
# Chess X Niort
# ============================================

set -e

echo "📚 Création de la documentation..."

mkdir -p docs

# ============================================
# README principal
# ============================================
cat > docs/README.md << 'EOF'
# Chess X Niort - Documentation

Bienvenue dans la documentation complète de Chess X Niort !

## 📑 Table des matières

1. [Installation](./01-INSTALLATION.md) - Guide d'installation complet
2. [Architecture](./02-ARCHITECTURE.md) - Structure du projet
3. [Fonctionnalités](./03-FEATURES.md) - Toutes les fonctionnalités
4. [Configuration](./04-CONFIGURATION.md) - Configuration et variables d'environnement
5. [Déploiement](./05-DEPLOYMENT.md) - Guide de déploiement
6. [Base de données](./06-DATABASE.md) - Supabase et localStorage
7. [Développement](./07-DEVELOPMENT.md) - Guide pour les développeurs
8. [FAQ](./08-FAQ.md) - Questions fréquentes

## 🚀 Démarrage rapide

```bash
# Cloner le repo
git clone https://github.com/us3soap/chess-x-niort.git
cd chess-x-niort

# Installer
npm install

# Lancer en dev
npm run dev
```

## 🔗 Liens utiles

- **Production** : https://chess-x-niort.surge.sh
- **GitHub** : https://github.com/us3soap/chess-x-niort
- **Issues** : https://github.com/us3soap/chess-x-niort/issues

## 💬 Support

Pour toute question, ouvrez une issue sur GitHub !
EOF

# ============================================
# 01 - Installation
# ============================================
cat > docs/01-INSTALLATION.md << 'EOF'
# Installation

## Prérequis

- **Node.js** 18+ ([télécharger](https://nodejs.org/))
- **npm** ou **yarn**
- **Git** ([télécharger](https://git-scm.com/))

## Installation locale

### 1. Cloner le repository

```bash
git clone https://github.com/us3soap/chess-x-niort.git
cd chess-x-niort
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Créer le fichier d'environnement

```bash
cp .env.example .env.development
```

Éditez `.env.development` :

```env
VITE_STORAGE_MODE=localStorage
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrez http://localhost:5173

## Installation avec Supabase

### 1. Créer un projet Supabase

1. Allez sur https://supabase.com
2. Créez un nouveau projet
3. Notez l'URL et la clé anon

### 2. Appliquer les migrations

```bash
# Installer Supabase CLI
npm install -g supabase

# Se connecter
supabase login

# Lier le projet
supabase link --project-ref votre-projet-ref

# Appliquer les migrations
supabase db push
```

### 3. Configurer l'environnement

Éditez `.env.development` :

```env
VITE_STORAGE_MODE=supabase
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-anon
```

## Vérification de l'installation

```bash
# Lancer les tests (si configurés)
npm test

# Builder le projet
npm run build

# Prévisualiser le build
npm run preview
```

Si tout fonctionne, vous êtes prêt ! 🎉

## Problèmes courants

### Port 5173 déjà utilisé

```bash
# Changer le port
npm run dev -- --port 3000
```

### Erreur de dépendances

```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Erreur TypeScript

```bash
# Vérifier la configuration
npx tsc --noEmit
```
EOF

# ============================================
# 02 - Architecture
# ============================================
cat > docs/02-ARCHITECTURE.md << 'EOF'
# Architecture

## Structure du projet

```
chess-x-niort/
├── .github/
│   └── workflows/          # GitHub Actions CI/CD
│       ├── deploy-surge.yml
│       └── preview-surge.yml
├── docs/                   # Documentation
├── public/                 # Fichiers statiques
├── src/
│   ├── components/        # Composants React
│   │   ├── Header.tsx
│   │   ├── EventsManager.tsx
│   │   ├── PlayersList.tsx
│   │   ├── NewMatch.tsx
│   │   ├── TodaySchedule.tsx
│   │   ├── Ranking.tsx
│   │   ├── MatchHistory.tsx
│   │   └── FullscreenView.tsx
│   ├── config/            # Configuration
│   │   └── index.ts
│   ├── types/             # Types TypeScript
│   │   └── index.ts
│   ├── utils/             # Utilitaires
│   │   └── storage.ts
│   ├── App.tsx           # Composant principal
│   ├── main.tsx          # Point d'entrée
│   └── index.css         # Styles globaux
├── supabase/
│   └── migrations/        # Migrations SQL
├── .env.example
├── .env.development
├── .env.production
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Stack technique

### Frontend
- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **Lucide React** - Bibliothèque d'icônes

### Backend / Storage
- **localStorage** - Stockage local navigateur
- **Supabase** - Base de données PostgreSQL cloud (optionnel)

### CI/CD
- **GitHub Actions** - Automatisation
- **Surge.sh** - Hébergement statique

## Flux de données

```
User Action
    ↓
Component (React)
    ↓
App State (useState)
    ↓
Storage Layer (localStorage ou Supabase)
    ↓
Persistent Storage
```

## Pattern de Storage

L'application utilise un pattern **Strategy** pour le storage :

```typescript
interface IStorage {
  getPlayers(): Promise<Player[]>;
  setPlayers(players: Player[]): Promise<void>;
  // ... autres méthodes
}

class LocalStorageService implements IStorage { }
class SupabaseStorageService implements IStorage { }

// Factory
export const storage = createStorage();
```

Avantages :
- ✅ Abstraction du système de stockage
- ✅ Facile de changer de backend
- ✅ Testable unitairement
- ✅ Type-safe avec TypeScript

## Architecture des composants

```
App
├── Header (admin login)
├── EventsManager (admin only)
├── Current Event Display
├── PlayersList + NewMatch (grid)
├── TodaySchedule
├── Ranking
├── MatchHistory
└── FullscreenView (modal)
```

## État global

L'état est géré dans `App.tsx` avec `useState` :

- `players` - Liste des joueurs
- `matches` - Historique des parties
- `events` - Liste des événements
- `currentEventId` - Événement sélectionné
- `presentPlayers` - Joueurs présents
- `todaySchedule` - Calendrier des manches
- `isAdmin` - Mode admin
- `showFullscreen` - Affichage plein écran

## Performance

- **Code splitting** avec Vite
- **Lazy loading** des composants
- **Memoization** avec React.memo (si nécessaire)
- **Optimistic updates** pour une UX fluide
EOF

# ============================================
# 03 - Fonctionnalités
# ============================================
cat > docs/03-FEATURES.md << 'EOF'
# Fonctionnalités

## Vue d'ensemble

Chess X Niort est un système complet de gestion de tournois d'échecs hebdomadaires.

## 🎯 Fonctionnalités principales

### 1. Gestion des joueurs

- ✅ Ajout de nouveaux joueurs
- ✅ Suppression (avec protection)
- ✅ Statistiques automatiques (V/N/D/Points)
- ✅ Classement en temps réel

**Protection** : Un joueur présent et planifié dans un match ne peut pas être supprimé.

### 2. Gestion des événements

- ✅ Créer des événements
- ✅ Définir lieu, date, horaires
- ✅ Nombre max de participants (optionnel)
- ✅ Statuts : à venir, en cours, terminé
- ✅ Affichage : événements à venir + 3 derniers

### 3. Marquage des présences

- ✅ Cocher les joueurs présents
- ✅ Présences liées à chaque événement
- ✅ Compteur de participants

### 4. Génération de calendrier

- ✅ Génération automatique de 3 manches
- ✅ Appariements aléatoires
- ✅ Numérotation des tables
- ✅ Gestion des exempts (si nombre impair)

### 5. Saisie des résultats

- ✅ Boutons 1-0, ½-½, 0-1
- ✅ Validation manuelle
- ✅ Mise à jour automatique des stats
- ✅ Ajout à l'historique

### 6. Vue fullscreen

- ✅ Affichage plein écran moderne
- ✅ Toutes les manches visibles
- ✅ Résultats en temps réel
- ✅ Design attractif pour projection

### 7. Classement

- ✅ Tri par points
- ✅ Statistiques complètes
- ✅ Nombre total de parties

### 8. Historique

- ✅ Toutes les parties jouées
- ✅ Date et résultat
- ✅ Tri chronologique inversé

## 🔐 Mode Admin

Mot de passe par défaut : `admin123`

Accès admin uniquement :
- Ajout/suppression de joueurs
- Création/modification d'événements
- Marquage des présences
- Génération du calendrier
- Saisie des résultats

## 📊 Système de points

- **Victoire** : 1 point
- **Nulle** : 0.5 point
- **Défaite** : 0 point

## 🎨 Interface

### Mode normal
- Tableau de bord complet
- Navigation intuitive
- Responsive (desktop/tablet/mobile)

### Mode fullscreen
- Design spectaculaire
- Gradient coloré
- Tables en grille
- Parfait pour projection sur écran

## 🔄 Synchronisation

### Mode localStorage
- Données locales uniquement
- Pas de synchronisation
- Idéal pour usage unique

### Mode Supabase
- Base de données cloud
- Synchronisation multi-appareils
- Données partagées en temps réel

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Desktop, tablet, mobile
- ✅ Mode hors ligne (localStorage)
EOF

# Plus de fichiers docs...
echo "📝 Création des autres fichiers de documentation..."

# Créer les autres fichiers (04, 05, 06, 07, 08)
# Je vais les créer dans les prochains artifacts

echo "✅ Documentation créée dans /docs"
echo ""
echo "📚 Fichiers créés :"
echo "  - docs/README.md"
echo "  - docs/01-INSTALLATION.md"
echo "  - docs/02-ARCHITECTURE.md"
echo "  - docs/03-FEATURES.md"
echo ""
echo "Exécutez ./create_remaining_docs.sh pour créer le reste"
