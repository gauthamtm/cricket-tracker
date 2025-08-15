import React from 'react';
import styled from 'styled-components';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
}

const StyledCard = styled.div<CardProps>`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  
  ${({ variant, theme }) => {
    switch (variant) {
      case 'elevated':
        return `box-shadow: ${theme.shadows.md};`;
      case 'outlined':
        return `border: 1px solid ${theme.colors.primary};`;
      default:
        return `box-shadow: ${theme.shadows.sm};`;
    }
  }}
  
  ${({ padding, theme }) => {
    switch (padding) {
      case 'sm':
        return `padding: ${theme.spacing.md};`;
      case 'lg':
        return `padding: ${theme.spacing.xl};`;
      default:
        return `padding: ${theme.spacing.lg};`;
    }
  }}
`;

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
}) => {
  return (
    <StyledCard variant={variant} padding={padding}>
      {children}
    </StyledCard>
  );
};
