import React from 'react';

export function Paperclip({ className = '' }) {
  return (
    <svg
      className={`paperclip-svg ${className}`}
      viewBox="0 0 40 84"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M27 18V57C27 65.284 20.284 72 12 72C3.716 72 3 65.284 3 57V17C3 9.82 8.82 4 16 4C23.18 4 29 9.82 29 17V53C29 57.97 24.97 62 20 62C15.03 62 11 57.97 11 53V20"
        stroke="#4b5563"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 18V57C27 65.284 20.284 72 12 72C3.716 72 3 65.284 3 57V17C3 9.82 8.82 4 16 4C23.18 4 29 9.82 29 17V53C29 57.97 24.97 62 20 62C15.03 62 11 57.97 11 53V20"
        stroke="#9ca3af"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(-0.7, -0.7)"
      />
    </svg>
  );
}

export function NotebookDoodles() {
  return (
    <div className="notebook-doodles" aria-hidden="true">
      {/* Top-left coral loop squiggle */}
      <svg className="doodle doodle--tl" viewBox="0 0 120 90" fill="none">
        <path
          d="M10 62 C18 22, 42 20, 40 48 C38 68, 22 60, 32 36 C44 12, 74 18, 68 48 C64 66, 48 56, 62 34 C76 14, 102 24, 108 42"
          stroke="#e07a5f"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M84 16 L88 6 M96 20 L106 14 M76 22 L70 12"
          stroke="#d4a017"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Top-right blue star & spiral */}
      <svg className="doodle doodle--tr" viewBox="0 0 110 100" fill="none">
        <path
          d="M52 14 L58 34 L79 34 L62 46 L68 66 L52 54 L36 66 L42 46 L25 34 L46 34 Z"
          stroke="#2b4c7e"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M78 72 C88 64, 98 76, 86 84 C76 90, 72 78, 82 74"
          stroke="#4f7758"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-left green wavy & rose heart */}
      <svg className="doodle doodle--bl" viewBox="0 0 120 100" fill="none">
        <path
          d="M12 72 Q24 56, 36 72 T60 72 T84 72 T108 72"
          stroke="#4f7758"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M34 42 C24 30, 12 40, 22 52 L34 62 L46 52 C56 40, 44 30, 34 42 Z"
          stroke="#b56576"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Bottom-right ochre swirl & zigzag */}
      <svg className="doodle doodle--br" viewBox="0 0 120 100" fill="none">
        <path
          d="M64 46 C64 34, 82 34, 82 48 C82 64, 54 66, 52 46 C50 24, 92 22, 94 50 C96 74, 68 82, 52 74"
          stroke="#d4a017"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M14 26 L26 18 L34 30 L46 20"
          stroke="#e07a5f"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
