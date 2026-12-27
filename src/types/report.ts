import type { FeedbackStatus, StepFeedback } from './learning';

// 월간 레포트 (피그마 디자인완성 > 월간 레포트 517:18020)

export type ReportStep = StepFeedback['step']; // 피드백 받는 STEP 2~5

// 한 달 동안 가장 많이 쓴 어휘 (1~4위)
export interface VocabularyRank {
  word: string;
  count: number;
}

// 오늘의 문장 학습: STEP별로 한 달 동안 받은 배지 횟수
export interface LearningStepStat {
  step: ReportStep;
  good: number; // '잘한 점' 받은 횟수
  improve: number; // '개선할 점' 받은 횟수
  improveToGood: number; // 처음 '개선할 점'이었다가 다시 학습(주간 테스트)에서 '잘한 점'이 된 횟수
}

export interface LearningReport {
  completedCount: number; // 완료한 학습 횟수 (하루에 두 번 하면 2)
  learnedDays: number; // 학습한 날 수
  longestStreak: number; // 최장 연속 학습일
  steps: LearningStepStat[];
}

// 주간 테스트 한 번: STEP마다 처음 학습 때 상태(before)와 테스트 상태(after)
export interface WeeklyTestRecord {
  week: number; // N주차 (그 달의 몇 번째 일요일인지)
  date: string; // 'YYYY-MM-DD'
  sentence: string;
  steps: { step: ReportStep; before: FeedbackStatus; after: FeedbackStatus }[];
}

export interface MonthlyTestRecord {
  sentence: string;
  feedbacks: StepFeedback[];
}

export interface MonthlyReport {
  year: number;
  month: number;
  vocabulary: VocabularyRank[];
  learning: LearningReport;
  weeklyTests: WeeklyTestRecord[]; // 없으면 빈 배열 → '주간 테스트 정보가 없어요!'
  monthlyTest: MonthlyTestRecord | null; // 없으면 '월간 테스트 정보가 없어요!'
}
