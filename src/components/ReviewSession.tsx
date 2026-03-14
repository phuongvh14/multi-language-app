import { ArrowLeft, Trophy, RefreshCw, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useReview } from '../hooks/useReview';
import { QuizCard } from './QuizCard';

export function ReviewSession() {
  const { setView } = useApp();
  const {
    dueItems,
    currentItem,
    currentIndex,
    totalItems,
    progress,
    sessionResults,
    isSessionComplete,
    answerCard,
    resetSession,
  } = useReview();

  if (dueItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="card p-12 text-center">
          <div className="w-16 h-16 bg-green-500/15 dark:bg-green-400/15 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="text-green-600 dark:text-green-400" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            All caught up!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You have no cards due for review. Add more vocabulary or come back later!
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setView('vocabulary')}
              className="btn btn-secondary"
            >
              Add Words
            </button>
            <button
              onClick={() => setView('dashboard')}
              className="btn btn-primary"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isSessionComplete) {
    const accuracy = Math.round(
      (sessionResults.correct / (sessionResults.correct + sessionResults.incorrect)) * 100
    );
    const xpEarned = sessionResults.correct * 10 + sessionResults.incorrect * 2;

    return (
      <div className="max-w-xl mx-auto">
        <div className="card p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="text-white" size={40} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Session Complete!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Great job reviewing your vocabulary!
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-green-500/10 dark:bg-green-400/10 rounded-xl">
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                {sessionResults.correct}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Correct</p>
            </div>
            <div className="p-4 bg-red-500/10 dark:bg-red-400/10 rounded-xl">
              <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                {sessionResults.incorrect}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Incorrect</p>
            </div>
            <div className="p-4 bg-indigo-500/10 dark:bg-indigo-400/10 rounded-xl">
              <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {accuracy}%
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Accuracy</p>
            </div>
          </div>

          {/* XP earned */}
          <div className="flex items-center justify-center gap-2 text-lg font-medium text-indigo-600 dark:text-indigo-400 mb-8">
            <Zap size={24} />
            <span>+{xpEarned} XP earned</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={resetSession}
              className="btn btn-secondary flex items-center gap-2"
            >
              <RefreshCw size={18} />
              Review Again
            </button>
            <button
              onClick={() => setView('dashboard')}
              className="btn btn-primary"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setView('dashboard')}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Exit Review</span>
        </button>

        <div className="text-sm text-gray-600 dark:text-gray-400">
          {currentIndex + 1} of {totalItems} cards
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Quiz card */}
      {currentItem && (
        <QuizCard item={currentItem} onAnswer={answerCard} />
      )}

      {/* Session stats */}
      <div className="flex justify-center gap-8 text-sm text-gray-600 dark:text-gray-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          Correct: {sessionResults.correct}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-red-500 rounded-full" />
          Incorrect: {sessionResults.incorrect}
        </span>
      </div>
    </div>
  );
}
