import * as S from './StepProgress.styles';

interface StepProgressProps {
  current: number; // 현재 단계 (1부터 시작)
  total?: number; // 전체 단계 수
}

// 학습 진행률 바 (피그마 학습1·학습3 기준)
// 지나온 구간은 연파랑, 완료한 단계 점은 흰색, 현재 단계 점은 보라, 남은 단계 점은 회색
export default function StepProgress({ current, total = 5 }: StepProgressProps) {
  // 점 위치: 전체를 (total + 1) 칸으로 나눠 1번째 ~ total번째 칸 경계에 찍음
  const positionOf = (step: number) => (step / (total + 1)) * 100;

  return (
    <S.Track
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={`${total}단계 중 ${current}단계`}
    >
      <S.Fill style={{ width: `${positionOf(current)}%` }} />
      {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
        <S.Dot key={step} $status={step < current ? 'done' : step === current ? 'current' : 'todo'} style={{ left: `${positionOf(step)}%` }} />
      ))}
    </S.Track>
  );
}
