import type { Step2Answers, Step4Answer, Step5Answer } from '../stores/learningStore';
import type { TestType } from './home';
import type { LearningMode, StepFeedback, StepResult } from './learning';

// 학습기록 데이터

export type RecordType = LearningMode; // 오늘의 문장 학습 / 주간 테스트 / 월간 테스트

export interface LearningRecord {
  id: number;
  date: string; // 'YYYY-MM-DD'
  type: RecordType;
  sentence: string; // 학습한 문장
}

export interface MonthRecords {
  records: LearningRecord[]; // 그 달의 기록 전부
  todayTestType: TestType | null; // 오늘이 테스트 날이면 '학습 시작하기' 대신 '테스트 시작하기'
}

// 기록 상세 (학습·테스트를 마치고 받은 결과를 다시 보기)
export interface WrittenAnswers {
  step1Thought: string;
  step2: Step2Answers;
  step3: { aiQuestion: string | null; explanation: string }; // aiQuestion: 서버에 저장되지 않은 예전 기록은 null
  step4: Step4Answer;
  step5: Step5Answer;
}

export interface RecordDetail {
  id: number;
  type: RecordType;
  date: string; // 'YYYY-MM-DD' (월간 테스트 카드의 'N월 문장')
  sentence: string;
  feedbacks: StepFeedback[]; // 이번 학습(테스트)의 STEP 2~5 AI 피드백 (AI가 못 만들었으면 빈 배열)
  previousFeedbacks: StepResult[] | null; // 주간 테스트만: 같은 문장을 처음 학습했을 때 피드백 (비교 말풍선용)
  answers: WrittenAnswers; // 내가 작성한 내용
}
