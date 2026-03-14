import { Quote as QuoteIcon, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { getDailyQuote, getRandomQuote } from '../lib/quotes';
import { Quote } from '../types';

export function DailyQuote() {
  const [quote, setQuote] = useState<Quote>(getDailyQuote);

  const refreshQuote = () => {
    setQuote(getRandomQuote());
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <QuoteIcon className="text-indigo-500" size={20} />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Quote of the Day
          </h3>
        </div>
        <button
          onClick={refreshQuote}
          className="p-2 rounded-xl text-gray-500 hover:bg-white/50 dark:hover:bg-white/10 transition-all duration-200"
          aria-label="Get new quote"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="space-y-4">
        {/* English meaning */}
        <p className="text-lg font-medium text-gray-900 dark:text-white italic">
          "{quote.english}"
        </p>

        {quote.explanation && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {quote.explanation}
          </p>
        )}

        <div className="grid gap-3 pt-2">
          {/* Chinese */}
          {quote.chinese && (
            <div className="flex items-start gap-3 p-3 rounded-xl bg-red-500/10 dark:bg-red-400/10 border border-red-200/30 dark:border-red-400/10">
              <span className="text-xs font-medium text-chinese-600 dark:text-chinese-400 uppercase tracking-wide min-w-[20px]">
                CN
              </span>
              <div>
                <p className="text-lg cjk-text text-gray-900 dark:text-white">
                  {quote.chinese.text}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {quote.chinese.pinyin}
                </p>
              </div>
            </div>
          )}

          {/* Japanese */}
          {quote.japanese && (
            <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-500/10 dark:bg-blue-400/10 border border-blue-200/30 dark:border-blue-400/10">
              <span className="text-xs font-medium text-japanese-600 dark:text-japanese-400 uppercase tracking-wide min-w-[20px]">
                JP
              </span>
              <div>
                <p className="text-lg japanese-text text-gray-900 dark:text-white">
                  {quote.japanese.text}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {quote.japanese.reading}
                </p>
              </div>
            </div>
          )}

          {/* Korean */}
          {quote.korean && (
            <div className="flex items-start gap-3 p-3 rounded-xl bg-green-500/10 dark:bg-green-400/10 border border-green-200/30 dark:border-green-400/10">
              <span className="text-xs font-medium text-korean-600 dark:text-korean-400 uppercase tracking-wide min-w-[20px]">
                KR
              </span>
              <div>
                <p className="text-lg korean-text text-gray-900 dark:text-white">
                  {quote.korean.text}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {quote.korean.romanization}
                </p>
              </div>
            </div>
          )}
        </div>

        {quote.source && (
          <p className="text-sm text-gray-500 dark:text-gray-500 text-right">
            — {quote.source}
          </p>
        )}
      </div>
    </div>
  );
}
