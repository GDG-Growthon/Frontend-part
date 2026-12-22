import styled, { css } from 'styled-components';

export type ButtonVariant = 'primary' | 'secondary' | 'text';
export type ButtonSize = 'large' | 'medium';

// large: 학습 STEP 하단 버튼 (52px), medium: 마이페이지 내 정보 관리 '변경하기' (40px)
const HEIGHT: Record<ButtonSize, string> = { large: '52px', medium: '40px' };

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

export const StyledButton = styled.button<{ $variant: ButtonVariant; $size: ButtonSize; $fullWidth: boolean }>`
  ${({ theme }) => theme.typography.T5_600};
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  height: ${({ $size }) => HEIGHT[$size]};
  padding: 0 20px;
  border-radius: 12px;
  transition: background-color 0.15s;

  &:disabled {
    cursor: not-allowed;
  }

  ${({ $variant }) => variantStyles[$variant]};
`;
