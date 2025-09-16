import React from 'react';

export const Navbar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';
  const cartItemCount = 6;

  return (
    <header className="sticky top-0 z-10 bg-surface dark:bg-surface-dark border-b border-border dark:border-border-dark shadow-md">
      <nav className="flex items-center justify-between h-16 px-6 max-w-7xl mx-auto">
        <div className="font-bold text-xl text-text dark:text-text-dark">MinhaLoja</div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} aria-pressed={isDark} aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"} title={isDark ? "Ativar modo claro" : "Ativar modo escuro"} className="text-2xl p-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            {isDark ? '☀️' : '🌙'}
          </button>
          <button aria-label={`Carrinho, ${cartItemCount} itens`} className="text-2xl p-2 relative rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            🛒
            <span aria-hidden="true" className="absolute -top-1 -right-1 bg-primary dark:bg-primary-dark text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {cartItemCount}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};