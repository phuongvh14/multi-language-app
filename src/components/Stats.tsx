import { Target, CheckCircle, TrendingUp, Award } from 'lucide-react';
import { useStats } from '../hooks/useStats';

export function Stats() {
  const { stats, accuracy, xpToNextLevel, levelProgress, masteryStats } = useStats();

  const statCards = [
    {
      label: 'Total Words',
      value: stats.totalWordsAdded,
      icon: <Target className="text-indigo-500" size={24} />,
      color: 'bg-indigo-500/10 dark:bg-indigo-400/10',
    },
    {
      label: 'Reviews Done',
      value: stats.totalReviews,
      icon: <CheckCircle className="text-green-500" size={24} />,
      color: 'bg-green-500/10 dark:bg-green-400/10',
    },
    {
      label: 'Accuracy',
      value: `${accuracy}%`,
      icon: <TrendingUp className="text-blue-500" size={24} />,
      color: 'bg-blue-500/10 dark:bg-blue-400/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Level & XP */}
      <div className="card p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500">
            <Award className="text-white" size={28} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Level</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {stats.level}
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total XP</p>
            <p className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
              {stats.xp.toLocaleString()}
            </p>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600 dark:text-gray-400">
              Progress to Level {stats.level + 1}
            </span>
            <span className="font-medium text-gray-900 dark:text-white">
              {xpToNextLevel.current} / {xpToNextLevel.needed} XP
            </span>
          </div>
          <div className="h-2 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        {statCards.map(card => (
          <div key={card.label} className={`card p-4 ${card.color}`}>
            <div className="flex items-center gap-3">
              {card.icon}
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {card.value}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{card.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Language mastery */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Language Mastery
        </h3>
        <div className="space-y-3">
          {Object.entries(masteryStats).map(([lang, data]) => {
            const percentage = data.total > 0 ? (data.mastered / data.total) * 100 : 0;
            const colors = {
              chinese: 'bg-chinese-500',
              japanese: 'bg-japanese-500',
              korean: 'bg-korean-500',
            };
            const labels = {
              chinese: 'Chinese',
              japanese: 'Japanese',
              korean: 'Korean',
            };

            return (
              <div key={lang}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {labels[lang as keyof typeof labels]}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {data.mastered} / {data.total} mastered
                  </span>
                </div>
                <div className="h-2 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${colors[lang as keyof typeof colors]} transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
