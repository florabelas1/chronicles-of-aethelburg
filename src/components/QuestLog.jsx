import React from 'react';
import { STORY_QUESTS } from '../constants/quests';

export const QuestLog = ({ activeQuests, radiantQuests }) => {
  if (!activeQuests || activeQuests.length === 0) {
    return null;
  }

  const allQuests = [...STORY_QUESTS, ...(radiantQuests || [])];

  return (
    <div className="quest-log-panel">
      <h2>Quest Log</h2>
      {activeQuests.map(activeQuest => {
        const questDetails = allQuests.find(q => q.id === activeQuest.questId);
        if (!questDetails) {
          console.warn(`Quest details not found for ID: ${activeQuest.questId}`);
          return null;
        }

        return (
          <div key={questDetails.id} className="quest-item">
            <h3>{questDetails.title}</h3>
            <p>{questDetails.description}</p>
            {/* NEW: Displaying the reward */}
            <div className="quest-reward">
            Reward: {questDetails.reward.effects.radiantPoints} Radiant Points
            </div>
            <div className="quest-progress">
              Progress: {activeQuest.progress} / {questDetails.objective.targetCount}
            </div>
          </div>
        );
      })}
    </div>
  );
};