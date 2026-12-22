import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import {
  fetchComments,
  submitComment,
  MAX_AUTHOR_LEN,
  MAX_MESSAGE_LEN,
} from '../lib/comments';

const NOTE_TINTS = ['note--yellow', 'note--green', 'note--blue', 'note--rose'];

export default function CommentsModal({ isVisible, onClose }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isVisible) return undefined;
    let mounted = true;
    setLoading(true);
    setErrorMsg('');

    fetchComments(30).then((data) => {
      if (mounted) {
        setComments(data);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [isVisible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSubmitting(true);

    const res = await submitComment({ author, message });
    if (res.ok) {
      setMessage('');
      const updated = await fetchComments(30);
      setComments(updated);
    } else if (res.error) {
      setErrorMsg(res.error);
    }

    setSubmitting(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card modal-card--comments"
            initial={{ scale: 0.88, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="comments-modal-title"
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Cerrar comentarios"
            >
              <X size={18} />
            </button>

            <div className="modal-icon" style={{ width: '52px', height: '52px' }}>
              <MessageSquare size={26} />
            </div>

            <h2 id="comments-modal-title" className="modal-title" style={{ fontSize: '1.45rem' }}>
              Notas del Cuaderno
            </h2>
            <p className="modal-subtitle">
              Deja un comentario, saludo o sugerencia para otros jugadores.
            </p>

            <form className="comments-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="comments-input"
                placeholder="Tu nombre"
                value={author}
                maxLength={MAX_AUTHOR_LEN}
                onChange={(e) => setAuthor(e.target.value)}
                aria-label="Tu nombre"
              />
              <textarea
                className="comments-textarea"
                placeholder="Escribe tu nota aquí..."
                value={message}
                maxLength={MAX_MESSAGE_LEN}
                rows={2}
                onChange={(e) => setMessage(e.target.value)}
                aria-label="Tu comentario"
              />
              <div className="comments-form-footer">
                <span className="comments-counter">
                  {message.length}/{MAX_MESSAGE_LEN}
                </span>
                <button
                  type="submit"
                  className="modal-btn modal-btn--primary comments-submit-btn"
                  disabled={submitting || !author.trim() || message.trim().length < 3}
                >
                  <Send size={14} />
                  <span>{submitting ? 'Enviando...' : 'Pegar nota'}</span>
                </button>
              </div>
              {errorMsg && <p className="comments-error">{errorMsg}</p>}
            </form>

            <div className="comments-list">
              {loading ? (
                <p className="comments-empty">Cargando notas...</p>
              ) : comments.length === 0 ? (
                <p className="comments-empty">
                  Todavía no hay notas. ¡Sé el primero en dejar una!
                </p>
              ) : (
                comments.map((item, idx) => (
                  <div
                    key={item.id ?? idx}
                    className={`comment-note ${NOTE_TINTS[idx % NOTE_TINTS.length]}`}
                  >
                    <div className="comment-note__header">
                      <span className="comment-note__author">{item.author}</span>
                      <span className="comment-note__date">{item.createdAt}</span>
                    </div>
                    <p className="comment-note__message">{item.message}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
