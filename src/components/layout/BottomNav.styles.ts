import { NavLink } from 'react-router';
import styled, { css } from 'styled-components';

export const Nav = styled.nav<{ $fixed: boolean }>`
  ${({ $fixed }) =>
    $fixed &&
    css`
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10;
    `}
  display: flex;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  height: calc(${({ theme }) => theme.layout.bottomNavHeight} + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Tab = styled(NavLink)`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: ${({ theme }) => theme.colors.black};
`;

export const Label = styled.span`
  ${({ theme }) => theme.typography.T9_500};
`;
