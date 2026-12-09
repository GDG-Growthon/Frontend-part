import type { TextareaHTMLAttributes } from 'react';
import * as S from './TextArea.styles';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  height?: number;
}

// 여러 줄 입력창 (나의 생각 등). value, onChange, placeholder 등은 일반 textarea와 똑같이 사용
export default function TextArea({ height = 100, ...rest }: TextAreaProps) {
  return <S.StyledTextArea $height={height} {...rest} />;
}
