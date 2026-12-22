import styled, { css } from 'styled-components';

// 화면에 고정해 두어서 본문이 짧든 길든(스크롤해도) 배경이 중간에 끊기지 않아요.
// 앱 화면 폭(theme.layout.maxWidth) 안에서만 보이도록 가운데 정렬
export const Background = styled.div<{ $gradient: boolean }>`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 50%;
  width: min(100%, ${({ theme }) => theme.layout.maxWidth});
  overflow: hidden;
  pointer-events: none;
  transform: translateX(-50%);

  /* 마이페이지: 피그마 배경 그라데이션 (맨 위 연한 파랑 → 흰색 → 연보라 → 흰색) */
  ${({ $gradient }) =>
    $gradient &&
    css`
      background-image: linear-gradient(188deg, #acc7ff -12%, #ffffff 17.5%, #f4f1f8 68%, #ffffff 103%);
    `}
`;

const Circle = styled.div<{ $alpha: number }>`
  position: absolute;
  border-radius: 50%;
`;

const violet = (alpha: number) => css`
  background-color: rgba(242, 235, 253, ${alpha}); /* violet.light */
`;

const blue = (alpha: number) => css`
  background-color: rgba(233, 239, 253, ${alpha}); /* blue.light */
`;

export const CircleTop = styled(Circle)`
  top: -40px;
  left: 65px;
  width: 418px;
  height: 366px;
  ${({ $alpha }) => violet($alpha)}
`;

export const CircleMiddle = styled(Circle)`
  top: 247px;
  left: -103px;
  width: 418px;
  height: 366px;
  ${({ $alpha }) => blue($alpha)}
`;

export const CircleBottom = styled(Circle)`
  bottom: 32px; /* 화면 아래쪽 기준 (피그마 844px 화면에서 아래 32px 위) */
  left: 0;
  width: 483px;
  height: 366px;
  ${({ $alpha }) => violet($alpha)}
`;
