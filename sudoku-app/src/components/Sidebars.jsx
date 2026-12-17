import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Pencil, PenTool, ArrowLeft, Heart, Star, Pause, Play } from 'lucide-react';
import { formatTime } from '../lib/gameUtils';
import HintButton from './HintButton';
import { calculateScore } from '../lib/leaderboard';

function HeartIcon({ index, errorCount }) {
  const isLost = index < errorCount;
  const wasLostRef = useRef(isLost);
  const spanRef = useRef(null);

  useEffect(() => {
    const justLost = isLost && !wasLostRef.current;
    wasLostRef.current = isLost;

    if (!spanRef.current) return;

    if (justLost) {
      spanRef.current.classList.remove('heart-lost', 'heart-pulse');
      void spanRef.current.offsetWidth; // force reflow
      spanRef.current.classList.add('heart-lost');
    }
  }, [isLost]);

  return (
    <span
      ref={spanRef}
      className={`heart-icon ${isLost ? 'heart-broken' : ''}`}
      aria-hidden="true"
    >
      <Heart
        size={22}
        className="heart-svg"
        fill={!isLost ? 'var(--primary)' : 'none'}
        color={!isLost ? 'var(--primary)' : 'var(--border-medium)'}
      />
      {isLost && (
        <svg className="heart-strike" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 6 C9 10, 14 14, 19 18"
            stroke="#c23b3b"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="heart-strike-line"
          />
          <path
            d="M19 5 C15 10, 10 14, 5 19"
            stroke="#c23b3b"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="heart-strike-line heart-strike-line--second"
          />
        </svg>
      )}
    </span>
  );
}

export function SidebarLeft({ onBack, errorCount, maxErrors }) {
  return (
    <div className="game-sidebar sidebar-left">
      <motion.button
        id="back-btn"
        className="sidebar-btn sidebar-btn--back"
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Volver al menú"
      >
        <ArrowLeft size={20} />
        <span className="btn-label">Menú</span>
      </motion.button>

      <div className="sidebar-divider" />

      <div className="sidebar-stats">
        <span className="stats-label">Vidas</span>
        <div
          className="error-hearts hearts-container"
          aria-label={`${maxErrors - errorCount} de ${maxErrors} vidas restantes`}
          role="img"
        >
          {Array.from({ length: maxErrors }, (_, i) => (
            <HeartIcon key={i} index={i} errorCount={errorCount} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SidebarRight({
  boardSize,
  difficulty,
  isNotesMode,
  onToggleNotes,
  elapsedTime,
  errorCount,
  onHint,
  isHintOnCooldown,
  hintCooldownRemaining,
  hintElapsedFraction,
  hintTotalCooldown,
  hintJustReady,
  isGameOver,
  isComplete,
  isPaused,
  onTogglePause,
}) {
  const currentScore = calculateScore({ elapsedTime, errorCount, difficulty, boardSize });

  return (
    <div className="game-sidebar sidebar-right">
      <div className="sidebar-stats">
        <span className="stats-label">Modo</span>
        <span className="toolbar-mode">{boardSize === 9 ? '9×9' : '16×16'}</span>
        <span className="toolbar-difficulty">{difficulty}</span>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-stats">
        <span className="stats-label">Tiempo</span>
        <div className="toolbar-timer" aria-label="Tiempo transcurrido" aria-live="polite">
          {formatTime(elapsedTime)}
        </div>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-stats">
        <span className="stats-label">Puntaje</span>
        <div className="toolbar-score" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }} aria-label="Puntaje actual" aria-live="polite">
          <Star size={14} style={{ color: 'var(--primary)', fill: 'var(--primary)' }} />
          {currentScore.toLocaleString()}
        </div>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-actions">
        <motion.button
          className="sidebar-btn"
          onClick={onTogglePause}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={isPaused ? "Reanudar juego" : "Pausar juego"}
        >
          {isPaused ? <Play size={20} /> : <Pause size={20} />}
          <span className="btn-label">{isPaused ? "Reanudar" : "Pausar"}</span>
        </motion.button>
        <motion.button
          id="notes-toggle-btn"
          className={`sidebar-btn ${isNotesMode ? 'sidebar-btn--active-notes' : ''}`}
          onClick={onToggleNotes}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Modo notas (N)"
          aria-pressed={isNotesMode}
        >
          {isNotesMode ? <Pencil size={20} /> : <PenTool size={20} />}
          <span className="btn-label">{isNotesMode ? 'Lápiz' : 'Notas'}</span>
        </motion.button>

        <HintButton
          onHint={onHint}
          isOnCooldown={isHintOnCooldown}
          cooldownRemaining={hintCooldownRemaining}
          elapsedFraction={hintElapsedFraction}
          totalCooldown={hintTotalCooldown}
          justReady={hintJustReady}
          disabled={isGameOver || isComplete}
        />
      </div>
    </div>
  );
}
