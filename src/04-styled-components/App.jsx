// src/04-styled-components/App.jsx
import React, { useState, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';

// Importando nossos temas e estilos globais
import { lightTheme, darkTheme } from './theme/theme';
import { GlobalStyle } from './theme/GlobalStyle';

import { Navbar } from './components/Navbar.jsx'; // (Supondo que Navbar e Skeleton foram criados seguindo o mesmo padrão)
import { ProductCard } from './components/ProductCard.jsx';
import { SkeletonCard } from './components/Skeleton.jsx';
import styled from 'styled-components';

import { products } from '../data';
import { useTheme } from '../hooks/useTheme';
import App from '../App.jsx';

// Criamos um componente estilizado para nosso grid responsivo
const ProductGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
  grid-template-columns: 1fr; /* ≤ 480px */
  
  @media (min-width: 481px) { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 769px) { grid-template-columns: repeat(3, 1fr); }
  @media (min-width: 1025px) { grid-template-columns: repeat(4, 1fr); }
`;

const AppStyledComponents = () => {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  // O tema a ser injetado é determinado pelo estado do nosso hook
  const currentTheme = theme === 'light' ? lightTheme : darkTheme;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    // O ThemeProvider "abraça" toda a aplicação
    <ThemeProvider theme={currentTheme}>
      <GlobalStyle /> {/* Nossos estilos globais são injetados aqui */}
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <ProductGrid>
          {isLoading
            ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </ProductGrid>
      </main>
    </ThemeProvider>
  );
};

export default AppStyledComponents;