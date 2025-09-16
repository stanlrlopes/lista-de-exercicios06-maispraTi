import React from 'react';
import { Button } from './Button';

export const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;
  const fullStars = Math.round(rating);
  const emptyStars = 5 - fullStars;
  const tagStyles = { Novo: 'bg-cyan-500', Promo: 'bg-red-500' };

  return (
    <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col overflow-hidden relative">
      <div className="aspect-square bg-gray-200 dark:bg-gray-700">
        <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
      </div>
      {tag && (<div className={`absolute top-4 right-4 text-white px-2 py-1 rounded-md text-xs font-bold ${tagStyles[tag]}`}>{tag}</div>)}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-semibold h-[3em] leading-snug line-clamp-2 text-text dark:text-text-dark">{title}</h3>
        <p className="text-xl font-bold my-auto text-text dark:text-text-dark">R$ {price.toFixed(2).replace('.', ',')}</p>
        <div className="text-yellow-400 my-2" aria-label={`Avaliação: ${rating} de 5 estrelas`}>
          {'★'.repeat(fullStars)}{'☆'.repeat(emptyStars)}
        </div>
        <div className="mt-2">
          <Button ariaLabel={`Adicionar ${title} ao carrinho`}>Adicionar</Button>
        </div>
      </div>
    </div>
  );
};