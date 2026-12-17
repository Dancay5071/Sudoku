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
