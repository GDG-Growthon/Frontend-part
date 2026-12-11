import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 13px;
`;

export const Badge = styled.span`
  ${({ theme }) => theme.typography.T7_700};
  padding: 1px 10px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.blue.lightHover};
  color: ${({ theme }) => theme.colors.blue.dark};
`;

export const Title = styled.h2`
  ${({ theme }) => theme.typography.T3_Head2};
  color: ${({ theme }) => theme.colors.black};
`;

export const Texts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const Description = styled.p`
  ${({ theme }) => theme.typography.T8_500};
  color: ${({ theme }) => theme.colors.info.text};
`;
