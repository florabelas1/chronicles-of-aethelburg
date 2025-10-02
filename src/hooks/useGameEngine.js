import { useState, useEffect, useReducer, useRef } from 'react';
import { ACTIONS, defaultGameState } from '../constants/actions';
import { STORY_EVENTS } from '../constants/storyEvents';
import { STORY_QUESTS } from '../constants/quests';

function generateRadiantQuest(unlockedActions, activeQuests) {
    const availableActions = unlockedActions.filter(action => 
        !activeQuests.some(q => q.questId.includes(action.id)) && action.tags.includes('physical')
    );
    if (availableActions.length === 0) {
        console.log("No available actions for a new radiant quest.");
        return null;
    }
    const actionForQuest = availableActions[Math.floor(Math.random() * availableActions.length)];
    const targetCount = Math.floor(Math.random() * 6) + 3;
    const baseCogsReward = (actionForQuest.effects.cogs || 0) * targetCount;
    const bonusCogsReward = Math.ceil(baseCogsReward * 0.5);
    const radiantPointsReward = Math.ceil(targetCount + targetCount * 0.25);
    return {
        id: `RADIANT_${actionForQuest.id}_${Date.now()}`,
        isRadiant: true,
        title: `Task: ${actionForQuest.name}`,
        description: `Perform the "${actionForQuest.name}" action ${targetCount} times.`,
        objective: {
            type: 'PERFORM_ACTION',
            actionId: actionForQuest.id,
            targetCount: targetCount,
        },
        reward: {
            effects: {
                radiantPoints: radiantPointsReward,
                cogs: bonusCogsReward
            },
        },
    };
}

function gameReducer(state, action) {
    switch (action.type) {
        case 'ACTION_COMPLETE': {
            const { effects, completedActionId } = action.payload;
            let newState = { ...state };
            if (effects) {
                newState.cogs += (effects.cogs || 0);
                newState.radiantPoints += (effects.radiantPoints || 0);
                if (effects.worldStatus) {
                    newState.worldStatus.nature += (effects.worldStatus.nature || 0);
                    newState.worldStatus.communityTrust += (effects.worldStatus.communityTrust || 0);
                }
            }
            const allQuests = [...STORY_QUESTS, ...(state.radiantQuests || [])];
            let completedQuestIds = [];
            const updatedActiveQuests = newState.activeQuests.map(quest => {
                const questDetails = allQuests.find(q => q.id === quest.questId);
                if (questDetails?.objective.type === 'PERFORM_ACTION' && questDetails?.objective.actionId === completedActionId) {
                    const newProgress = quest.progress + 1;
                    if (newProgress >= questDetails.objective.targetCount) {
                        completedQuestIds.push(quest.questId);
                        if (questDetails.reward.effects) {
                            newState.cogs += (questDetails.reward.effects.cogs || 0);
                            newState.radiantPoints += (questDetails.reward.effects.radiantPoints || 0);
                        }
                    }
                    return { ...quest, progress: newProgress };
                }
                return quest;
            });
            newState.activeQuests = updatedActiveQuests;
            if (completedQuestIds.length > 0) {
                newState.activeQuests = newState.activeQuests.filter(q => !completedQuestIds.includes(q.questId));
                newState.completedQuests = [...newState.completedQuests, ...completedQuestIds];
            }
            return newState;
        }
        case 'ADD_RADIANT_QUEST_DETAILS':
            return { ...state, radiantQuests: [...(state.radiantQuests || []), action.payload.questDetails] };
        case 'ADD_QUEST':
            return { ...state, activeQuests: [...state.activeQuests, action.payload.quest] };
        case 'COMPLETE_STORY_EVENT':
            if (state.completedStoryEvents.includes(action.payload.eventId)) return state;
            return { ...state, completedStoryEvents: [...state.completedStoryEvents, action.payload.eventId] };
        case 'TOGGLE_INJURED_STATUS':
            return { ...state, playerStatus: { ...state.playerStatus, isInjured: !state.playerStatus.isInjured } };
        default:
            throw new Error(`Unhandled action type: ${action.type}`);
    }
}

