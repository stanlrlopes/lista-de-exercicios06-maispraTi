// src/04-styled-components/components/Skeleton.jsx
import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Button } from './Button'; // Reutilizamos nosso botão estilizado

// Definimos a animação de pulso com a função keyframes
const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
`;

// Criamos um componente base para os elementos do esqueleto
const SkeletonElement = styled.div`
  background-color: ${({ theme }) => theme.colors.skeletonBase};
  animation: ${pulse} 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;

const SkeletonImage = styled(SkeletonElement)`
  aspect-ratio: 1 / 1;
`;

const SkeletonText = styled(SkeletonElement)`
  height: 1em;
  margin-bottom: 0.5rem;
  border-radius: 4px;
`;

// Reutilizamos a estrutura do ProductCard para evitar layout shift
const SkeletonWrapper = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background-color: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const SkeletonInfo = styled.div`
  padding: 1rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

export const SkeletonCard = () => {
  return (
    <SkeletonWrapper aria-hidden="true">
      <SkeletonImage />
      <SkeletonInfo>
        <SkeletonText style={{ height: '3em', marginBottom: '0.5rem' }} />
        <SkeletonText style={{ width: '50%', marginTop: 'auto', marginBottom: '0.5rem' }} />
        <SkeletonText style={{ width: '70%', marginBottom: '1rem' }} />
        <div style={{ marginTop: 'auto' }}>
          <Button disabled={true}>Carregando...</Button>
        </div>
      </SkeletonInfo>
    </SkeletonWrapper>
  );
};