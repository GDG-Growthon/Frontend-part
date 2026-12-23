import type { LearningMode, StepFeedback } from '../../types/learning';

// 오늘의 문장 학습 임시 데이터
// TODO(API 연동): 백엔드 API 명세가 나오면 api/ 아래 요청 함수로 교체해요.
// 아래 구조는 임시로 정한 것이라 실제 응답 구조와 다를 수 있어요.

export const mockLearning = {
  streak: 3, // 연속 학습 일수
  sentence: '실패는 성공의 어머니다.', // 오늘의 문장
};

// 주간·월간 테스트 문장: 주간 = 이번 주 학습 중 '보완 필요'가 많았던 문장, 월간 = 이번 달 문장
// TODO(API 연동): 테스트 API가 생기면 서버에서 받아요.
export const MOCK_TEST_SENTENCE = '실패는 성공의 어머니다.';

// STEP 2 시스템(템플릿) 질문 3개 (문구는 피그마 디자인 기준)
export interface SystemQuestion {
  id: number;
  text: string;
}

export const SYSTEM_QUESTIONS: SystemQuestion[] = [
  { id: 1, text: '왜 그렇게 생각하나요?' },
  { id: 2, text: '반대 입장에서는 어떻게 생각할 수 있을까요?' },
  { id: 3, text: '주장을 뒷받침하는 근거는 무엇인가요?' },
];

// STEP 3 AI 역질문 (원래는 STEP 2에서 '다음 단계'를 누를 때 AI가 만들어요. 문구는 피그마 디자인 예시)
export const MOCK_STEP3_QUESTION =
  '"나는 \'실패를 돌아봐야 성장한다\'는 말이 아직 잘 와닿지 않아. 단순히 운이 나빠서 실패한 경우도 있지 않을까? 네가 나에게 이해하기 쉽게 설명해 줄 수 있어?"';

// STEP 5 오늘의 발표 상황 (실제로는 LLM이 발표 상황을 가정해서 만들어 주는 한 덩어리 문장. 지금은 임시 예시)
// TODO(API 연동): 서버에서 받은 문장으로 바꿔요. 강조할 부분을 서버가 어떻게 알려줄지는 아직 미정이에요.
export const MOCK_STEP5_SITUATION =
  '친구가 시험에서 실패하고\n"실패는 성공의 어머니니까 괜찮아"라고 말했어요.\n친구에게 자신의 생각을 1분 동안 설명해 보세요.';

// STEP 5 말하기 가짜 STT (음성 → 글자)
// TODO(API 연동): POST /api/learning/transcribe 로 녹음 파일을 보내고 받은 글자로 바꿔요.
// 오류 화면을 보고 싶으면 MOCK_STT_FAIL_TIMES 를 1(재시도 모달) 또는 2(재녹음 모달)로 바꿔 보세요.
export const MOCK_STT_FAIL_TIMES = 0;

const MOCK_STT_TEXT =
  '실패는 성공의 어머니라는 말이 있잖아. 근데 실패했다고 무조건 성장하는 건 아닌 것 같아. 예를 들어 시험을 망쳤는데 왜 틀렸는지 확인하지 않으면 다음에도 같은 문제를 틀릴 수 있잖아. 그래서 나는 실패한 뒤에 그 원인을 돌아보고 행동을 바꾸는 게 중요하다고 생각해.';

export async function mockTranscribe(_audio: Blob, attempt: number): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (attempt <= MOCK_STT_FAIL_TIMES) throw new Error('STT 실패 (가짜)');
  return MOCK_STT_TEXT;
}

// AI 피드백 (STEP 2~5)
// TODO(API 연동): STEP 2~5 답변을 보내고 받은 피드백으로 바꿔요.
// 오류 화면을 보고 싶으면 MOCK_FEEDBACK_FAIL_TIMES 를 1(오류 화면 → 재시도 성공) 또는 2(재시도도 실패 → 홈 이동 모달)로 바꿔 보세요.
export const MOCK_FEEDBACK_FAIL_TIMES = 0;

export const MOCK_FEEDBACK: StepFeedback[] = [
  {
    step: 2,
    status: 'GOOD',
    comment: "스스로 던진 질문에 대해 '타인과 비교 심리'라는 핵심 원인을 정확히 짚어 논리적으로 연결했어요.",
  },
  {
    step: 3,
    status: 'NEEDS_IMPROVEMENT',
    comment:
      '오프라인 만남이 어려운 학생들에게는 SNS가 위로가 된다는 역질문에 대해, 왜 결국 고립감으로 이어지는지 인과관계를 보완해 보세요.',
  },
  {
    step: 4,
    status: 'GOOD',
    comment:
      'SNS 사용 시간 조절이라는 핵심 주장과 이유, 시험 기간 공부 인증 게시물을 보고 위축됐던 구체적 사례가 모순 없이 이어졌어요.',
  },
  {
    step: 5,
    status: 'NEEDS_IMPROVEMENT',
    comment:
      '현재는 사례만 제시하고 글이 바로 끝나서 여운이 약해요. 마지막 문장에서 맨 앞의 핵심 주장을 다시 한번 강조하며 결론을 닫아주세요. 주장과 사례 사이에 둘을 이어 주는 문장을 한 줄 더 넣으면 듣는 사람이 흐름을 더 쉽게 따라갈 수 있어요.',
  },
];

// 확인용: 주간 테스트 결과 경우 바꿔 보기 (완료 화면 비교 말풍선 문구가 달라져요)
// ALL_IMPROVED 보완했던 STEP 모두 해냄 / SOME_IMPROVED 하나만 / NONE_IMPROVED 하나도 못 함 / SOME_LOST 잘했던 STEP 하나를 놓침
type MockWeeklyResult = 'ALL_IMPROVED' | 'SOME_IMPROVED' | 'NONE_IMPROVED' | 'SOME_LOST';
export const MOCK_WEEKLY_RESULT: MockWeeklyResult = 'ALL_IMPROVED';

// 주간 테스트에서 '개선할 점'이 나오는 STEP (같은 문장을 처음 학습했을 땐 STEP 3, 5가 보완 필요였다고 가정)
const WEEKLY_NEEDS: Record<MockWeeklyResult, StepFeedback['step'][]> = {
  ALL_IMPROVED: [],
  SOME_IMPROVED: [5],
  NONE_IMPROVED: [3, 5],
  SOME_LOST: [4],
};

export interface FeedbackResponse {
  feedbacks: StepFeedback[];
  previousFeedbacks: StepFeedback[] | null; // 주간 테스트만: 같은 문장을 처음 학습했을 때 결과 (비교 말풍선용)
}

// 오늘의 학습·주간/월간 테스트 공통
export async function mockRequestFeedback(mode: LearningMode, attempt: number): Promise<FeedbackResponse> {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  if (attempt <= MOCK_FEEDBACK_FAIL_TIMES) throw new Error('AI 피드백 실패 (가짜)');
  if (mode !== 'WEEKLY_TEST') return { feedbacks: MOCK_FEEDBACK, previousFeedbacks: null };

  const needs = WEEKLY_NEEDS[MOCK_WEEKLY_RESULT];
  const feedbacks = MOCK_FEEDBACK.map((feedback) => ({
    ...feedback,
    status: needs.includes(feedback.step) ? ('NEEDS_IMPROVEMENT' as const) : ('GOOD' as const),
  }));
  return { feedbacks, previousFeedbacks: MOCK_FEEDBACK };
}
