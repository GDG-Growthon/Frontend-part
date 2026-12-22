import type { BubbleLine } from '../../components/common/TextiBubble';
import type { StepFeedback } from '../../types/learning';

// 주간 테스트 AI 피드백의 위·아래 말풍선 문구 (같은 문장을 처음 학습했을 때 결과와 비교)
// 피그마는 전부 잘한 경우만 있어서, 아직 보완할 STEP이 있거나 '잘한 점'이 안 늘어난 경우 문구는 임시예요.

const stepsText = (steps: number[]) => `STEP ${steps.join(', ')}`;

// 숫자 읽는 소리에 받침이 있으면 true (STEP 3 = 삼 → '을', STEP 5 = 오 → '를')
const hasFinalConsonant = (steps: number[]) => [0, 1, 3, 6, 7, 8].includes(steps[steps.length - 1] % 10);
const objectParticle = (steps: number[]) => (hasFinalConsonant(steps) ? '을' : '를');
const topicParticle = (steps: number[]) => (hasFinalConsonant(steps) ? '은' : '는');

const COUNT_WORDS = ['', '한', '두', '세', '네'];

const goodSteps = (feedbacks: StepFeedback[]) => feedbacks.filter((f) => f.status === 'GOOD').map((f) => f.step);

// 위 말풍선: 보완했던 STEP / 유지한 STEP / 아직 보완할 STEP
export function buildCompareSummary(current: StepFeedback[], previous: StepFeedback[]): BubbleLine[] {
  const wasGood = new Set(goodSteps(previous));
  const nowGood = goodSteps(current);
  const improved = nowGood.filter((step) => !wasGood.has(step));
  const kept = nowGood.filter((step) => wasGood.has(step));
  const needs = current.filter((f) => f.status === 'NEEDS_IMPROVEMENT').map((f) => f.step);

  const lines: BubbleLine[] = [];
  if (improved.length > 0) {
    lines.push([
      { text: '보완이 필요했던 ' },
      { text: stepsText(improved), strong: true },
      { text: `${objectParticle(improved)} 잘 해냈어요!` },
    ]);
  }
  if (kept.length > 0) {
    lines.push([
      { text: stepsText(kept), strong: true },
      { text: improved.length > 0 ? '도 유지하는데 성공했어요.' : `${objectParticle(kept)} 유지하는데 성공했어요.` },
    ]);
  }
  if (needs.length > 0) {
    lines.push([{ text: stepsText(needs), strong: true }, { text: `${topicParticle(needs)} 조금 더 다듬어 봐요.` }]);
  }
  return lines;
}

// 아래 말풍선: '잘한 점' 개수 변화 + 이번 비율
export function buildGoodRatioSummary(current: StepFeedback[], previous: StepFeedback[]): BubbleLine[] {
  const diff = goodSteps(current).length - goodSteps(previous).length;
  const ratio = current.length > 0 ? Math.round((goodSteps(current).length / current.length) * 100) : 0;
  const count = `${COUNT_WORDS[Math.abs(diff)] ?? Math.abs(diff)} 단계`;

  const first =
    diff > 0
      ? `기존 학습보다 ‘잘한 점’이 ${count} 늘었어요!`
      : diff < 0
        ? `기존 학습보다 ‘잘한 점’이 ${count} 줄었어요.`
        : '기존 학습과 ‘잘한 점’ 수가 같아요.';

  return [[{ text: first }], [{ text: `이번 테스트에선 ‘잘한 점’ 비율은 ${ratio}%에요.` }]];
}
