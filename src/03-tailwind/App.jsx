import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { ProductCard } from './components/ProductCard.jsx';
import { SkeletonCard } from './components/Skeleton.jsx';

import './styles/globals.css';
import { products } from '../data';
import { useTheme } from '../hooks/useTheme';
import App from '../App.jsx';

export const AppTailwind = () => {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-background dark:bg-background-dark min-h-screen">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <div className="p-6 grid grid-cols-1 gap-6 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 max-w-7xl mx-auto">
          {isLoading
            ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </main>
    </div>
  );
}

export default AppTailwind;