import { useEffect, useState } from 'react';

// 화면이 조금이라도 아래로 스크롤됐는지 (고정 상단바 배경 표시 등에 사용)
// 앱 전체 스크롤(#root, 학습·회원가입 화면)과 본문 영역 스크롤(탭바 화면) 둘 다 감지해요.
export function useScrolled(threshold = 0) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (event: Event) => {
      const target = event.target;
      // 스크롤 영역(data-scroll-root 표시가 있는 #root, 탭바 화면 본문)만 봐요. 입력칸·바텀시트 안쪽 스크롤은 무시
      if (target instanceof Element && !target.hasAttribute('data-scroll-root')) return;
      const top = target instanceof Element ? target.scrollTop : window.scrollY;
      setScrolled(top > threshold);
    };
    // capture: 안쪽 영역의 스크롤은 위로 전달되지 않아서, 내려가는 단계에서 잡아요
    document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', handleScroll, { capture: true });
  }, [threshold]);

  return scrolled;
}
