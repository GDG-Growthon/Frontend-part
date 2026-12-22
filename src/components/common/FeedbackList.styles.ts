import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const CriteriaButton = styled.button`
  ${({ theme }) => theme.typography.T9_500};
  display: flex;
  align-items: center;
  gap: 4px;
  align-self: flex-start;
  color: ${({ theme }) => theme.colors.gray.lightActive};
`;

export const Cards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
