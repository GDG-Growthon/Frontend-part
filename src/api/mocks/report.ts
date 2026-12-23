import type { MonthlyReport, WeeklyTestRecord } from '../../types/report';
import { delay } from './delay';
import { MOCK_FEEDBACK, MOCK_TEST_SENTENCE } from './learning';

// 가짜 월간 레포트 API
// TODO(API 연동): 백엔드 레포트 API가 생기면 바꿔요.

const STEP_RESULTS: WeeklyTestRecord['steps'][] = [
  [
    { step: 2, before: 'GOOD', after: 'GOOD' },
    { step: 3, before: 'NEEDS_IMPROVEMENT', after: 'GOOD' },
    { step: 4, before: 'NEEDS_IMPROVEMENT', after: 'GOOD' },
    { step: 5, before: 'GOOD', after: 'NEEDS_IMPROVEMENT' },
  ],
  [
    { step: 2, before: 'NEEDS_IMPROVEMENT', after: 'GOOD' },
    { step: 3, before: 'NEEDS_IMPROVEMENT', after: 'NEEDS_IMPROVEMENT' },
    { step: 4, before: 'GOOD', after: 'GOOD' },
    { step: 5, before: 'GOOD', after: 'GOOD' },
  ],
  [
    { step: 2, before: 'GOOD', after: 'GOOD' },
    { step: 3, before: 'NEEDS_IMPROVEMENT', after: 'GOOD' },
    { step: 4, before: 'NEEDS_IMPROVEMENT', after: 'NEEDS_IMPROVEMENT' },
    { step: 5, before: 'GOOD', after: 'GOOD' },
  ],
  [
    { step: 2, before: 'GOOD', after: 'GOOD' },
    { step: 3, before: 'NEEDS_IMPROVEMENT', after: 'GOOD' },
    { step: 4, before: 'NEEDS_IMPROVEMENT', after: 'GOOD' },
    { step: 5, before: 'GOOD', after: 'NEEDS_IMPROVEMENT' },
  ],
];

const pad = (n: number) => String(n).padStart(2, '0');

// 그 달의 토요일마다 주간 테스트를 봤다고 가정
function mockWeeklyTests(year: number, month: number): WeeklyTestRecord[] {
  const tests: WeeklyTestRecord[] = [];
  const lastDay = new Date(year, month, 0).getDate();
  for (let day = 1; day <= lastDay && tests.length < STEP_RESULTS.length; day++) {
    if (new Date(year, month - 1, day).getDay() !== 6) continue;
    tests.push({
      week: tests.length + 1,
      date: `${year}-${pad(month)}-${pad(day)}`,
      sentence: MOCK_TEST_SENTENCE,
      steps: STEP_RESULTS[tests.length],
    });
  }
  return tests;
}

// 지난달은 테스트 기록이 없는 경우를 보여주려고 비워 둬요 (정보 없음 화면 확인용)
export async function mockFetchMonthlyReport(year: number, month: number): Promise<MonthlyReport> {
  await delay(400);
  const today = new Date();
  const isThisMonth = year === today.getFullYear() && month === today.getMonth() + 1;

  return {
    year,
    month,
    vocabulary: [
      { word: '그래서', count: 24 },
      { word: '반면에', count: 17 },
      { word: '근거는', count: 12 },
      { word: '왜냐하면', count: 9 },
    ],
    learning: {
      completedCount: 20,
      longestStreak: 7,
      steps: [
        { step: 2, good: 18, improve: 2, improveToGood: 1 },
        { step: 3, good: 7, improve: 13, improveToGood: 5 },
        { step: 4, good: 9, improve: 11, improveToGood: 6 },
        { step: 5, good: 12, improve: 8, improveToGood: 3 },
      ],
    },
    weeklyTests: isThisMonth ? mockWeeklyTests(year, month) : [],
    monthlyTest: isThisMonth ? { sentence: MOCK_TEST_SENTENCE, feedbacks: MOCK_FEEDBACK } : null,
  };
}
