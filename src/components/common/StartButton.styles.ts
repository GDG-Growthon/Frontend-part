import styled from 'styled-components';

export const Button = styled.button`
  ${({ theme }) => theme.typography.T7_700};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.blue.normal};
  letter-spacing: 0.6px;
  color: ${({ theme }) => theme.colors.white};
  transition: background-color 0.15s;

  &:active {
    background-color: ${({ theme }) => theme.colors.blue.normalActive};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.gray.lighter};
    cursor: not-allowed;
  }
`;
