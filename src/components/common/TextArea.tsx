import type { TextareaHTMLAttributes } from 'react';
import styled from 'styled-components';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  height?: number;
}

// 여러 줄 입력창 (나의 생각 등). value, onChange, placeholder 등은 일반 textarea와 똑같이 사용
export default function TextArea({ height = 100, ...rest }: TextAreaProps) {
  return <StyledTextArea $height={height} {...rest} />;
}

const StyledTextArea = styled.textarea<{ $height: number }>`
  ${({ theme }) => theme.typography.T8_400};
  width: 100%;
  height: ${({ $height }) => $height}px;
  padding: 10px 16px;
  border: 2px solid ${({ theme }) => theme.colors.info.line};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.surface.normal};
  color: ${({ theme }) => theme.colors.gray.darkActive};
  resize: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.info.text};
  }
`;
