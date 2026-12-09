import type { ButtonHTMLAttributes } from 'react';
import styled, { css } from 'styled-components';

type ButtonVariant = 'primary' | 'secondary' | 'text';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

/**
 * 공통 버튼
 * - primary: 파란 배경 (다음 단계). disabled면 회색
 * - secondary: 연한 배경 + 파란 테두리 (이전 단계)
 * - text: 배경 없는 글자 버튼 (건너뛰기)
 */
export default function Button({
  variant = 'primary',
  fullWidth = true,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledButton type={type} $variant={variant} $fullWidth={fullWidth} {...rest}>
      {children}
    </StyledButton>
  );
}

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

const StyledButton = styled.button<{ $variant: ButtonVariant; $fullWidth: boolean }>`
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
