// 오늘의 문장 학습 관련 타입

// 같은 STEP 화면을 쓰는 세 가지: 오늘의 문장 학습 / 주간 테스트 / 월간 테스트
export type LearningMode = 'LEARNING' | 'WEEKLY_TEST' | 'MONTHLY_TEST';

// AI 피드백 평가 상태 (기능명세서: '잘했어요' / '보완 필요')
// 화면에는 디자인대로 '잘한 점' / '개선할 점'으로 보여줘요.
// 백엔드는 '보완 필요'를 NEEDS_WORK로 보내서 api/learning.ts에서 바꿔 줘요.
export type FeedbackStatus = 'GOOD' | 'NEEDS_IMPROVEMENT';

// STEP 2~5 단계별 결과
export interface StepResult {
  step: 2 | 3 | 4 | 5;
  status: FeedbackStatus;
}

// STEP 2~5 단계별 AI 피드백 (단계마다 코멘트 1개 + 상태 1개)
export interface StepFeedback extends StepResult {
  comment: string;
}

// 학습·테스트 완료 화면에 보여줄 AI 피드백
export interface FeedbackResultData {
  feedbacks: StepFeedback[];
  previousFeedbacks: StepResult[] | null; // 주간 테스트만: 같은 문장을 처음 학습했을 때 결과 (비교 말풍선용)
}
