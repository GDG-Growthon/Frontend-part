import { useEffect } from 'react';

// active인 동안 뒤 화면 스크롤 막기 (모달, 바텀시트 등)
// 앱 스크롤은 #root와 탭바 화면 본문(data-scroll-root 표시)에서 일어나서 그 영역들을 막아요.
export function useLockScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-root]'));
    const prev = targets.map((el) => el.style.overflow);
    targets.forEach((el) => {
      el.style.overflow = 'hidden';
    });
    return () => {
      targets.forEach((el, i) => {
        el.style.overflow = prev[i];
      });
    };
  }, [active]);
}
