// 오늘의 문장 학습 관련 타입

// 같은 STEP 화면을 쓰는 세 가지: 오늘의 문장 학습 / 주간 테스트 / 월간 테스트
export type LearningMode = 'LEARNING' | 'WEEKLY_TEST' | 'MONTHLY_TEST';

// AI 피드백 평가 상태 (기능명세서: '잘했어요' / '보완 필요')
// 화면에는 디자인대로 '잘한 점' / '개선할 점'으로 보여줘요.
// TODO(API 연동): 백엔드 응답 값이 정해지면 맞춰서 바꿔요.
export type FeedbackStatus = 'GOOD' | 'NEEDS_IMPROVEMENT';

// STEP 2~5 단계별 AI 피드백 (단계마다 코멘트 1개 + 상태 1개)
export interface StepFeedback {
  step: 2 | 3 | 4 | 5;
  status: FeedbackStatus;
  comment: string;
}
