import type { HomeData } from '../../types/home';
import { delay } from './delay';
import { mockHasUnreadNotification } from './notifications';

// 홈 화면 가짜 데이터 (오늘의 문장은 진짜 API로 받아요: api/home.ts)
// TODO(API 연동): 백엔드 홈 API가 생기면 교체

// 확인용: 아래 값을 바꾸면 홈 화면 모양이 바뀌어요.
// 'DEFAULT'   기본 (연속 7일, 학습 기록 있음)
// 'EMPTY'     정보 없을 때 (첫 가입, 연속 0일)
// 'COMPLETED' 오늘 학습을 이미 끝냈을 때
// 'WEEKLY'    주간 테스트 날
// 'MONTHLY'   월간 테스트 날
type MockHomeScenario = 'DEFAULT' | 'EMPTY' | 'COMPLETED' | 'WEEKLY' | 'MONTHLY';
export const MOCK_HOME_SCENARIO: MockHomeScenario = 'DEFAULT';

// 오류 화면 확인용: 1로 바꾸면 첫 번째 불러오기가 실패해요.
export const MOCK_HOME_FAIL_TIMES = 0;
let homeAttempts = 0;

type MockHomeData = Omit<HomeData, 'todaySentence'>;

const BASE: MockHomeData = {
  streak: 7,
  todayCompleted: false,
  testType: null,
  hasUnreadNotification: true,
  stats: { topWord: '그래서', completedCount: 12 },
};

const SCENARIOS: Record<MockHomeScenario, MockHomeData> = {
  DEFAULT: BASE,
  EMPTY: { ...BASE, streak: 0, hasUnreadNotification: false, stats: { topWord: null, completedCount: 0 } },
  COMPLETED: { ...BASE, todayCompleted: true },
  WEEKLY: { ...BASE, testType: 'WEEKLY' },
  MONTHLY: { ...BASE, testType: 'MONTHLY' },
};

export async function mockFetchHome(): Promise<MockHomeData> {
  await delay(1000);
  homeAttempts += 1;
  if (homeAttempts <= MOCK_HOME_FAIL_TIMES) {
    throw new Error('홈 불러오기 실패 (가짜)');
  }
  const data = SCENARIOS[MOCK_HOME_SCENARIO];
  // 알림 화면에서 알림을 확인했으면 빨간 점 없애기
  return { ...data, hasUnreadNotification: data.hasUnreadNotification && mockHasUnreadNotification() };
}
