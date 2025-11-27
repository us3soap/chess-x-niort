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
