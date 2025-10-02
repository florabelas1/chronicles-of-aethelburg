import React from 'react';

// Helper functions from our old WorldStatus component
const getStatusTier = (value) => {
  if (value > 75) return 'Thriving';
  if (value > 25) return 'Stable';
  if (value > 0) return 'Struggling';
  if (value > -25) return 'Degraded';
  if (value > -75) return 'Corrupted';
  return 'Wasteland';
};

const getStatusColor = (value) => {
  if (value > 60) return '#4caf50'; // Green
  if (value > 40) return '#8bc34a';
  if (value < 10) return '#f44336'; // Red
  if (value < 30) return '#ff9800'; // Orange
  return '#ddd';
};


export const StatusPanel = ({ cogs, radiantPoints, status }) => {
  if (!status) return null;

  return (
    <div className="status-panel">
      {/* This div will hold our two columns of stats */}
      <div className="status-column">
        <div className="status-line">
          <label>Cogs:</label>
          <span>{cogs}</span>
        </div>
        <div className="status-line">
          <label>Radiant Points:</label>
          <span>{radiantPoints} RP</span>
        </div>
      </div>
      <div className="status-column">
        <div className="status-line">
          <label>Nature:</label>
          <span style={{ color: getStatusColor(status.nature) }}>
            {getStatusTier(status.nature)}
          </span>
        </div>
        <div className="status-line">
          <label>Community Trust:</label>
          <span style={{ color: getStatusColor(status.communityTrust) }}>
            {getStatusTier(status.communityTrust)}
          </span>
        </div>
      </div>
    </div>
  );
};