import type { ReactNode } from 'react';
import textiHappy from '../../assets/images/character/texti-happy.png';
import textiMegaphone from '../../assets/images/character/texti-megaphone.png';
import * as S from './TextiBubble.styles';

const CHARACTERS = { happy: textiHappy, megaphone: textiMegaphone };
export type TextiBubbleCharacter = keyof typeof CHARACTERS;

interface TextiBubbleProps {
  character?: TextiBubbleCharacter; // happy: 웃는 텍티(기본) / megaphone: 확성기 든 텍티 (주간 테스트 완료 아래 말풍선)
  children: ReactNode; // 말풍선 안 글자
}

// 텍티 + 오른쪽 위 말풍선 (말풍선 꼬리가 텍티 쪽을 가리켜요)
// 학습·테스트 완료 화면, 학습·테스트 기록 상세의 AI 피드백 말풍선에서 같이 써요.
export default function TextiBubble({ character = 'happy', children }: TextiBubbleProps) {
  return (
    <S.Wrapper $character={character}>
      <S.Bubble $character={character}>
        {children}
        <S.Tail width="20" height="13" viewBox="0 0 20 13" aria-hidden>
          <path d="M1 0V10.2C1 11.6 2.5 12.4 3.6 11.6L19 0" />
        </S.Tail>
      </S.Bubble>
      <S.Character $character={character} src={CHARACTERS[character]} alt="" />
    </S.Wrapper>
  );
}

// 말풍선 문구 한 줄 = 조각 여러 개
// strong: 파란 굵은 글씨 (예: STEP 3, 5) / success: 초록 굵은 글씨 (예: '잘한 점', 100%)
export type BubbleLine = { text: string; strong?: boolean; success?: boolean }[];

// 문구 줄들을 말풍선 안에 그려요: <TextiBubble><TextiBubbleLines lines={...} /></TextiBubble>
export function TextiBubbleLines({ lines }: { lines: BubbleLine[] }) {
  return lines.map((line, i) => (
    <p key={i}>
      {line.map((part, j) => {
        if (part.success) return <S.Success key={j}>{part.text}</S.Success>;
        if (part.strong) return <S.Strong key={j}>{part.text}</S.Strong>;
        return part.text;
      })}
    </p>
  ));
}
