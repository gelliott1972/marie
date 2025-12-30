import React from 'react';
import { useNavigate } from 'react-router-dom';
import GoalCard from '../components/GoalCard';
import { goals } from '../data/mockData';

const Goals = () => {
  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#fafafa',
      padding: '24px 20px 100px',
      maxWidth: 480,
      margin: '0 auto',
    },
    header: {
      marginBottom: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: 700,
      color: '#2d2d2d',
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 15,
      color: '#888',
    },
    grid: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
    },
    emptyState: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: 60,
      textAlign: 'center',
      color: '#888',
      fontSize: 16,
    },
    fab: {
      position: 'fixed',
      bottom: 24,
      right: 24,
      width: 60,
      height: 60,
      borderRadius: '50%',
      backgroundColor: '#FF5A5F',
      color: '#ffffff',
      border: 'none',
      fontSize: 32,
      fontWeight: 300,
      cursor: 'pointer',
      boxShadow: '0 4px 20px rgba(255, 90, 95, 0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    },
  };

  const handleAddGoal = () => {
    navigate('/goals/new');
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>My 2026 Goals</h1>
        <p style={styles.subtitle}>{goals.length} goals in progress</p>
      </header>

      {goals.length > 0 ? (
        <div style={styles.grid}>
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      ) : (
        <div style={styles.emptyState}>
          <p>No goals yet.</p>
          <p>Tap the + button to add your first goal!</p>
        </div>
      )}

      <button
        style={styles.fab}
        onClick={handleAddGoal}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 24px rgba(255, 90, 95, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(255, 90, 95, 0.4)';
        }}
        aria-label="Add new goal"
      >
        +
      </button>
    </div>
  );
};

export default Goals;
