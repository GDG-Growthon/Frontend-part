import type { FeedbackItemResponse, FeedbackStatusResponse } from '../types/api';
import type { FeedbackStatus, StepFeedback, StepResult } from '../types/learning';

// 서버 피드백 → 화면용 피드백 (학습·테스트 완료 화면, 기록 상세에서 같이 써요)

// 화면에 카드가 있는 STEP 2~5인지
const isFeedbackStep = (step: number): step is StepResult['step'] => step >= 2 && step <= 5;

const toFeedbackStatus = (status: FeedbackStatusResponse): FeedbackStatus =>
  status === 'GOOD' ? 'GOOD' : 'NEEDS_IMPROVEMENT';

// STEP 2~5만, STEP 순서대로
export const toStepFeedbacks = (items: Pick<FeedbackItemResponse, 'stepNo' | 'status' | 'comment'>[]): StepFeedback[] =>
  items
    .flatMap(({ stepNo, status, comment }) =>
      isFeedbackStep(stepNo) ? [{ step: stepNo, status: toFeedbackStatus(status), comment }] : [],
    )
    .sort((a, b) => a.step - b.step);

// 처음 학습 결과 { step2: 'GOOD', ... } → 화면용 (주간 테스트만 있어요. 비어 있으면 비교할 게 없어서 null)
export const toPreviousResults = (results: Record<string, FeedbackStatusResponse>): StepResult[] | null => {
  const previous = Object.entries(results).flatMap(([key, status]) => {
    const step = Number(key.replace('step', ''));
    return isFeedbackStep(step) ? [{ step, status: toFeedbackStatus(status) }] : [];
  });
  return previous.length > 0 ? previous : null;
};
