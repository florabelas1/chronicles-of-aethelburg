import React from 'react';

// A helper function to translate a number into a descriptive tier
const getStatusTier = (value) => {
  if (value > 75) return 'Thriving';
  if (value > 25) return 'Stable';
  if (value > 0) return 'Struggling';
  if (value > -25) return 'Degraded';
  if (value > -75) return 'Corrupted';
  return 'Wasteland';
};

// NEW: A helper function to translate a number into a color
const getStatusColor = (value) => {
  if (value > 60) return '#4caf50'; // Bright Green for high values
  if (value > 40) return '#8bc34a'; // Light Green for slightly positive
  if (value < 10) return '#f44336'; // Bright Red for very low values
  if (value < 30) return '#ff9800'; // Orange for slightly negative
  return '#ddd'; // Default neutral color (white-ish)
};

export const WorldStatus = ({ status }) => {
  if (!status) return null;

  return (
    <div className="world-status-panel">
      <div className="status-item">
        <span className="status-label">Nature:</span>
        {/* We use the style prop to dynamically set the color */}
        <span 
          className="status-value" 
          style={{ color: getStatusColor(status.nature) }}
        >
          {getStatusTier(status.nature)}
        </span>
      </div>
      <div className="status-item">
        <span className="status-label">Community Trust:</span>
        {/* And we do the same for the other status */}
        <span 
          className="status-value" 
          style={{ color: getStatusColor(status.communityTrust) }}
        >
          {getStatusTier(status.communityTrust)}
        </span>
      </div>
    </div>
  );
};