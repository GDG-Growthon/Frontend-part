import { NavLink } from 'react-router';
import styled from 'styled-components';

// 탭바 레이아웃(TabBarLayout) 맨 아래 칸에 놓여요. 본문만 스크롤되고 탭바는 움직이지 않아요.
export const Nav = styled.nav`
  position: relative;
  z-index: 10; /* 화면에 고정된 배경 원보다 위에 그려서 탭바가 항상 흰색으로 보이게 */
  flex-shrink: 0;
  display: flex;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  height: calc(${({ theme }) => theme.layout.bottomNavHeight} + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 0.5px solid ${({ theme }) => theme.colors.info.line};
  background-color: ${({ theme }) => theme.colors.white};
`;

// 피그마 하단탭바(104:1149): 선택된 탭은 글자가 파랗고 굵어지며, 아래에 검은 막대가 생겨요.
export const Tab = styled(NavLink)`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  ${({ theme }) => theme.typography.T9_500};
  color: ${({ theme }) => theme.colors.black};

  &.active {
    ${({ theme }) => theme.typography.T9_600};
    color: ${({ theme }) => theme.colors.blue.normal};
  }

  &.active::after {
    content: '';
    position: absolute;
    bottom: 0.5px;
    left: 50%;
    width: 76px;
    height: 3px;
    border-radius: 3px;
    background-color: ${({ theme }) => theme.colors.gray.darkActive};
    transform: translateX(-50%);
  }
`;

export const Label = styled.span`
  font: inherit;
`;
