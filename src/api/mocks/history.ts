import type { LearningRecord, MonthRecords } from '../../types/history';
import { toDateKey } from '../../utils/date';
import { delay } from './delay';
import { mockLearning } from './learning';

// 학습기록 캘린더 가짜 데이터
// TODO(API 연동): 백엔드 학습 기록 API가 생기면 교체

// 확인용: 'EMPTY'로 바꾸면 기록이 하나도 없는 화면을 볼 수 있어요.
type MockHistoryScenario = 'DEFAULT' | 'EMPTY';
export const MOCK_HISTORY_SCENARIO: MockHistoryScenario = 'DEFAULT';

// 확인용: 'WEEKLY' 또는 'MONTHLY'로 바꾸면 오늘이 테스트 날 (기록 없는 오늘을 누르면 '테스트 시작하기')
export const MOCK_TODAY_TEST_TYPE: MonthRecords['todayTestType'] = null;

// 오류 화면 확인용: 1로 바꾸면 첫 번째 불러오기가 실패해요.
export const MOCK_HISTORY_FAIL_TIMES = 0;
let historyAttempts = 0;

// 매달 같은 날짜에 기록이 있다고 가정 (오늘 이후 날짜는 빼요)
const SAMPLE_DAYS: { day: number; types: LearningRecord['type'][] }[] = [
  { day: 3, types: ['LEARNING'] },
  { day: 7, types: ['LEARNING'] },
  { day: 8, types: ['WEEKLY_TEST'] },
  { day: 10, types: ['LEARNING', 'WEEKLY_TEST', 'MONTHLY_TEST'] },
  { day: 15, types: ['LEARNING'] },
  { day: 21, types: ['LEARNING', 'MONTHLY_TEST'] },
];

// month는 0~11
export async function mockFetchMonthRecords(year: number, month: number): Promise<MonthRecords> {
  await delay(500);
  historyAttempts += 1;
  if (historyAttempts <= MOCK_HISTORY_FAIL_TIMES) {
    throw new Error('학습 기록 불러오기 실패 (가짜)');
  }
  if (MOCK_HISTORY_SCENARIO === 'EMPTY') return { records: [], todayTestType: MOCK_TODAY_TEST_TYPE };

  const today = toDateKey(new Date());
  const records = SAMPLE_DAYS.flatMap(({ day, types }) =>
    types.map((type, index) => ({
      id: Number(`${year}${month}${day}${index}`),
      date: toDateKey(new Date(year, month, day)),
      type,
      sentence: mockLearning.sentence,
    })),
  ).filter((record) => record.date <= today);

  return { records, todayTestType: MOCK_TODAY_TEST_TYPE };
}
