import React from 'react';

const ProgressRing = ({ progress = 0, size = 80, strokeWidth = 6, showLabel = true }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  const styles = {
    container: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    svg: {
      transform: 'rotate(-90deg)',
    },
    backgroundCircle: {
      fill: 'none',
      stroke: '#f0f0f0',
    },
    progressCircle: {
      fill: 'none',
      stroke: '#FF5A5F',
      strokeLinecap: 'round',
      transition: 'stroke-dashoffset 0.5s ease-in-out',
    },
    label: {
      position: 'absolute',
      fontSize: size * 0.2,
      fontWeight: 600,
      color: '#2d2d2d',
    },
  };

  return (
    <div style={styles.container}>
      <svg width={size} height={size} style={styles.svg}>
        <circle
          style={styles.backgroundCircle}
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          style={styles.progressCircle}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      {showLabel && <span style={styles.label}>{progress}%</span>}
    </div>
  );
};

export default ProgressRing;
