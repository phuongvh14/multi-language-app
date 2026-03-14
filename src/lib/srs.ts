import { SRSData } from '../types';

// SM-2 simplified intervals (in days)
const INTERVALS = [1, 1, 3, 7, 14, 30];

export function createInitialSRSData(): SRSData {
  return {
    level: 0,
    lastReviewed: null,
    nextReview: new Date(),
    correctCount: 0,
    incorrectCount: 0,
  };
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function calculateNextReview(
  currentData: SRSData,
  correct: boolean
): SRSData {
  const newLevel = correct
    ? Math.min(currentData.level + 1, 5)
    : Math.max(currentData.level - 2, 0);

  const daysUntilNext = INTERVALS[newLevel];
  const nextReview = addDays(new Date(), daysUntilNext);

  return {
    level: newLevel,
    lastReviewed: new Date(),
    nextReview,
    correctCount: currentData.correctCount + (correct ? 1 : 0),
    incorrectCount: currentData.incorrectCount + (correct ? 0 : 1),
  };
}

export function isDueForReview(srsData: SRSData): boolean {
  return new Date() >= new Date(srsData.nextReview);
}

export function getLevelLabel(level: number): string {
  const labels = ['New', 'Learning', 'Reviewing', 'Familiar', 'Known', 'Mastered'];
  return labels[level] || 'Unknown';
}

export function getLevelColor(level: number): string {
  const colors = [
    'bg-gray-400',      // New
    'bg-red-400',       // Learning
    'bg-orange-400',    // Reviewing
    'bg-yellow-400',    // Familiar
    'bg-green-400',     // Known
    'bg-emerald-500',   // Mastered
  ];
  return colors[level] || 'bg-gray-400';
}
