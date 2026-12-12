// 화면을 맨 위로 올려요. 앱 전체 스크롤은 #root 안에서 일어나요 (GlobalStyle 참고).
export function scrollAppToTop() {
  document.getElementById('root')?.scrollTo(0, 0);
}
