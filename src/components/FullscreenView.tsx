import React from 'react';
import { X, Maximize2 } from 'lucide-react';
import { Round, Player } from '../types';

interface FullscreenViewProps {
  rounds: Round[];
  players: Player[];
  currentEvent: { title: string; location: string; date: string };
  onClose: () => void;
}

export default function FullscreenView({
  rounds,
  players,
  currentEvent,
  onClose
}: FullscreenViewProps) {
  const getPlayerName = (id: number) => {
    return players.find(p => p.id === id)?.name || 'Inconnu';
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 z-50 overflow-y-auto">
      <div className="min-h-screen p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-2">{currentEvent.title}</h1>
            <p className="text-2xl text-purple-200">
              {new Date(currentEvent.date).toLocaleDateString('fr-FR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })} • {currentEvent.location}
            </p>
          </div>
          <button
            onClick={onClose}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-4 rounded-full transition"
          >
            <X size={32} />
          </button>
        </div>

        {/* Rounds */}
        <div className="space-y-8">
          {rounds.map((round) => (
            <div key={round.round} className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6">
              <h2 className="text-4xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="bg-yellow-400 text-purple-900 w-12 h-12 rounded-full flex items-center justify-center">
                  {round.round}
                </span>
                Manche {round.round}
              </h2>

              <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4">
                {round.matches.map((match) => (
                  <div
                    key={match.id}
                    className="bg-white bg-opacity-95 rounded-xl p-6 shadow-2xl"
                  >
                    <div className="text-center mb-4">
                      <span className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                        Table {match.table}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {/* Joueur 1 */}
                      <div className={`p-4 rounded-lg ${
                        match.result === 'player1' 
                          ? 'bg-green-100 border-2 border-green-500' 
                          : 'bg-gray-50'
                      }`}>
                        <div className="text-xs text-gray-500 mb-1">Blancs</div>
                        <div className="font-bold text-2xl">{getPlayerName(match.player1)}</div>
                      </div>

                      {/* VS ou Résultat */}
                      <div className="text-center">
                        {match.result ? (
                          <div className="text-4xl font-bold text-purple-600">
                            {match.result === 'player1' ? '1-0' : match.result === 'player2' ? '0-1' : '½-½'}
                          </div>
                        ) : (
                          <div className="text-3xl font-bold text-gray-400">VS</div>
                        )}
                      </div>

                      {/* Joueur 2 */}
                      <div className={`p-4 rounded-lg ${
                        match.result === 'player2' 
                          ? 'bg-green-100 border-2 border-green-500' 
                          : 'bg-gray-50'
                      }`}>
                        <div className="text-xs text-gray-500 mb-1">Noirs</div>
                        <div className="font-bold text-2xl">{getPlayerName(match.player2)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Exempt */}
              {round.exempt && (
                <div className="mt-6 bg-yellow-400 bg-opacity-90 rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-purple-900">
                    🎯 {getPlayerName(round.exempt)} est exempt cette manche
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}