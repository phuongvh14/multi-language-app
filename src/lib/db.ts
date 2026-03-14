import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { VocabularyEntry, UserStats } from '../types';

interface VocabDB extends DBSchema {
  vocabulary: {
    key: string;
    value: VocabularyEntry;
    indexes: { 'by-meaning': string; 'by-category': string };
  };
  stats: {
    key: string;
    value: UserStats;
  };
}

const DB_NAME = 'multi-language-vocab';
const DB_VERSION = 1;

let dbInstance: IDBPDatabase<VocabDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<VocabDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<VocabDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Vocabulary store
      const vocabStore = db.createObjectStore('vocabulary', { keyPath: 'id' });
      vocabStore.createIndex('by-meaning', 'meaning');
      vocabStore.createIndex('by-category', 'category');

      // Stats store
      db.createObjectStore('stats', { keyPath: 'id' as never });
    },
  });

  return dbInstance;
}

// Vocabulary operations
export async function getAllVocabulary(): Promise<VocabularyEntry[]> {
  const db = await getDB();
  const entries = await db.getAll('vocabulary');
  return entries.map(entry => ({
    ...entry,
    createdAt: new Date(entry.createdAt),
    updatedAt: new Date(entry.updatedAt),
    srs: {
      chinese: {
        ...entry.srs.chinese,
        lastReviewed: entry.srs.chinese.lastReviewed ? new Date(entry.srs.chinese.lastReviewed) : null,
        nextReview: new Date(entry.srs.chinese.nextReview),
      },
      japanese: {
        ...entry.srs.japanese,
        lastReviewed: entry.srs.japanese.lastReviewed ? new Date(entry.srs.japanese.lastReviewed) : null,
        nextReview: new Date(entry.srs.japanese.nextReview),
      },
      korean: {
        ...entry.srs.korean,
        lastReviewed: entry.srs.korean.lastReviewed ? new Date(entry.srs.korean.lastReviewed) : null,
        nextReview: new Date(entry.srs.korean.nextReview),
      },
    },
  }));
}

export async function addVocabulary(entry: VocabularyEntry): Promise<void> {
  const db = await getDB();
  await db.put('vocabulary', entry);
}

export async function updateVocabulary(entry: VocabularyEntry): Promise<void> {
  const db = await getDB();
  await db.put('vocabulary', entry);
}

export async function deleteVocabulary(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('vocabulary', id);
}

// Stats operations
const STATS_KEY = 'user-stats';

export function getDefaultStats(): UserStats {
  return {
    totalWordsAdded: 0,
    totalReviews: 0,
    correctAnswers: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastPracticeDate: '',
    xp: 0,
    level: 1,
    dailyGoal: 10,
    todayReviews: 0,
  };
}

export async function getStats(): Promise<UserStats> {
  const db = await getDB();
  const stats = await db.get('stats', STATS_KEY);
  if (!stats) {
    const defaultStats = getDefaultStats();
    await saveStats(defaultStats);
    return defaultStats;
  }
  return stats;
}

export async function saveStats(stats: UserStats): Promise<void> {
  const db = await getDB();
  await db.put('stats', { ...stats, id: STATS_KEY } as UserStats & { id: string });
}
