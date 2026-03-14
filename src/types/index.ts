export interface SRSData {
  level: number;               // 0-5 (new to mastered)
  lastReviewed: Date | null;
  nextReview: Date;
  correctCount: number;
  incorrectCount: number;
}

export interface LanguageEntry {
  characters: string;
  notes?: string;
}

export interface ChineseEntry extends LanguageEntry {
  pinyin: string;
}

export interface JapaneseEntry extends LanguageEntry {
  reading: string;             // hiragana
  romaji?: string;
}

export interface KoreanEntry extends LanguageEntry {
  romanization: string;
}

export interface VocabularyEntry {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  meaning: string;
  category?: string;
  chinese: ChineseEntry;
  japanese: JapaneseEntry;
  korean: KoreanEntry;
  srs: {
    chinese: SRSData;
    japanese: SRSData;
    korean: SRSData;
  };
}

export interface UserStats {
  totalWordsAdded: number;
  totalReviews: number;
  correctAnswers: number;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string;    // ISO date string
  xp: number;
  level: number;
  dailyGoal: number;
  todayReviews: number;
}

export interface Quote {
  id: string;
  chinese?: { text: string; pinyin: string };
  japanese?: { text: string; reading: string };
  korean?: { text: string; romanization: string };
  english: string;
  explanation?: string;
  source?: string;
}

export type Language = 'chinese' | 'japanese' | 'korean';

export type View = 'dashboard' | 'vocabulary' | 'review';

export interface ReviewItem {
  entry: VocabularyEntry;
  language: Language;
}

export interface AppState {
  vocabulary: VocabularyEntry[];
  stats: UserStats;
  currentView: View;
  isLoading: boolean;
}

export type AppAction =
  | { type: 'SET_VOCABULARY'; payload: VocabularyEntry[] }
  | { type: 'ADD_VOCABULARY'; payload: VocabularyEntry }
  | { type: 'UPDATE_VOCABULARY'; payload: VocabularyEntry }
  | { type: 'DELETE_VOCABULARY'; payload: string }
  | { type: 'SET_STATS'; payload: UserStats }
  | { type: 'UPDATE_STATS'; payload: Partial<UserStats> }
  | { type: 'SET_VIEW'; payload: View }
  | { type: 'SET_LOADING'; payload: boolean };
