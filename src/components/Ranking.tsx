import { Trophy } from 'lucide-react';
import { Player } from '../types';

interface RankingProps {
  players: Player[];
}

export default function Ranking({ players }: RankingProps) {
  const sorted = [...players].sort((a, b) => b.points - a.points);

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Trophy size={24} className="text-yellow-500" />
        Classement
      </h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left">Rang</th>
              <th className="px-4 py-3 text-left">Joueur</th>
              <th className="px-4 py-3 text-center">Points</th>
              <th className="px-4 py-3 text-center">V</th>
              <th className="px-4 py-3 text-center">N</th>
              <th className="px-4 py-3 text-center">D</th>
              <th className="px-4 py-3 text-center">Parties</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((player, index) => (
              <tr key={player.id} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3 font-bold">{index + 1}</td>
                <td className="px-4 py-3 font-medium">{player.name}</td>
                <td className="px-4 py-3 text-center font-bold text-blue-600">{player.points}</td>
                <td className="px-4 py-3 text-center text-green-600">{player.wins}</td>
                <td className="px-4 py-3 text-center text-yellow-600">{player.draws}</td>
                <td className="px-4 py-3 text-center text-red-600">{player.losses}</td>
                <td className="px-4 py-3 text-center">{player.wins + player.draws + player.losses}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}