// src/01-css-global/components/Navbar.jsx
import React from 'react';

export const Navbar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';
  const cartItemCount = 6; // Valor estático para o exemplo

  return (
    <header className="navbar">
      <div className="navbar__logo">MinhaLoja</div>
      <div className="navbar__actions">
        <button
          onClick={toggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          title={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        <button aria-label={`Carrinho, ${cartItemCount} itens`}>
          🛒
          <span
            style={{ fontSize: '0.8rem', position: 'relative', top: '-10px', right: '5px' }}
            aria-hidden="true"
          >
            {cartItemCount}
          </span>
        </button>
      </div>
    </header>
  );
};