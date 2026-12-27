import type { MonthlyReportResponse } from '../types/api';
import type { RecordDetail } from '../types/history';
import type { LearningStepStat, MonthlyReport, MonthlyTestRecord, ReportStep, WeeklyTestRecord } from '../types/report';
import { apiClient } from './client';
import { fetchMonthRecords, fetchRecordDetail } from './history';

// 월간 레포트 API

const REPORT_STEPS: ReportStep[] = [2, 3, 4, 5];

// 레포트 API에는 테스트 결과가 없어서, 그 달의 테스트 기록 상세를 함께 받아 채워요. (month는 1~12)
export async function fetchMonthlyReport(year: number, month: number): Promise<MonthlyReport> {
  const [{ data }, { records }] = await Promise.all([
    apiClient.get<MonthlyReportResponse>('/api/reports/monthly', { params: { year, month } }),
    fetchMonthRecords(year, month - 1),
  ]);
  const tests = await Promise.all(
    records.filter(({ type }) => type !== 'LEARNING').map(({ id }) => fetchRecordDetail(id)),
  );
  const weeklyTests = toWeeklyTests(tests);
  const learnedDates = records.filter(({ type }) => type === 'LEARNING').map(({ date }) => date);

  return {
    year,
    month,
    vocabulary: data.topWords,
    learning: {
      completedCount: data.completedCount,
      learnedDays: new Set(learnedDates).size,
      longestStreak: data.longestStreak,
      steps: toStepStats(data.steps, weeklyTests),
    },
    weeklyTests,
    monthlyTest: toMonthlyTest(tests),
  };
}

// 서버는 피드백을 받은 STEP만 줘서, 없는 STEP은 0으로 채워요
function toStepStats(steps: MonthlyReportResponse['steps'], weeklyTests: WeeklyTestRecord[]): LearningStepStat[] {
  const weeklySteps = weeklyTests.flatMap((test) => test.steps);
  return REPORT_STEPS.map((step) => {
    const stat = steps.find((item) => item.step === step);
    return {
      step,
      good: stat?.good ?? 0,
      improve: stat?.needsWork ?? 0,
      improveToGood: weeklySteps.filter(
        (result) => result.step === step && result.before === 'NEEDS_IMPROVEMENT' && result.after === 'GOOD',
      ).length,
    };
  });
}

// 주간 테스트는 일요일마다 있어서 그 달의 몇 번째 일요일인지가 N주차예요.
// AI 피드백이나 처음 학습 결과가 없는 테스트는 비교할 수 없어서 빼고, 같은 주에 여러 번 했으면 마지막 결과만 써요.
function toWeeklyTests(tests: RecordDetail[]): WeeklyTestRecord[] {
  const byWeek = new Map<number, WeeklyTestRecord>();
  tests.forEach(({ type, date, sentence, feedbacks, previousFeedbacks }) => {
    if (type !== 'WEEKLY_TEST' || !previousFeedbacks) return;
    const steps = feedbacks.flatMap(({ step, status }) => {
      const before = previousFeedbacks.find((previous) => previous.step === step);
      return before ? [{ step, before: before.status, after: status }] : [];
    });
    if (steps.length === 0) return;
    const week = Math.ceil(Number(date.slice(8, 10)) / 7);
    byWeek.set(week, { week, date, sentence, steps });
  });
  return [...byWeek.values()].sort((a, b) => a.week - b.week);
}

// 월간 테스트를 여러 번 했으면 피드백이 있는 마지막 결과
function toMonthlyTest(tests: RecordDetail[]): MonthlyTestRecord | null {
  const last = tests.filter(({ type, feedbacks }) => type === 'MONTHLY_TEST' && feedbacks.length > 0).at(-1);
  return last ? { sentence: last.sentence, feedbacks: last.feedbacks } : null;
}
