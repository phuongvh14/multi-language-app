import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { VocabularyEntry, Language } from '../types';
import { createInitialSRSData } from '../lib/srs';

export function useVocabulary() {
  const { state, addWord, updateWord, deleteWord } = useApp();

  const createEntry = (data: {
    meaning: string;
    category?: string;
    chinese: { characters: string; pinyin: string; notes?: string };
    japanese: { characters: string; reading: string; romaji?: string; notes?: string };
    korean: { characters: string; romanization: string; notes?: string };
  }): VocabularyEntry => {
    const now = new Date();
    return {
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
      meaning: data.meaning,
      category: data.category,
      chinese: data.chinese,
      japanese: data.japanese,
      korean: data.korean,
      srs: {
        chinese: createInitialSRSData(),
        japanese: createInitialSRSData(),
        korean: createInitialSRSData(),
      },
    };
  };

  const categories = useMemo(() => {
    const cats = new Set<string>();
    state.vocabulary.forEach(v => {
      if (v.category) cats.add(v.category);
    });
    return Array.from(cats).sort();
  }, [state.vocabulary]);

  const getEntriesByCategory = (category: string | null) => {
    if (!category) return state.vocabulary;
    return state.vocabulary.filter(v => v.category === category);
  };

  const searchEntries = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return state.vocabulary.filter(v =>
      v.meaning.toLowerCase().includes(lowerQuery) ||
      v.chinese.characters.includes(query) ||
      v.chinese.pinyin.toLowerCase().includes(lowerQuery) ||
      v.japanese.characters.includes(query) ||
      v.japanese.reading.includes(query) ||
      v.korean.characters.includes(query) ||
      v.korean.romanization.toLowerCase().includes(lowerQuery)
    );
  };

  const getLanguageProgress = (language: Language) => {
    const entries = state.vocabulary;
    if (entries.length === 0) return { mastered: 0, learning: 0, new: 0, total: 0 };

    const mastered = entries.filter(e => e.srs[language].level >= 4).length;
    const learning = entries.filter(e => e.srs[language].level > 0 && e.srs[language].level < 4).length;
    const newCount = entries.filter(e => e.srs[language].level === 0).length;

    return {
      mastered,
      learning,
      new: newCount,
      total: entries.length,
    };
  };

  return {
    vocabulary: state.vocabulary,
    categories,
    createEntry,
    addWord,
    updateWord,
    deleteWord,
    getEntriesByCategory,
    searchEntries,
    getLanguageProgress,
  };
}
