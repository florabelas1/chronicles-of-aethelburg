// This will be our "database" of all narrative events in the game
export const STORY_EVENTS = [
    {
      id: 'EVENT_001_INTRO',
      title: 'A Glimmer in the Smog',
      text: [
        "Another cycle ends. The refinery's acidic smog stings your eyes as you pocket the few cogs you earned from a day of scavenging.",
        "On the walk back to your rented bunk, you see an elderly woman drop her small bag of nutrient paste. She's too frail to pick it up. Most people hurry past, but you stop.",
      ],
      choices: [
        {
          id: 'CHOICE_001A',
          text: 'Help her pick it up.',
          effects: {
            // Placeholder: This choice will eventually affect game state
          },
        },
        {
          id: 'CHOICE_001B',
          text: 'Keep walking. You have your own problems.',
          effects: {
            // Placeholder: This choice will also have consequences
          },
        },
      ],
    },
  ];