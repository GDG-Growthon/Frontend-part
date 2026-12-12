import * as S from './StepProgress.styles';

interface StepProgressProps {
  current: number; // 현재 단계 (1부터 시작)
  total?: number; // 전체 단계 수
  finished?: boolean; // 모든 단계 완료 (학습 완료·피드백 화면): 바 전체가 파랗게 차요
}

// 학습 진행률 바 (피그마 학습1·학습3 기준)
// 지나온 구간은 연파랑, 완료한 단계 점은 흰색, 현재 단계 점은 보라, 남은 단계 점은 회색
export default function StepProgress({ current, total = 5, finished = false }: StepProgressProps) {
  // 점 위치: 전체를 (total + 1) 칸으로 나눠 1번째 ~ total번째 칸 경계에 찍음
  const positionOf = (step: number) => (step / (total + 1)) * 100;

  return (
    <S.Track
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={finished ? total : current}
      aria-label={finished ? '모든 단계 완료' : `${total}단계 중 ${current}단계`}
    >
      <S.Fill $finished={finished} style={{ width: finished ? '100%' : `${positionOf(current)}%` }} />
      {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
        <S.Dot key={step} $status={finished || step < current ? 'done' : step === current ? 'current' : 'todo'} style={{ left: `${positionOf(step)}%` }} />
      ))}
    </S.Track>
  );
}
