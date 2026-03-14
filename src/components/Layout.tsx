import { Home, BookOpen, GraduationCap, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { View } from '../types';
import { useState, useEffect } from 'react';

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavButton({ icon, label, active, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
        active
          ? 'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-200 backdrop-blur-sm border border-indigo-200/30 dark:border-indigo-400/20'
          : 'text-gray-600 hover:bg-white/50 dark:text-gray-400 dark:hover:bg-white/10'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { state, setView } = useApp();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const dark = localStorage.getItem('darkMode') === 'true';
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newValue = !isDark;
    setIsDark(newValue);
    localStorage.setItem('darkMode', String(newValue));
    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navItems: { view: View; icon: React.ReactNode; label: string }[] = [
    { view: 'dashboard', icon: <Home size={20} />, label: 'Dashboard' },
    { view: 'vocabulary', icon: <BookOpen size={20} />, label: 'Vocabulary' },
    { view: 'review', icon: <GraduationCap size={20} />, label: 'Review' },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/60 dark:bg-white/5 backdrop-blur-xl border-b border-white/50 dark:border-white/10 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌏</span>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Multi-Language Vocab
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <nav className="flex items-center gap-2">
                {navItems.map(item => (
                  <NavButton
                    key={item.view}
                    icon={item.icon}
                    label={item.label}
                    active={state.currentView === item.view}
                    onClick={() => setView(item.view)}
                  />
                ))}
              </nav>

              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl text-gray-600 hover:bg-white/50 dark:text-gray-400 dark:hover:bg-white/10 transition-all duration-200"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
