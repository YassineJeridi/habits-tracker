import React, { useState, useEffect } from 'react';
import styles from '../styles/MotivationalBanner.module.css';

const motivationalQuotes = [
  "Success is the sum of small efforts repeated day in and day out. - Robert Collier",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit. - Aristotle",
  "The secret of getting ahead is getting started. - Mark Twain",
  "Your future is created by what you do today, not tomorrow. - Robert Kiyosaki",
  "Discipline is choosing between what you want now and what you want most. - Abraham Lincoln",
  "The groundwork for all happiness is good health. - Leigh Hunt",
  "Take care of your body. It's the only place you have to live. - Jim Rohn",
  "A journey of a thousand miles begins with a single step. - Lao Tzu",
  "You don't have to be great to get started, but you have to get started to be great. - Les Brown",
  "The best time to plant a tree was 20 years ago. The second best time is now. - Chinese Proverb"
];

export default function MotivationalBanner() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [fadeClass, setFadeClass] = useState(styles.fadeIn);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeClass(styles.fadeOut);
      
      setTimeout(() => {
        setCurrentQuote(prev => (prev + 1) % motivationalQuotes.length);
        setFadeClass(styles.fadeIn);
      }, 500);
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.banner}>
      <div className={styles.stars}></div>
      <div className={`${styles.quote} ${fadeClass}`}>
        <div className={styles.quoteIcon}>💫</div>
        <p>{motivationalQuotes[currentQuote]}</p>
        <div className={styles.quoteIcon}>💫</div>
      </div>
    </div>
  );
}
