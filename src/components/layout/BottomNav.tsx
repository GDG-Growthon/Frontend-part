import { NavLink } from 'react-router';
import styled from 'styled-components';

const TABS = [
  { to: '/home', label: '홈' },
  { to: '/history', label: '학습기록' },
  { to: '/mypage', label: '마이' },
];

// 하단 탭바 (디자인은 공통 컴포넌트 단계에서 피그마 기준으로 교체 예정)
export default function BottomNav() {
  return (
    <Nav>
      {TABS.map((tab) => (
        <Tab key={tab.to} to={tab.to}>
          {tab.label}
        </Tab>
      ))}
    </Nav>
  );
}

const Nav = styled.nav`
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  height: calc(${({ theme }) => theme.layout.bottomNavHeight} + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  background-color: ${({ theme }) => theme.colors.white};
  border-top: 1px solid ${({ theme }) => theme.colors.info.line};
`;

const Tab = styled(NavLink)`
  ${({ theme }) => theme.typography.T8_500};
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.gray.lighter};

  /* 현재 보고 있는 탭은 메인 색으로 */
  &.active {
    color: ${({ theme }) => theme.colors.blue.normal};
  }
`;
