import styled from 'styled-components';

// 앱처럼: 화면 높이를 꽉 채운 틀 안에서 본문(Main)만 스크롤되고, 탭바는 항상 맨 아래 칸에 있어요.
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%; /* 화면(#root) 높이를 꽉 채워요 */
`;

export const Main = styled.main`
  flex: 1;
  min-height: 0; /* flex 안에서 스크롤이 생기려면 필요 */
  overflow-y: auto;
`;
