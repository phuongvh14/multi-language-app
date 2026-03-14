import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction, VocabularyEntry, UserStats, View } from '../types';
import { getAllVocabulary, getStats, addVocabulary, updateVocabulary, deleteVocabulary, saveStats, getDefaultStats } from '../lib/db';

const initialState: AppState = {
  vocabulary: [],
  stats: getDefaultStats(),
  currentView: 'dashboard',
  isLoading: true,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_VOCABULARY':
      return { ...state, vocabulary: action.payload };
    case 'ADD_VOCABULARY':
      return { ...state, vocabulary: [...state.vocabulary, action.payload] };
    case 'UPDATE_VOCABULARY':
      return {
        ...state,
        vocabulary: state.vocabulary.map(v =>
          v.id === action.payload.id ? action.payload : v
        ),
      };
    case 'DELETE_VOCABULARY':
      return {
        ...state,
        vocabulary: state.vocabulary.filter(v => v.id !== action.payload),
      };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'UPDATE_STATS':
      return { ...state, stats: { ...state.stats, ...action.payload } };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addWord: (entry: VocabularyEntry) => Promise<void>;
  updateWord: (entry: VocabularyEntry) => Promise<void>;
  deleteWord: (id: string) => Promise<void>;
  updateStats: (updates: Partial<UserStats>) => Promise<void>;
  setView: (view: View) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [vocabulary, stats] = await Promise.all([
          getAllVocabulary(),
          getStats(),
        ]);

        // Check and update streak
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

        let updatedStats = { ...stats };

        if (stats.lastPracticeDate !== today) {
          // Reset today's reviews count for a new day
          updatedStats.todayReviews = 0;

          // Check if streak should be reset
          if (stats.lastPracticeDate !== yesterday && stats.lastPracticeDate !== today) {
            updatedStats.currentStreak = 0;
          }

          await saveStats(updatedStats);
        }

        dispatch({ type: 'SET_VOCABULARY', payload: vocabulary });
        dispatch({ type: 'SET_STATS', payload: updatedStats });
        dispatch({ type: 'SET_LOADING', payload: false });
      } catch (error) {
        console.error('Failed to load data:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    }
    loadData();
  }, []);

  const addWord = async (entry: VocabularyEntry) => {
    await addVocabulary(entry);
    dispatch({ type: 'ADD_VOCABULARY', payload: entry });

    const newStats = {
      ...state.stats,
      totalWordsAdded: state.stats.totalWordsAdded + 1,
      xp: state.stats.xp + 5, // +5 XP for adding a word
    };
    await saveStats(newStats);
    dispatch({ type: 'SET_STATS', payload: newStats });
  };

  const updateWord = async (entry: VocabularyEntry) => {
    await updateVocabulary(entry);
    dispatch({ type: 'UPDATE_VOCABULARY', payload: entry });
  };

  const deleteWord = async (id: string) => {
    await deleteVocabulary(id);
    dispatch({ type: 'DELETE_VOCABULARY', payload: id });
  };

  const updateStatsHandler = async (updates: Partial<UserStats>) => {
    const newStats = { ...state.stats, ...updates };
    await saveStats(newStats);
    dispatch({ type: 'SET_STATS', payload: newStats });
  };

  const setView = (view: View) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        addWord,
        updateWord,
        deleteWord,
        updateStats: updateStatsHandler,
        setView,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
