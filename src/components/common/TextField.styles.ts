import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

export const Label = styled.label`
  ${({ theme }) => theme.typography.T7_600};
  padding-left: 9px;
  color: ${({ theme }) => theme.colors.gray.dark};
`;

export const Input = styled.input<{ $hasError: boolean }>`
  ${({ theme }) => theme.typography.T8_400};
  width: 100%;
  height: 41px;
  padding: 10px;
  border: 1px solid ${({ theme, $hasError }) => ($hasError ? theme.colors.error.line : theme.colors.info.line)};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.info.text};
  outline: none;

  &:focus {
    border-color: ${({ theme, $hasError }) => ($hasError ? theme.colors.error.text : theme.colors.blue.normal)};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.gray.lighter};
  }
`;

// TextArea 안내 문구와 같은 모양 (빨간 작은 글자)
export const ErrorMessage = styled.p`
  ${({ theme }) => theme.typography.T9_500};
  padding: 0 4px;
  color: ${({ theme }) => theme.colors.error.text};
`;
