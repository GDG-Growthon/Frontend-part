import type { LearningMode } from './learning';

// 홈 화면 데이터

export type TestType = 'WEEKLY' | 'MONTHLY'; // 주간 / 월간 테스트

// 홈 파란 문장 카드: → 버튼을 누르면 mode에 맞는 학습(테스트)을 시작해요
export interface SentenceCardData {
  mode: LearningMode;
  sentence: string;
}

export interface HomeData {
  sentenceCard: SentenceCardData; // 오늘의 문장 (월간 테스트 날에는 월간 문장)
  todayCompleted: boolean; // 오늘 학습을 끝냈는지 (끝냈으면 단계 동그라미 전부 채우고 "다시 학습하기")
  testType: TestType | null; // 오늘 할 테스트가 남았으면 주간/월간, 없거나 이미 끝냈으면 null
  hasUnreadNotification: boolean; // 알림 종 빨간 점
  stats: {
    topWord: string | null; // 한 달간 많이 쓴 단어 (없으면 빈 칸)
    completedCount: number; // 완료한 학습 횟수
  };
}
