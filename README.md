## 🚀 Déploiement

### Configuration initiale

#### 1. Obtenir votre Surge token

```bash
npm install -g surge
surge token
```

Copiez le token affiché.

#### 2. Configurer Supabase (optionnel)

Si vous voulez utiliser Supabase au lieu du localStorage :

1. Créez un projet sur https://supabase.com
2. Allez dans Settings > API
3. Copiez votre Project URL et anon key
4. Exécutez les migrations SQL (voir supabase/migrations/)

#### 3. Configurer les secrets GitHub

Allez sur : https://github.com/us3soap/chess-x-niort/settings/secrets/actions

Ajoutez ces secrets :
- `SURGE_TOKEN` : votre token Surge
- `SURGE_DOMAIN` : `chess-x-niort.surge.sh`
- `VITE_STORAGE_MODE` : `supabase` ou `localStorage`
- `VITE_SUPABASE_URL` : URL de votre projet Supabase
- `VITE_SUPABASE_ANON_KEY` : Clé anon de Supabase

### Déploiement automatique

Chaque push sur `main` déclenche automatiquement :
1. Installation des dépendances
2. Build de l'application
3. Déploiement sur Surge.sh

L'URL de production sera : **https://chess-x-niort.surge.sh**

### Preview des Pull Requests

Chaque PR crée automatiquement un environnement de preview :
- URL : `https://chess-x-niort-pr-[numéro].surge.sh`
- Visible dans les commentaires de la PR

### Déploiement manuel

```bash
# Développement
npm run dev

# Build
npm run build

# Déployer manuellement sur Surge
npm run deploy:surge

# Lors du premier déploiement, Surge vous demandera :
# - Email
# - Mot de passe
# - Nom de domaine (appuyez sur Entrée pour accepter le domaine généré)
```

### Mode de stockage

L'application supporte deux modes :

#### localStorage (par défaut)
- Données stockées localement dans le navigateur
- Gratuit, aucune configuration
- Parfait pour un usage sur un seul appareil

#### Supabase (recommandé en production)
- Base de données PostgreSQL dans le cloud
- Synchronisation entre appareils
- Gratuit jusqu'à 500 MB de données
- Nécessite configuration (voir ci-dessus)

Pour changer de mode, modifiez `VITE_STORAGE_MODE` dans les secrets GitHub.

### Domaine personnalisé

Pour utiliser votre propre domaine :

1. Créez `public/CNAME` avec votre domaine
2. Configurez vos DNS :
   ```
   Type: CNAME
   Name: chess (ou @)
   Value: na-west1.surge.sh
   ```
3. Modifiez `SURGE_DOMAIN` dans les secrets GitHub

## 🗄️ Base de données Supabase

### Structure des tables

- `players` : Joueurs et leurs statistiques
- `matches` : Historique des parties
- `events` : Événements planifiés
- `event_presences` : Présences par événement
- `event_schedules` : Calendriers des manches

### Migrations

Les migrations SQL sont dans `supabase/migrations/`.

Pour appliquer :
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

## 🔐 Sécurité

- Le mot de passe admin est `admin123` par défaut
- En production, utilisez des variables d'environnement
- Les secrets GitHub ne sont jamais exposés dans le code
- Supabase utilise Row Level Security (RLS)

## 🐛 Troubleshooting

**Build échoue sur GitHub Actions ?**
- Vérifiez que tous les secrets sont configurés
- Consultez les logs dans l'onglet Actions

**Surge deployment failed ?**
- Vérifiez votre SURGE_TOKEN
- Le domaine est peut-être déjà pris, essayez un autre

**Supabase connection error ?**
- Vérifiez l'URL et la clé anon
- Assurez-vous que les migrations sont appliquées
- Vérifiez les RLS policies

# ============================================
# INSTRUCTIONS COMPLÈTES
# ============================================

## 🎯 Récapitulatif des nouvelles fonctionnalités

✅ **Gestion des événements**
   - Créer, modifier, supprimer des événements
   - Lieu, date, heures, nombre max de participants
   - Affichage des événements à venir + 3 derniers

✅ **Protection contre suppression**
   - Impossible de supprimer un joueur présent ET planifié
   - Message d'erreur explicite

✅ **Vue fullscreen**
   - Affichage plein écran des rounds et résultats
   - Design moderne et attractif
   - Parfait pour afficher sur un grand écran pendant l'événement

✅ **Double mode de stockage**
   - localStorage : simple, gratuit, local
   - Supabase : base de données cloud, sync multi-appareils

✅ **Déploiement automatisé**
   - Surge.sh pour l'hébergement
   - GitHub Actions pour le CI/CD
   - Preview automatique des Pull Requests

## 🚀 Pour déployer

1. **Configurer Surge**
   ```bash
   npm install -g surge
   surge token
   ```

2. **Configurer les secrets GitHub**
   - Allez dans Settings > Secrets
   - Ajoutez tous les secrets listés ci-dessus

3. **Push le code**
   ```bash
   git push origin main
   ```

4. **Vérifier le déploiement**
   - Onglet Actions : voir le workflow
   - Après 2-3 minutes : site en ligne !

## 📱 Votre site sera sur
**https://chess-x-niort.surge.sh**

Prêt à déployer ! 🎉