import styled from 'styled-components';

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
    <Track
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={`${total}단계 중 ${current}단계`}
    >
      <Fill style={{ width: `${positionOf(current)}%` }} />
      {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
        <Dot key={step} $status={step < current ? 'done' : step === current ? 'current' : 'todo'} style={{ left: `${positionOf(step)}%` }} />
      ))}
    </Track>
  );
}

const Track = styled.div`
  position: relative;
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.info.line};
`;

const Fill = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.blue.lightActive};
  transition: width 0.3s;
`;

const Dot = styled.span<{ $status: 'done' | 'current' | 'todo' }>`
  position: absolute;
  top: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background-color: ${({ theme, $status }) =>
    $status === 'done' ? theme.colors.white : $status === 'current' ? theme.colors.violet.normal : theme.colors.gray.lighter};
`;
