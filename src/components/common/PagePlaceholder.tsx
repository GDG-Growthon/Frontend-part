import type { ReactNode } from 'react';
import styled from 'styled-components';

interface PagePlaceholderProps {
  title: string;
  path: string;
  children?: ReactNode;
}

// 화면 개발 전 임시로 보여주는 빈 페이지
export default function PagePlaceholder({ title, path, children }: PagePlaceholderProps) {
  return (
    <Wrapper>
      <Title>{title}</Title>
      <Path>{path}</Path>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 40px 20px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.T3_Head2};
`;

const Path = styled.p`
  ${({ theme }) => theme.typography.T8_400};
  color: ${({ theme }) => theme.colors.gray.normal};
`;
