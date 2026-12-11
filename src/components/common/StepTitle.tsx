import * as S from './StepTitle.styles';

interface StepTitleProps {
  step: number;
  title: string;
  description?: string; // 제목 아래 회색 설명 (예: 내 생각에 질문을 던져 생각을 확장해 보세요.)
}

// [STEP 1] 배지 + 단계 제목 (예: 주제 이해하기)
export default function StepTitle({ step, title, description }: StepTitleProps) {
  return (
    <S.Wrapper>
      <S.Badge>STEP {step}</S.Badge>
      <S.Texts>
        <S.Title>{title}</S.Title>
        {description && <S.Description>{description}</S.Description>}
      </S.Texts>
    </S.Wrapper>
  );
}
