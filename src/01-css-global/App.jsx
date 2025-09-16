// src/01-css-global/App.jsx
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { SkeletonCard } from './components/Skeleton';

// Importa os estilos globais desta versão
import './styles/main.css';

// Importa os dados e o hook de tema
import { products } from '../data';
import { useTheme } from '../hooks/useTheme';
import App from '../App';

const AppCssGlobal = () => {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  // Simula um atraso de carregamento para exibir o skeleton
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 segundos de atraso

    // Limpa o timer se o componente for desmontado
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <div className="product-grid">
          {isLoading
            ? // Exibe 6 skeletons durante o carregamento
              Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : // Exibe os produtos após o carregamento
              products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </main>
    </>
  );
};

export default AppCssGlobal;