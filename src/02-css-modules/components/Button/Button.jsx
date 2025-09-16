// src/02-css-modules/components/Button/Button.jsx
import React from 'react';
// 1. Importamos o arquivo de módulo. 'styles' será um objeto.
import styles from './Button.module.css';

export const Button = ({
  children,
  onClick,
  variant = 'solid', // 'solid', 'outline', 'ghost'
  disabled = false,
  ariaLabel,
}) => {
  // 2. Construímos a className dinamicamente.
  // styles.btn nos dará algo como "Button_btn__a1b2c"
  // styles[variant] acessará a classe correspondente: styles['solid'], styles['outline'], etc.
  const className = `${styles.btn} ${styles[variant]}`;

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