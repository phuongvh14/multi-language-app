import { GraduationCap, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useReview } from '../hooks/useReview';
import { Stats } from './Stats';
import { StreakTracker } from './StreakTracker';
import { DailyQuote } from './DailyQuote';

export function Dashboard() {
  const { setView } = useApp();
  const { dueItems } = useReview();

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back!
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Keep up the great work learning Chinese, Japanese, and Korean.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setView('vocabulary')}
            className="btn btn-secondary flex items-center gap-2"
          >
            <Plus size={18} />
            Add Word
          </button>

          {dueItems.length > 0 && (
            <button
              onClick={() => setView('review')}
              className="btn btn-primary flex items-center gap-2"
            >
              <GraduationCap size={18} />
              Review ({dueItems.length} due)
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <StreakTracker />
          <DailyQuote />
        </div>

        {/* Right column */}
        <Stats />
      </div>
    </div>
  );
}
