import styled from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100%; /* 화면(#root) 높이를 꽉 채워요 */
  overflow: clip; /* 배경 원이 밖으로 삐져나가 스크롤이 생기지 않게. hidden이면 상단바 고정(sticky)이 안 돼서 clip 사용 */
  background-color: ${({ theme }) => theme.colors.white};
`;

// 피그마 진입 화면 배경 원 (위치·크기·색·투명도는 피그마 Ellipse 6, 7, 8 기준)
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
  top: -71px;
  left: 72px;
  width: 468px;
  height: 493px;
  background-color: rgba(233, 239, 253, 0.35); /* blue.light 35% */
`;

export const CircleMiddle = styled(Circle)`
  top: 215px;
  left: -216px;
  width: 522px;
  height: 493px;
  background-color: rgba(235, 225, 252, 0.27); /* violet.lightHover 27% */
`;

// 살짝 기울어진 타원
export const CircleBottom = styled(Circle)`
  top: 503px;
  left: 95px;
  width: 422px;
  height: 411px;
  background-color: rgba(247, 249, 254, 0.66);
  transform: rotate(11.81deg);
`;

export const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
`;
