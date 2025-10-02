import React from 'react';

export const StoryEvent = ({ event, onChoice }) => {
  return (
    <div className="story-event-overlay">
      <div className="story-event-modal">
        <h2>{event.title}</h2>
        {event.text.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <div className="story-event-choices">
          {event.choices.map(choice => (
            <button key={choice.id} onClick={() => onChoice(choice)}>
              {choice.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};