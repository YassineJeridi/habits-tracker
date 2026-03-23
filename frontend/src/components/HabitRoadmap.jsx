import React, { useState } from "react";
import styles from '../styles/HabitRoadmap.module.css';
import { setDayStatus } from '../api';

function getDateArray(start, end) {
  const arr = [];
  let dt = new Date(start);
  const last = new Date(end);
  while (dt <= last) {
    arr.push(dt.toISOString().split('T')[0]);
    dt.setDate(dt.getDate() + 1);
  }
  return arr;
}

export default function HabitRoadmap({ habit, secret, onRemove, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const dates = getDateArray(habit.startDate, today);

  const getStatus = date => {
    const found = habit.days.find(d => d.date === date);
    return found ? found.status : 'pending';
  };

  const handleStatus = async (date, status) => {
    try {
      setLoading(true);
      await setDayStatus(habit._id, date, status, secret);
      onUpdate();
    } catch (error) {
      alert('Error updating status. Check your secret code.');
    } finally {
      setLoading(false);
    }
  };

  const getSuccessCount = () => {
    return dates.filter(date => getStatus(date) === 'success').length;
  };

  const getStreakCount = () => {
    let streak = 0;
    for (let i = dates.length - 1; i >= 0; i--) {
      if (getStatus(dates[i]) === 'success') {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  return (
    <div className={styles.roadmapContainer}>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{getSuccessCount()}</span>
          <span className={styles.statLabel}>Completed</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{getStreakCount()}</span>
          <span className={styles.statLabel}>Current Streak</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>{dates.length}</span>
          <span className={styles.statLabel}>Total Days</span>
        </div>
      </div>

      <div className={styles.roadmapWrapper}>
        {/* This is the new timeline line */}
       
        
        <div className={styles.roadmap}>
          {dates.map((date, idx) => {
            const status = getStatus(date);
            const isToday = date === today;
            
            return (
              <div key={date} className={styles.dotContainer}>
                <div className={styles.dotWrapper}>
                  {isToday && <div className={styles.pulse}></div>}
                  <div
                    className={`${styles.dot} ${styles[status]} ${isToday ? styles.today : ''}`}
                  >
                    {isToday && <div className={styles.avatar}>👤</div>}
                    {status === 'success' && !isToday && <span className={styles.checkmark}>✓</span>}
                    {status === 'fail' && !isToday && <span className={styles.cross}>✗</span>}
                  </div>
                </div>
                
                <div className={styles.dateInfo}>
                  <div className={styles.dateLabel}>{date.slice(5)}</div>
                  <div className={styles.dayLabel}>Day {idx + 1}</div>
                </div>
                
                <div className={styles.controls}>
                  <button 
                    onClick={() => handleStatus(date, 'success')}
                    className={`${styles.controlBtn} ${styles.successBtn}`}
                    disabled={loading}
                  >
                    ✓
                  </button>
                  <button 
                    onClick={() => handleStatus(date, 'fail')}
                    className={`${styles.controlBtn} ${styles.failBtn}`}
                    disabled={loading}
                  >
                    ✗
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button onClick={onRemove} className={styles.removeBtn} disabled={loading}>
        🗑️ Remove Habit
      </button>
    </div>
  );
}
