import styled from 'styled-components';

export const Streak = styled.div`
  ${({ theme }) => theme.typography.T8_600};
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.black};
`;

