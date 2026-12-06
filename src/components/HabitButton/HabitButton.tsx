import React from 'react';
import { motion } from 'framer-motion';
import styles from './HabitButton.module.scss';

interface HabitButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const HabitButton: React.FC<HabitButtonProps> = ({
  text,
  onClick,
  className,
  type = 'button',
  disabled = false,
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${className || ''}`}
      whileHover={disabled ? undefined : { scale: 1.04 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
    >
      {text}
    </motion.button>
  );
};

export default HabitButton;
