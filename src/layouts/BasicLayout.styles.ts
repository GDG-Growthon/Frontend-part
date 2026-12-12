import styled from 'styled-components';

// 화면(#root) 높이를 꽉 채우고, 안의 레이아웃도 flex: 1로 이어서 채울 수 있게 해요.
export const Main = styled.main`
  display: flex;
  flex: 1;
  flex-direction: column;
`;
