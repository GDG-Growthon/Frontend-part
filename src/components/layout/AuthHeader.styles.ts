import styled from 'styled-components';

// 피그마 회원가입 단계 게이지 (330px, 두께 4, 둥근 끝)
export const Gauge = styled.div`
  height: 4px;
  margin: 35px 10px 0; /* 피그마 330px(390 화면 기준) → 화면 폭에 맞춰 늘어나요 */
  border-radius: 2px;
  background-color: ${({ theme }) => theme.colors.info.line};
  overflow: hidden;
`;

export const GaugeFill = styled.div`
  height: 100%;
  border-radius: 2px;
  background-color: ${({ theme }) => theme.colors.blue.normal};
  transition: width 0.3s;
`;
