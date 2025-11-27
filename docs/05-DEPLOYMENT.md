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
