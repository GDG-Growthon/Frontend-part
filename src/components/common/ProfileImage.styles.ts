import styled from 'styled-components';

// 피그마 값은 사진 크기에 대한 비율로 맞췄어요 (70px 사진 → 연필 버튼 20px, 120px 사진 → 34px)
export const Wrapper = styled.div<{ $size: number }>`
  position: relative;
  flex-shrink: 0;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
`;

export const Photo = styled.img<{ $size: number }>`
  width: 100%;
  height: 100%;
  border: ${({ $size }) => Math.max($size * 0.0063, 0.4)}px solid ${({ theme }) => theme.colors.black};
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: 0 0 ${({ $size }) => $size * 0.05}px rgba(0, 0, 0, 0.25);
  object-fit: cover;
`;

export const EditButton = styled.button<{ $size: number }>`
  position: absolute;
  right: ${({ $size }) => -$size * 0.0857}px; /* 사진 동그라미 밖으로 살짝 튀어나와요 */
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => $size * 0.2857}px;
  height: ${({ $size }) => $size * 0.2857}px;
  border: ${({ $size }) => $size * 0.0119}px solid ${({ theme }) => theme.colors.info.line};
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.surface.light};
  filter: drop-shadow(0 0 ${({ $size }) => $size * 0.0476}px rgba(0, 0, 0, 0.2));
  color: ${({ theme }) => theme.colors.black};
`;
