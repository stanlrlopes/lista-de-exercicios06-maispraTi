// src/02-css-modules/components/ProductCard/ProductCard.jsx
import React from 'react';
import { Button } from '../Button/Button'; // Importando o novo botão modular
import styles from './ProductCard.module.css'; // Importando os estilos do card

export const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;

  const fullStars = Math.round(rating);
  const emptyStars = 5 - fullStars;

  // Lógica para aplicar a classe da tag dinamicamente
  const tagClassName = tag ? `${styles.tag} ${styles[tag.toLowerCase()]}` : '';

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
      </div>

      {tag && <div className={tagClassName}>{tag}</div>}

      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.price}>R$ {price.toFixed(2).replace('.', ',')}</p>
        <div className={styles.rating} aria-label={`Avaliação: ${rating} de 5 estrelas`}>
          {'★'.repeat(fullStars)}
          {'☆'.repeat(emptyStars)}
        </div>
        <div className={styles.actions}>
          <Button variant="solid" ariaLabel={`Adicionar ${title} ao carrinho`}>
            Adicionar
          </Button>
        </div>
      </div>
    </div>
  );
};