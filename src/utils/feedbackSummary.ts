import type { BubbleLine } from '../components/common/TextiBubble';
import type { StepFeedback, StepResult } from '../types/learning';

// AI 피드백 말풍선 문구 만들기 (학습·테스트 완료 화면, 기록 상세에서 같이 써요)

// 피드백 받는 STEP 2~5 제목 (실제 STEP 화면 제목과 같게) - 피드백 카드, 월간 레포트
export const FEEDBACK_STEP_TITLES: Record<StepFeedback['step'], string> = {
  2: '스스로 질문하고 답하기',
  3: '직접 설명해보기',
  4: '생각 구조화하기',
  5: '내 생각 표현하기',
};

const stepsText = (steps: number[]) => `STEP ${steps.join(', ')}`;

// 숫자 읽는 소리에 받침이 있으면 true (STEP 3 = 삼 → '을', STEP 5 = 오 → '를')
const hasFinalConsonant = (steps: number[]) => [0, 1, 3, 6, 7, 8].includes(steps[steps.length - 1] % 10);
const objectParticle = (steps: number[]) => (hasFinalConsonant(steps) ? '을' : '를');
const topicParticle = (steps: number[]) => (hasFinalConsonant(steps) ? '은' : '는');

const stepsOf = (feedbacks: StepResult[], status: StepFeedback['status']) =>
  feedbacks.filter((f) => f.status === status).map((f) => f.step);

const strong = (text: string) => ({ text, strong: true });

// 오늘의 학습·월간 테스트 완료: 배지 결과로 만들어요 (전부 잘했거나 전부 보완 필요일 때 문구는 임시)
export function buildLearningSummary(feedbacks: StepFeedback[]): BubbleLine[] {
  const improve = stepsOf(feedbacks, 'NEEDS_IMPROVEMENT');
  const good = stepsOf(feedbacks, 'GOOD');

  if (improve.length > 0 && good.length > 0) {
    return [
      [{ text: '오늘은 ' }, strong(stepsText(improve)), { text: '에서 보완이 필요한 부분을 찾았어요!' }],
      [strong(stepsText(good)), { text: '에서 잘한 점도 같이 보아요!' }],
    ];
  }
  if (improve.length === 0) {
    return [[{ text: '오늘은 ' }, strong('모든 STEP'), { text: '을 잘 해냈어요!' }], [{ text: '잘한 점을 하나씩 같이 보아요!' }]];
  }
  return [
    [{ text: '오늘은 ' }, strong(stepsText(improve)), { text: '에서 보완이 필요한 부분을 찾았어요!' }],
    [{ text: '하나씩 같이 살펴보며 다듬어 보아요!' }],
  ];
}

// 주간 테스트 위 말풍선: 처음 학습 결과와 비교 (와이어프레임 '주간 테스트' AI 피드백 5가지 경우 문구)
export function buildCompareSummary(current: StepFeedback[], previous: StepResult[]): BubbleLine[] {
  const wasGood = new Set(stepsOf(previous, 'GOOD'));
  const nowGood = new Set(stepsOf(current, 'GOOD'));
  const steps = current.map((f) => f.step);
  const improved = steps.filter((s) => !wasGood.has(s) && nowGood.has(s)); // 보완 필요 → 잘함
  const notImproved = steps.filter((s) => !wasGood.has(s) && !nowGood.has(s)); // 보완 필요 → 보완 필요
  const kept = steps.filter((s) => wasGood.has(s) && nowGood.has(s)); // 잘함 → 잘함
  const lost = steps.filter((s) => wasGood.has(s) && !nowGood.has(s)); // 잘함 → 보완 필요

  const lines: BubbleLine[] = [];

  // 첫 줄: 보완이 필요했던 STEP
  const first: BubbleLine = [];
  if (improved.length > 0) {
    first.push({ text: '보완이 필요했던 ' }, strong(stepsText(improved)));
    first.push({ text: `${objectParticle(improved)} 잘 해냈어요${notImproved.length > 0 ? '. ' : '!'}` });
  }
  if (notImproved.length > 0) {
    first.push({ text: '보완이 필요했던 ' }, strong(stepsText(notImproved)));
    first.push({ text: `${objectParticle(notImproved)} 개선하지 못했어요${improved.length > 0 ? '.' : '...'}` });
  }
  if (first.length > 0) lines.push(first);

  // 둘째 줄: 잘했던 STEP
  if (kept.length > 0 && lost.length === 0) {
    lines.push(
      notImproved.length > 0
        ? [{ text: '그래도 ' }, strong(stepsText(kept)), { text: `${topicParticle(kept)} 유지하는데 성공했어요!` }]
        : [strong(stepsText(kept)), { text: '도 유지하는데 성공했어요.' }],
    );
  } else if (kept.length > 0) {
    lines.push([
      strong(stepsText(kept)),
      { text: `${topicParticle(kept)} 유지했지만, ` },
      strong(stepsText(lost)),
      { text: `${objectParticle(lost)} 유지하지 못했어요.` },
    ]);
  } else if (lost.length > 0) {
    lines.push([{ text: '하지만 ' }, strong(stepsText(lost)), { text: `${objectParticle(lost)} 유지하지 못했어요...` }]);
  }
  return lines;
}

const COUNT_WORDS = ['', '한', '두', '세', '네'];

// 주간 테스트 아래 말풍선: '잘한 점' 개수 변화 + 이번 비율 (와이어프레임 문구, 줄어든 경우만 임시)
export function buildGoodRatioSummary(current: StepFeedback[], previous: StepResult[]): BubbleLine[] {
  const nowGood = stepsOf(current, 'GOOD').length;
  const diff = nowGood - stepsOf(previous, 'GOOD').length;
  const ratio = current.length > 0 ? Math.round((nowGood / current.length) * 100) : 0;
  const count = `${COUNT_WORDS[Math.abs(diff)] ?? Math.abs(diff)} 단계`;
  const good = { text: '‘잘한 점’', success: true };

  const first: BubbleLine =
    diff > 0
      ? [{ text: '기존 학습보다 ' }, good, { text: `이 ${count} 늘었어요!` }]
      : diff < 0
        ? [{ text: '기존 학습보다 ' }, good, { text: `이 ${count} 줄었어요.` }]
        : [{ text: '기존 학습과 ' }, good, { text: ' 횟수가 같아요.' }];

  return [first, [{ text: `이번 테스트에${diff > 0 ? '선' : '서도'} ` }, good, { text: ' 비율은 ' }, { text: `${ratio}%`, success: true }, { text: '에요.' }]];
}
