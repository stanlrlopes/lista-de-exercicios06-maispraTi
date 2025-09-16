// src/04-styled-components/components/Navbar.jsx
import React from 'react';
import styled from 'styled-components';

// Criamos um componente <Header> estilizado
const Header = styled.header`
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadowMd};
  padding: 0 1.5rem; /* Corresponde a --spacing-6 */
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 10;
  transition: background-color ${({ theme }) => theme.transitionSpeed}, 
              border-color ${({ theme }) => theme.transitionSpeed};
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem; /* Corresponde a --spacing-4 */
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  padding: 0.5rem; /* Corresponde a --spacing-2 */
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px; /* Para o anel de foco ficar redondo */
`;

const CartBadge = styled.span`
  font-size: 0.8rem;
  position: relative;
  top: -10px;
  right: 5px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  line-height: 1;
`;

// O componente React final usa os blocos de construção estilizados
export const Navbar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';
  const cartItemCount = 6;

  return (
    <Header>
      <Logo>MinhaLoja</Logo>
      <NavActions>
        <ActionButton
          onClick={toggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
          title={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
        >
          {isDark ? '☀️' : '🌙'}
        </ActionButton>
        <ActionButton aria-label={`Carrinho, ${cartItemCount} itens`}>
          🛒
          <CartBadge aria-hidden="true">{cartItemCount}</CartBadge>
        </ActionButton>
      </NavActions>
    </Header>
  );
};