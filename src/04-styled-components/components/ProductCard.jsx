// src/04-styled-components/components/ProductCard.jsx
import React from 'react';
import styled from 'styled-components';
import { Button } from './Button';

// Cada parte do card se torna um componente
const CardWrapper = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: ${({ theme }) => theme.shadowMd};
  transition: transform ${({ theme }) => theme.transitionSpeed} ease, 
              box-shadow ${({ theme }) => theme.transitionSpeed} ease;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadowLg};
  }
`;

const ImageWrapper = styled.div`
  aspect-ratio: 1 / 1;
  background-color: ${({ theme }) => theme.colors.skeletonBase};
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Info = styled.div`
  padding: 1rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  height: 3em;
  line-height: 1.5;
  margin: 0 0 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Price = styled.p`
  font-size: 1.25rem;
  font-weight: bold;
  margin: auto 0 0.5rem 0;
`;

const Rating = styled.div`
  color: ${({ theme }) => theme.colors.rating};
  margin-bottom: 1rem;
`;

const Tag = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  color: white;
  padding: 0.5rem;
  border-radius: ${({ theme }) => theme.radius};
  font-size: 0.75rem;
  font-weight: bold;
  line-height: 1;
  background-color: ${({ theme, $type }) => ($type === 'novo' ? theme.colors.tagNew : theme.colors.tagPromo)};
`;

const Actions = styled.div`
  margin-top: auto;
`;

export const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;

  const fullStars = Math.round(rating);
  const emptyStars = 5 - fullStars;

  return (
    <CardWrapper>
      <ImageWrapper>
        <Image src={image} alt={title} loading="lazy" />
      </ImageWrapper>

      {tag && <Tag $type={tag.toLowerCase()}>{tag}</Tag>}

      <Info>
        <Title>{title}</Title>
        <Price>R$ {price.toFixed(2).replace('.', ',')}</Price>
        <Rating aria-label={`Avaliação: ${rating} de 5 estrelas`}>
          {'★'.repeat(fullStars)}
          {'☆'.repeat(emptyStars)}
        </Rating>
        <Actions>
          <Button variant="solid" aria-label={`Adicionar ${title} ao carrinho`}>
            Adicionar
          </Button>
        </Actions>
      </Info>
    </CardWrapper>
  );
};