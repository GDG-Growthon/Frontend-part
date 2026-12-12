import styled, { keyframes } from 'styled-components';

// 펄싱 애니메이션: 연해졌다 진해졌다 반복
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`;

const toCss = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);

export const Block = styled.div<{ $width: number | string; $height: number | string; $radius: number }>`
  flex-shrink: 0;
  width: ${({ $width }) => toCss($width)};
  height: ${({ $height }) => toCss($height)};
  border-radius: ${({ $radius }) => $radius}px;
  background-color: ${({ theme }) => theme.colors.surface.active};
  animation: ${pulse} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
