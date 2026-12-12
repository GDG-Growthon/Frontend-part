import { NavLink } from 'react-router';
import styled, { css } from 'styled-components';

export const Nav = styled.nav<{ $fixed: boolean }>`
  ${({ $fixed }) =>
    $fixed &&
    css`
      /* 본문이 길면 스크롤해도 화면 아래에 붙어 있고, 짧으면 문서 맨 끝(화면 아래)에 있어요 */
      position: sticky;
      bottom: 0;
      z-index: 10;
    `}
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
