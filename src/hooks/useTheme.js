import { useState, useEffect } from 'react';

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    // Tenta ler do localStorage, senão usa 'light' como padrão
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    // 1. Salva a preferência no localStorage para persistir
    localStorage.setItem('theme', theme);

    // 2. Lógica para CSS Global e CSS Modules (define o atributo no <body>)
    document.body.dataset.theme = theme;

    // 3. Lógica para Tailwind CSS (adiciona/remove a classe 'dark' no <html>)
    const root = document.documentElement; // O elemento <html>
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
};