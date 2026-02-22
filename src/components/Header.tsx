import { useAuth } from './AuthProvider';
import { Swords, LogOut, User } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg"
            style={{ backgroundColor: 'var(--color-primary)' }}>
            <Swords className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">RPG Forge</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">{user?.email}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer bg-transparent"
            style={{ color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' }}
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
