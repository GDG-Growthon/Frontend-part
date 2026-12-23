import type { LearningRecord, MonthRecords, RecordDetail, RecordType, WrittenAnswers } from '../../types/history';
import { toDateKey } from '../../utils/date';
import { delay } from './delay';
import { MOCK_FEEDBACK, MOCK_STEP3_QUESTION, SYSTEM_QUESTIONS, mockLearning } from './learning';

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

// ---------------- 기록 상세 ----------------

// 오류 화면 확인용: 1로 바꾸면 첫 번째 상세 불러오기가 실패해요.
export const MOCK_RECORD_DETAIL_FAIL_TIMES = 0;
let detailAttempts = 0;

// '내가 작성한 내용' 가짜 답변 (문구는 피그마 기록 상세 예시 기준)
const MOCK_ANSWERS: WrittenAnswers = {
  step1Thought: '실패를 경험하면 무엇이 잘못됐는지 알 수 있고, 그 경험이 나중에 성공하는데 도움을 준다는 뜻이에요.',
  step2: {
    question1: '실패를 겪으면 왜 다음에 더 잘할 수 있을까요?',
    isQuestion1Mine: true, // false로 바꾸면 '선택한 질문과 답변'이 두 번 나와요 (내 질문을 못 만든 경우)
    answer1: '실패한 이유를 돌아보면 같은 실수를 피할 방법을 찾을 수 있기 때문이에요.',
    question2: SYSTEM_QUESTIONS[0].text,
    isQuestion2Mine: false,
    answer2: '실패 원인을 고치지 않으면 운이 좋아져도 결국 같은 결과가 나올 것 같아서예요.',
  },
  step3: {
    aiQuestion: MOCK_STEP3_QUESTION,
    explanation:
      '물론 운이 나쁠 때도 있지만, 내가 통제할 수 있었던 준비 과정이나 실수를 점검하지 않으면 운이 좋아져도 결국 같은 벽에 부딪혀. 반대로 원인을 분석하면 다음엔 실수를 줄일 수 있어서 성공 확률이 높아지는 거야.',
  },
  step4: {
    claim: '실패 자체보다는 실패한 이후의 태도가 중요하다고 생각해요.',
    reason: '실패 원인을 돌아보지 않으면 같은 실수를 반복할 수 있기 때문이에요.',
    example: '시험을 망쳤을 때 틀린 문제를 분석하지 않고 넘어가면 다음 시험에서도 똑같은 문제를 틀릴 수 있어요.',
  },
  step5: {
    mode: 'SPEAKING',
    text: '실패는 성공의 어머니라는 말이 있잖아. 근데 실패했다고 무조건 성장하는 건 아닌 것 같아. 예를 들어 시험을 망쳤는데 왜 틀렸는지 확인하지 않으면 다음에도 같은 문제를 틀릴 수 있잖아. 그래서 나는 실패한 뒤에 그 원인을 돌아보고 행동을 바꾸는 게 중요하다고 생각해.',
  },
};

// 월간 테스트: 질문 2개 모두 직접, STEP 4는 한 칸
const MONTHLY_ANSWERS: WrittenAnswers = {
  ...MOCK_ANSWERS,
  step2: {
    ...MOCK_ANSWERS.step2,
    isQuestion1Mine: true,
    question2: '실패한 원인을 돌아보지 않으면 어떤 일이 생길까?',
    isQuestion2Mine: true,
  },
  step4: {
    text: '실패 자체보다는 실패한 이후의 태도가 중요하다고 생각해요. 실패 원인을 돌아보지 않으면 같은 실수를 반복할 수 있기 때문이에요. 예를 들어 시험을 망쳤을 때 틀린 문제를 분석하지 않으면 다음 시험에서도 똑같은 문제를 틀릴 수 있어요.',
  },
};

// 주간 테스트는 디자인처럼 전부 '잘한 점' (처음 학습 때 보완 필요였던 STEP 3, 5를 해낸 경우)
const ALL_GOOD = MOCK_FEEDBACK.map((feedback) => ({ ...feedback, status: 'GOOD' as const }));

// TODO(API 연동): 백엔드 기록 상세 API가 생기면 교체
export async function mockFetchRecordDetail(type: RecordType, id: number): Promise<RecordDetail> {
  await delay(500);
  detailAttempts += 1;
  if (detailAttempts <= MOCK_RECORD_DETAIL_FAIL_TIMES) {
    throw new Error('기록 상세 불러오기 실패 (가짜)');
  }
  const isWeekly = type === 'WEEKLY_TEST';
  return {
    id,
    type,
    date: toDateKey(new Date()), // 가짜: 오늘 날짜
    sentence: mockLearning.sentence,
    feedbacks: isWeekly ? ALL_GOOD : MOCK_FEEDBACK,
    previousFeedbacks: isWeekly ? MOCK_FEEDBACK : null,
    answers: type === 'MONTHLY_TEST' ? MONTHLY_ANSWERS : MOCK_ANSWERS,
  };
}
