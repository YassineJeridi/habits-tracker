import React, { useEffect, useState } from "react";
import styles from './styles/App.module.css';
import { getHabits, createHabit, removeHabit, setDayStatus } from './api';
import HabitRoadmap from './components/HabitRoadmap';
import MotivationalBanner from './components/MotivationalBanner';
import ParticleBackground from './components/ParticleBackground';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [habits, setHabits] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", startDate: "" });
  const [secret, setSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      setLoading(true);
      const res = await getHabits();
      setHabits(res.data);
    } catch (error) {
      console.error('Error fetching habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async e => {
    e.preventDefault();
    try {
      setLoading(true);
      await createHabit(form, secret);
      setForm({ name: "", description: "", startDate: "" });
      setSecret("");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      fetchHabits();
    } catch (error) {
      alert('❌ Error creating habit. Please verify your secret code.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async id => {
    try {
      setLoading(true);
      await removeHabit(id, secret);
      fetchHabits();
    } catch (error) {
      alert('❌ Error removing habit. Please verify your secret code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <ParticleBackground />
      <MotivationalBanner />
      
      {showSuccess && (
        <div className={styles.successNotification}>
          <div className={styles.successIcon}>✨</div>
          <span>Habit created successfully!</span>
        </div>
      )}
      
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.crown}>👑</div>
          <h1 className={styles.title}>ELITE HABIT TRACKER</h1>
          <div className={styles.tagline}>
            <span className={styles.diamond}>💎</span>
            Transform your life with luxury and precision
            <span className={styles.diamond}>💎</span>
          </div>
        </div>

        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h2>Create New Habit</h2>
            <div className={styles.decorativeLine}></div>
          </div>
          
          <form onSubmit={handleCreate} className={styles.form}>
            <div className={styles.inputRow}>
              <div className={styles.inputWrapper}>
                <label>Habit Name</label>
                <input 
                  placeholder="Enter your habit name" 
                  value={form.name} 
                  onChange={e => setForm({ ...form, name: e.target.value })} 
                  required 
                  className={styles.luxuryInput}
                />
              </div>
              <div className={styles.inputWrapper}>
                <label>Description</label>
                <input 
                  placeholder="Describe your habit" 
                  value={form.description} 
                  onChange={e => setForm({ ...form, description: e.target.value })} 
                  required 
                  className={styles.luxuryInput}
                />
              </div>
            </div>
            
            <div className={styles.inputRow}>
              <div className={styles.inputWrapper}>
                <label>Start Date</label>
                <input 
                  type="date" 
                  value={form.startDate} 
                  onChange={e => setForm({ ...form, startDate: e.target.value })} 
                  required 
                  className={styles.luxuryInput}
                />
              </div>
              <div className={styles.inputWrapper}>
                <label>Secret Code</label>
                <input 
                  type="password" 
                  placeholder="Enter security code" 
                  value={secret} 
                  onChange={e => setSecret(e.target.value)} 
                  className={styles.luxuryInput}
                />
              </div>
            </div>
            
            <button type="submit" className={styles.premiumBtn} disabled={loading}>
              {loading ? <LoadingSpinner /> : (
                <>
                  <span className={styles.btnIcon}>✨</span>
                  CREATE HABIT
                  <span className={styles.btnIcon}>✨</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className={styles.habitsSection}>
          <div className={styles.sectionHeader}>
            <h2>Your Habit Collection</h2>
            <div className={styles.habitCount}>{habits.length} Active Habits</div>
          </div>
          
          <div className={styles.habitsGrid}>
            {loading && habits.length === 0 ? (
              <div className={styles.loadingContainer}>
                <LoadingSpinner size="large" />
                <p>Loading your premium habits...</p>
              </div>
            ) : habits.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>🌟</div>
                <h3>Begin Your Journey</h3>
                <p>Create your first habit and start building excellence</p>
              </div>
            ) : (
              habits.map((habit, index) => (
                <div key={habit._id} className={styles.habitCard} style={{'--delay': `${index * 0.1}s`}}>
                  <div className={styles.cardHeader}>
                    <div className={styles.habitTitle}>
                      <h3>{habit.name}</h3>
                      <div className={styles.habitBadge}>
                        Day {Math.floor((new Date() - new Date(habit.startDate)) / (1000 * 60 * 60 * 24)) + 1}
                      </div>
                    </div>
                    <div className={styles.cardIcon}>🎯</div>
                  </div>
                  
                  <p className={styles.habitDescription}>{habit.description}</p>
                  
                  <HabitRoadmap 
                    habit={habit} 
                    secret={secret} 
                    onRemove={() => handleRemove(habit._id)} 
                    onUpdate={fetchHabits} 
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
