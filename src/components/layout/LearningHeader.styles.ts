import styled from 'styled-components';

export const Streak = styled.div`
  ${({ theme }) => theme.typography.T8_600};
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.black};
`;

// 진행률 바: 상단바와 16px, 아래 내용과는 12px (+ Body 위 10px = 기존 간격 22px)
export const ProgressArea = styled.div`
  padding: 16px 0 12px;
`;
