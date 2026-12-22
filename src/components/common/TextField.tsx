import { useId, type InputHTMLAttributes } from 'react';
import * as S from './TextField.styles';
import type { TextFieldVariant } from './TextField.styles';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string; // 입력칸 위 제목 (예: 사용자명)
  errorMessage?: string | null; // 있으면 입력칸 아래 빨간 안내 문구 + 빨간 테두리
  variant?: TextFieldVariant; // default: 회원가입 닉네임, large: 마이페이지 내 정보 관리
}

// 한 줄 입력칸 (피그마 회원가입 닉네임 입력칸, 마이페이지 내 정보 관리 입력칸)
// 여러 줄 입력은 TextArea를 써요.
export default function TextField({ label, errorMessage, id, variant = 'default', ...rest }: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <S.Wrapper $variant={variant}>
      {label && (
        <S.Label htmlFor={inputId} $variant={variant}>
          {label}
        </S.Label>
      )}
      <S.Input id={inputId} $hasError={!!errorMessage} $variant={variant} aria-invalid={!!errorMessage} {...rest} />
      {errorMessage && <S.ErrorMessage role="alert">{errorMessage}</S.ErrorMessage>}
    </S.Wrapper>
  );
}
