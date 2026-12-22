import type { TestType } from './home';

// 학습기록 캘린더 데이터 (임시 구조, 백엔드 API가 나오면 맞춰서 수정)

export type RecordType = 'LEARNING' | 'WEEKLY_TEST' | 'MONTHLY_TEST'; // 오늘의 문장 학습 / 주간 테스트 / 월간 테스트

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
