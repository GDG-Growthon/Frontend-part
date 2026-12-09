import styled from 'styled-components';

export const StyledTextArea = styled.textarea<{ $height: number }>`
  ${({ theme }) => theme.typography.T8_400};
  width: 100%;
  height: ${({ $height }) => $height}px;
  padding: 10px 16px;
  border: 2px solid ${({ theme }) => theme.colors.info.line};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.surface.normal};
  color: ${({ theme }) => theme.colors.gray.darkActive};
  resize: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.info.text};
  }
`;
