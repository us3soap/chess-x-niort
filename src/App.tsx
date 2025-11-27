import React, { useState, useEffect } from 'react';
import { Player, Match, Round, Event } from './types';
import { storage, getTodayDate, isEventUpcoming, isEventOngoing } from './utils/storage';
import Header from './components/Header';
import EventsManager from './components/EventsManager';
import PlayersList from './components/PlayersList';
import NewMatch from './components/NewMatch';
import TodaySchedule from './components/TodaySchedule';
import Ranking from './components/Ranking';
import MatchHistory from './components/MatchHistory';
import FullscreenView from './components/FullscreenView';
import { Maximize2 } from 'lucide-react';

export default function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [currentEventId, setCurrentEventId] = useState<number | null>(null);
  const [presentPlayers, setPresentPlayers] = useState<number[]>([]);
  const [todaySchedule, setTodaySchedule] = useState<Round[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showFullscreen, setShowFullscreen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (currentEventId) {
      loadEventData(currentEventId);
    }
  }, [currentEventId]);

  const loadData = async () => {
    try {
      const [loadedPlayers, loadedMatches, loadedEvents] = await Promise.all([
        storage.getPlayers(),
        storage.getMatches(),
        storage.getEvents()
      ]);

      setPlayers(loadedPlayers);
      setMatches(loadedMatches);
      setEvents(loadedEvents);

      // Sélectionner automatiquement l'événement en cours ou le prochain
      const ongoingEvent = loadedEvents.find(e => e.status === 'ongoing');
      const upcomingEvent = loadedEvents
        .filter(e => isEventUpcoming(e))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

      const selectedEvent = ongoingEvent || upcomingEvent;
      if (selectedEvent) {
        setCurrentEventId(selectedEvent.id);
      }
    } catch (error) {
      console.error('Erreur de chargement:', error);
    }
    setLoading(false);
  };

  const loadEventData = async (eventId: number) => {
    try {
      const [presence, schedule] = await Promise.all([
        storage.getEventPresence(eventId),
        storage.getEventSchedule(eventId)
      ]);

      setPresentPlayers(presence);
      setTodaySchedule(schedule);
    } catch (error) {
      console.error('Erreur de chargement événement:', error);
    }
  };

  const addPlayer = async (name: string) => {
    const player: Player = {
      id: Date.now(),
      name: name.trim(),
      wins: 0,
      losses: 0,
      draws: 0,
      points: 0,
      createdAt: new Date().toISOString()
    };
    const updated = [...players, player];
    setPlayers(updated);
    await storage.setPlayers(updated);
  };

  const removePlayer = async (id: number) => {
    const updated = players.filter(p => p.id !== id);
    setPlayers(updated);
    await storage.setPlayers(updated);
  };

  const togglePresence = async (playerId: number) => {
    if (!currentEventId) return;
    const updated = presentPlayers.includes(playerId)
      ? presentPlayers.filter(id => id !== playerId)
      : [...presentPlayers, playerId];
    setPresentPlayers(updated);
    await storage.setEventPresence(currentEventId, updated);
  };

  const generateSchedule = async () => {
    if (presentPlayers.length < 2 || !currentEventId) return;

    const schedule: Round[] = [];
    
    for (let round = 1; round <= 3; round++) {
      const shuffled = [...presentPlayers].sort(() => Math.random() - 0.5);
      const roundMatches = [];
      
      for (let i = 0; i < shuffled.length - 1; i += 2) {
        roundMatches.push({
          id: Date.now() + i + round * 1000,
          player1: shuffled[i],
          player2: shuffled[i + 1],
          table: Math.floor(i / 2) + 1,
          result: null
        });
      }
      
      schedule.push({
        round,
        matches: roundMatches,
        exempt: shuffled.length % 2 !== 0 ? shuffled[shuffled.length - 1] : null
      });
    }
    
    setTodaySchedule(schedule);
    await storage.setEventSchedule(currentEventId, schedule);
  };

  const clearSchedule = async () => {
    if (!currentEventId) return;
    setTodaySchedule([]);
    await storage.setEventSchedule(currentEventId, []);
  };

  const updateMatchResult = async (roundIndex: number, matchId: number, result: 'player1' | 'player2' | 'draw') => {
    const updated = [...todaySchedule];
    const match = updated[roundIndex].matches.find(m => m.id === matchId);
    if (match) {
      match.result = result;
      setTodaySchedule(updated);
      if (currentEventId) {
        await storage.setEventSchedule(currentEventId, updated);
      }
    }
  };

  const recordScheduledMatch = async (roundIndex: number, matchId: number) => {
    const round = todaySchedule[roundIndex];
    const match = round.matches.find(m => m.id === matchId);
    
    if (!match || !match.result) return;

    const historyMatch: Match = {
      id: Date.now(),
      player1: match.player1,
      player2: match.player2,
      result: match.result,
      date: new Date().toISOString(),
      eventId: currentEventId || undefined
    };

    await storage.addMatch(historyMatch);
    const updatedMatches = [...matches, historyMatch];
    
    const updatedPlayers = players.map(p => {
      if (p.id === match.player1) {
        if (match.result === 'player1') return { ...p, wins: p.wins + 1, points: p.points + 1 };
        if (match.result === 'player2') return { ...p, losses: p.losses + 1 };
        return { ...p, draws: p.draws + 1, points: p.points + 0.5 };
      }
      if (p.id === match.player2) {
        if (match.result === 'player2') return { ...p, wins: p.wins + 1, points: p.points + 1 };
        if (match.result === 'player1') return { ...p, losses: p.losses + 1 };
        return { ...p, draws: p.draws + 1, points: p.points + 0.5 };
      }
      return p;
    });

    setMatches(updatedMatches);
    setPlayers(updatedPlayers);
    await storage.setPlayers(updatedPlayers);
  };

  const recordNewMatch = async (player1: number, player2: number, result: 'player1' | 'player2' | 'draw') => {
    const match: Match = {
      id: Date.now(),
      player1,
      player2,
      result,
      date: new Date().toISOString(),
      eventId: currentEventId || undefined
    };

    await storage.addMatch(match);
    const updatedMatches = [...matches, match];
    
    const updatedPlayers = players.map(p => {
      if (p.id === player1) {
        if (result === 'player1') return { ...p, wins: p.wins + 1, points: p.points + 1 };
        if (result === 'player2') return { ...p, losses: p.losses + 1 };
        return { ...p, draws: p.draws + 1, points: p.points + 0.5 };
      }
      if (p.id === player2) {
        if (result === 'player2') return { ...p, wins: p.wins + 1, points: p.points + 1 };
        if (result === 'player1') return { ...p, losses: p.losses + 1 };
        return { ...p, draws: p.draws + 1, points: p.points + 0.5 };
      }
      return p;
    });

    setMatches(updatedMatches);
    setPlayers(updatedPlayers);
    await storage.setPlayers(updatedPlayers);
  };

  const addEvent = async (event: Omit<Event, 'id' | 'createdAt'>) => {
    const newEvent: Event = {
      ...event,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    await storage.addEvent(newEvent);
    setEvents([...events, newEvent]);
  };

  const updateEvent = async (event: Event) => {
    await storage.updateEvent(event);
    setEvents(events.map(e => e.id === event.id ? event : e));
  };

  const deleteEvent = async (id: number) => {
    await storage.deleteEvent(id);
    setEvents(events.filter(e => e.id !== id));
    if (currentEventId === id) {
      setCurrentEventId(null);
    }
  };

  const currentEvent = events.find(e => e.id === currentEventId);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white">
        Chargement...
      </div>
    );
  }

  if (showFullscreen && currentEvent) {
    return (
      <FullscreenView
        rounds={todaySchedule}
        players={players}
        currentEvent={currentEvent}
        onClose={() => setShowFullscreen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="max-w-6xl mx-auto">
        <Header isAdmin={isAdmin} onAdminChange={setIsAdmin} />
        
        {isAdmin && (
          <EventsManager
            events={events}
            onAddEvent={addEvent}
            onUpdateEvent={updateEvent}
            onDeleteEvent={deleteEvent}
            onSelectEvent={setCurrentEventId}
            currentEventId={currentEventId || undefined}
          />
        )}

        {currentEvent && (
          <div className="mb-4 bg-blue-500 text-white p-4 rounded-lg flex items-center justify-between">
            <div>
              <div className="font-bold text-lg">{currentEvent.title}</div>
              <div className="text-sm">
                {new Date(currentEvent.date).toLocaleDateString('fr-FR')} • {currentEvent.location}
              </div>
            </div>
            {todaySchedule.length > 0 && (
              <button
                onClick={() => setShowFullscreen(true)}
                className="bg-white text-blue-500 px-4 py-2 rounded-lg hover:bg-blue-50 transition flex items-center gap-2 font-medium"
              >
                <Maximize2 size={20} />
                Mode Projection
              </button>
            )}
          </div>
        )}
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <PlayersList
            players={players}
            presentPlayers={presentPlayers}
            todaySchedule={todaySchedule}
            isAdmin={isAdmin}
            onAddPlayer={addPlayer}
            onRemovePlayer={removePlayer}
            onTogglePresence={togglePresence}
            onGenerateSchedule={generateSchedule}
            onClearSchedule={clearSchedule}
            hasSchedule={todaySchedule.length > 0}
          />
          
          <NewMatch
            players={players}
            onRecordMatch={recordNewMatch}
          />
        </div>

        <TodaySchedule
          schedule={todaySchedule}
          players={players}
          isAdmin={isAdmin}
          onUpdateResult={updateMatchResult}
          onRecordMatch={recordScheduledMatch}
        />

        <Ranking players={players} />
        
        <MatchHistory matches={matches} players={players} />
      </div>
    </div>
  );
}