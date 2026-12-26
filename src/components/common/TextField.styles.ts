import styled, { css } from 'styled-components';

// default: 회원가입 닉네임 입력칸 / large: 마이페이지 내 정보 관리 입력칸 (제목·글자가 더 크고 칸 배경이 밝은 흰색)
export type TextFieldVariant = 'default' | 'large';

export const Wrapper = styled.div<{ $variant: TextFieldVariant }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $variant }) => ($variant === 'large' ? '6px' : '4px')};
  width: 100%;
`;

export const Label = styled.label<{ $variant: TextFieldVariant }>`
  ${({ $variant, theme }) =>
    $variant === 'large'
      ? css`
          ${theme.typography.T5_600};
          padding-left: 14px;
          color: ${theme.colors.black};
        `
      : css`
          ${theme.typography.T7_600};
          padding-left: 9px;
          color: ${theme.colors.gray.dark};
        `}
`;

export const Input = styled.input<{ $hasError: boolean; $variant: TextFieldVariant }>`
  ${({ theme }) => theme.typography.T8_400};
  width: 100%;
  height: 41px;
  padding: 10px;
  border: 1px solid ${({ theme, $hasError }) => ($hasError ? theme.colors.error.line : theme.colors.info.line)};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.info.text};
  outline: none;

  ${({ $variant, theme }) =>
    $variant === 'large' &&
    css`
      ${theme.typography.T7_400};
      height: 40px;
      padding: 0 15px;
      border-radius: 10px;
      background-color: ${theme.colors.surface.light};
      box-shadow: 0 0 4px rgba(0, 0, 0, 0.04);
      color: ${theme.colors.gray.normalActive};
    `}

  &:focus {
    border-color: ${({ theme, $hasError }) => ($hasError ? theme.colors.error.text : theme.colors.blue.normal)};
  }

  /* 고칠 수 없는 칸(지금 사용자명 보여주기): 회색 배경, 눌러도 커서가 생기지 않아요 */
  &:disabled {
    background-color: ${({ theme }) => theme.colors.surface.active};
    box-shadow: none;
    color: ${({ theme }) => theme.colors.gray.normal};
    -webkit-text-fill-color: ${({ theme }) => theme.colors.gray.normal}; /* 아이폰은 disabled 글자를 흐리게 만들어서 색을 고정해요 */
    opacity: 1;
    cursor: default;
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
