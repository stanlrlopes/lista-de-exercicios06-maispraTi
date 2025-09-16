// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  // 1. Diga ao Tailwind para escanear estes arquivos em busca de classes
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', 
  ],
  // 2. Ative o modo escuro baseado na classe 'dark' no <html>
  darkMode: 'class', 
  theme: {
    // 3. Defina seus breakpoints customizados EXATOS
    screens: {
      'xs': '481px',   // Para 2 colunas
      'sm': '769px',   // Para 3 colunas
      'md': '1025px',  // Para 4 colunas
    },
    extend: {
      // 4. Adicione seus tokens de cores para consistência
      colors: {
        primary: {
          DEFAULT: '#007bff',
          dark: '#38a1f4',
        },
        surface: {
          DEFAULT: '#ffffff',
          dark: '#1e1e1e',
        },
        background: {
          DEFAULT: '#f8f9fa',
          dark: '#121212',
        },
        text: {
          DEFAULT: '#212529',
          dark: '#f8f9fa',
        },
        border: {
          DEFAULT: '#dee2e6',
          dark: '#495057',
        }
      },
      // 5. Adicione a animação de pulso para o skeleton
      animation: {
        pulse: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
      },
    },
  },
  /* plugins: [
    // require('@tailwindcss/line-clamp'), // Necessário para o ellipsis de múltiplas linhas
  ],*/
};