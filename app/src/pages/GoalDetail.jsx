import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProgressRing from '../components/ProgressRing';
import ActionItem from '../components/ActionItem';
import { getGoalById } from '../data/mockData';

const GoalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const goal = getGoalById(id);

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#fafafa',
      maxWidth: 480,
      margin: '0 auto',
    },
    header: {
      backgroundColor: '#ffffff',
      padding: '20px 20px 32px',
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
    },
    backButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: 'none',
      border: 'none',
      fontSize: 16,
      color: '#FF5A5F',
      cursor: 'pointer',
      padding: '8px 0',
      marginBottom: 20,
      fontWeight: 500,
    },
    backArrow: {
      fontSize: 20,
    },
    headerContent: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
    },
    title: {
      fontSize: 24,
      fontWeight: 700,
      color: '#2d2d2d',
      marginBottom: 8,
      marginTop: 20,
    },
    description: {
      fontSize: 15,
      color: '#666',
      lineHeight: 1.5,
      marginBottom: 8,
    },
    targetDate: {
      fontSize: 14,
      color: '#888',
    },
    content: {
      padding: '24px 20px',
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      color: '#888',
      marginBottom: 8,
    },
    taskList: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: '4px 20px',
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
    },
    notFound: {
      padding: 40,
      textAlign: 'center',
      color: '#888',
    },
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (!goal) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button style={styles.backButton} onClick={handleBack}>
            <span style={styles.backArrow}>&#8592;</span>
            Back
          </button>
        </div>
        <div style={styles.notFound}>
          <p>Goal not found</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={handleBack}>
          <span style={styles.backArrow}>&#8592;</span>
          Back
        </button>
        <div style={styles.headerContent}>
          <ProgressRing progress={goal.progress} size={120} strokeWidth={8} />
          <h1 style={styles.title}>{goal.title}</h1>
          <p style={styles.description}>{goal.description}</p>
          <span style={styles.targetDate}>Target: {formatDate(goal.targetDate)}</span>
        </div>
      </div>

      <div style={styles.content}>
        <h2 style={styles.sectionTitle}>Tasks</h2>
        <div style={styles.taskList}>
          {goal.tasks.map((task) => (
            <ActionItem
              key={task.id}
              task={task}
              onToggle={(taskId) => {
                console.log('Toggle task:', taskId);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GoalDetail;
