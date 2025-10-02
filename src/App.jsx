import { useGameEngine } from './hooks/useGameEngine';
import { Dashboard } from './components/Dashboard';
import { ActionsPanel } from './components/ActionsPanel';
import { ProgressBar } from './components/ProgressBar';
import { ActivityLog } from './components/ActivityLog';
import { StoryEvent } from './components/StoryEvent';
import { WorldStatus } from './components/WorldStatus';
import { QuestLog } from './components/QuestLog'; // Make sure this import is here
import './styles/App.css';
import { StatusPanel } from './components/StatusPanel';

function App() {
  const {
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
    handleGenerateQuest, // <-- 1. Get the new handler from the hook
  } = useGameEngine();

  return (
    <div className="App">
      <header className="header">
        <h1>Chronicles of Aethelburg</h1>
      </header>

      {/* The main-content div will now be our Grid container */}
      <main className="main-content">

        {/* --- Column 1: Main Actions --- */}
        <div className="main-column">
          <ActionsPanel
            actions={unlockedActions}
            onActionClick={handleActionClick}
            isBusy={isBusy}
            activeActionId={activeActionId}
            countdown={countdown}
          />
          {isBusy && <ProgressBar progress={progress} />}
        </div>

        {/* --- Column 2: Side Bar --- */}

        
        <div className="sidebar-column">
          <QuestLog
            activeQuests={gameState.activeQuests}
            radiantQuests={gameState.radiantQuests}
          />

          <StatusPanel
            cogs={gameState.cogs}
            radiantPoints={gameState.radiantPoints}
            status={gameState.worldStatus}
          />

          <ActivityLog message={activity} />

          <div style={{ padding: '10px', backgroundColor: '#1a1a1a', borderRadius: '8px' }}>
            <button onClick={handleToggleInjured}>Toggle Injured Status</button>
            <button onClick={handleGenerateQuest} style={{ marginLeft: '10px' }}>Generate Radiant Quest</button>
            <p style={{ color: 'white', marginTop: '5px', fontSize: '0.9em' }}>
              Currently Injured: {gameState.playerStatus.isInjured ? 'Yes' : 'No'}
            </p>
          </div>
        </div>

      </main>

      {activeStoryEvent && (
        <StoryEvent event={activeStoryEvent} onChoice={handleStoryChoice} />
      )}
    </div>
  );
}

export default App;