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
