import React from 'react';
import { CafecitoIcon, LeaderboardIcon, InfoIcon } from './icons';
import { Brush, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/animations.css';

export function InstructionsAction({ onClick, isPlaying = false }) {
  return (
    <motion.button
      onClick={onClick}
      className="header-action header-action--instructions"
      title="Cómo Jugar"
      aria-label="Cómo Jugar"
      animate={{ opacity: isPlaying ? 0.4 : 1, x: 0, y: 0 }}
      whileHover={{ opacity: 1, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <InfoIcon size={14} aria-hidden="true" />
      <span className="header-action__label">Cómo Jugar</span>
    </motion.button>
  );
}

export function CafecitoAction({ onClick, isPlaying = false }) {
  return (
    <motion.button
      onClick={onClick}
      className={`header-action header-action--cafecito ${!isPlaying ? 'header-action--pulse' : ''}`}
      aria-label="Invitar un cafecito — apoyá el proyecto"
      animate={{ opacity: isPlaying ? 0.4 : 1, x: 0, y: 0 }}
      whileHover={{ opacity: 1, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <CafecitoIcon size={14} aria-hidden="true" />
      <span className="header-action__label">Cafecito</span>
    </motion.button>
  );
}

export function DrawAction({ onClick, isActive = false }) {
  return (
    <motion.button
      onClick={onClick}
      className={`header-action header-action--draw ${isActive ? 'header-action--draw-active' : ''}`}
      title={isActive ? 'Salir del modo dibujo' : 'Dibujar sobre la hoja'}
      aria-label={isActive ? 'Salir del modo dibujo' : 'Dibujar sobre la hoja'}
      aria-pressed={isActive}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: 0.25 }}
    >
      <Brush size={14} aria-hidden="true" />
      <span className="header-action__label">Dibujar</span>
    </motion.button>
  );
}

export function CommentsAction({ onClick, isPlaying = false }) {
  return (
    <motion.button
      onClick={onClick}
      className="header-action header-action--instructions"
      title="Notas del Cuaderno (Comentarios)"
      aria-label="Abrir comentarios"
      animate={{ opacity: isPlaying ? 0.4 : 1, x: 0, y: 0 }}
      whileHover={{ opacity: 1, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, delay: 0.28 }}
    >
      <MessageSquare size={14} aria-hidden="true" />
      <span className="header-action__label">Comentarios</span>
    </motion.button>
  );
}

export function LeaderboardAction({ onClick, isPlaying = false }) {
  return (
    <motion.button
      onClick={onClick}
      className="header-action header-action--leaderboard"
      title="Ver Mejores Puntajes"
      aria-label="Ver Mejores Puntajes"
      animate={{ opacity: isPlaying ? 0.4 : 1, x: 0, y: 0 }}
      whileHover={{ opacity: 1, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <LeaderboardIcon size={14} aria-hidden="true" />
      <span className="header-action__label">Puntajes</span>
    </motion.button>
  );
}
