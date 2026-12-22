import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Undo2, Trash2, Check, Brush } from 'lucide-react';

const INK_COLORS = [
  { id: 'blue', label: 'Azul birome', hex: '#2b4c7e' },
  { id: 'black', label: 'Tinta negra', hex: '#1f1e1c' },
  { id: 'coral', label: 'Coral', hex: '#e07a5f' },
  { id: 'green', label: 'Verde', hex: '#4f7758' },
  { id: 'ochre', label: 'Ocre', hex: '#d4a017' },
];

const NON_DRAWABLE_SELECTOR =
  'button, a, input, textarea, select, label, .sudoku-board, .setup-card, .modal-card, .game-sidebar, .numpad-container, .drawing-toolbar, .app-header';

export default function DrawingCanvas({ isDrawMode, onEnterDrawMode, onExitDrawMode }) {
  const canvasRef = useRef(null);
  const strokesRef = useRef([]);
  const activeStrokeRef = useRef(null);
  const activePointerIdRef = useRef(null);

  const [activeColor, setActiveColor] = useState(INK_COLORS[0].hex);
  const [strokeCount, setStrokeCount] = useState(0);

  const redrawAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.6;

    const allStrokes = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current]
      : strokesRef.current;

    for (const stroke of allStrokes) {
      if (stroke.points.length === 0) continue;
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.beginPath();

      if (stroke.points.length === 1) {
        const [pt] = stroke.points;
        ctx.arc(pt.x, pt.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        ctx.stroke();
      }
    }

    ctx.restore();
  }, []);

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      redrawAll();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [redrawAll]);

  // Allow freehand drawing directly on blank paper without toggling Draw Mode
  useEffect(() => {
    if (isDrawMode) return undefined;

    const onWindowPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target instanceof Element && e.target.closest(NON_DRAWABLE_SELECTOR)) return;

      activePointerIdRef.current = e.pointerId;
      activeStrokeRef.current = {
        color: activeColor,
        points: [{ x: e.clientX, y: e.clientY }],
      };
      redrawAll();
    };

    const onWindowPointerMove = (e) => {
      if (!activeStrokeRef.current || e.pointerId !== activePointerIdRef.current) return;
      activeStrokeRef.current.points.push({ x: e.clientX, y: e.clientY });
      redrawAll();
    };

    const onWindowPointerUp = (e) => {
      if (!activeStrokeRef.current || e.pointerId !== activePointerIdRef.current) return;
      strokesRef.current.push(activeStrokeRef.current);
      activeStrokeRef.current = null;
      activePointerIdRef.current = null;
      setStrokeCount(strokesRef.current.length);
      redrawAll();
    };

    window.addEventListener('pointerdown', onWindowPointerDown);
    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);

    return () => {
      window.removeEventListener('pointerdown', onWindowPointerDown);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
    };
  }, [isDrawMode, activeColor, redrawAll]);

  const handlePointerDown = (e) => {
    if (!isDrawMode) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    activeStrokeRef.current = {
      color: activeColor,
      points: [{ x: e.clientX, y: e.clientY }],
    };
    redrawAll();
  };

  const handlePointerMove = (e) => {
    if (!isDrawMode || !activeStrokeRef.current) return;
    activeStrokeRef.current.points.push({ x: e.clientX, y: e.clientY });
    redrawAll();
  };

  const finishStroke = () => {
    if (!activeStrokeRef.current) return;
    strokesRef.current.push(activeStrokeRef.current);
    activeStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current.pop();
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleClear = () => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    redrawAll();
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className={`drawing-canvas ${isDrawMode ? 'drawing-canvas--active' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        aria-hidden={!isDrawMode}
      />

      {isDrawMode ? (
        <div className="drawing-toolbar" role="toolbar" aria-label="Herramientas de dibujo">
          <div className="drawing-colors">
            {INK_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`drawing-swatch ${activeColor === c.hex ? 'drawing-swatch--active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => setActiveColor(c.hex)}
                aria-label={c.label}
                title={c.label}
              />
            ))}
          </div>

          <div className="drawing-divider" />

          <button
            type="button"
            className="drawing-tool-btn"
            onClick={handleUndo}
            disabled={strokeCount === 0}
            title="Deshacer trazo"
            aria-label="Deshacer trazo"
          >
            <Undo2 size={16} />
          </button>

          <button
            type="button"
            className="drawing-tool-btn"
            onClick={handleClear}
            disabled={strokeCount === 0}
            title="Borrar dibujos"
            aria-label="Borrar dibujos"
          >
            <Trash2 size={16} />
          </button>

          <button
            type="button"
            className="drawing-done-btn"
            onClick={onExitDrawMode}
            title="Volver a jugar"
          >
            <Check size={15} />
            <span>Listo</span>
          </button>
        </div>
      ) : (
        strokeCount > 0 && (
          <div className="drawing-toolbar drawing-toolbar--mini" role="toolbar" aria-label="Acciones rápidas de dibujo">
            <button
              type="button"
              className="drawing-tool-btn"
              onClick={onEnterDrawMode}
              title="Elegir color / dibujar sobre el tablero"
              aria-label="Elegir color"
            >
              <Brush size={15} />
            </button>
            <button
              type="button"
              className="drawing-tool-btn"
              onClick={handleUndo}
              title="Deshacer trazo"
              aria-label="Deshacer trazo"
            >
              <Undo2 size={15} />
            </button>
            <button
              type="button"
              className="drawing-tool-btn"
              onClick={handleClear}
              title="Borrar dibujos"
              aria-label="Borrar dibujos"
            >
              <Trash2 size={15} />
            </button>
          </div>
        )
      )}
    </>
  );
}
