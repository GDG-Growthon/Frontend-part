import { Outlet } from 'react-router';
import BottomNav from '../components/layout/BottomNav';
import * as S from './TabBarLayout.styles';

// 하단 탭바가 있는 화면 (홈, 학습기록, 마이페이지)
export default function TabBarLayout() {
  return (
    <S.Wrapper>
      <S.Main>
        <Outlet />
      </S.Main>
      <BottomNav />
    </S.Wrapper>
  );
}
