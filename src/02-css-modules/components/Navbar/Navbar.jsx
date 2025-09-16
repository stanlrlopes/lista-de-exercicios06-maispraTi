import React from 'react';
import styles from './Navbar.module.css';

export const Navbar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';
  const cartItemCount = 6;

  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>MinhaLoja</div>
      <div className={styles.actions}>
        <button
          onClick={toggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
          title={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        <button aria-label={`Carrinho, ${cartItemCount} itens`}>
          🛒
          <span style={{ fontSize: '0.8rem', position: 'relative', top: '-10px', right: '5px' }}>
            {cartItemCount}
          </span>
        </button>
      </div>
    </header>
  );
};