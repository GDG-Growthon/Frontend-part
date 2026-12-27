import type { LearningStepStat, WeeklyTestRecord } from '../../types/report';

// 월간 레포트 숫자 계산 (화면에 보여줄 값은 여기서만 만들어요)

export const toPercent = (count: number, total: number) => (total > 0 ? Math.round((count / total) * 100) : 0);

// 값이 가장 큰 STEP (같으면 앞 STEP)
const maxBy = (steps: LearningStepStat[], pick: (s: LearningStepStat) => number) =>
  steps.reduce((best, s) => (pick(s) > pick(best) ? s : best));

// 오늘의 문장 핵심 요약 카드 3개
export function summarizeLearning(steps: LearningStepStat[], completedCount: number) {
  const mostImprove = maxBy(steps, (s) => s.improve);
  const mostGood = maxBy(steps, (s) => s.good);
  const mostConverted = maxBy(steps, (s) => s.improveToGood);
  return {
    improve: { step: mostImprove.step, count: mostImprove.improve, total: completedCount },
    good: { step: mostGood.step, count: mostGood.good, total: completedCount },
    // 지난달에 학습한 문장을 이번 달에 테스트하면 전환 횟수가 이번 달 '개선할 점'보다 많을 수 있어요
    converted: {
      step: mostConverted.step,
      count: mostConverted.improveToGood,
      total: Math.max(mostConverted.improve, mostConverted.improveToGood),
    },
  };
}

// 주간 테스트 결과 (12-23 사용자 확정: 디자인 예시 숫자 대신 실제로 계산)
// - 개선할 점 %: 테스트에서 '개선할 점'을 받은 단계 ÷ 전체 단계
// - 잘한 점 %: 처음 학습 때 '개선할 점'이었던 단계 중 테스트에서 '잘한 점'으로 바뀐 비율
export function summarizeWeekly(tests: WeeklyTestRecord[]) {
  const steps = tests.flatMap((t) => t.steps);
  const improveAfter = steps.filter((s) => s.after === 'NEEDS_IMPROVEMENT').length;
  const improveBefore = steps.filter((s) => s.before === 'NEEDS_IMPROVEMENT');
  const converted = improveBefore.filter((s) => s.after === 'GOOD').length;
  return {
    total: steps.length,
    improveAfter,
    improveBefore: improveBefore.length,
    converted,
  };
}
