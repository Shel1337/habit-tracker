import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './HabitForm.module.scss';

interface HabitFormProps {
  onAdd: (name: string) => void | Promise<void>;
  maxLength?: number;
}

const HabitForm: React.FC<HabitFormProps> = ({ onAdd, maxLength = 60 }) => {
  const [value, setValue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedValue = value.trim();
    if (!trimmedValue || submitting) return;

    setSubmitting(true);

    try {
      await onAdd(trimmedValue);
      setValue('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      className={styles.form}
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <input
        type="text"
        placeholder="Введите новую привычку..."
        value={value}
        maxLength={maxLength}
        onChange={(event) => setValue(event.target.value)}
        className={styles.input}
        aria-label="Название привычки"
      />

      <button
        type="submit"
        className={styles.button}
        disabled={!value.trim() || submitting}
      >
        {submitting ? 'Добавляем...' : 'Добавить'}
      </button>
    </motion.form>
  );
};

export default HabitForm;
