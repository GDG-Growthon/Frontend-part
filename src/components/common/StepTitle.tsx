import styled from 'styled-components';

interface StepTitleProps {
  step: number;
  title: string;
}

// [STEP 1] 배지 + 단계 제목 (예: 주제 이해하기)
export default function StepTitle({ step, title }: StepTitleProps) {
  return (
    <Wrapper>
      <Badge>STEP {step}</Badge>
      <Title>{title}</Title>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 13px;
`;

const Badge = styled.span`
  ${({ theme }) => theme.typography.T7_700};
  padding: 1px 10px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.blue.lightHover};
  color: ${({ theme }) => theme.colors.blue.dark};
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.T3_Head2};
  color: ${({ theme }) => theme.colors.black};
`;
