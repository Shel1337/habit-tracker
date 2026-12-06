import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Header.module.scss';

const Header: React.FC = () => {
  return (
    <motion.header
      className={styles.header}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/" className={styles.logo}>
        <motion.span
          className={styles.logoIcon}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          ✓
        </motion.span>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          Habit Tracker
        </motion.h1>
      </Link>

      <nav className={styles.nav}>
        <Link to="/habits" className={styles.navLink}>
          Привычки
        </Link>
        <Link to="/stats" className={styles.navLink}>
          Статистика
        </Link>
      </nav>
    </motion.header>
  );
};

export default Header;
