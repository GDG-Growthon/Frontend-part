import { Outlet } from 'react-router';
import * as S from './BasicLayout.styles';

// 하단 탭바가 없는 화면 (로그인, 회원가입, 학습, 테스트 등)
export default function BasicLayout() {
  return (
    <S.Main>
      <Outlet />
    </S.Main>
  );
}
