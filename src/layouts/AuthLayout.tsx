import { Outlet } from 'react-router';
import * as S from './AuthLayout.styles';

// 첫 화면, 로그인, 회원가입 화면: 피그마 진입 화면의 반투명 원 3개 배경을 깔아줘요.
export default function AuthLayout() {
  return (
    <S.Wrapper>
      <S.Background aria-hidden>
        <S.CircleTop />
        <S.CircleMiddle />
        <S.CircleBottom />
      </S.Background>
      <S.Content>
        <Outlet />
      </S.Content>
    </S.Wrapper>
  );
}
