import type { TextareaHTMLAttributes } from 'react';
import * as S from './TextArea.styles';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  height?: number;
  autoHeight?: boolean; // true면 height는 최소 높이가 되고, 글이 길어지면 칸이 아래로 늘어나요
  showCount?: boolean; // 아래 오른쪽에 "글자 수/최대" 표시 (maxLength와 함께 사용)
  errorMessage?: string | null; // 아래 왼쪽에 빨간 안내 문구
}

// 여러 줄 입력창 (나의 생각 등). value, onChange, placeholder, maxLength 등은 일반 textarea와 똑같이 사용
// maxLength를 주면 그 이상은 입력·붙여넣기가 안 돼요.
export default function TextArea({ height = 100, autoHeight = false, showCount = false, errorMessage, ...rest }: TextAreaProps) {
  const hasHelper = showCount || !!errorMessage;
  const length = String(rest.value ?? '').length;

  return (
    <S.Wrapper>
      <S.StyledTextArea $height={height} $autoHeight={autoHeight} $hasError={!!errorMessage} aria-invalid={!!errorMessage} {...rest} />
      {hasHelper && (
        <S.Helper>
          <S.ErrorMessage role="alert">{errorMessage}</S.ErrorMessage>
          {showCount && (
            <S.Count>
              {length}
              {rest.maxLength !== undefined && `/${rest.maxLength}`}
            </S.Count>
          )}
        </S.Helper>
      )}
    </S.Wrapper>
  );
}
