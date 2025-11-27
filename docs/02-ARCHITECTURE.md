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
