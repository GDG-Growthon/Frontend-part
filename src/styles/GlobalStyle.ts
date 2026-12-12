import { createGlobalStyle } from 'styled-components';
import { colors, textStyleVars } from './theme';

// 색상을 CSS 변수로도 등록 → CSS Module에서 var(--blue-normal) 처럼 사용 가능
// 글자 스타일도 CSS 변수로 등록 → CSS Module에서 font: var(--t6-500); 처럼 사용 가능
const toCssVars = () => {
  const lines: string[] = [];
  Object.entries(colors).forEach(([group, value]) => {
    if (typeof value === 'string') {
      lines.push(`--${group}: ${value};`);
      return;
    }
    Object.entries(value).forEach(([key, hex]) => {
      const name = key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
      lines.push(`--${group}-${name}: ${hex};`);
    });
  });
  return lines.join('\n');
};

const GlobalStyle = createGlobalStyle`
  :root {
    ${toCssVars()}
    ${textStyleVars.join('\n')}
    --max-width: ${({ theme }) => theme.layout.maxWidth};
    --bottom-nav-height: ${({ theme }) => theme.layout.bottomNavHeight};
    --header-top-space: ${({ theme }) => theme.layout.headerTopSpace};
    --footer-bottom-space: ${({ theme }) => theme.layout.footerBottomSpace};
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* 앱처럼: 문서 전체는 스크롤되지 않고 #root 안에서만 스크롤돼요.
     아이폰 Safari가 새로고침·툴바 접힘 때 화면 높이를 다르게 계산해도
     화면이 밀리거나 아래로 바깥 배경이 드러나지 않아요. */
  html, body {
    height: 100%;
    overflow: hidden;
  }

  body {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont,
      system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
    color: ${({ theme }) => theme.colors.gray.dark};
    background-color: #F5F6F8;
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
    word-break: keep-all;
  }

  /* 모바일 화면 폭으로 가운데 정렬 (PC에서 봐도 앱처럼 보이게) */
  #root {
    max-width: var(--max-width);
    margin: 0 auto;
    background-color: ${({ theme }) => theme.colors.white};
    height: 100%;
    overflow-y: auto;
    /* 안의 레이아웃이 flex: 1로 화면 높이를 꽉 채울 수 있게 */
    display: flex;
    flex-direction: column;
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
  }

  input, textarea {
    font: inherit;
    color: inherit;
    border: none;
    outline: none;
    background: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul, ol {
    list-style: none;
  }

  img {
    display: block;
    max-width: 100%;
  }
`;

export default GlobalStyle;
