// src/01-css-global/components/Button.jsx
import React from 'react';

export const Button = ({
  children,
  onClick,
  variant = 'solid', // 'solid', 'outline', 'ghost'
  disabled = false,
  ariaLabel,
}) => {
  // Constrói a string de classes BEM
  const className = `btn btn--${variant}`;

  return (
    <button
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};