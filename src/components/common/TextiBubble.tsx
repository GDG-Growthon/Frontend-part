import type { ReactNode } from 'react';
import textiHappy from '../../assets/images/character/texti-happy.png';
import * as S from './TextiBubble.styles';

interface TextiBubbleProps {
  children: ReactNode; // 말풍선 안 글자
}

// 웃는 텍티 + 오른쪽 위 말풍선 (말풍선 꼬리가 텍티 쪽을 가리켜요)
// 학습 완료 화면, 학습·테스트 기록 상세의 AI 피드백 위·아래 말풍선에서 같이 써요.
export default function TextiBubble({ children }: TextiBubbleProps) {
  return (
    <S.Wrapper>
      <S.Bubble>
        {children}
        <S.Tail width="20" height="13" viewBox="0 0 20 13" aria-hidden>
          <path d="M1 0V10.2C1 11.6 2.5 12.4 3.6 11.6L19 0" />
        </S.Tail>
      </S.Bubble>
      <S.Character src={textiHappy} alt="" />
    </S.Wrapper>
  );
}

// 말풍선 문구 한 줄 = 조각 여러 개. strong 조각은 파란 굵은 글씨 (예: STEP 3, 5)
export type BubbleLine = { text: string; strong?: boolean }[];

// 문구 줄들을 말풍선 안에 그려요: <TextiBubble><TextiBubbleLines lines={...} /></TextiBubble>
export function TextiBubbleLines({ lines }: { lines: BubbleLine[] }) {
  return lines.map((line, i) => (
    <p key={i}>{line.map((part, j) => (part.strong ? <S.Strong key={j}>{part.text}</S.Strong> : part.text))}</p>
  ));
}
