import type { HomeResponse } from '../types/api';
import type { HomeData, SentenceCardData, TestType } from '../types/home';
import { apiClient } from './client';
import { hasFinishedTestToday } from './history';
import { hasUnreadNotification } from './notifications';
import { fetchMonthlySentence, fetchTodaySentence } from './sentence';

// 홈 화면 데이터 (닉네임과 연속 학습일은 내 정보라서 여기 없어요: hooks/useRefreshMe)
export async function fetchHome(): Promise<HomeData> {
  const [{ sentenceCard, summary, testType }, hasUnread] = await Promise.all([fetchSummary(), hasUnreadNotification()]);

  return {
    sentenceCard,
    todayCompleted: summary.todayCompleted,
    testType,
    hasUnreadNotification: hasUnread,
    stats: { topWord: summary.topWord, completedCount: summary.completedCount },
  };
}

// 문장 카드에 어떤 문장을 보여줄지는 테스트 날인지 알아야 정할 수 있어서 차례로 받아요
async function fetchSummary() {
  const { data } = await apiClient.get<HomeResponse>('/api/home');
  // 서버는 날짜만 보고 테스트 날을 알려줘서, 오늘 테스트를 끝냈으면 평소의 '오늘의 학습'으로 돌려요
  const testType = data.testType && (await hasFinishedTestToday(data.testType)) ? null : data.testType;
  return { summary: data, testType, sentenceCard: await fetchSentenceCard(testType) };
}

// 월간 테스트 날에는 월간 문장, 그 외에는 오늘의 문장
// 주간 테스트 문장은 조회 API가 아직 없어서, 주간 테스트 날에도 오늘의 문장을 보여줘요.
async function fetchSentenceCard(testType: TestType | null): Promise<SentenceCardData> {
  if (testType === 'MONTHLY') {
    return { mode: 'MONTHLY_TEST', sentence: (await fetchMonthlySentence()).content };
  }
  return { mode: 'LEARNING', sentence: (await fetchTodaySentence()).content };
}
