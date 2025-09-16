// src/04-styled-components/theme/theme.js

// Tokens compartilhados entre os temas
const baseTokens = {
  radius: '8px',
  transitionSpeed: '200ms',
  shadowMd: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  shadowLg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
};

// Tema Claro
export const lightTheme = {
  ...baseTokens,
  colors: {
    primary: '#007bff',
    primaryHover: '#0056b3',
    text: '#212529',
    background: '#f8f9fa',
    surface: '#ffffff',
    border: '#dee2e6',
    tagNew: '#17a2b8',
    tagPromo: '#dc3545',
    rating: '#ffc107',
    focusRing: '#80bdff',
    skeletonBase: '#e0e0e0',
  },
};

// Tema Escuro
export const darkTheme = {
  ...baseTokens,
  colors: {
    primary: '#38a1f4',
    primaryHover: '#1681d1',
    text: '#f8f9fa',
    background: '#121212',
    surface: '#1e1e1e',
    border: '#495057',
    tagNew: '#17a2b8',
    tagPromo: '#dc3545',
    rating: '#ffc107',
    focusRing: '#007bff',
    skeletonBase: '#333',
  },
};