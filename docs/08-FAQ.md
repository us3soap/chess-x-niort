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
