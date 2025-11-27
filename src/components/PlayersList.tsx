import { useState } from 'react';
import { Users, Plus, X } from 'lucide-react';
import { Player } from '../types';

interface PlayersListProps {
  players: Player[];
  presentPlayers: number[];
  isAdmin: boolean;
  onAddPlayer: (name: string) => void;
  onRemovePlayer: (id: number) => void;
  onTogglePresence: (id: number) => void;
  onGenerateSchedule: () => void;
  onClearSchedule: () => void;
  hasSchedule: boolean;
}

export default function PlayersList({
  players,
  presentPlayers,
  isAdmin,
  onAddPlayer,
  onRemovePlayer,
  onTogglePresence,
  onGenerateSchedule,
  onClearSchedule,
  hasSchedule
}: PlayersListProps) {
  const [newName, setNewName] = useState('');

  const handleAdd = () => {
    if (newName.trim()) {
      onAddPlayer(newName);
      setNewName('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Users size={24} />
        Joueurs
        {presentPlayers.length > 0 && (
          <span className="text-sm bg-green-500 text-white px-3 py-1 rounded-full ml-2">
            {presentPlayers.length} présent{presentPlayers.length > 1 ? 's' : ''} aujourd'hui
          </span>
        )}
      </h2>
      
      {isAdmin && (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Nom du joueur"
            className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center gap-2"
          >
            <Plus size={20} />
            Ajouter
          </button>
        </div>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {players.map(player => (
          <div key={player.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3 flex-1">
              {isAdmin && (
                <input
                  type="checkbox"
                  checked={presentPlayers.includes(player.id)}
                  onChange={() => onTogglePresence(player.id)}
                  className="w-5 h-5 cursor-pointer"
                />
              )}
              <span className="font-medium">{player.name}</span>
              {presentPlayers.includes(player.id) && (
                <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded">
                  Présent aujourd'hui
                </span>
              )}
            </div>
            {isAdmin && (
              <button
                onClick={() => onRemovePlayer(player.id)}
                className="text-red-500 hover:text-red-700"
              >
                <X size={20} />
              </button>
            )}
          </div>
        ))}
      </div>
      
      {isAdmin && presentPlayers.length >= 2 && (
        <div className="flex gap-2 mt-4">
          <button
            onClick={onGenerateSchedule}
            className="flex-1 bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition font-medium flex items-center justify-center gap-2"
          >
            🎲 Générer 3 manches (aujourd'hui: {presentPlayers.length} présents)
          </button>
          {hasSchedule && (
            <button
              onClick={onClearSchedule}
              className="bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 transition"
            >
              <X size={20} />
            </button>
          )}
        </div>
      )}
      
      {!isAdmin && presentPlayers.length > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center text-sm text-blue-800">
          💡 {presentPlayers.length} joueur{presentPlayers.length > 1 ? 's sont' : ' est'} présent{presentPlayers.length > 1 ? 's' : ''} aujourd'hui
        </div>
      )}
    </div>
  );
}