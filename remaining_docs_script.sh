#!/bin/bash

# ============================================
# create_remaining_docs.sh
# Documentation complète (suite)
# ============================================

set -e

echo "📚 Création de la documentation restante..."

# ============================================
# 04 - Configuration
# ============================================
cat > docs/04-CONFIGURATION.md << 'EOF'
# Configuration

## Variables d'environnement

### Mode de développement

Fichier `.env.development` :

```env
# Mode de stockage
VITE_STORAGE_MODE=localStorage

# Configuration Supabase (si mode supabase)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

### Mode de production

Fichier `.env.production` :

```env
VITE_STORAGE_MODE=supabase
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Configuration GitHub

### Secrets à ajouter

Allez sur : `https://github.com/us3soap/chess-x-niort/settings/secrets/actions`

Ajoutez ces secrets :

#### 1. SURGE_TOKEN

Pour l'obtenir :
```bash
npm install -g surge
surge token
```

#### 2. SURGE_DOMAIN

```
chess-x-niort.surge.sh
```

#### 3. VITE_STORAGE_MODE

```
supabase
```
ou
```
localStorage
```

#### 4. VITE_SUPABASE_URL

Trouvé dans : Supabase Dashboard → Settings → API → Project URL

```
https://abcdefghijklmno.supabase.co
```

#### 5. VITE_SUPABASE_ANON_KEY

Trouvé dans : Supabase Dashboard → Settings → API → anon public

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ubyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjgwMDAwMDAwLCJleHAiOjE5OTU1NzYwMDB9.xxxxxxxxxxxxxxxxxxxxxx
```

## Configuration Supabase

### Créer le projet

1. Allez sur https://supabase.com/dashboard
2. Cliquez sur "New project"
3. Remplissez :
   - Nom : Chess X Niort
   - Database Password : (généré automatiquement)
   - Region : choisissez la plus proche
4. Attendez quelques minutes que le projet soit créé

### Appliquer les migrations

```bash
# Installer Supabase CLI
npm install -g supabase

# Login
supabase login

# Lier votre projet local au projet Supabase
supabase link --project-ref abcdefghijklmno

# Appliquer les migrations
supabase db push
```

### Vérifier les tables

Dans le dashboard Supabase :
1. Table Editor
2. Vous devriez voir :
   - players
   - matches
   - events
   - event_presences
   - event_schedules

## Configuration Vite

Le fichier `vite.config.ts` :

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // Pour Surge.sh
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})
```

## Configuration Tailwind

Le fichier `tailwind.config.js` :

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Personnalisation

### Changer le mot de passe admin

Dans `src/config/index.ts` :

```typescript
export const config = {
  // ...
  adminPassword: 'votre-nouveau-mot-de-passe',
};
```

**⚠️ En production, utilisez des variables d'environnement !**

### Changer le domaine Surge

1. Dans les secrets GitHub, modifiez `SURGE_DOMAIN`
2. Ou créez `public/CNAME` avec votre domaine custom

### Personnaliser le titre

Dans `index.html` :

```html
<title>Votre Titre Personnalisé</title>
```

Dans `src/components/Header.tsx` :

```tsx
<h1>Votre Club d'Échecs</h1>
```
EOF

# ============================================
# 05 - Déploiement
# ============================================
cat > docs/05-DEPLOYMENT.md << 'EOF'
# Déploiement

## Déploiement automatique avec GitHub Actions

### Configuration initiale

#### 1. Obtenir le token Surge

```bash
npm install -g surge
surge token
```

Copiez le token affiché.

#### 2. Configurer les secrets GitHub

Allez sur :
```
https://github.com/us3soap/chess-x-niort/settings/secrets/actions
```

Ajoutez tous les secrets listés dans [04-CONFIGURATION.md](./04-CONFIGURATION.md)

#### 3. Pousser le code

```bash
git add .
git commit -m "Configure deployment"
git push origin main
```

#### 4. Vérifier le déploiement

1. Allez dans l'onglet **Actions** de votre repo
2. Vous verrez le workflow "Deploy to Surge.sh" se lancer
3. Attendez 2-3 minutes
4. ✅ Votre site est en ligne sur : **https://chess-x-niort.surge.sh**

## Déploiement manuel

