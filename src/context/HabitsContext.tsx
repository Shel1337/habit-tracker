import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  ReactNode,
} from 'react';
import { habitsReducer } from '../reducers/habitsReducer';
import { habitsApi } from '../services/api';
import { Habit, HabitAction } from '../types/habits';

interface HabitsContextType {
  habits: Habit[];
  dispatch: React.Dispatch<HabitAction>;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

const HabitsContext = createContext<HabitsContextType | undefined>(undefined);

export const HabitsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [habits, dispatch] = useReducer(habitsReducer, []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const habitsData = await habitsApi.getHabits();
      dispatch({ type: 'SET_HABITS', habits: habitsData });
    } catch (requestError) {
      setError('Не удалось загрузить привычки. Проверьте, запущен ли json-server.');
      console.error('Ошибка загрузки привычек:', requestError);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const value = useMemo(
    () => ({ habits, dispatch, loading, error, reload }),
    [habits, loading, error, reload, dispatch]
  );

  return <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>;
};

export const useHabits = (): HabitsContextType => {
  const context = useContext(HabitsContext);

  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitsProvider');
  }

  return context;
};
