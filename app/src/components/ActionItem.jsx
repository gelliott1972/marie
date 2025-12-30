import React from 'react';

const ActionItem = ({ task, onToggle }) => {
  const styles = {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '16px 0',
      borderBottom: '1px solid #f0f0f0',
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      border: task.completed ? 'none' : '2px solid #ddd',
      backgroundColor: task.completed ? '#FF5A5F' : 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      flexShrink: 0,
      transition: 'all 0.2s ease',
    },
    checkmark: {
      color: '#ffffff',
      fontSize: 14,
      fontWeight: 'bold',
    },
    text: {
      fontSize: 16,
      color: task.completed ? '#aaa' : '#2d2d2d',
      textDecoration: task.completed ? 'line-through' : 'none',
      lineHeight: 1.4,
      flex: 1,
    },
  };

  const handleClick = () => {
    if (onToggle) {
      onToggle(task.id);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.checkbox} onClick={handleClick}>
        {task.completed && <span style={styles.checkmark}>&#10003;</span>}
      </div>
      <span style={styles.text}>{task.text}</span>
    </div>
  );
};

export default ActionItem;
