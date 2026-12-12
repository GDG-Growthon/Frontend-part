import { useEffect, useState } from 'react';

// 페이지가 조금이라도 아래로 스크롤됐는지 (고정 상단바 배경 표시 등에 사용)
export function useScrolled(threshold = 0) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > threshold);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
}
