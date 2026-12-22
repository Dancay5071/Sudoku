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

      {/* Mid-left hand-drawn Christmas tree, gift & snowflakes doodle */}
      <svg className="doodle doodle--xmas" viewBox="0 0 130 155" fill="none">
        {/* Star on top */}
        <path
          d="M58 10 L61 19 L70 19 L63 24 L65 33 L58 28 L51 33 L53 24 L46 19 L55 19 Z"
          stroke="#d4a017"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hand-drawn sketchy tree tiers */}
        <path
          d="M58 31 C50 45, 42 54, 34 62 C44 61, 52 60, 56 61 C44 74, 32 85, 22 94 C36 93, 46 92, 52 93 C38 106, 26 116, 16 124 C42 123, 74 123, 100 124 C89 115, 78 104, 66 93 C74 92, 83 93, 93 94 C83 84, 72 73, 61 61 C67 60, 74 61, 82 62 C73 53, 65 43, 58 31 Z"
          stroke="#4f7758"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Garland scribble */}
        <path
          d="M41 56 Q58 65 74 55 M31 86 Q58 97 84 85 M24 114 Q58 125 90 113"
          stroke="#e07a5f"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        {/* Ornaments */}
        <circle cx="52" cy="48" r="2.6" stroke="#c23b3b" strokeWidth="2" />
        <circle cx="67" cy="75" r="2.8" stroke="#2b4c7e" strokeWidth="2" />
        <circle cx="44" cy="102" r="2.8" stroke="#d4a017" strokeWidth="2" />
        <circle cx="72" cy="106" r="2.6" stroke="#c23b3b" strokeWidth="2" />
        {/* Trunk */}
        <path
          d="M52 124 L52 140 L64 140 L64 124"
          stroke="#7a5c43"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Little gift box at the base */}
        <path
          d="M78 128 L98 127 L99 142 L79 143 Z"
          stroke="#c23b3b"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M88 127 L89 142 M78 135 L98 134 M88 127 C84 121, 80 123, 85 127 M88 127 C92 121, 96 123, 91 127"
          stroke="#d4a017"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Hand-drawn snowflakes */}
        <path
          d="M22 36 L22 48 M17 39 L27 45 M27 39 L17 45"
          stroke="#2b4c7e"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M104 44 L104 54 M100 46.5 L108 51.5 M108 46.5 L100 51.5"
          stroke="#2b4c7e"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function LogoSantaHat() {
  return (
    <svg
      className="logo-santa-hat"
      viewBox="0 0 36 30"
      fill="none"
      aria-hidden="true"
    >
      {/* Red hat body */}
      <path
        d="M6 21 C7 10, 17 4, 27 9 C24 12, 23 16, 24 21 Z"
        fill="#d64545"
        stroke="#1f1e1c"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fluffy white trim */}
      <path
        d="M4 21 C9 19, 19 19, 25 21 C26 23, 25 25, 22 25 C16 24, 9 24, 5 25 C3 25, 3 22, 4 21 Z"
        fill="#ffffff"
        stroke="#1f1e1c"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pom-pom */}
      <circle
        cx="29"
        cy="11"
        r="3.2"
        fill="#ffffff"
        stroke="#1f1e1c"
        strokeWidth="1.6"
      />
    </svg>
  );
}
