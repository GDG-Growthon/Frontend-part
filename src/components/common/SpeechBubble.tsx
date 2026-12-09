import type { ReactNode } from 'react';
import textiTip from '../../assets/images/character/texti-tip.png';
import * as S from './SpeechBubble.styles';

interface SpeechBubbleProps {
  children: ReactNode; // 말풍선 안 내용
  character?: string; // 캐릭터 이미지 (기본: 팁 알려주는 텍티)
}

// AI 말풍선: 왼쪽 캐릭터 + 오른쪽 보라색 말풍선 (꼬리는 왼쪽 아래)
export default function SpeechBubble({ children, character = textiTip }: SpeechBubbleProps) {
  return (
    <S.Wrapper>
      <S.Character src={character} alt="" />
      <S.Bubble>
        {children}
        <S.Tail width="20" height="13" viewBox="0 0 20 13" aria-hidden>
          {/* 윗변에는 선을 그리지 않아서 말풍선 몸통과 자연스럽게 이어져요 */}
          <path d="M1 0V10.2C1 11.6 2.5 12.4 3.6 11.6L19 0" />
        </S.Tail>
      </S.Bubble>
    </S.Wrapper>
  );
}
