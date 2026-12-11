import type { ReactNode } from 'react';
import textiTip from '../../assets/images/character/texti-tip.png';
import * as S from './SpeechBubble.styles';
import type { BubbleVariant } from './SpeechBubble.styles';

interface SpeechBubbleProps {
  children: ReactNode; // 말풍선 안 내용
  character?: string; // 캐릭터 이미지 (기본: 팁 알려주는 텍티)
  variant?: BubbleVariant; // compact: 좁고 연한 글씨 (STEP 1) / wide: 남은 폭을 다 쓰고 진한 글씨 (STEP 2~3) / large: wide + 큰 글씨 (STEP 4)
  characterSide?: 'left' | 'right'; // 캐릭터 위치 (STEP 3 AI 질문은 오른쪽)
}

// AI 말풍선: 왼쪽 캐릭터 + 오른쪽 보라색 말풍선 (꼬리는 캐릭터 쪽 아래)
// characterSide="right"면 좌우가 바뀌어요.
export default function SpeechBubble({
  children,
  character = textiTip,
  variant = 'compact',
  characterSide = 'left',
}: SpeechBubbleProps) {
  const isRight = characterSide === 'right';
  return (
    <S.Wrapper $isRight={isRight}>
      <S.Character src={character} alt="" />
      <S.Bubble $variant={variant}>
        {children}
        <S.Tail $isRight={isRight} width="20" height="13" viewBox="0 0 20 13" aria-hidden>
          {/* 윗변에는 선을 그리지 않아서 말풍선 몸통과 자연스럽게 이어져요 */}
          <path d="M1 0V10.2C1 11.6 2.5 12.4 3.6 11.6L19 0" />
        </S.Tail>
      </S.Bubble>
    </S.Wrapper>
  );
}
