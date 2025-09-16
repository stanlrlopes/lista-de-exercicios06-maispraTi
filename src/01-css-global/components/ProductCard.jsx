// src/01-css-global/components/ProductCard.jsx
import React from 'react';
import { Button } from './Button';

export const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;

  // Arredonda a nota para o número de estrelas
  const fullStars = Math.round(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        <img src={image} alt={title} className="product-card__image" loading="lazy" />
      </div>

      {tag && (
        <div className={`product-card__tag product-card__tag--${tag.toLowerCase()}`}>
          {tag}
        </div>
      )}

      <div className="product-card__info">
        <h3 className="product-card__title">{title}</h3>
        <p className="product-card__price">R$ {price.toFixed(2).replace('.', ',')}</p>
        <div className="product-card__rating" aria-label={`Avaliação: ${rating} de 5 estrelas`}>
          {'★'.repeat(fullStars)}
          {'☆'.repeat(emptyStars)}
        </div>
        <div className="product-card__actions">
          <Button variant="solid" ariaLabel={`Adicionar ${title} ao carrinho`}>
            Adicionar
          </Button>
        </div>
      </div>
    </div>
  );
};