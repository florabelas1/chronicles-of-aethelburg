// This will hold the definitions for all quests in the game
export const STORY_QUESTS = [
    {
      id: 'QUEST_SCAVENGE_1',
      title: 'A Scrapper\'s Due',
      description: 'The Guild Artificer needs more raw materials. Scavenge some mana-dregs from the refinery runoff for a small reward.',
      objective: {
        type: 'PERFORM_ACTION',
        actionId: 'SCAVENGE_DREGS',
        targetCount: 5,
      },
      reward: {
        effects: {
          cogs: 10,
          worldStatus: {
            communityTrust: 1,
          },
        },
      },
    },
  ];