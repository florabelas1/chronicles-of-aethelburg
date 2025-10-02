import React from 'react';

// The export keyword here is the key
export const ProgressBar = ({ progress }) => {
  return (
    <div className="action-progress">
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <span className="progress-text">{Math.round(progress)}%</span>
    </div>
  );
};