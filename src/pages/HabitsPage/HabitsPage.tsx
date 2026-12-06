import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './HabitsPage.module.scss';
import Header from '../../components/Header/Header';
import HabitForm from '../../components/HabitForm/HabitForm';
import HabitList from '../../components/HabitList/HabitList';
import { habitsApi } from '../../services/api';
import { useHabits } from '../../context/HabitsContext';

const HabitsPage: React.FC = () => {
  const { habits, dispatch, loading, error, reload } = useHabits();
  const [actionError, setActionError] = useState<string | null>(null);

  const addHabit = async (name: string) => {
    setActionError(null);

    try {
      const newHabit = await habitsApi.addHabit(name);
      dispatch({ type: 'SET_HABITS', habits: [...habits, newHabit] });
    } catch (requestError) {
      setActionError('Не удалось добавить привычку. Попробуйте ещё раз.');
      console.error('Ошибка добавления привычки:', requestError);
    }
  };

  const markHabit = async (id: number) => {
    const habit = habits.find((item) => item.id === id);
    if (!habit || habit.progress >= 100) return;

    setActionError(null);

    try {
      const newProgress = Math.min(habit.progress + 10, 100);
      await habitsApi.updateHabit(id, newProgress);
      dispatch({ type: 'UPDATE_HABIT', id, progress: newProgress });
    } catch (requestError) {
      setActionError('Не удалось обновить прогресс. Попробуйте ещё раз.');
      console.error('Ошибка обновления привычки:', requestError);
    }
  };

  const deleteHabit = async (id: number) => {
    setActionError(null);

    try {
      await habitsApi.deleteHabit(id);
      dispatch({ type: 'DELETE_HABIT', id });
    } catch (requestError) {
      setActionError('Не удалось удалить привычку. Попробуйте ещё раз.');
      console.error('Ошибка удаления привычки:', requestError);
    }
  };

  const editHabit = async (id: number, name: string) => {
    setActionError(null);

    try {
      await habitsApi.updateHabitName(id, name);
      dispatch({ type: 'EDIT_HABIT_NAME', id, name });
    } catch (requestError) {
      setActionError('Не удалось переименовать привычку. Попробуйте ещё раз.');
      console.error('Ошибка редактирования привычки:', requestError);
    }
  };

  if (loading) {
    return (
      <div className={styles.habitsPage}>
        <Header />
        <div className={styles.loading}>
          <span className={styles.spinner} />
          <p>Загрузка привычек...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.habitsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Header />

      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Ваши привычки
      </motion.h1>

      <p className={styles.description}>
        Отслеживайте свои привычки и достигайте целей!
      </p>

      {error && (
        <div className={styles.errorBanner}>
          <span>{error}</span>
          <button type="button" className={styles.retryButton} onClick={reload}>
            Повторить
          </button>
        </div>
      )}

      {actionError && <div className={styles.errorBanner}>{actionError}</div>}

      <HabitForm onAdd={addHabit} />
      <HabitList
        habits={habits}
        onMark={markHabit}
        onDelete={deleteHabit}
        onEdit={editHabit}
      />

      <NavLink to="/stats" className={styles.statsLink}>
        Посмотреть статистику →
      </NavLink>
    </motion.div>
  );
};

export default HabitsPage;
