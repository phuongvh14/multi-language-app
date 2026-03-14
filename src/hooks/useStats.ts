import { useMemo } from 'react';
import { useApp } from '../context/AppContext';

export function useStats() {
  const { state } = useApp();
  const { stats, vocabulary } = state;

  const accuracy = useMemo(() => {
    if (stats.totalReviews === 0) return 0;
    return Math.round((stats.correctAnswers / stats.totalReviews) * 100);
  }, [stats.correctAnswers, stats.totalReviews]);

  const dailyProgress = useMemo(() => {
    return Math.min((stats.todayReviews / stats.dailyGoal) * 100, 100);
  }, [stats.todayReviews, stats.dailyGoal]);

  const xpToNextLevel = useMemo(() => {
    // Calculate XP needed for next level
    let threshold = 0;
    for (let i = 1; i <= stats.level; i++) {
      threshold += i * 100;
    }
    const nextThreshold = threshold + (stats.level + 1) * 100;
    return {
      current: stats.xp - threshold,
      needed: (stats.level + 1) * 100,
      total: nextThreshold,
    };
  }, [stats.xp, stats.level]);

  const levelProgress = useMemo(() => {
    return (xpToNextLevel.current / xpToNextLevel.needed) * 100;
  }, [xpToNextLevel]);

  const masteryStats = useMemo(() => {
    const languages = ['chinese', 'japanese', 'korean'] as const;
    const result: Record<string, { mastered: number; total: number }> = {};

    languages.forEach(lang => {
      const mastered = vocabulary.filter(v => v.srs[lang].level >= 4).length;
      result[lang] = { mastered, total: vocabulary.length };
    });

    return result;
  }, [vocabulary]);

  return {
    stats,
    accuracy,
    dailyProgress,
    xpToNextLevel,
    levelProgress,
    masteryStats,
  };
}
