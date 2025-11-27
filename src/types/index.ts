export interface Player {
  id: number;
  name: string;
  wins: number;
  losses: number;
  draws: number;
  points: number;
  createdAt: string;
}

export interface Match {
  id: number;
  player1: number;
  player2: number;
  result: 'player1' | 'player2' | 'draw';
  date: string;
  eventId?: number;
}

export interface ScheduledMatch {
  id: number;
  player1: number;
  player2: number;
  table: number;
  result: 'player1' | 'player2' | 'draw' | null;
}

export interface Round {
  round: number;
  matches: ScheduledMatch[];
  exempt: number | null;
}

export interface Event {
  id: number;
  title: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  maxParticipants?: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  createdAt: string;
}

export interface EventPresence {
  eventId: number;
  playerIds: number[];
}

export interface EventSchedule {
  eventId: number;
  rounds: Round[];
}

export type StorageMode = 'localStorage' | 'supabase';

export interface AppConfig {
  storageMode: StorageMode;
  supabaseUrl?: string;
  supabaseKey?: string;
}