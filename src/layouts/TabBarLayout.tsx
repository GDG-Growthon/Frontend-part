import { Outlet } from 'react-router';
import styled from 'styled-components';
import BottomNav from '../components/layout/BottomNav';

// 하단 탭바가 있는 화면 (홈, 학습기록, 마이페이지)
export default function TabBarLayout() {
  return (
    <>
      <Main>
        <Outlet />
      </Main>
      <BottomNav />
    </>
  );
}

const Main = styled.main`
  min-height: 100dvh;
  /* 탭바에 내용이 가려지지 않도록 아래 여백 확보 */
  padding-bottom: calc(${({ theme }) => theme.layout.bottomNavHeight} + env(safe-area-inset-bottom));
`;
