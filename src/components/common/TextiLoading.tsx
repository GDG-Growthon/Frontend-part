import type { ReactNode } from 'react';
import * as S from './TextiLoading.styles';

interface TextiLoadingProps {
  character: string; // 텍티 이미지
  title: string; // 뒤에 깜빡이는 점 3개가 붙어요
  children?: ReactNode; // 제목 아래 추가 안내 문구
}

// 텍티가 통통 튀는 로딩 화면 (AI 피드백 기다리기, 구글 로그인 처리 중)
export default function TextiLoading({ character, title, children }: TextiLoadingProps) {
  return (
    <S.Wrapper role="status" aria-live="polite">
      <S.CharacterArea>
        <S.Character src={character} alt="" />
        <S.Shadow />
      </S.CharacterArea>
      <S.Title>
        {title}
        <S.Dots aria-hidden>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </S.Dots>
      </S.Title>
      {children}
    </S.Wrapper>
  );
}
