-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Players table
CREATE TABLE players (
  id BIGINT PRIMARY KEY,
  name TEXT NOT NULL,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  draws INTEGER DEFAULT 0,
  points DECIMAL(10,1) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Matches table
CREATE TABLE matches (
  id BIGINT PRIMARY KEY,
  player1 BIGINT NOT NULL REFERENCES players(id),
  player2 BIGINT NOT NULL REFERENCES players(id),
  result TEXT NOT NULL CHECK (result IN ('player1', 'player2', 'draw')),
  date TIMESTAMPTZ NOT NULL,
  event_id BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events table
CREATE TABLE events (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_participants INTEGER,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event presences table
CREATE TABLE event_presences (
  event_id BIGINT PRIMARY KEY REFERENCES events(id) ON DELETE CASCADE,
  player_ids BIGINT[] NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event schedules table
CREATE TABLE event_schedules (
  event_id BIGINT PRIMARY KEY REFERENCES events(id) ON DELETE CASCADE,
  rounds JSONB NOT NULL DEFAULT '[]',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_matches_date ON matches(date DESC);
CREATE INDEX idx_matches_event ON matches(event_id);
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_players_points ON players(points DESC);

-- RLS Policies (tous en mode public pour simplifier)
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_presences ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_schedules ENABLE ROW LEVEL SECURITY;

-- Allow all operations for now (à affiner selon vos besoins)
CREATE POLICY "Public players" ON players FOR ALL USING (true);
CREATE POLICY "Public matches" ON matches FOR ALL USING (true);
CREATE POLICY "Public events" ON events FOR ALL USING (true);
CREATE POLICY "Public presences" ON event_presences FOR ALL USING (true);
CREATE POLICY "Public schedules" ON event_schedules FOR ALL USING (true);