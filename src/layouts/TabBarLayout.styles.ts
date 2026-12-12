import styled from 'styled-components';

// 앱처럼: 화면 높이를 꽉 채운 틀 안에서 본문(Main)만 스크롤되고, 탭바는 항상 맨 아래 칸에 있어요.
// 문서 전체는 스크롤되지 않아서, 아이폰 Safari가 새로고침·툴바 접힘 때 높이를 다르게 계산해도
// 탭바가 떠 보이거나 아래로 바깥 배경이 드러나지 않아요.
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh; /* dvh를 모르는 옛 브라우저용 */
  height: 100dvh;
`;

export const Main = styled.main`
  flex: 1;
  min-height: 0; /* flex 안에서 스크롤이 생기려면 필요 */
  overflow-y: auto;
`;
