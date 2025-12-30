import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressRing from '../components/ProgressRing';
import { goals, getTodaysFocus, getNextIncompleteTask } from '../data/mockData';

const Dashboard = () => {
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const focusGoal = getTodaysFocus();
  const focusTask = focusGoal ? getNextIncompleteTask(focusGoal) : null;

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#fafafa',
      padding: '24px 20px',
      maxWidth: 480,
      margin: '0 auto',
    },
    greeting: {
      fontSize: 28,
      fontWeight: 700,
      color: '#2d2d2d',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 15,
      color: '#888',
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      color: '#888',
      marginBottom: 16,
    },
    focusCard: {
      backgroundColor: '#FF5A5F',
      borderRadius: 20,
      padding: 24,
      marginBottom: 32,
      color: '#ffffff',
      cursor: 'pointer',
      transition: 'transform 0.2s ease',
    },
    focusLabel: {
      fontSize: 12,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      opacity: 0.85,
      marginBottom: 8,
    },
    focusGoalTitle: {
      fontSize: 20,
      fontWeight: 600,
      marginBottom: 16,
    },
    focusTask: {
      fontSize: 16,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      padding: '14px 18px',
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    },
    taskCircle: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      border: '2px solid rgba(255, 255, 255, 0.8)',
      flexShrink: 0,
    },
    progressSection: {
      marginBottom: 24,
    },
    progressGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 16,
    },
    progressCard: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: 20,
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 12,
      cursor: 'pointer',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    },
    progressTitle: {
      fontSize: 14,
      fontWeight: 500,
      color: '#2d2d2d',
      textAlign: 'center',
      lineHeight: 1.3,
    },
    emptyState: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: 40,
      textAlign: 'center',
      color: '#888',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.greeting}>{getGreeting()}, Marie</h1>
      <p style={styles.subtitle}>Let's make today count.</p>

      {focusGoal && focusTask && (
        <div style={styles.progressSection}>
          <h2 style={styles.sectionTitle}>Today's Focus</h2>
          <div
            style={styles.focusCard}
            onClick={() => navigate(`/goals/${focusGoal.id}`)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <p style={styles.focusLabel}>{focusGoal.title}</p>
            <div style={styles.focusTask}>
              <div style={styles.taskCircle}></div>
              <span>{focusTask.text}</span>
            </div>
          </div>
        </div>
      )}

      <div style={styles.progressSection}>
        <h2 style={styles.sectionTitle}>Progress Overview</h2>
        {goals.length > 0 ? (
          <div style={styles.progressGrid}>
            {goals.map((goal) => (
              <div
                key={goal.id}
                style={styles.progressCard}
                onClick={() => navigate(`/goals/${goal.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.06)';
                }}
              >
                <ProgressRing progress={goal.progress} size={70} strokeWidth={5} />
                <span style={styles.progressTitle}>{goal.title}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.emptyState}>
            <p>No goals yet. Start by adding your first goal!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
