import type { ReactNode } from 'react';
import styled from 'styled-components';
import lightBulbIcon from '../../assets/icons/ic-light-bulb.svg';

interface TipBoxProps {
  title?: string;
  children: ReactNode; // 팁 내용
}

// 노란 팁 상자 (전구 아이콘 + 작성 TIP!)
export default function TipBox({ title = '작성 TIP!', children }: TipBoxProps) {
  return (
    <Box>
      <img src={lightBulbIcon} alt="" width={30} height={30} />
      <Texts>
        <Title>{title}</Title>
        <Description>{children}</Description>
      </Texts>
    </Box>
  );
}

const Box = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 70px;
  padding: 11px 14px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.warning.line};
`;

const Texts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: ${({ theme }) => theme.colors.gray.dark};
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.T8_600};
`;

const Description = styled.div`
  ${({ theme }) => theme.typography.T9_500};
  white-space: pre-line;
`;
