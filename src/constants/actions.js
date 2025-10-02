export const ACTIONS = [
    // Your brilliant test action!
    {
      id: 'test_action',
      name: 'Test Action',
      duration: 1000,
      tags: ['test'],
      effects: { // Using 'effects' now
        cogs: 1,
        worldStatus: {
          nature: -1,
          communityTrust: +1,
        }
      },
    },
    {
      id: 'SCAVENGE_DREGS',
      name: 'Scavenge Mana-Dregs',
      duration: 5000,
      unlocksAt: { cogs: 0 },
      tags: ['physical', 'scavenging', 'industrial'],
      effects: { // Using 'effects' now
        cogs: 2,
        worldStatus: {
          nature: -0.5, // Changed to a bigger number to be more visible
        },
      },
    },
    {
      id: 'CULTIVATE_FUNGUS',
      name: 'Tend Rooftop Fungus Patch',
      duration: 10000,
      unlocksAt: { cogs: 10 },
      tags: ['physical', 'cultivation', 'nature'],
      effects: { // Using 'effects' now
        cogs: 5,
        worldStatus: {
          nature: +1.0, // Bigger numbers to be more visible
          communityTrust: +0.5,
        },
      },
    },
    {
      id: 'STUDY_ARCANA',
      name: 'Study Arcane Texts',
      duration: 30000,
      unlocksAt: { cogs: 25 },
      tags: ['mental', 'research', 'arcane'],
      effects: { // Using 'effects' now
        cogs: 0,
        worldStatus: {
          communityTrust: +1.5,
        },
      },
    },
  ];
  
  export const defaultGameState = {
    cogs: 0,
    radiantPoints: 0,
    worldStatus: {
      nature: 50,
      communityTrust: 50,
    },
    completedStoryEvents: [],
    playerStatus: { // <-- Add this object
      isInjured: false,
    },
    activeQuests: [
        { questId: 'QUEST_SCAVENGE_1', progress: 0 },
      ],
      completedQuests: [],
      radiantQuests: [], 
  };

  