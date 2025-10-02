import React from 'react';

export const ActivityLog = ({ message }) => {
  return (
    <div className="log">
      <h2>Activity Log</h2>
      <p>{message}</p>
    </div>
  );
};