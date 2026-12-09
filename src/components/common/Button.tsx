import type { ButtonHTMLAttributes } from 'react';
import * as S from './Button.styles';
import type { ButtonVariant } from './Button.styles';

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
    <S.StyledButton type={type} $variant={variant} $fullWidth={fullWidth} {...rest}>
      {children}
    </S.StyledButton>
  );
}
