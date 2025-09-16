// src/02-css-modules/components/Skeleton/Skeleton.jsx
import React from 'react';
import { Button } from '../Button/Button';
// Importamos os estilos do card real para garantir o mesmo layout
import cardStyles from '../ProductCard/ProductCard.module.css'; 
import skeletonStyles from './Skeleton.module.css';

export const SkeletonCard = () => {
  return (
    // Usamos a classe do card real para evitar layout shift
    <div className={cardStyles.card} aria-hidden="true">
      <div className={skeletonStyles.imageWrapper}></div>
      <div className={cardStyles.info}>
        <div className={skeletonStyles.text} style={{ height: '3em', marginBottom: '0.5rem' }}></div>
        <div className={skeletonStyles.text} style={{ width: '50%', marginTop: 'auto', marginBottom: '0.5rem' }}></div>
        <div className={skeletonStyles.text} style={{ width: '70%', marginBottom: '1rem' }}></div>
        <div className={cardStyles.actions}>
           <Button disabled={true}>Carregando...</Button>
        </div>
      </div>
    </div>
  );
};