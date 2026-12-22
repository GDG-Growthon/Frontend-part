import styled from 'styled-components';

// 피그마 학습완료(366:10250)·기록 상세 AI 피드백의 텍티 + 말풍선
// 말풍선은 오른쪽 위, 텍티는 왼쪽 아래로 겹쳐요.

export const Wrapper = styled.div`
  position: relative;
  height: 215px;
`;

export const Bubble = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  position: absolute;
  top: 0;
  left: 89px;
  right: 5px; /* 피그마 256px(390 화면 기준) → 화면 폭에 맞춰 늘어나요 */
  min-height: 60px;
  padding: 11px 9px 12px;
  border: 1px solid ${({ theme }) => theme.colors.blue.lightActive};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.blue.light};
  color: ${({ theme }) => theme.colors.gray.dark};
`;

export const Strong = styled.strong`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.blue.dark};
`;

export const Tail = styled.svg`
  position: absolute;
  top: calc(100% - 1px);
  left: 9px;

  path {
    fill: ${({ theme }) => theme.colors.blue.light};
    stroke: ${({ theme }) => theme.colors.blue.lightActive};
    stroke-width: 1;
    stroke-linejoin: round;
  }
`;

export const Character = styled.img`
  position: absolute;
  top: 36px;
  left: 0;
  width: 125px;
  height: 175px;
  object-fit: contain;
`;
