import styled from 'styled-components';

// 피그마 회원가입 단계 게이지 (330px, 두께 4, 둥근 끝)
export const Gauge = styled.div`
  width: 330px;
  height: 4px;
  margin: 35px auto 0;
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
