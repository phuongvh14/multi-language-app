import { Edit2, Trash2 } from 'lucide-react';
import { VocabularyEntry } from '../types';
import { getLevelLabel, getLevelColor } from '../lib/srs';

interface VocabCardProps {
  entry: VocabularyEntry;
  onEdit: () => void;
  onDelete: () => void;
}

export function VocabCard({ entry, onEdit, onDelete }: VocabCardProps) {
  return (
    <div className="card p-4 hover:shadow-xl hover:shadow-black/10 hover:bg-white/70 dark:hover:bg-white/10">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {entry.meaning}
          </h3>
          {entry.category && (
            <span className="inline-block px-2 py-0.5 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full mt-1">
              {entry.category}
            </span>
          )}
        </div>
        <div className="flex gap-1">
          <button
            onClick={onEdit}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-500/10 dark:hover:bg-indigo-400/10 rounded-xl transition-all duration-200"
            aria-label="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-500/10 dark:hover:bg-red-400/10 rounded-xl transition-all duration-200"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="grid gap-2">
        {/* Chinese */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-red-500/10 dark:bg-red-400/10 border border-red-200/30 dark:border-red-400/10">
          <span className={`w-2 h-2 rounded-full ${getLevelColor(entry.srs.chinese.level)}`}
                title={getLevelLabel(entry.srs.chinese.level)} />
          <span className="text-xs font-medium text-chinese-600 dark:text-chinese-400 w-6">CN</span>
          <span className="text-lg cjk-text text-gray-900 dark:text-white">
            {entry.chinese.characters}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {entry.chinese.pinyin}
          </span>
        </div>

        {/* Japanese */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-blue-500/10 dark:bg-blue-400/10 border border-blue-200/30 dark:border-blue-400/10">
          <span className={`w-2 h-2 rounded-full ${getLevelColor(entry.srs.japanese.level)}`}
                title={getLevelLabel(entry.srs.japanese.level)} />
          <span className="text-xs font-medium text-japanese-600 dark:text-japanese-400 w-6">JP</span>
          <span className="text-lg japanese-text text-gray-900 dark:text-white">
            {entry.japanese.characters}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {entry.japanese.reading}
          </span>
        </div>

        {/* Korean */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-green-500/10 dark:bg-green-400/10 border border-green-200/30 dark:border-green-400/10">
          <span className={`w-2 h-2 rounded-full ${getLevelColor(entry.srs.korean.level)}`}
                title={getLevelLabel(entry.srs.korean.level)} />
          <span className="text-xs font-medium text-korean-600 dark:text-korean-400 w-6">KR</span>
          <span className="text-lg korean-text text-gray-900 dark:text-white">
            {entry.korean.characters}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {entry.korean.romanization}
          </span>
        </div>
      </div>
    </div>
  );
}
