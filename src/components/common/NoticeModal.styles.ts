import styled from 'styled-components';

export const Overlay = styled.div<{ $closable: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(9, 11, 14, 0.4);
  cursor: ${({ $closable }) => ($closable ? 'pointer' : 'default')};
`;

// 피그마 STEP 5 오류 모달 (280 x 152)
export const Box = styled.div<{ $hasAction: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  max-width: calc(100% - 40px); /* 아주 작은 폰에서도 양옆 여백 유지 */
  min-height: 152px;
  padding: ${({ $hasAction }) => ($hasAction ? '12px 0 0' : '12px 21px 20px')};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.info.line};
  border-radius: 27px;
  background-color: ${({ theme }) => theme.colors.info.background};
  text-align: center;
`;

export const Character = styled.img`
  width: 97px;
  height: 78px;
  object-fit: contain;
`;

export const Title = styled.p`
  ${({ theme }) => theme.typography.T8_600};
  margin-top: 9px;
  color: ${({ theme }) => theme.colors.gray.dark};
  white-space: pre-line;
`;

// 모달 아래 버튼 한 줄 (피그마 '홈으로 이동')
export const ActionButton = styled.button`
  ${({ theme }) => theme.typography.T8_600};
  width: 100%;
  height: 40px;
  margin-top: 4px;
  border-top: 1px solid ${({ theme }) => theme.colors.info.line};
  background-color: ${({ theme }) => theme.colors.blue.lightHover};
  color: ${({ theme }) => theme.colors.blue.normal};
`;
