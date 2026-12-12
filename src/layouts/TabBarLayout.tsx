import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import BottomNav from '../components/layout/BottomNav';
import * as S from './TabBarLayout.styles';

// 하단 탭바가 있는 화면 (홈, 학습기록, 마이페이지)
export default function TabBarLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // 탭을 바꾸면 본문을 맨 위부터 보여주기
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <S.Wrapper>
      <S.Main ref={mainRef} data-scroll-root>
        <Outlet />
      </S.Main>
      <BottomNav />
    </S.Wrapper>
  );
}
