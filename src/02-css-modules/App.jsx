// src/02-css-modules/App.jsx

import React, { useState, useEffect } from 'react';

// Importando os componentes da versão 02
import { Button } from './components/Button/Button';
import { Navbar } from './components/Navbar/Navbar';
import { ProductCard } from './components/ProductCard/ProductCard';
import { SkeletonCard } from './components/Skeleton/Skeleton';

// Importando os estilos e dados
import './styles/globals.css';
import layoutStyles from './styles/Layout.module.css';
import { products } from '../data';
import { useTheme } from '../hooks/useTheme';

// 1. O componente é declarado primeiro com um nome claro (AppCssModules)
const AppCssModules = () => {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <div className={layoutStyles.productGrid}>
          {isLoading
            ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </main>
    </>
  );
};

export default AppCssModules;