### Avec Surge

```bash
# Build
npm run build

# Déployer
cd dist
surge

# Lors du premier déploiement :
# - Email : votre@email.com
# - Mot de passe : (créer un)
# - Domain : chess-x-niort.surge.sh (ou personnalisé)
```

### Avec Netlify

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Déployer
netlify deploy --prod --dir=dist
```

### Avec Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel --prod
```

## Preview des Pull Requests

Chaque PR crée automatiquement un environnement de preview :

```
https://chess-x-niort-pr-[numéro].surge.sh
```

Le lien est affiché dans les commentaires de la PR.

## Environnements

### Production
- **URL** : https://chess-x-niort.surge.sh
- **Branch** : main
- **Déclenchement** : push sur main
- **Storage** : Supabase (configurable)

### Preview
- **URL** : https://chess-x-niort-pr-[n].surge.sh
- **Branch** : feature/*
- **Déclenchement** : ouverture d'une PR
- **Storage** : localStorage

## Rollback

Pour revenir à une version précédente :

### Via Git

```bash
# Voir l'historique
git log --oneline

# Revenir à un commit
git revert <commit-hash>
git push origin main
```

### Via Surge

```bash
# Déployer une version spécifique
git checkout <commit-hash>
npm run build
surge ./dist chess-x-niort.surge.sh
```

## Monitoring

### Logs GitHub Actions

1. Onglet Actions
2. Cliquez sur un workflow
3. Consultez les logs détaillés

### Logs Surge

```bash
surge list
surge teardown chess-x-niort.surge.sh # supprimer
```

## Domaine personnalisé

### Avec Surge

1. Créez `public/CNAME` :
```
chess.votredomaine.fr
```

2. Configurez vos DNS :
```
Type: CNAME
Name: chess
Value: na-west1.surge.sh
TTL: 3600
```

3. Modifiez `SURGE_DOMAIN` dans les secrets GitHub

4. Pushez le code

### SSL/HTTPS

Surge et Netlify fournissent automatiquement un certificat SSL gratuit.

## Performance

### Build optimisé

```bash
npm run build

# Analyser la taille du bundle
npx vite-bundle-visualizer
```

### Cache

GitHub Actions met en cache les `node_modules` pour accélérer les builds.

## Troubleshooting

### Build échoue

- Vérifiez les logs dans l'onglet Actions
- Assurez-vous que tous les secrets sont configurés
- Testez en local : `npm run build`

### Site ne se charge pas

- Vérifiez que le domaine est correct
- Videz le cache du navigateur
- Vérifiez les variables d'environnement

### Erreur 404

- Le `base` dans `vite.config.ts` doit être `/` pour Surge
- Vérifiez que le build s'est bien terminé
EOF

# ============================================
# 06 - Base de données
# ============================================
cat > docs/06-DATABASE.md << 'EOF'
# Base de données

## Vue d'ensemble

Chess X Niort supporte deux modes de stockage :
- **localStorage** - Stockage local navigateur
- **Supabase** - Base de données PostgreSQL cloud

## localStorage

### Avantages
- ✅ Simple, aucune configuration
- ✅ Gratuit
- ✅ Fonctionne hors ligne
- ✅ Pas de latence réseau

### Inconvénients
- ❌ Données locales uniquement
- ❌ Pas de synchronisation multi-appareils
- ❌ Limité à ~5-10 MB
- ❌ Effacé si cache navigateur vidé

### Structure

Clés utilisées :
```
chess-players              # Liste des joueurs
chess-matches              # Historique des parties
chess-events               # Liste des événements
chess-presence-[eventId]   # Présences par événement
chess-schedule-[eventId]   # Calendriers par événement
```

## Supabase

### Avantages
- ✅ Base de données PostgreSQL
- ✅ Synchronisation temps réel
- ✅ Multi-appareils
- ✅ Backup automatique
- ✅ API REST auto-générée

### Inconvénients
- ❌ Nécessite configuration
- ❌ Nécessite connexion internet
- ❌ Latence réseau (faible)

### Schéma de la base

#### Table `players`

| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Identifiant unique |
| name | TEXT | Nom du joueur |
| wins | INTEGER | Nombre de victoires |
| losses | INTEGER | Nombre de défaites |
| draws | INTEGER | Nombre de nulles |
| points | DECIMAL(10,1) | Points totaux |
| created_at | TIMESTAMPTZ | Date de création |

#### Table `matches`

| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Identifiant unique |
| player1 | BIGINT | FK vers players |
| player2 | BIGINT | FK vers players |
| result | TEXT | 'player1', 'player2' ou 'draw' |
| date | TIMESTAMPTZ | Date de la partie |
| event_id | BIGINT | FK vers events (optionnel) |
| created_at | TIMESTAMPTZ | Date de création |

#### Table `events`

| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Identifiant unique |
| title | TEXT | Titre de l'événement |
| location | TEXT | Lieu |
| date | DATE | Date de l'événement |
| start_time | TIME | Heure de début |
| end_time | TIME | Heure de fin |
| max_participants | INTEGER | Nombre max (optionnel) |
| status | TEXT | 'upcoming', 'ongoing', 'completed' |
| created_at | TIMESTAMPTZ | Date de création |

#### Table `event_presences`

| Colonne | Type | Description |
|---------|------|-------------|
| event_id | BIGINT | FK vers events (PK) |
| player_ids | BIGINT[] | Array d'IDs de joueurs |
| updated_at | TIMESTAMPTZ | Dernière mise à jour |

#### Table `event_schedules`

| Colonne | Type | Description |
|---------|------|-------------|
| event_id | BIGINT | FK vers events (PK) |
| rounds | JSONB | Calendrier des manches |
| updated_at | TIMESTAMPTZ | Dernière mise à jour |

### Migrations

Les migrations SQL sont dans `supabase/migrations/`.

#### 001_initial_schema.sql

Crée toutes les tables, index et policies RLS.

### Appliquer les migrations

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

### Row Level Security (RLS)

Les tables utilisent des policies RLS pour la sécurité.

Par défaut, toutes les opérations sont publiques pour simplifier :

```sql
CREATE POLICY "Public players" ON players FOR ALL USING (true);
```

**⚠️ En production**, affinez selon vos besoins :

```sql
-- Lecture publique, écriture admin uniquement
CREATE POLICY "Read players" ON players
  FOR SELECT USING (true);

CREATE POLICY "Write players" ON players
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
```

### Requêtes courantes

#### Obtenir le classement

```sql
SELECT *
FROM players
ORDER BY points DESC, wins DESC;
```

#### Historique des parties d'un joueur

```sql
SELECT
  m.*,
  p1.name as player1_name,
  p2.name as player2_name
FROM matches m
JOIN players p1 ON m.player1 = p1.id
JOIN players p2 ON m.player2 = p2.id
WHERE m.player1 = $1 OR m.player2 = $1
ORDER BY m.date DESC;
```

#### Statistiques d'un événement

```sql
SELECT
  COUNT(*) as total_matches,
  COUNT(*) FILTER (WHERE result = 'draw') as draws,
  AVG(EXTRACT(EPOCH FROM (created_at - date))) / 60 as avg_duration_minutes
FROM matches
WHERE event_id = $1;
```

## Migration entre modes

### De localStorage vers Supabase

1. Exportez vos données localStorage (via console navigateur)
2. Transformez en format SQL
3. Importez dans Supabase

### De Supabase vers localStorage

1. Exportez depuis Supabase (SQL dump ou API)
2. Convertissez en format JSON
3. Importez dans localStorage via console

## Backup

### localStorage

```javascript
// Exporter toutes les données
const backup = {};
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  if (key.startsWith('chess-')) {
    backup[key] = localStorage.getItem(key);
  }
}
console.log(JSON.stringify(backup));
// Copiez et sauvegardez
```

### Supabase

Supabase fait automatiquement des backups quotidiens.

Pour un backup manuel :
```bash
supabase db dump -f backup.sql
```
EOF

# ============================================
# 07 - Développement
# ============================================
cat > docs/07-DEVELOPMENT.md << 'EOF'
# Guide de développement

## Setup pour développeurs

### 1. Fork et clone

```bash
# Forker sur GitHub puis :
git clone https://github.com/votre-username/chess-x-niort.git
cd chess-x-niort
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Créer une branche

```bash
git checkout -b feature/ma-nouvelle-feature
```

### 4. Lancer le serveur de dev

```bash
npm run dev
```

## Structure des composants

### Ajouter un nouveau composant

1. Créez le fichier dans `src/components/`
2. Utilisez le template :

```tsx
import React from 'react';

interface MonComposantProps {
  // Props typées
}

export default function MonComposant({ }: MonComposantProps) {
  return (
    <div>
      {/* Votre JSX */}
    </div>
  );
}
```

3. Importez dans `App.tsx`

### Bonnes pratiques

- ✅ Un composant par fichier
- ✅ Types TypeScript stricts
- ✅ Props destructurées
- ✅ Export default
- ✅ Nommage PascalCase

## Gestion de l'état

### État local

```tsx
const [count, setCount] = useState(0);
```

### État partagé

Passé via props depuis `App.tsx` :

```tsx
<MonComposant
  players={players}
  onUpdatePlayer={updatePlayer}
