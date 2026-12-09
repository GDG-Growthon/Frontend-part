import type { ReactNode } from 'react';
import * as S from './PagePlaceholder.styles';

interface PagePlaceholderProps {
  title: string;
  path: string;
  children?: ReactNode;
}

// 화면 개발 전 임시로 보여주는 빈 페이지
export default function PagePlaceholder({ title, path, children }: PagePlaceholderProps) {
  return (
    <S.Wrapper>
      <S.Title>{title}</S.Title>
      <S.Path>{path}</S.Path>
      {children}
    </S.Wrapper>
  );
}
