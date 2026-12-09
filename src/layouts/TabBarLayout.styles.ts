import styled from 'styled-components';

export const Main = styled.main`
  min-height: 100dvh;
  /* 탭바에 내용이 가려지지 않도록 아래 여백 확보 */
  padding-bottom: calc(${({ theme }) => theme.layout.bottomNavHeight} + env(safe-area-inset-bottom));
`;
