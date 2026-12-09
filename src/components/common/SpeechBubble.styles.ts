import styled from 'styled-components';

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

export const Bubble = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  position: relative;
  max-width: 219px;
  margin-bottom: 12px; /* 꼬리 공간 */
  padding: 9px 23px 10px;
  border: 1px solid ${({ theme }) => theme.colors.violet.lightActive};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.violet.light};
  color: ${({ theme }) => theme.colors.info.text};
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
