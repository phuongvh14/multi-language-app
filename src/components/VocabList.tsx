import { Plus, Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { useVocabulary } from '../hooks/useVocabulary';
import { VocabCard } from './VocabCard';
import { VocabForm } from './VocabForm';
import { VocabularyEntry } from '../types';

export function VocabList() {
  const { vocabulary, categories, searchEntries, deleteWord } = useVocabulary();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<VocabularyEntry | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Filter vocabulary
  let filteredVocab = searchQuery ? searchEntries(searchQuery) : vocabulary;
  if (selectedCategory) {
    filteredVocab = filteredVocab.filter(v => v.category === selectedCategory);
  }

  // Sort by most recently updated
  filteredVocab = [...filteredVocab].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  const handleEdit = (entry: VocabularyEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (deleteConfirm === id) {
      await deleteWord(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEntry(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Vocabulary
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {vocabulary.length} words in your collection
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          Add Word
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            className="input pl-10"
            placeholder="Search by meaning, characters, or pronunciation..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <select
            className="input pl-10 pr-8 appearance-none cursor-pointer min-w-[150px]"
            value={selectedCategory || ''}
            onChange={e => setSelectedCategory(e.target.value || null)}
          >
            <option value="">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Vocabulary grid */}
      {filteredVocab.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            {vocabulary.length === 0
              ? "You haven't added any words yet."
              : "No words match your search."}
          </p>
          {vocabulary.length === 0 && (
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Add your first word
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVocab.map(entry => (
            <div key={entry.id} className="relative">
              <VocabCard
                entry={entry}
                onEdit={() => handleEdit(entry)}
                onDelete={() => handleDelete(entry.id)}
              />
              {deleteConfirm === entry.id && (
                <div className="absolute inset-0 bg-red-500/80 backdrop-blur-md rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="font-medium mb-2">Delete this word?</p>
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="px-4 py-1 bg-white text-red-600 rounded-lg font-medium hover:bg-gray-100"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(null)}
                        className="px-4 py-1 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 border border-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Form modal */}
      {showForm && (
        <VocabForm entry={editingEntry} onClose={closeForm} />
      )}
    </div>
  );
}
