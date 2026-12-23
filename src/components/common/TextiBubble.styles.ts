import styled, { css } from 'styled-components';
import type { TextiBubbleCharacter } from './TextiBubble';

// 피그마 학습완료(366:10250)·기록 상세 AI 피드백의 텍티 + 말풍선
// 말풍선은 오른쪽 위, 텍티는 왼쪽 아래로 겹쳐요.
// 확성기 텍티는 피그마 주간 테스트 학습완료(429:13589) 아래 말풍선 크기·위치

type CharacterProps = { $character: TextiBubbleCharacter };

export const Wrapper = styled.div<CharacterProps>`
  position: relative;
  height: ${({ $character }) => ($character === 'megaphone' ? '203px' : '215px')};
`;

export const Bubble = styled.div<CharacterProps>`
  ${({ theme }) => theme.typography.T9_500};
  position: absolute;
  top: 0;
  left: ${({ $character }) => ($character === 'megaphone' ? '110px' : '89px')};
  right: ${({ $character }) => ($character === 'megaphone' ? '0' : '5px')}; /* 화면 폭에 맞춰 늘어나요 */
  min-height: 60px;
  padding: 11px 9px 12px;
  border: 1px solid ${({ theme }) => theme.colors.blue.lightActive};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.blue.light};
  color: ${({ theme }) => theme.colors.gray.dark};
`;

export const Strong = styled.strong`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.blue.dark};
`;

export const Success = styled.strong`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.success.text};
`;

export const Tail = styled.svg`
  position: absolute;
  top: calc(100% - 1px);
  left: 9px;

  path {
    fill: ${({ theme }) => theme.colors.blue.light};
    stroke: ${({ theme }) => theme.colors.blue.lightActive};
    stroke-width: 1;
    stroke-linejoin: round;
  }
`;

export const Character = styled.img<CharacterProps>`
  position: absolute;
  left: 0;
  object-fit: contain;
  ${({ $character }) =>
    $character === 'megaphone'
      ? css`
          top: 17px;
          width: 144px;
          height: 186px;
        `
      : css`
          top: 36px;
          width: 125px;
          height: 175px;
        `}
`;
