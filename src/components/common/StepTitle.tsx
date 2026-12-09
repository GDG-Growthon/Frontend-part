import * as S from './StepTitle.styles';

interface StepTitleProps {
  step: number;
  title: string;
}

// [STEP 1] 배지 + 단계 제목 (예: 주제 이해하기)
export default function StepTitle({ step, title }: StepTitleProps) {
  return (
    <S.Wrapper>
      <S.Badge>STEP {step}</S.Badge>
      <S.Title>{title}</S.Title>
    </S.Wrapper>
  );
}