export const useGameEngine = () => {
    const [gameState, dispatch] = useReducer(gameReducer, defaultGameState, (initial) => {
        const savedGame = localStorage.getItem('aethelburg_save');
        const loadedGame = savedGame ? JSON.parse(savedGame) : {};
        return { ...initial, ...loadedGame };
    });

    const [activity, setActivity] = useState('You are idle.');
    const [isBusy, setIsBusy] = useState(false);
    const [activeActionId, setActiveActionId] = useState(null);
    const [countdown, setCountdown] = useState(0);
    const [progress, setProgress] = useState(0);
    const [activeStoryEvent, setActiveStoryEvent] = useState(null);

    const gameStateRef = useRef(gameState);
    useEffect(() => {
      gameStateRef.current = gameState;
    }, [gameState]);

    useEffect(() => {
        localStorage.setItem('aethelburg_save', JSON.stringify(gameState));
    }, [gameState]);

    // NEW: Bulletproof Action Lifecycle using Timestamps
    useEffect(() => {
        if (!isBusy || !activeActionId) return;
    
        const action = ACTIONS.find(a => a.id === activeActionId);
        if (!action) return;
    
        const startTime = Date.now();
        const duration = action.duration;
    
        const tickInterval = setInterval(() => {
          const elapsedTime = Date.now() - startTime;
          
          if (elapsedTime >= duration) {
            clearInterval(tickInterval);
            
            // Read the LATEST gameState from the ref to check for injury
            let finalEffects = { ...action.effects };
            if (gameStateRef.current.playerStatus.isInjured && action.tags.includes('physical')) {
              const originalCogs = finalEffects.cogs || 0;
              finalEffects = { ...finalEffects, cogs: Math.floor(originalCogs * 0.75) };
            }
            dispatch({ type: 'ACTION_COMPLETE', payload: { effects: finalEffects, completedActionId: action.id } });
            
            setActivity(`Finished: ${action.name}.`);
            setIsBusy(false);
            setActiveActionId(null);
            setProgress(0);
            setCountdown(0);
          } else {
            const progressPercentage = (elapsedTime / duration) * 100;
            const remainingSeconds = Math.ceil((duration - elapsedTime) / 1000);
            setProgress(progressPercentage);
            setCountdown(remainingSeconds);
          }
        }, 50);

        return () => {
            clearInterval(tickInterval);
        };
    }, [isBusy, activeActionId]);

    useEffect(() => {
        const introEvent = STORY_EVENTS.find(e => e.id === 'EVENT_001_INTRO');
        if (introEvent && !gameState.completedStoryEvents.includes(introEvent.id)) {
            setActiveStoryEvent(introEvent);
        }
    }, [gameState.completedStoryEvents]);

    const handleStoryChoice = (choice) => {
        if (activeStoryEvent) {
            dispatch({ type: 'COMPLETE_STORY_EVENT', payload: { eventId: activeStoryEvent.id } });
        }
        setActiveStoryEvent(null);
    };

    const handleActionClick = (actionId) => {
        if (isBusy) return;
        const action = ACTIONS.find(a => a.id === actionId);
        if (!action) return;
        setIsBusy(true);
        setActiveActionId(action.id);
        setActivity(`${action.name}...`);
    };
    
    const handleToggleInjured = () => {
        dispatch({ type: 'TOGGLE_INJURED_STATUS' });
    };
    
    const handleGenerateQuest = () => {
        const unlocked = ACTIONS.filter(action => !action.unlocksAt || gameState.cogs >= action.unlocksAt.cogs);
        const newQuestDetails = generateRadiantQuest(unlocked, gameState.activeQuests);
        if (newQuestDetails) {
            dispatch({ type: 'ADD_RADIANT_QUEST_DETAILS', payload: { questDetails: newQuestDetails } });
            const newQuestProgress = { questId: newQuestDetails.id, progress: 0 };
            dispatch({ type: 'ADD_QUEST', payload: { quest: newQuestProgress } });
        }
    };

    const unlockedActions = ACTIONS.filter(action => {
        if (!action.unlocksAt) return true;
        return gameState.cogs >= action.unlocksAt.cogs;
    });

    return {
        gameState,
        activity,
        isBusy,
        activeActionId,
        countdown,
        progress,
        unlockedActions,
        handleActionClick,
        activeStoryEvent,
        handleStoryChoice,
        handleToggleInjured,
        handleGenerateQuest,
    };
};