import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Habit } from '../../types/habits';
import HabitButton from '../HabitButton/HabitButton';
import styles from './HabitList.module.scss';

interface HabitListProps {
  habits: Habit[];
  onMark: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: -80, transition: { duration: 0.25 } },
};

const HabitList: React.FC<HabitListProps> = ({ habits, onMark, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleEditStart = (habit: Habit) => {
    setEditingId(habit.id);
    setEditValue(habit.name);
  };

  const handleEditSave = (id: number) => {
    const trimmedValue = editValue.trim();

    if (trimmedValue && trimmedValue !== habits.find((habit) => habit.id === id)?.name) {
      onEdit(id, trimmedValue);
    }

    setEditingId(null);
    setEditValue('');
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.currentTarget.blur();
    } else if (event.key === 'Escape') {
      handleEditCancel();
    }
  };

  if (habits.length === 0) {
    return (
      <motion.div
        className={styles.emptyState}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className={styles.emptyIcon}>🌱</span>
        <p>Пока нет привычек. Добавьте первую и начните путь к цели!</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={styles.habitContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence>
        {habits.map((habit) => (
          <motion.div
            key={habit.id}
            className={styles.habitCard}
            variants={itemVariants}
            layout
            whileHover={{ scale: editingId === habit.id ? 1 : 1.02 }}
            exit="exit"
          >
            <div className={styles.cardHeader}>
              {editingId === habit.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(event) => setEditValue(event.target.value)}
                  onBlur={() => handleEditSave(habit.id)}
                  onKeyDown={handleKeyDown}
                  className={styles.editInput}
                  autoFocus
                  aria-label="Новое название привычки"
                />
              ) : (
                <button
                  type="button"
                  className={styles.habitName}
                  onClick={() => handleEditStart(habit)}
                  title="Нажмите, чтобы изменить название"
                >
                  {habit.name}
                </button>
              )}

              <span className={styles.habitProgress}>{habit.progress}%</span>
            </div>

            <div className={styles.progressTrack}>
              <motion.div
                className={styles.progressFill}
                initial={{ width: 0 }}
                animate={{ width: `${habit.progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className={styles.buttonGroup}>
              <HabitButton
                text="Отметить +10%"
                onClick={() => onMark(habit.id)}
                className={styles.habitButton}
                disabled={habit.progress >= 100}
              />
              <HabitButton
                text="Удалить"
                onClick={() => onDelete(habit.id)}
                className={styles.deleteButton}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default HabitList;
