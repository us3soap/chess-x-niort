import { Match, Player } from '../types';

interface MatchHistoryProps {
  matches: Match[];
  players: Player[];
}

export default function MatchHistory({ matches, players }: MatchHistoryProps) {
  const getPlayerName = (id: number) => {
    return players.find(p => p.id === id)?.name || 'Inconnu';
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4">Historique des parties</h2>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {matches.slice().reverse().map(match => (
          <div key={match.id} className="p-4 bg-slate-50 rounded-lg flex items-center justify-between">
            <div className="flex-1">
              <span className="font-medium">{getPlayerName(match.player1)}</span>
              <span className="mx-3 text-slate-500">vs</span>
              <span className="font-medium">{getPlayerName(match.player2)}</span>
            </div>
            <div className="text-right">
              <div className={`font-bold ${
                match.result === 'draw' ? 'text-yellow-600' : 'text-green-600'
              }`}>
                {match.result === 'player1' ? '1-0' : match.result === 'player2' ? '0-1' : '½-½'}
              </div>
              <div className="text-xs text-slate-500">
                {new Date(match.date).toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}