// src/01-css-global/components/Skeleton.jsx
import React from 'react';
import { Button } from './Button';

export const SkeletonCard = () => {
  return (
    <div className="product-card" aria-hidden="true">
      <div className="product-card__image-wrapper skeleton"></div>
      <div className="product-card__info">
        <div className="skeleton skeleton-text" style={{ height: '3em', marginBottom: 'var(--spacing-2)' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '50%', marginTop: 'auto', marginBottom: 'var(--spacing-2)' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '70%', marginBottom: 'var(--spacing-4)' }}></div>
        <div className="product-card__actions">
           <Button disabled={true}>Carregando...</Button>
        </div>
      </div>
    </div>
  );
};