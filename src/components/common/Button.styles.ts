import styled, { css } from 'styled-components';

export type ButtonVariant = 'primary' | 'secondary' | 'text';

const variantStyles = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.blue.normal};
    color: ${({ theme }) => theme.colors.white};

    &:active {
      background-color: ${({ theme }) => theme.colors.blue.normalActive};
    }

    &:disabled {
      background-color: ${({ theme }) => theme.colors.gray.lighter};
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.surface.active};
    border: 1px solid ${({ theme }) => theme.colors.blue.normal};
    color: ${({ theme }) => theme.colors.blue.normal};

    &:disabled {
      border-color: ${({ theme }) => theme.colors.gray.lighter};
      color: ${({ theme }) => theme.colors.gray.lighter};
    }
  `,
  text: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.blue.normal};

    &:disabled {
      color: ${({ theme }) => theme.colors.gray.lighter};
    }
  `,
};

export const StyledButton = styled.button<{ $variant: ButtonVariant; $fullWidth: boolean }>`
  ${({ theme }) => theme.typography.T5_600};
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  height: 52px;
  padding: 12px 20px;
  border-radius: 12px;
  transition: background-color 0.15s;

  &:disabled {
    cursor: not-allowed;
  }

  ${({ $variant }) => variantStyles[$variant]};
`;
