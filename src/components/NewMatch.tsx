import { useState } from 'react';
import { Play, Save } from 'lucide-react';
import { Player } from '../types';

interface NewMatchProps {
  players: Player[];
  onRecordMatch: (player1: number, player2: number, result: 'player1' | 'player2' | 'draw') => void;
}

export default function NewMatch({ players, onRecordMatch }: NewMatchProps) {
  const [player1, setPlayer1] = useState<number | null>(null);
  const [player2, setPlayer2] = useState<number | null>(null);
  const [result, setResult] = useState<'player1' | 'player2' | 'draw' | null>(null);

  const handleRecord = () => {
    if (!player1 || !player2 || !result) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    if (player1 === player2) {
      alert('Veuillez sélectionner deux joueurs différents');
      return;
    }
    onRecordMatch(player1, player2, result);
    setPlayer1(null);
    setPlayer2(null);
    setResult(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Play size={24} />
        Nouvelle Partie
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Joueur 1 (Blancs)</label>
          <select
            value={player1 || ''}
            onChange={(e) => setPlayer1(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Sélectionner...</option>
            {players.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Joueur 2 (Noirs)</label>
          <select
            value={player2 || ''}
            onChange={(e) => setPlayer2(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Sélectionner...</option>
            {players.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Résultat</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setResult('player1')}
              className={`py-3 rounded-lg font-medium transition ${
                result === 'player1'
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              Blancs gagnent
            </button>
            <button
              onClick={() => setResult('draw')}
              className={`py-3 rounded-lg font-medium transition ${
                result === 'draw'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              Nulle
            </button>
            <button
              onClick={() => setResult('player2')}
              className={`py-3 rounded-lg font-medium transition ${
                result === 'player2'
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              Noirs gagnent
            </button>
          </div>
        </div>

        <button
          onClick={handleRecord}
          disabled={!player1 || !player2 || !result}
          className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 font-medium"
        >
          <Save size={20} />
          Enregistrer la partie
        </button>
      </div>
    </div>
  );
}
