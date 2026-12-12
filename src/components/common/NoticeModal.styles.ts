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
export const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  min-height: 152px;
  padding: 12px 21px 20px;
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
