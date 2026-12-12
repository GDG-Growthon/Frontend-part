import styled from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  min-height: 100dvh;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
`;

// 진행률 바 + STEP 내용
export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 22px;
  padding: 16px 20px 0;
`;
