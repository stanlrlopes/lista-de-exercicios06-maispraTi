// src/04-styled-components/components/Button.jsx
import React from 'react';
import styled, { css } from 'styled-components';

// Definimos os estilos de cada variante em blocos de CSS
const variantStyles = {
  solid: css`
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
    border-color: ${({ theme }) => theme.colors.primary};
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primaryHover};
      border-color: ${({ theme }) => theme.colors.primaryHover};
    }
  `,
  outline: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary};
      color: white;
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.primary};
    border-color: transparent;
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primary};
      color: white;
      opacity: 0.1;
    }
  `,
};

// Criamos nosso componente estilizado
const StyledButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: ${({ theme }) => theme.radius};
  font-weight: 600;
  font-size: 1rem;
  border-width: 2px;
  border-style: solid;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitionSpeed} ease;
  width: 100%;

  /* Aplicamos o bloco de estilo da variante com base na prop $variant */
  ${({ $variant }) => variantStyles[$variant || 'solid']}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// O componente React final é limpo, apenas passando as props adiante
export const Button = ({ children, variant, ...props }) => {
  return (
    <StyledButton $variant={variant} {...props}>
      {children}
    </StyledButton>
  );
};