import React from 'react';

// The key is this line right here. Does yours say "export const ActionsPanel"?
export const ActionsPanel = ({ actions, onActionClick, isBusy, activeActionId, countdown }) => {
  return (
    <div className="actions">
      <h2>Actions</h2>
      {actions.map(action => (
        <button
          key={action.id}
          className="action-button"
          onClick={() => onActionClick(action.id)}
          disabled={isBusy}
        >
          {isBusy && activeActionId === action.id
            ? `${action.name} (${countdown}s)`
            : `${action.name} (${action.duration / 1000}s)`}
        </button>
      ))}
    </div>
  );
};