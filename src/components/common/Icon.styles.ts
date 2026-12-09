import styled from 'styled-components';

export const Mask = styled.span<{ $src: string; $size: number; $color?: string }>`
  display: inline-block;
  flex-shrink: 0;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  background-color: ${({ $color }) => $color ?? 'currentColor'};
  /* 작은 svg는 Vite가 data URL로 바꾸는데, 안에 따옴표·공백이 있어서 ""로 감싸야 깨지지 않아요 */
  mask: url("${({ $src }) => $src}") center / contain no-repeat;
  -webkit-mask: url("${({ $src }) => $src}") center / contain no-repeat;
`;
