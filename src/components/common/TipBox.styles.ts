import styled, { css } from 'styled-components';

export type TipBoxVariant = 'tip' | 'think';

export const Box = styled.div<{ $variant: TipBoxVariant }>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 70px;
  padding: 11px 14px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.warning.line};

  ${({ $variant, theme }) =>
    $variant === 'think' &&
    css`
      border: 2px solid ${theme.colors.warning.line};
      background-color: ${theme.colors.warning.background};
    `}
`;

export const Texts = styled.div<{ $variant: TipBoxVariant }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $variant }) => ($variant === 'think' ? 4 : 2)}px;
  color: ${({ theme }) => theme.colors.gray.dark};
`;

export const Title = styled.p`
  ${({ theme }) => theme.typography.T8_600};
`;

export const Description = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  white-space: pre-line;
`;
