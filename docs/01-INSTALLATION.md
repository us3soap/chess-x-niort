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
