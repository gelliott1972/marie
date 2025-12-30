import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressRing from './ProgressRing';

const GoalCard = ({ goal }) => {
  const navigate = useNavigate();

  const categoryColors = {
    health: '#4CAF50',
    personal: '#9C27B0',
    financial: '#2196F3',
    career: '#FF9800',
    relationships: '#E91E63',
    education: '#00BCD4',
  };

  const styles = {
    card: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: 20,
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
      cursor: 'pointer',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    categoryBadge: {
      fontSize: 11,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      padding: '4px 10px',
      borderRadius: 20,
      backgroundColor: categoryColors[goal.category] || '#666',
      color: '#ffffff',
    },
    title: {
      fontSize: 18,
      fontWeight: 600,
      color: '#2d2d2d',
      margin: 0,
      lineHeight: 1.3,
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 'auto',
    },
    date: {
      fontSize: 13,
      color: '#888',
    },
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleClick = () => {
    navigate(`/goals/${goal.id}`);
  };

  return (
    <div
      style={styles.card}
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.08)';
      }}
    >
      <div style={styles.header}>
        <span style={styles.categoryBadge}>{goal.category}</span>
      </div>
      <h3 style={styles.title}>{goal.title}</h3>
      <div style={styles.footer}>
        <span style={styles.date}>Due: {formatDate(goal.targetDate)}</span>
        <ProgressRing progress={goal.progress} size={50} strokeWidth={4} />
      </div>
    </div>
  );
};

export default GoalCard;
