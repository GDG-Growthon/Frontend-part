import styled, { css } from 'styled-components';

export type BubbleVariant = 'compact' | 'wide';

const variantStyles = {
  compact: css`
    ${({ theme }) => theme.typography.T9_500};
    max-width: 219px;
    padding: 9px 23px 10px;
    color: ${({ theme }) => theme.colors.info.text};
  `,
  // 피그마 STEP 2 말풍선: 캐릭터 옆 남은 폭(274px)을 다 쓰고 글씨가 진해요
  wide: css`
    ${({ theme }) => theme.typography.T9_600};
    flex: 1;
    padding: 8px 14px 10px;
    color: ${({ theme }) => theme.colors.gray.dark};
  `,
};

export const Wrapper = styled.div`
  display: flex;
  align-items: flex-start;
`;

export const Character = styled.img`
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  object-fit: contain;
`;

export const Bubble = styled.div<{ $variant: BubbleVariant }>`
  position: relative;
  margin-bottom: 12px; /* 꼬리 공간 */
  border: 1px solid ${({ theme }) => theme.colors.violet.lightActive};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.violet.light};
  white-space: pre-line;
  ${({ $variant }) => variantStyles[$variant]};
`;

export const Tail = styled.svg`
  position: absolute;
  left: 9px;
  top: calc(100% - 1px); /* 몸통 아래 테두리 선을 살짝 덮어서 이어 붙임 */

  path {
    fill: ${({ theme }) => theme.colors.violet.light};
    stroke: ${({ theme }) => theme.colors.violet.lightActive};
    stroke-width: 1;
    stroke-linejoin: round;
  }
`;
