import styled from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  min-height: 100dvh;
  overflow: clip; /* 배경 원이 밖으로 삐져나가 스크롤이 생기지 않게. hidden이면 상단바 고정(sticky)이 안 돼서 clip 사용 */
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
`;

// STEP 내용 (진행률 바는 상단바와 함께 고정돼요)
export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 22px;
  padding: 10px 20px 0;
`;
