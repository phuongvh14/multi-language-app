import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { VocabularyEntry } from '../types';
import { useVocabulary } from '../hooks/useVocabulary';

interface VocabFormProps {
  entry?: VocabularyEntry | null;
  onClose: () => void;
}

export function VocabForm({ entry, onClose }: VocabFormProps) {
  const { createEntry, addWord, updateWord, categories } = useVocabulary();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    meaning: '',
    category: '',
    chinese: { characters: '', pinyin: '', notes: '' },
    japanese: { characters: '', reading: '', romaji: '', notes: '' },
    korean: { characters: '', romanization: '', notes: '' },
  });

  useEffect(() => {
    if (entry) {
      setFormData({
        meaning: entry.meaning,
        category: entry.category || '',
        chinese: {
          characters: entry.chinese.characters,
          pinyin: entry.chinese.pinyin,
          notes: entry.chinese.notes || '',
        },
        japanese: {
          characters: entry.japanese.characters,
          reading: entry.japanese.reading,
          romaji: entry.japanese.romaji || '',
          notes: entry.japanese.notes || '',
        },
        korean: {
          characters: entry.korean.characters,
          romanization: entry.korean.romanization,
          notes: entry.korean.notes || '',
        },
      });
    }
  }, [entry]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (entry) {
        const updated: VocabularyEntry = {
          ...entry,
          updatedAt: new Date(),
          meaning: formData.meaning,
          category: formData.category || undefined,
          chinese: {
            characters: formData.chinese.characters,
            pinyin: formData.chinese.pinyin,
            notes: formData.chinese.notes || undefined,
          },
          japanese: {
            characters: formData.japanese.characters,
            reading: formData.japanese.reading,
            romaji: formData.japanese.romaji || undefined,
            notes: formData.japanese.notes || undefined,
          },
          korean: {
            characters: formData.korean.characters,
            romanization: formData.korean.romanization,
            notes: formData.korean.notes || undefined,
          },
        };
        await updateWord(updated);
      } else {
        const newEntry = createEntry({
          meaning: formData.meaning,
          category: formData.category || undefined,
          chinese: {
            characters: formData.chinese.characters,
            pinyin: formData.chinese.pinyin,
            notes: formData.chinese.notes || undefined,
          },
          japanese: {
            characters: formData.japanese.characters,
            reading: formData.japanese.reading,
            romaji: formData.japanese.romaji || undefined,
            notes: formData.japanese.notes || undefined,
          },
          korean: {
            characters: formData.korean.characters,
            romanization: formData.korean.romanization,
            notes: formData.korean.notes || undefined,
          },
        });
        await addWord(newEntry);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-black/10 border border-white/50 dark:border-white/10 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-white/30 dark:border-white/10">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {entry ? 'Edit Word' : 'Add New Word'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-6">
          {/* English meaning */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">English Meaning *</label>
              <input
                type="text"
                className="input"
                value={formData.meaning}
                onChange={e => setFormData(prev => ({ ...prev, meaning: e.target.value }))}
                placeholder="e.g., fruit"
                required
              />
            </div>
            <div>
              <label className="label">Category</label>
              <input
                type="text"
                className="input"
                value={formData.category}
                onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                placeholder="e.g., food"
                list="categories"
              />
              <datalist id="categories">
                {categories.map(cat => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Chinese */}
          <div className="space-y-3 p-4 rounded-xl bg-red-500/10 dark:bg-red-400/10 border border-red-200/30 dark:border-red-400/10">
            <h3 className="font-medium text-chinese-700 dark:text-chinese-400">Chinese</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Characters *</label>
                <input
                  type="text"
                  className="input"
                  value={formData.chinese.characters}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    chinese: { ...prev.chinese, characters: e.target.value }
                  }))}
                  placeholder="水果"
                  required
                />
              </div>
              <div>
                <label className="label">Pinyin *</label>
                <input
                  type="text"
                  className="input"
                  value={formData.chinese.pinyin}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    chinese: { ...prev.chinese, pinyin: e.target.value }
                  }))}
                  placeholder="shuǐguǒ"
                  required
                />
              </div>
            </div>
            <div>
              <label className="label">Notes</label>
              <input
                type="text"
                className="input"
                value={formData.chinese.notes}
                onChange={e => setFormData(prev => ({
                  ...prev,
                  chinese: { ...prev.chinese, notes: e.target.value }
                }))}
                placeholder="Optional notes..."
              />
            </div>
          </div>

          {/* Japanese */}
          <div className="space-y-3 p-4 rounded-xl bg-blue-500/10 dark:bg-blue-400/10 border border-blue-200/30 dark:border-blue-400/10">
            <h3 className="font-medium text-japanese-700 dark:text-japanese-400">Japanese</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Characters *</label>
                <input
                  type="text"
                  className="input"
                  value={formData.japanese.characters}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    japanese: { ...prev.japanese, characters: e.target.value }
                  }))}
                  placeholder="果物"
                  required
                />
              </div>
              <div>
                <label className="label">Reading (Hiragana) *</label>
                <input
                  type="text"
                  className="input"
                  value={formData.japanese.reading}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    japanese: { ...prev.japanese, reading: e.target.value }
                  }))}
                  placeholder="くだもの"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Romaji</label>
                <input
                  type="text"
                  className="input"
                  value={formData.japanese.romaji}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    japanese: { ...prev.japanese, romaji: e.target.value }
                  }))}
                  placeholder="kudamono"
                />
              </div>
              <div>
                <label className="label">Notes</label>
                <input
                  type="text"
                  className="input"
                  value={formData.japanese.notes}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    japanese: { ...prev.japanese, notes: e.target.value }
                  }))}
                  placeholder="Optional notes..."
                />
              </div>
            </div>
          </div>

          {/* Korean */}
          <div className="space-y-3 p-4 rounded-xl bg-green-500/10 dark:bg-green-400/10 border border-green-200/30 dark:border-green-400/10">
            <h3 className="font-medium text-korean-700 dark:text-korean-400">Korean</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Characters *</label>
                <input
                  type="text"
                  className="input"
                  value={formData.korean.characters}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    korean: { ...prev.korean, characters: e.target.value }
                  }))}
                  placeholder="과일"
                  required
                />
              </div>
              <div>
                <label className="label">Romanization *</label>
                <input
                  type="text"
                  className="input"
                  value={formData.korean.romanization}
                  onChange={e => setFormData(prev => ({
                    ...prev,
                    korean: { ...prev.korean, romanization: e.target.value }
                  }))}
                  placeholder="gwail"
                  required
                />
              </div>
            </div>
            <div>
              <label className="label">Notes</label>
              <input
                type="text"
                className="input"
                value={formData.korean.notes}
                onChange={e => setFormData(prev => ({
                  ...prev,
                  korean: { ...prev.korean, notes: e.target.value }
                }))}
                placeholder="Optional notes..."
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-white/30 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : entry ? 'Update' : 'Add Word'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
