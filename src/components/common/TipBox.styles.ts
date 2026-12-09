import styled from 'styled-components';

export const Box = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 70px;
  padding: 11px 14px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.warning.line};
`;

export const Texts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: ${({ theme }) => theme.colors.gray.dark};
`;

export const Title = styled.p`
  ${({ theme }) => theme.typography.T8_600};
`;

export const Description = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  white-space: pre-line;
`;
