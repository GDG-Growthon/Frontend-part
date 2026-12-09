import styled from 'styled-components';

export const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 40px 20px;
`;

export const Title = styled.h1`
  ${({ theme }) => theme.typography.T3_Head2};
`;

export const Path = styled.p`
  ${({ theme }) => theme.typography.T8_400};
  color: ${({ theme }) => theme.colors.gray.normal};
`;
