import { useState } from 'react';
import { Trophy } from 'lucide-react';

interface HeaderProps {
  isAdmin: boolean;
  onAdminChange: (isAdmin: boolean) => void;
}

export default function Header({ isAdmin, onAdminChange }: HeaderProps) {
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (password === 'admin123') {
      onAdminChange(true);
      setPassword('');
    } else {
      alert('Mot de passe incorrect');
    }
  };

  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
        <Trophy className="text-yellow-400" size={40} />
        Chess X Niort
      </h1>
      <p className="text-slate-300">Gestion des rencontres hebdomadaires</p>
      
      {!isAdmin && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Mot de passe admin"
            className="px-3 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <button
            onClick={handleLogin}
            className="bg-yellow-400 text-slate-900 px-4 py-2 rounded-lg hover:bg-yellow-300 transition font-medium"
          >
            Admin
          </button>
        </div>
      )}
      
      {isAdmin && (
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-sm font-medium">
            Mode Admin
          </span>
          <button
            onClick={() => onAdminChange(false)}
            className="text-yellow-400 hover:text-yellow-300 text-sm underline"
          >
            Se déconnecter
          </button>
        </div>
      )}
    </header>
  );
}