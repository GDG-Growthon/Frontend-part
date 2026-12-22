import styled, { css } from 'styled-components';
import Icon from './Icon';
import type { FeedbackStatus } from '../../types/learning';

// STEP별 피드백 카드 (피그마 ai 말풍선 410:2679)

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 8px 12px;
  border: 1px solid ${({ theme }) => theme.colors.blue.light};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Title = styled.p`
  ${({ theme }) => theme.typography.T7_700};
  padding: 0 9px;
  color: ${({ theme }) => theme.colors.gray.normal};
`;

export const Row = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

// 잘한 점 = 초록, 개선할 점 = 주황
export const Badge = styled.span<{ $status: FeedbackStatus }>`
  ${({ theme }) => theme.typography.T9_600};
  flex-shrink: 0;
  min-width: 56px;
  padding: 2px 6px;
  border-radius: 100px;
  text-align: center;
  ${({ theme, $status }) => {
    const tone = $status === 'GOOD' ? theme.colors.success : theme.colors.warning;
    return css`
      background-color: ${tone.background};
      color: ${tone.text};
    `;
  }}
`;

export const CommentArea = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
`;

export const Comment = styled.p<{ $oneLine?: boolean }>`
  ${({ theme }) => theme.typography.T9_600};
  color: ${({ theme }) => theme.colors.gray.normal};

  /* 접혀 있을 때: 첫 줄만 보이고 나머지는 … */
  ${({ $oneLine }) =>
    $oneLine &&
    css`
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    `}
`;

// 줄 수를 재기 위한 보이지 않는 복사본
export const Measure = styled(Comment)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  visibility: hidden;
  pointer-events: none;
`;

export const Toggle = styled.button`
  display: flex;
  align-self: center;
  color: ${({ theme }) => theme.colors.gray.lighter};
`;

export const ToggleIcon = styled(Icon)<{ $flipped: boolean }>`
  transform: ${({ $flipped }) => ($flipped ? 'rotate(180deg)' : 'none')};
`;
