import { Round, Player } from '../types';

interface TodayScheduleProps {
  schedule: Round[];
  players: Player[];
  isAdmin: boolean;
  onUpdateResult: (roundIndex: number, matchId: number, result: 'player1' | 'player2' | 'draw') => void;
  onRecordMatch: (roundIndex: number, matchId: number) => void;
}

export default function TodaySchedule({
  schedule,
  players,
  isAdmin,
  onUpdateResult,
  onRecordMatch
}: TodayScheduleProps) {
  if (schedule.length === 0) return null;

  const getPlayerName = (id: number) => {
    return players.find(p => p.id === id)?.name || 'Inconnu';
  };

  return (
    <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg shadow-xl p-6 mb-6 text-white">
      <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
        📅 Calendrier du jour - {new Date().toLocaleDateString('fr-FR', { 
          weekday: 'long', 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        })}
      </h2>
      
      <div className="space-y-6">
        {schedule.map((round, roundIndex) => (
          <div key={round.round} className="bg-white bg-opacity-20 backdrop-blur rounded-lg p-4">
            <h3 className="text-2xl font-bold mb-3">🏆 Manche {round.round}</h3>
            
            <div className="grid md:grid-cols-2 gap-3">
              {round.matches.map((match) => (
                <div key={match.id} className="bg-white bg-opacity-30 rounded-lg p-4 backdrop-blur">
                  <div className="text-sm font-medium mb-2 text-purple-100">Table {match.table}</div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <div className="font-bold text-lg">{getPlayerName(match.player1)}</div>
                      <div className="text-sm text-purple-100">Blancs</div>
                    </div>
                    <div className="text-2xl font-bold mx-4">VS</div>
                    <div className="flex-1 text-right">
                      <div className="font-bold text-lg">{getPlayerName(match.player2)}</div>
                      <div className="text-sm text-purple-100">Noirs</div>
                    </div>
                  </div>
                  
                  {isAdmin && (
                    <div className="space-y-2">
                      <div className="grid grid-cols-3 gap-1">
                        <button
                          onClick={() => onUpdateResult(roundIndex, match.id, 'player1')}
                          className={`py-2 rounded text-sm font-medium transition ${
                            match.result === 'player1'
                              ? 'bg-green-500 text-white'
                              : 'bg-white bg-opacity-50 hover:bg-opacity-70'
                          }`}
                        >
                          1-0
                        </button>
                        <button
                          onClick={() => onUpdateResult(roundIndex, match.id, 'draw')}
                          className={`py-2 rounded text-sm font-medium transition ${
                            match.result === 'draw'
                              ? 'bg-yellow-500 text-white'
                              : 'bg-white bg-opacity-50 hover:bg-opacity-70'
                          }`}
                        >
                          ½-½
                        </button>
                        <button
                          onClick={() => onUpdateResult(roundIndex, match.id, 'player2')}
                          className={`py-2 rounded text-sm font-medium transition ${
                            match.result === 'player2'
                              ? 'bg-green-500 text-white'
                              : 'bg-white bg-opacity-50 hover:bg-opacity-70'
                          }`}
                        >
                          0-1
                        </button>
                      </div>
                      {match.result && (
                        <button
                          onClick={() => onRecordMatch(roundIndex, match.id)}
                          className="w-full bg-blue-500 text-white py-2 rounded text-sm font-medium hover:bg-blue-600 transition"
                        >
                          ✓ Enregistrer
                        </button>
                      )}
                    </div>
                  )}
                  
                  {!isAdmin && match.result && (
                    <div className="text-center py-2 bg-white bg-opacity-50 rounded font-bold">
                      {match.result === 'player1' ? '1-0' : match.result === 'player2' ? '0-1' : '½-½'}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {round.exempt && (
              <div className="mt-3 bg-yellow-400 bg-opacity-40 rounded-lg p-4 text-center border-2 border-yellow-300">
                <div className="text-xl font-bold mb-1">🎯 Exempt</div>
                <div className="text-lg">
                  <span className="font-bold">{getPlayerName(round.exempt)}</span> n'a pas de match cette manche
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}