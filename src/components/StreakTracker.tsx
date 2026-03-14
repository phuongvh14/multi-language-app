import { Flame, Trophy } from 'lucide-react';
import { useStats } from '../hooks/useStats';

export function StreakTracker() {
  const { stats, dailyProgress } = useStats();

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Daily Progress
      </h3>

      <div className="space-y-4">
        {/* Streak display */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${stats.currentStreak > 0 ? 'bg-orange-500/15 dark:bg-orange-400/15' : 'bg-black/5 dark:bg-white/10'}`}>
              <Flame
                size={24}
                className={stats.currentStreak > 0 ? 'text-orange-500' : 'text-gray-400'}
              />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.currentStreak}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Day streak</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-yellow-500/15 dark:bg-yellow-400/15">
              <Trophy size={24} className="text-yellow-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.longestStreak}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Best streak</p>
            </div>
          </div>
        </div>

        {/* Daily goal progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-400">Today's reviews</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.todayReviews} / {stats.dailyGoal}
            </span>
          </div>
          <div className="h-3 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                dailyProgress >= 100
                  ? 'bg-green-500'
                  : 'bg-indigo-500'
              }`}
              style={{ width: `${Math.min(dailyProgress, 100)}%` }}
            />
          </div>
          {dailyProgress >= 100 && (
            <p className="text-sm text-green-600 dark:text-green-400 mt-2 font-medium">
              Daily goal complete! +50 XP bonus
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
