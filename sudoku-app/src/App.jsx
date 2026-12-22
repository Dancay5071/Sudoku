import React, { useState, useCallback, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import SudokuBoard from './components/SudokuBoard';
import { SidebarLeft, SidebarRight } from './components/Sidebars';
import PlayButton from './components/PlayButton';
import { CafecitoAction, LeaderboardAction, InstructionsAction, DrawAction, CommentsAction } from './components/TopMenu';
import DrawingCanvas from './components/DrawingCanvas';
import Numpad from './components/Numpad';
import useGameState from './hooks/useGameState';
import useHint from './hooks/useHint';
import { SudokuGridIcon, HexaGridIcon } from './components/icons';
import { Paperclip, NotebookDoodles } from './components/PaperDecorations';

const VictoryModal = lazy(() => import('./components/VictoryModal'));
const LeaderboardModal = lazy(() => import('./components/LeaderboardModal'));
const InstructionsModal = lazy(() => import('./components/InstructionsModal'));
const SupportModal = lazy(() => import('./components/SupportModal'));
const CommentsModal = lazy(() => import('./components/CommentsModal'));

import './styles/variables.css';
import './styles/animations.css';
import './App.css';


const MODES = [
  {
    size: 9,
    icon: <SudokuGridIcon size={28} className="mode-card-icon" />,
    title: 'Clásico 9×9',
    sub: 'Valores 1–9',
  },
  {
    size: 16,
    icon: <HexaGridIcon size={28} className="mode-card-icon" />,
    title: 'Hexadecimal',
    sub: '16×16 · 0–F',
  },
];

const DIFFICULTIES = ['Fácil', 'Medio', 'Difícil'];


function SetupScreen({ boardSize, setBoardSize, difficulty, setDifficulty, onPlay, hasSavedGame, onResume }) {

  return (
    <motion.div
      key="setup"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{ width: '100%' }}
    >
      <div className="setup-card">
        <Paperclip className="paperclip--card" />
        <div className="setup-section">
          <span className="setup-label">Modo de juego</span>
          <div className="mode-cards">
            {MODES.map(m => (
              <motion.button
                key={m.size}
                id={`mode-btn-${m.size}`}
                className={`mode-card ${boardSize === m.size ? 'active' : ''}`}
                onClick={() => setBoardSize(m.size)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {m.icon}
                <span className="mode-card-title">{m.title}</span>
                <span className="mode-card-sub">{m.sub}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="setup-section">
          <span className="setup-label">Dificultad</span>
          <div className="difficulty-pills">
            {DIFFICULTIES.map(d => (
              <motion.button
                key={d}
                id={`difficulty-${d}`}
                className={`difficulty-pill ${difficulty === d ? 'active' : ''}`}
                onClick={() => setDifficulty(d)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {d}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="action-area">
          <PlayButton onClick={onPlay} isPlaying={false} />
          
          {hasSavedGame && (
            <motion.button
              className="modal-btn modal-btn--secondary"
              style={{ marginTop: '0.5rem', width: '200px' }}
              onClick={onResume}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Continuar Partida
            </motion.button>
          )}

          <p className="keyboard-hint">
            Navegá con <kbd className="kbd">↑↓←→</kbd> · Notas con <kbd className="kbd">N</kbd>
          </p>
      </div>
      </div>
    </motion.div>
  );
}

function GameScreen({
  boardSize,
  difficulty,
  grid,
  selectedCell,
  peers,
  selectedValue,
  isNotesMode,
  errorCount,
  maxErrors,
  elapsedTime,
  isComplete,
  isGameOver,
  onCellClick,
  onToggleNotes,
  onBack,
  onNewGame,
  onRevive,
  completedCells,
  onHint,
  isHintOnCooldown,
  hintCooldownRemaining,
  hintElapsedFraction,
  hintTotalCooldown,
  hintJustReady,
  isPaused,
  togglePause,
  handleValueInput,
  handleErase,
}) {
  return (
    <motion.div
      key="game"
      className="game-layout"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <SidebarLeft
        onBack={onBack}
        errorCount={errorCount}
        maxErrors={maxErrors}
      />

      <div className="board-column">
        <SudokuBoard
          size={boardSize}
          grid={grid}
          onCellClick={onCellClick}
          selectedCell={selectedCell}
          peers={peers}
          selectedValue={selectedValue}
          completedCells={completedCells}
          isPaused={isPaused}
          onTogglePause={togglePause}
        />
      </div>


      <SidebarRight
        boardSize={boardSize}
        difficulty={difficulty}
        isNotesMode={isNotesMode}
        onToggleNotes={onToggleNotes}
        elapsedTime={elapsedTime}
        errorCount={errorCount}
        onHint={onHint}
        isHintOnCooldown={isHintOnCooldown}
        hintCooldownRemaining={hintCooldownRemaining}
        hintElapsedFraction={hintElapsedFraction}
        hintTotalCooldown={hintTotalCooldown}
        hintJustReady={hintJustReady}
        isGameOver={isGameOver}
        isComplete={isComplete}
        isPaused={isPaused}
        onTogglePause={togglePause}
      />


      <Suspense fallback={null}>
        <VictoryModal
          isVisible={isComplete || isGameOver}
          isGameOver={isGameOver}
          elapsedTime={elapsedTime}
          errorCount={errorCount}
          maxErrors={maxErrors}
          boardSize={boardSize}
          difficulty={difficulty}
          onNewGame={onNewGame}
          onBack={onBack}
          onRevive={onRevive}
        />
      </Suspense>

      <Numpad
        boardSize={boardSize}
        onInput={handleValueInput}
        onErase={handleErase}
        isNotesMode={isNotesMode}
        onToggleNotes={onToggleNotes}
        disabled={isPaused || isGameOver || isComplete}
      />
    </motion.div>
  );
}


export default function App() {

  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isDrawMode, setIsDrawMode] = useState(false);
  const {
    boardSize, setBoardSize,
    difficulty, setDifficulty,
    isPlaying,
    isComplete,
    isGameOver,
    isPaused,
    grid,
    selectedCell,
    peers,
    selectedValue,
    isNotesMode, setIsNotesMode,
    errorCount,
    maxErrors,
    elapsedTime,
    startGame,
    returnToMenu,
    handleCellSelect,
    handleHint,
    handleValueInput,
    handleErase,
    completedCells,
    reviveGame,
    togglePause,
    resumeGame,
    hasSavedGame,
  } = useGameState();

  const {
    isOnCooldown: isHintOnCooldown,
    cooldownRemaining: hintCooldownRemaining,
    elapsedFraction: hintElapsedFraction,
    justReady: hintJustReady,
    triggerCooldown: triggerHintCooldown,
    totalCooldown: hintTotalCooldown,
  } = useHint();

  const onHint = useCallback(() => {
    handleHint();
    triggerHintCooldown();
  }, [handleHint, triggerHintCooldown]);

  const toggleNotes = useCallback(
    () => setIsNotesMode(v => !v),
    [setIsNotesMode]
  );

  return (
    <div className="app-container">
      <NotebookDoodles />
      <DrawingCanvas
        isDrawMode={isDrawMode}
        onEnterDrawMode={() => setIsDrawMode(true)}
        onExitDrawMode={() => setIsDrawMode(false)}
      />
      {/* SVG filters for subtle animated hand-drawn line wobble */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'absolute', pointerEvents: 'none', overflow: 'hidden' }}
      >
        <defs>
          <filter id="sketch-wobble-1" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="1" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="sketch-wobble-2" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="sketch-wobble-3" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="13" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <header className="app-header">
        <div className="header-actions-left" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifySelf: 'flex-start' }}>
          <InstructionsAction onClick={() => setIsInstructionsOpen(true)} isPlaying={isPlaying} />
          <LeaderboardAction onClick={() => setIsLeaderboardOpen(true)} isPlaying={isPlaying} />
          <CommentsAction onClick={() => setIsCommentsOpen(true)} isPlaying={isPlaying} />
        </div>

        <div className="app-header__center">
          <div className="app-logo">
            <SudokuGridIcon size={20} className="app-logo-icon" aria-hidden="true" />
            <h1 className="app-title">Sudoku</h1>
          </div>
          <p className="app-tagline">Una experiencia limpia, moderna y relajante.</p>
        </div>

        <div className="header-actions-right" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifySelf: 'flex-end' }}>
          <DrawAction onClick={() => setIsDrawMode(v => !v)} isActive={isDrawMode} />
          <CafecitoAction onClick={() => setIsSupportOpen(true)} isPlaying={isPlaying} />
        </div>
      </header>

      <main style={{ width: '100%', flex: 1 }}>
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <SetupScreen
              boardSize={boardSize}
              setBoardSize={setBoardSize}
              difficulty={difficulty}
              setDifficulty={setDifficulty}
              onPlay={startGame}
              hasSavedGame={hasSavedGame}
              onResume={resumeGame}
            />
          ) : (
            <GameScreen
              boardSize={boardSize}
              difficulty={difficulty}
              grid={grid}
              selectedCell={selectedCell}
              peers={peers}
              selectedValue={selectedValue}
              isNotesMode={isNotesMode}
              errorCount={errorCount}
              maxErrors={maxErrors}
              elapsedTime={elapsedTime}
              isComplete={isComplete}
              isGameOver={isGameOver}
              onCellClick={handleCellSelect}
              onToggleNotes={toggleNotes}
              onBack={returnToMenu}
              onNewGame={startGame}
              onRevive={reviveGame}
              completedCells={completedCells}
              onHint={onHint}
              isHintOnCooldown={isHintOnCooldown}
              hintCooldownRemaining={hintCooldownRemaining}
              hintElapsedFraction={hintElapsedFraction}
              hintTotalCooldown={hintTotalCooldown}
              hintJustReady={hintJustReady}
              isPaused={isPaused}
              togglePause={togglePause}
              handleValueInput={handleValueInput}
              handleErase={handleErase}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="app-footer">
        <span className="footer-left">© 2026 Daniela Cabrera</span>
        <span className="footer-right">React · Vite</span>
      </footer>

      <Suspense fallback={null}>
        <LeaderboardModal
          isVisible={isLeaderboardOpen}
          onClose={() => setIsLeaderboardOpen(false)}
        />

        <InstructionsModal
          isVisible={isInstructionsOpen}
          onClose={() => setIsInstructionsOpen(false)}
        />

        <SupportModal
          isVisible={isSupportOpen}
          onClose={() => setIsSupportOpen(false)}
          cafecitoUrl="https://cafecito.app/dani5071"
        />

        <CommentsModal
          isVisible={isCommentsOpen}
          onClose={() => setIsCommentsOpen(false)}
        />
      </Suspense>
    </div>
  );
}
