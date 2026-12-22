import type { ButtonHTMLAttributes } from 'react';
import * as S from './Button.styles';
import type { ButtonSize, ButtonVariant } from './Button.styles';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize; // 기본 large(52px), medium(40px)
  fullWidth?: boolean;
}

/**
 * 공통 버튼
 * - primary: 파란 배경 (다음 단계). disabled면 회색
 * - secondary: 연한 배경 + 파란 테두리 (이전 단계)
 * - text: 배경 없는 글자 버튼 (건너뛰기)
 * size: large(52px, 기본) / medium(40px)
 */
export default function Button({
  variant = 'primary',
  size = 'large',
  fullWidth = true,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <S.StyledButton type={type} $variant={variant} $size={size} $fullWidth={fullWidth} {...rest}>
      {children}
    </S.StyledButton>
  );
}
