import styled from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  min-height: 100dvh;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.white};
`;

// 피그마 학습 화면 배경의 반투명 원 3개 (위치·크기·색·투명도는 피그마 기준, 겹치는 부분이 살짝 진해져요)
export const Background = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;

const Circle = styled.div`
  position: absolute;
  border-radius: 50%;
`;

export const CircleTop = styled(Circle)`
  top: -40px;
  left: 65px;
  width: 418px;
  height: 366px;
  background-color: rgba(242, 235, 253, 0.25); /* violet.light 25% */
`;

export const CircleMiddle = styled(Circle)`
  top: 247px;
  left: -103px;
  width: 418px;
  height: 366px;
  background-color: rgba(233, 239, 253, 0.25); /* blue.light 25% */
`;

export const CircleBottom = styled(Circle)`
  top: 446px;
  left: 0;
  width: 483px;
  height: 366px;
  background-color: rgba(242, 235, 253, 0.25); /* violet.light 25% */
`;

export const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
`;

// 진행률 바 + STEP 내용
export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 22px;
  padding: 16px 20px 0;
`;
