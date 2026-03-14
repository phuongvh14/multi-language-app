import { useState, useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { VocabularyEntry, Language, ReviewItem } from '../types';
import { isDueForReview, calculateNextReview } from '../lib/srs';

export function useReview() {
  const { state, updateWord, updateStats } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionResults, setSessionResults] = useState<{ correct: number; incorrect: number }>({
    correct: 0,
    incorrect: 0,
  });
  const [isSessionComplete, setIsSessionComplete] = useState(false);

  // Get all items due for review
  const dueItems = useMemo(() => {
    const items: ReviewItem[] = [];
    const languages: Language[] = ['chinese', 'japanese', 'korean'];

    state.vocabulary.forEach(entry => {
      languages.forEach(lang => {
        if (isDueForReview(entry.srs[lang])) {
          items.push({ entry, language: lang });
        }
      });
    });

    // Shuffle the items for variety
    return items.sort(() => Math.random() - 0.5);
  }, [state.vocabulary]);

  const currentItem = dueItems[currentIndex];
  const totalItems = dueItems.length;
  const progress = totalItems > 0 ? ((currentIndex) / totalItems) * 100 : 0;

  const calculateLevel = (xp: number): number => {
    // Level thresholds: 0, 100, 300, 600, 1000, 1500, 2100, 2800...
    // Formula: level n requires sum of (n-1)*100 XP
    let level = 1;
    let threshold = 0;
    while (xp >= threshold) {
      level++;
      threshold += level * 100;
    }
    return level - 1;
  };

  const answerCard = useCallback(async (correct: boolean) => {
    if (!currentItem) return;

    const { entry, language } = currentItem;

    // Update SRS data for this language
    const newSRS = calculateNextReview(entry.srs[language], correct);
    const updatedEntry: VocabularyEntry = {
      ...entry,
      updatedAt: new Date(),
      srs: {
        ...entry.srs,
        [language]: newSRS,
      },
    };

    await updateWord(updatedEntry);

    // Update session results
    setSessionResults(prev => ({
      correct: prev.correct + (correct ? 1 : 0),
      incorrect: prev.incorrect + (correct ? 0 : 1),
    }));

    // Update stats
    const today = new Date().toISOString().split('T')[0];
    const xpGain = correct ? 10 : 2;
    const newXP = state.stats.xp + xpGain;
    const newTodayReviews = state.stats.todayReviews + 1;
    const dailyGoalBonus = newTodayReviews === state.stats.dailyGoal ? 50 : 0;

    // Check streak
    let newStreak = state.stats.currentStreak;
    let longestStreak = state.stats.longestStreak;

    if (state.stats.lastPracticeDate !== today) {
      newStreak += 1;
      if (newStreak > longestStreak) {
        longestStreak = newStreak;
      }
    }

    await updateStats({
      totalReviews: state.stats.totalReviews + 1,
      correctAnswers: state.stats.correctAnswers + (correct ? 1 : 0),
      xp: newXP + dailyGoalBonus + (state.stats.lastPracticeDate !== today ? 20 : 0), // Streak bonus
      level: calculateLevel(newXP + dailyGoalBonus),
      todayReviews: newTodayReviews,
      lastPracticeDate: today,
      currentStreak: newStreak,
      longestStreak,
    });

    // Move to next item or end session
    if (currentIndex + 1 >= totalItems) {
      setIsSessionComplete(true);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentItem, currentIndex, totalItems, state.stats, updateWord, updateStats]);

  const resetSession = useCallback(() => {
    setCurrentIndex(0);
    setSessionResults({ correct: 0, incorrect: 0 });
    setIsSessionComplete(false);
  }, []);

  return {
    dueItems,
    currentItem,
    currentIndex,
    totalItems,
    progress,
    sessionResults,
    isSessionComplete,
    answerCard,
    resetSession,
  };
}
