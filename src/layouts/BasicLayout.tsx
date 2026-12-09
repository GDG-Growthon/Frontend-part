import { Outlet } from 'react-router';
import styled from 'styled-components';

// 하단 탭바가 없는 화면 (로그인, 회원가입, 학습, 테스트 등)
export default function BasicLayout() {
  return (
    <Main>
      <Outlet />
    </Main>
  );
}

const Main = styled.main`
  min-height: 100dvh;
`;
