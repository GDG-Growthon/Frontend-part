import styled from 'styled-components';

// 본문 + 하단 탭바를 세로로 쌓아요.
// 탭바를 화면에 띄워 고정(fixed)하지 않고 문서 맨 끝에 두기 때문에,
// 본문이 짧아도 탭바 아래로 빈 공간(바깥 회색 배경)이 드러나지 않아요.
// 높이는 브라우저 주소창·툴바가 접혔을 때의 가장 큰 화면 높이(lvh)를 채워요.
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* lvh를 모르는 옛 브라우저용 */
  min-height: 100lvh;
`;

export const Main = styled.main`
  flex: 1;
`;
