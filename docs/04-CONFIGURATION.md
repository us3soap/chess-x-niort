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