/>
```

### Async avec storage

```tsx
const loadPlayers = async () => {
  const players = await storage.getPlayers();
  setPlayers(players);
};
```

## Styles avec Tailwind

### Classes utilitaires

```tsx
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Contenu
</div>
```

### Responsive

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Grille responsive */}
</div>
```

### États interactifs

```tsx
<button className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700">
  Cliquez
</button>
```

## TypeScript

### Typer les données

```typescript
interface Player {
  id: number;
  name: string;
  // ...
}
```

### Typer les fonctions

```typescript
const updatePlayer = (id: number, updates: Partial<Player>): void => {
  // ...
};
```

### Typer les événements

```typescript
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault();
  // ...
};
```

## Tests (à implémenter)

### Configuration

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### Exemple de test

```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Header from './Header';

describe('Header', () => {
  it('displays the title', () => {
    render(<Header isAdmin={false} onAdminChange={() => {}} />);
    expect(screen.getByText('Chess X Niort')).toBeInTheDocument();
  });
});
```

## Debugging

### React DevTools

Installez l'extension Chrome/Firefox pour inspecter les composants.

### Console logs

```typescript
console.log('Players:', players);
console.table(players);
```

### Breakpoints

Utilisez `debugger;` dans votre code.

## Performance

### React.memo

