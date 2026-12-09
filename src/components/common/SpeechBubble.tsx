import type { ReactNode } from 'react';
import styled from 'styled-components';
import textiTip from '../../assets/images/character/texti-tip.png';

interface SpeechBubbleProps {
  children: ReactNode; // 말풍선 안 내용
  character?: string; // 캐릭터 이미지 (기본: 팁 알려주는 텍티)
}

// AI 말풍선: 왼쪽 캐릭터 + 오른쪽 보라색 말풍선 (꼬리는 왼쪽 아래)
export default function SpeechBubble({ children, character = textiTip }: SpeechBubbleProps) {
  return (
    <Wrapper>
      <Character src={character} alt="" />
      <Bubble>
        {children}
        <Tail width="20" height="13" viewBox="0 0 20 13" aria-hidden>
          {/* 윗변에는 선을 그리지 않아서 말풍선 몸통과 자연스럽게 이어져요 */}
          <path d="M1 0V10.2C1 11.6 2.5 12.4 3.6 11.6L19 0" />
        </Tail>
      </Bubble>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  align-items: flex-start;
`;

const Character = styled.img`
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  object-fit: contain;
`;

const Bubble = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  position: relative;
  max-width: 219px;
  margin-bottom: 12px; /* 꼬리 공간 */
  padding: 9px 23px 10px;
  border: 1px solid ${({ theme }) => theme.colors.violet.lightActive};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.violet.light};
  color: ${({ theme }) => theme.colors.info.text};
`;

const Tail = styled.svg`
  position: absolute;
  left: 9px;
  top: calc(100% - 1px); /* 몸통 아래 테두리 선을 살짝 덮어서 이어 붙임 */

  path {
    fill: ${({ theme }) => theme.colors.violet.light};
    stroke: ${({ theme }) => theme.colors.violet.lightActive};
    stroke-width: 1;
    stroke-linejoin: round;
  }
`;
