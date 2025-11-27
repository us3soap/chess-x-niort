import { config } from '../config';
import type { Player, Match, Event, EventPresence, EventSchedule } from '../types';

// Interface commune pour tous les storage
interface IStorage {
  // Players
  getPlayers(): Promise<Player[]>;
  setPlayers(players: Player[]): Promise<void>;
  
  // Matches
  getMatches(): Promise<Match[]>;
  addMatch(match: Match): Promise<void>;
  
  // Events
  getEvents(): Promise<Event[]>;
  addEvent(event: Event): Promise<void>;
  updateEvent(event: Event): Promise<void>;
  deleteEvent(id: number): Promise<void>;
  
  // Presences
  getEventPresence(eventId: number): Promise<number[]>;
  setEventPresence(eventId: number, playerIds: number[]): Promise<void>;
  
  // Schedule
  getEventSchedule(eventId: number): Promise<Round[]>;
  setEventSchedule(eventId: number, rounds: Round[]): Promise<void>;
}

// ============================================
// LocalStorage Implementation
// ============================================
class LocalStorageService implements IStorage {
  private get<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }

  private set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  async getPlayers(): Promise<Player[]> {
    return this.get<Player[]>('chess-players') || [];
  }

  async setPlayers(players: Player[]): Promise<void> {
    this.set('chess-players', players);
  }

  async getMatches(): Promise<Match[]> {
    return this.get<Match[]>('chess-matches') || [];
  }

  async addMatch(match: Match): Promise<void> {
    const matches = await this.getMatches();
    this.set('chess-matches', [...matches, match]);
  }

  async getEvents(): Promise<Event[]> {
    return this.get<Event[]>('chess-events') || [];
  }

  async addEvent(event: Event): Promise<void> {
    const events = await this.getEvents();
    this.set('chess-events', [...events, event]);
  }

  async updateEvent(event: Event): Promise<void> {
    const events = await this.getEvents();
    const updated = events.map(e => e.id === event.id ? event : e);
    this.set('chess-events', updated);
  }

  async deleteEvent(id: number): Promise<void> {
    const events = await this.getEvents();
    this.set('chess-events', events.filter(e => e.id !== id));
  }

  async getEventPresence(eventId: number): Promise<number[]> {
    return this.get<number[]>(`chess-presence-${eventId}`) || [];
  }

  async setEventPresence(eventId: number, playerIds: number[]): Promise<void> {
    this.set(`chess-presence-${eventId}`, playerIds);
  }

  async getEventSchedule(eventId: number): Promise<Round[]> {
    return this.get<Round[]>(`chess-schedule-${eventId}`) || [];
  }

  async setEventSchedule(eventId: number, rounds: Round[]): Promise<void> {
    this.set(`chess-schedule-${eventId}`, rounds);
  }
}

// ============================================
// Supabase Implementation
// ============================================
import { createClient, SupabaseClient } from '@supabase/supabase-js';

class SupabaseStorageService implements IStorage {
  private client: SupabaseClient;

  constructor() {
    if (!config.supabase.url || !config.supabase.key) {
      throw new Error('Supabase configuration missing');
    }
    this.client = createClient(config.supabase.url, config.supabase.key);
  }

  async getPlayers(): Promise<Player[]> {
    const { data, error } = await this.client
      .from('players')
      .select('*')
      .order('points', { ascending: false });
    
    if (error) throw error;
    return data || [];
  }

  async setPlayers(players: Player[]): Promise<void> {
    // Upsert tous les joueurs
    const { error } = await this.client
      .from('players')
      .upsert(players);
    
    if (error) throw error;
  }

  async getMatches(): Promise<Match[]> {
    const { data, error } = await this.client
      .from('matches')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  }

  async addMatch(match: Match): Promise<void> {
    const { error } = await this.client
      .from('matches')
      .insert([match]);
    
    if (error) throw error;
  }

  async getEvents(): Promise<Event[]> {
    const { data, error } = await this.client
      .from('events')
      .select('*')
      .order('date', { ascending: true });
    
    if (error) throw error;
    return data || [];
  }

  async addEvent(event: Event): Promise<void> {
    const { error } = await this.client
      .from('events')
      .insert([event]);
    
    if (error) throw error;
  }

  async updateEvent(event: Event): Promise<void> {
    const { error } = await this.client
      .from('events')
      .update(event)
      .eq('id', event.id);
    
    if (error) throw error;
  }

  async deleteEvent(id: number): Promise<void> {
    const { error } = await this.client
      .from('events')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  async getEventPresence(eventId: number): Promise<number[]> {
    const { data, error } = await this.client
      .from('event_presences')
      .select('player_ids')
      .eq('event_id', eventId)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data?.player_ids || [];
  }

  async setEventPresence(eventId: number, playerIds: number[]): Promise<void> {
    const { error } = await this.client
      .from('event_presences')
      .upsert({
        event_id: eventId,
        player_ids: playerIds,
        updated_at: new Date().toISOString()
      });
    
    if (error) throw error;
  }

  async getEventSchedule(eventId: number): Promise<Round[]> {
    const { data, error } = await this.client
      .from('event_schedules')
      .select('rounds')
      .eq('event_id', eventId)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data?.rounds || [];
  }

  async setEventSchedule(eventId: number, rounds: Round[]): Promise<void> {
    const { error } = await this.client
      .from('event_schedules')
      .upsert({
        event_id: eventId,
        rounds: rounds,
        updated_at: new Date().toISOString()
      });
    
    if (error) throw error;
  }
}

// ============================================
// Storage Factory
// ============================================
export const createStorage = (): IStorage => {
  if (config.storageMode === 'supabase') {
    return new SupabaseStorageService();
  }
  return new LocalStorageService();
};

export const storage = createStorage();

// ============================================
// Helpers
// ============================================
export const getTodayDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const isEventUpcoming = (event: Event): boolean => {
  return new Date(event.date) >= new Date();
};

export const isEventOngoing = (event: Event): boolean => {
  const now = new Date();
  const eventDate = new Date(event.date);
  const eventStart = new Date(`${event.date}T${event.startTime}`);
  const eventEnd = new Date(`${event.date}T${event.endTime}`);
  
  return now >= eventStart && now <= eventEnd;
};