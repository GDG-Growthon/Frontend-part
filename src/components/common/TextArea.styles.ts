import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

// header가 있을 때 바깥 테두리 상자
export const Box = styled.div<{ $hasError: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border: 2px solid ${({ theme, $hasError }) => ($hasError ? theme.colors.error.line : theme.colors.info.line)};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.surface.normal};
`;

export const StyledTextArea = styled.textarea<{ $height: number; $autoHeight: boolean; $hasError: boolean; $boxed?: boolean }>`
  ${({ theme }) => theme.typography.T8_400};
  width: 100%;
  height: ${({ $height }) => $height}px;
  ${({ $autoHeight, $height }) =>
    $autoHeight &&
    `
    height: auto;
    min-height: ${$height}px;
    field-sizing: content; /* 내용 길이에 맞춰 높이 자동 조절 */
  `}
  padding: 10px 16px;
  border: 2px solid ${({ theme, $hasError }) => ($hasError ? theme.colors.error.line : theme.colors.info.line)};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.surface.normal};
  color: ${({ theme }) => theme.colors.gray.darkActive};
  resize: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.info.text};
  }

  &:read-only {
    cursor: default;
  }

  /* 상자 안에 들어갈 때는 테두리·여백 없이 글자만 */
  ${({ $boxed }) =>
    $boxed &&
    `
    padding: 0;
    border: none;
    border-radius: 0;
    background-color: transparent;
  `}
`;

// 입력칸 아래 줄: 왼쪽 안내 문구, 오른쪽 글자 수
export const Helper = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 0 4px;
`;

export const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.error.text};
`;

export const Count = styled.span`
  flex-shrink: 0;
  margin-left: auto;
  color: ${({ theme }) => theme.colors.gray.lighter};
`;
