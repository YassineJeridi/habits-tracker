import React from 'react';
import styles from '../styles/LoadingSpinner.module.css';

export default function LoadingSpinner({ size = 'medium' }) {
  return (
    <div className={`${styles.spinner} ${styles[size]}`}>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
      <div className={styles.crown}>👑</div>
    </div>
  );
}
