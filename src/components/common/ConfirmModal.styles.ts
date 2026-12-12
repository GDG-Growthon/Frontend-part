import styled from 'styled-components';

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(9, 11, 14, 0.4);
`;

export const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  max-width: calc(100% - 40px); /* 아주 작은 폰에서도 양옆 여백 유지 */
  padding: 12px 21px 17px;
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
  margin-top: 8px;
  color: ${({ theme }) => theme.colors.gray.dark};
  white-space: pre-line;
`;

export const Description = styled.p`
  ${({ theme }) => theme.typography.T9_500};
  margin-top: 6px;
  color: ${({ theme }) => theme.colors.gray.normal};
`;

export const Buttons = styled.div`
  display: flex;
  gap: 18px;
  width: 100%;
  margin-top: 14px;
`;

const BaseButton = styled.button`
  flex: 1;
  height: 33px;
  border-radius: 8px;
`;

export const PrimaryButton = styled(BaseButton)`
  ${({ theme }) => theme.typography.T9_500};
  background-color: ${({ theme }) => theme.colors.warning.line};
  border: 1px solid ${({ theme }) => theme.colors.warning.background};
  color: ${({ theme }) => theme.colors.black};
`;

export const SecondaryButton = styled(BaseButton)`
  ${({ theme }) => theme.typography.T9_600};
  background-color: ${({ theme }) => theme.colors.info.line};
  border: 1px solid ${({ theme }) => theme.colors.info.background};
  color: ${({ theme }) => theme.colors.gray.normalActive};
`;
