import { useState } from 'react';
import { Eye, Check, X } from 'lucide-react';
import { ReviewItem, Language } from '../types';
import { getLevelLabel } from '../lib/srs';

interface QuizCardProps {
  item: ReviewItem;
  onAnswer: (correct: boolean) => void;
}

const languageLabels: Record<Language, string> = {
  chinese: 'Chinese',
  japanese: 'Japanese',
  korean: 'Korean',
};

const languageColors: Record<Language, string> = {
  chinese: 'bg-red-500/10 dark:bg-red-400/10 border-red-200/30 dark:border-red-400/10',
  japanese: 'bg-blue-500/10 dark:bg-blue-400/10 border-blue-200/30 dark:border-blue-400/10',
  korean: 'bg-green-500/10 dark:bg-green-400/10 border-green-200/30 dark:border-green-400/10',
};

export function QuizCard({ item, onAnswer }: QuizCardProps) {
  const [revealed, setRevealed] = useState(false);
  const { entry, language } = item;

  const getLanguageContent = (lang: Language) => {
    switch (lang) {
      case 'chinese':
        return {
          characters: entry.chinese.characters,
          reading: entry.chinese.pinyin,
          fontClass: 'cjk-text',
        };
      case 'japanese':
        return {
          characters: entry.japanese.characters,
          reading: entry.japanese.reading,
          fontClass: 'japanese-text',
        };
      case 'korean':
        return {
          characters: entry.korean.characters,
          reading: entry.korean.romanization,
          fontClass: 'korean-text',
        };
    }
  };

  const currentContent = getLanguageContent(language);
  const currentLevel = entry.srs[language].level;

  const otherLanguages = (['chinese', 'japanese', 'korean'] as Language[]).filter(
    l => l !== language
  );

  return (
    <div className="card max-w-xl mx-auto overflow-hidden">
      {/* Header */}
      <div className={`px-6 py-3 border-b border-white/30 dark:border-white/10 ${languageColors[language]}`}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {languageLabels[language]}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Level: {getLevelLabel(currentLevel)}
          </span>
        </div>
      </div>

      {/* Question - show the characters */}
      <div className="p-8 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          What is the meaning of:
        </p>
        <p className={`text-5xl font-medium text-gray-900 dark:text-white mb-4 ${currentContent.fontClass}`}>
          {currentContent.characters}
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {currentContent.reading}
        </p>
      </div>

      {/* Reveal button or answer section */}
      {!revealed ? (
        <div className="px-8 pb-8">
          <button
            onClick={() => setRevealed(true)}
            className="w-full btn btn-secondary flex items-center justify-center gap-2"
          >
            <Eye size={18} />
            Show Answer
          </button>
        </div>
      ) : (
        <div className="border-t border-white/30 dark:border-white/10">
          {/* Answer section */}
          <div className="p-6 text-center bg-black/5 dark:bg-white/5">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              English Meaning
            </p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              {entry.meaning}
            </p>

            {/* Other languages */}
            <div className="flex gap-4 justify-center mt-4">
              {otherLanguages.map(lang => {
                const content = getLanguageContent(lang);
                return (
                  <div
                    key={lang}
                    className={`px-4 py-2 rounded-lg ${languageColors[lang]}`}
                  >
                    <p className={`text-lg ${content.fontClass} text-gray-900 dark:text-white`}>
                      {content.characters}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {content.reading}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Answer buttons */}
          <div className="p-4 flex gap-4">
            <button
              onClick={() => onAnswer(false)}
              className="flex-1 py-4 bg-red-500/10 hover:bg-red-500/20 dark:bg-red-400/10 dark:hover:bg-red-400/20 text-red-700 dark:text-red-400 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-200"
            >
              <X size={20} />
              Incorrect
            </button>
            <button
              onClick={() => onAnswer(true)}
              className="flex-1 py-4 bg-green-500/10 hover:bg-green-500/20 dark:bg-green-400/10 dark:hover:bg-green-400/20 text-green-700 dark:text-green-400 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-200"
            >
              <Check size={20} />
              Correct
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