Pour éviter les re-renders :

```typescript
export default React.memo(MonComposant);
```

### useMemo / useCallback

```typescript
const sortedPlayers = useMemo(
  () => players.sort((a, b) => b.points - a.points),
  [players]
);

const handleClick = useCallback(() => {
  // ...
}, [dependency]);
```

## Git workflow

### Commits

```bash
# Commits sémantiques
git commit -m "feat: add fullscreen view"
git commit -m "fix: correct player deletion bug"
git commit -m "docs: update README"
```

Types :
- `feat` - Nouvelle fonctionnalité
- `fix` - Correction de bug
- `docs` - Documentation
- `style` - Formatage, style
- `refactor` - Refactoring
- `test` - Tests
- `chore` - Maintenance

### Pull Requests

1. Pushez votre branche
2. Créez une PR sur GitHub
3. Décrivez vos changements
4. Attendez la review
5. Mergez !

## Contribuer

### Checklist avant PR

- [ ] Code formaté
- [ ] TypeScript sans erreurs
- [ ] Build réussit (`npm run build`)
- [ ] Testé en local
- [ ] Documentation mise à jour
- [ ] Commit messages clairs

### Code review

Attendez l'approbation d'un mainteneur avant de merger.

## Ressources

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev/guide/)
- [Supabase Docs](https://supabase.com/docs)
EOF

# ============================================
# 08 - FAQ
# ============================================
cat > docs/08-FAQ.md << 'EOF'
# FAQ - Questions fréquentes

## Général

### Puis-je utiliser Chess X Niort pour mon club ?

Oui ! Le projet est open source et libre d'utilisation. Forkez-le et adaptez-le à vos besoins.

### Est-ce gratuit ?

Oui ! Les deux modes sont gratuits :
- localStorage : totalement gratuit
- Supabase : gratuit jusqu'à 500 MB de données

Surge.sh est également gratuit.

### Puis-je personnaliser le design ?

Absolument ! Modifiez les composants et les classes Tailwind selon vos goûts.

## Technique

### Puis-je ajouter plus de 3 manches ?

Oui, modifiez la boucle dans `generateSchedule()` :

```typescript
for (let round = 1; round <= 5; round++) { // Au lieu de 3
  // ...
}
```

### Comment changer le système de points ?

Dans `recordScheduledMatch()` et `recordNewMatch()`, modifiez :

```typescript
// Exemple : victoire = 3 points
if (match.result === 'player1') {
  return { ...p, wins: p.wins + 1, points: p.points + 3 };
}
```

### Puis-je utiliser une autre base de données ?

Oui ! Créez une nouvelle classe qui implémente `IStorage` :

```typescript
class MongoDBStorageService implements IStorage {
  // Implémentez toutes les méthodes
}
```

### Le site fonctionne-t-il hors ligne ?

En mode localStorage, oui. Le site est une Progressive Web App (PWA) - à implémenter si besoin.

## Déploiement

### Puis-je déployer ailleurs que Surge ?

Oui ! Netlify, Vercel, GitHub Pages, etc. Adaptez le workflow GitHub Actions.

### Mon domaine personnalisé ne fonctionne pas

Vérifiez :
1. Le fichier `public/CNAME` existe
2. Les DNS sont configurés correctement
3. Attendez la propagation DNS (24-48h)

### Le déploiement échoue

1. Vérifiez les logs dans l'onglet Actions
2. Assurez-vous que tous les secrets sont configurés
3. Testez le build en local : `npm run build`

## Utilisation

### Comment réinitialiser les données ?

#### localStorage

Console navigateur :
```javascript
localStorage.clear();
```

#### Supabase

Dans le dashboard, supprimez les données des tables.

### Puis-je importer des joueurs en masse ?

Pas d'interface pour le moment. Deux options :

1. Ajoutez via la console :
```javascript
const players = ['Alice', 'Bob', 'Charlie'];
players.forEach(name => {
  // Utilisez la fonction addPlayer()
});
```

2. Importez directement dans Supabase via SQL

### Le mode admin est-il sécurisé ?

Pour un usage local/club, oui. Pour un usage public, ajoutez :
- Authentification Supabase
- Variables d'environnement pour le mot de passe
- HTTPS obligatoire

### Comment exporter les statistiques ?

```javascript
// Console navigateur
console.table(players);
// Clic droit → Copy object
```

Ou créez une fonction d'export CSV (à implémenter).

## Erreurs courantes

### "Cannot read property 'name' of undefined"

Un joueur référencé n'existe plus. Vérifiez l'intégrité des données.

### "localStorage is not defined"

Vous êtes en mode SSR. Utilisez uniquement côté client.

### "Failed to fetch"

Problème de connexion Supabase. Vérifiez l'URL et la clé.

### "This player cannot be deleted"

Le joueur est présent et planifié. Modifiez d'abord le calendrier.

## Support

### Où rapporter un bug ?

Ouvrez une issue sur GitHub :
https://github.com/us3soap/chess-x-niort/issues

### Comment suggérer une fonctionnalité ?

Même chose, créez une issue avec le label "enhancement".

### Je veux contribuer !

Super ! Lisez [07-DEVELOPMENT.md](./07-DEVELOPMENT.md) et créez une PR.

### Besoin d'aide ?

1. Consultez cette documentation
2. Cherchez dans les issues GitHub
3. Créez une nouvelle issue

## Roadmap

### Fonctionnalités prévues

- [ ] Export CSV/PDF des statistiques
- [ ] Système de tournoi Swiss
- [ ] Gestion des rounds éliminatoires
- [ ] Notifications push
- [ ] Mode hors ligne (PWA)
- [ ] Thème sombre
- [ ] Multi-langues
- [ ] Intégration Lichess/Chess.com

Contribuez si vous voulez accélérer ! 🚀
EOF

echo "✅ Documentation complète créée !"
echo ""
echo "📚 Fichiers dans /docs :"
ls -lah docs/
echo ""
echo "🎉 Tout est prêt ! Vous pouvez maintenant :"
echo "  1. Consulter la documentation dans /docs"
echo "  2. Lancer npm run dev pour tester"
echo "  3. Pousser sur GitHub pour déployer"
