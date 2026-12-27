import styled, { css } from 'styled-components';
import type { TextiBubbleCharacter } from './TextiBubble';

// 피그마 학습완료(366:10250)·기록 상세 AI 피드백의 텍티 + 말풍선
// 말풍선은 오른쪽 위, 텍티는 왼쪽 아래로 살짝 겹쳐요. 문장이 길어서 말풍선이 커지면 텍티도 그만큼 내려가서 글자를 가리지 않아요.
// 확성기 텍티는 피그마 주간 테스트 학습완료(429:13589) 아래 말풍선 크기·위치

type CharacterProps = { $character: TextiBubbleCharacter };

export const Wrapper = styled.div<CharacterProps>`
  padding-bottom: ${({ $character }) => ($character === 'megaphone' ? '0' : '4px')};
`;

export const Bubble = styled.div<CharacterProps>`
  ${({ theme }) => theme.typography.T9_500};
  position: relative;
  margin: ${({ $character }) => ($character === 'megaphone' ? '0 0 0 110px' : '0 5px 0 89px')}; /* 화면 폭에 맞춰 늘어나요 */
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
  position: relative; /* 말풍선보다 위에 보이게 */
  display: block;
  object-fit: contain;
  ${({ $character }) =>
    $character === 'megaphone'
      ? css`
          margin-top: -43px; /* 말풍선 아래쪽과 겹치는 만큼 */
          width: 144px;
          height: 186px;
        `
      : css`
          margin-top: -26px;
          width: 125px;
          height: 175px;
        `}
`;
