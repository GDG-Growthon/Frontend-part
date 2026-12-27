import type { LearningType, MonthRecordsResponse, RecordDetailResponse, RecordStepResponse } from '../types/api';
import type { MonthRecords, RecordDetail, RecordType, WrittenAnswers } from '../types/history';
import type { TestType } from '../types/home';
import { toDateKey } from '../utils/date';
import { findSystemQuestion } from '../utils/systemQuestions';
import { apiClient } from './client';
import { toPreviousResults, toStepFeedbacks } from './feedbackMapper';

// 학습기록 API

const RECORD_TYPES: Record<LearningType, RecordType> = {
  DAILY: 'LEARNING',
  WEEKLY: 'WEEKLY_TEST',
  MONTHLY: 'MONTHLY_TEST',
};

// 한 달 기록 (month는 0~11. 서버는 1~12를 써서 1을 더해 보내요)
export async function fetchMonthRecords(year: number, month: number): Promise<MonthRecords> {
  const { data } = await apiClient.get<MonthRecordsResponse>('/api/records', { params: { year, month: month + 1 } });
  return {
    records: data.records.map((record) => ({ ...record, type: RECORD_TYPES[record.type] })),
    todayTestType: data.todayTestType,
  };
}

// 오늘 그 테스트를 이미 끝냈는지 (확인에 실패하면 안 끝낸 것으로 봐서 테스트를 할 수 있게 둬요)
export async function hasFinishedTestToday(testType: TestType): Promise<boolean> {
  const today = new Date();
  const todayKey = toDateKey(today);
  try {
    const { records } = await fetchMonthRecords(today.getFullYear(), today.getMonth());
    return records.some(({ type, date }) => type === RECORD_TYPES[testType] && date === todayKey);
  } catch {
    return false;
  }
}

// 기록 상세 (id는 월별 기록의 id)
export async function fetchRecordDetail(id: number): Promise<RecordDetail> {
  const { data } = await apiClient.get<RecordDetailResponse>(`/api/records/${id}`);
  const type = RECORD_TYPES[data.type];
  return {
    id: data.sessionId,
    type,
    date: data.date,
    sentence: data.sentence,
    feedbacks: toStepFeedbacks(
      data.steps.flatMap(({ step, feedbackStatus, feedbackComment }) =>
        feedbackStatus ? [{ stepNo: step, status: feedbackStatus, comment: feedbackComment ?? '' }] : [],
      ),
    ),
    previousFeedbacks: toPreviousResults(data.previousStepResults),
    answers: toWrittenAnswers(type, data.steps),
  };
}

function toWrittenAnswers(type: RecordType, steps: RecordStepResponse[]): WrittenAnswers {
  const [step1, step2, step3, step4, step5] = [1, 2, 3, 4, 5].map((no) => steps.find(({ step }) => step === no));
  const question1 = step2?.question1 ?? '';
  const isMonthly = type === 'MONTHLY_TEST';

  return {
    step1Thought: step1?.answer ?? '',
    step2: {
      question1,
      // 직접 쓴 질문인지는 서버가 알려주지 않아서, 시스템 질문과 문구가 같은지로 구분해요
      isQuestion1Mine: findSystemQuestion(question1) === null,
      answer1: step2?.answer1 ?? '',
      question2: step2?.question2 ?? '',
      isQuestion2Mine: isMonthly, // 월간 테스트만 두 번째 질문도 직접 써요
      answer2: step2?.answer2 ?? '',
    },
    step3: { aiQuestion: step3?.aiQuestion ?? null, explanation: step3?.answer ?? '' },
    step4: isMonthly
      ? { text: step4?.content ?? '' }
      : { claim: step4?.claim ?? '', reason: step4?.reason ?? '', example: step4?.example ?? '' },
    step5: { mode: step5?.mode ?? 'WRITING', text: step5?.answer ?? '' },
  };
}
