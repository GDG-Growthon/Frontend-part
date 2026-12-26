import type {
  AiQuestionResponse,
  FeedbackItemResponse,
  FeedbackStatusResponse,
  FeedbackResponse,
  LearningType,
  PresentationSituationResponse,
  SessionResponse,
  StartSessionRequest,
  Step1Request,
  Step2Request,
  Step3Request,
  Step4Request,
  Step5Request,
  TranscribeResponse,
} from '../types/api';
import type { FeedbackResultData, FeedbackStatus, LearningMode, StepFeedback, StepResult } from '../types/learning';
import { AI_TIMEOUT_MS, apiClient } from './client';

// 오늘의 학습·주간/월간 테스트 API (학습 시작 → STEP별 저장 → 최종 제출 → AI 피드백)

const sessionPath = (sessionId: number) => `/api/learning/sessions/${sessionId}`;

// 학습 시작: 서버에 학습 세션(학습 한 번의 기록)을 만들어요. 이후 STEP 저장은 받은 sessionId로 해요.
// 누구의 학습인지는 서버가 토큰으로 알고, 문장은 학습 종류에 맞게 서버가 골라요.
const LEARNING_TYPES: Record<LearningMode, LearningType> = {
  LEARNING: 'DAILY',
  WEEKLY_TEST: 'WEEKLY',
  MONTHLY_TEST: 'MONTHLY',
};

export async function createSession(mode: LearningMode): Promise<SessionResponse> {
  const body: StartSessionRequest = { learningType: LEARNING_TYPES[mode] };
  const { data } = await apiClient.post<SessionResponse>('/api/learning/sessions', body);
  return data;
}

export async function saveStep1(sessionId: number, body: Step1Request): Promise<void> {
  await apiClient.put(`${sessionPath(sessionId)}/step1`, body);
}

export async function saveStep2(sessionId: number, body: Step2Request): Promise<void> {
  await apiClient.put(`${sessionPath(sessionId)}/step2`, body);
}

// AI 역질문 만들기: 서버에 저장된 STEP 1~2 답변을 보고 만들어서, STEP 2를 저장한 뒤에 불러야 해요.
export async function createStep3Question(sessionId: number): Promise<string> {
  const { data } = await apiClient.post<AiQuestionResponse>(`${sessionPath(sessionId)}/step3/question`, undefined, {
    timeout: AI_TIMEOUT_MS,
  });
  // AI가 질문을 못 만들면 서버가 빈 글자를 줄 수 있어서 실패로 처리해요
  if (!data.question.trim()) throw new Error('AI 역질문이 비어 있어요.');
  return data.question;
}

export async function saveStep3(sessionId: number, body: Step3Request): Promise<void> {
  await apiClient.put(`${sessionPath(sessionId)}/step3`, body);
}

export async function saveStep4(sessionId: number, body: Step4Request): Promise<void> {
  await apiClient.put(`${sessionPath(sessionId)}/step4`, body);
}

// STEP 5 오늘의 발표 상황 (같은 학습에서는 항상 같은 문장이 와요)
export async function fetchPresentationSituation(sessionId: number): Promise<string> {
  const { data } = await apiClient.get<PresentationSituationResponse>(
    `${sessionPath(sessionId)}/presentation-situation`,
  );
  return data.situation;
}

// 녹음 파일을 글자로 바꾸기 (말소리가 없으면 빈 글자가 올 수 있어요)
export async function transcribeAudio(audio: Blob): Promise<string> {
  // 브라우저가 붙인 'audio/webm;codecs=opus'에서 뒤쪽 코덱 정보를 떼고 'audio/webm'만 보내요
  const [mimeType] = audio.type.split(';');
  const formData = new FormData();
  formData.append('file', new Blob([audio], { type: mimeType }), 'recording');
  const { data } = await apiClient.post<TranscribeResponse>('/api/learning/transcribe', formData, {
    timeout: AI_TIMEOUT_MS,
  });
  return data.text;
}

// 최종 답변 제출: 성공하면 서버에서 오늘의 학습이 완료돼요
export async function submitStep5(sessionId: number, body: Step5Request): Promise<void> {
  await apiClient.post(`${sessionPath(sessionId)}/step5`, body);
}

// 화면에 카드가 있는 STEP 2~5인지
const isFeedbackStep = (step: number): step is StepResult['step'] => step >= 2 && step <= 5;

const toFeedbackStatus = (status: FeedbackStatusResponse): FeedbackStatus =>
  status === 'GOOD' ? 'GOOD' : 'NEEDS_IMPROVEMENT';

// 서버 피드백 → 화면용 피드백 (STEP 2~5만, STEP 순서대로)
const toStepFeedbacks = (items: FeedbackItemResponse[]): StepFeedback[] =>
  items
    .flatMap(({ stepNo, status, comment }) =>
      isFeedbackStep(stepNo) ? [{ step: stepNo, status: toFeedbackStatus(status), comment }] : [],
    )
    .sort((a, b) => a.step - b.step);

// 처음 학습 결과 { step2: 'GOOD', ... } → 화면용 (주간 테스트만 있어요. 비어 있으면 비교할 게 없어서 null)
const toPreviousResults = (results: FeedbackResponse['previousStepResults']): StepResult[] | null => {
  const previous = Object.entries(results).flatMap(([key, status]) => {
    const step = Number(key.replace('step', ''));
    return isFeedbackStep(step) ? [{ step, status: toFeedbackStatus(status) }] : [];
  });
  return previous.length > 0 ? previous : null;
};

// AI 피드백 만들기: 부를 때마다 AI가 새로 만들고 서버에 쌓이므로 한 번만 불러야 해요.
export async function createFeedback(sessionId: number): Promise<FeedbackResultData> {
  const { data } = await apiClient.post<FeedbackResponse>(`${sessionPath(sessionId)}/feedback`, undefined, {
    timeout: AI_TIMEOUT_MS,
  });
  const feedbacks = toStepFeedbacks(data.feedbacks);
  // 서버는 AI가 실패해도 200(SKIPPED)으로 답해서, 여기서 실패로 바꿔요
  if (data.status !== 'DONE' || feedbacks.length === 0) throw new Error('AI가 피드백을 만들지 못했어요.');
  return { feedbacks, previousFeedbacks: toPreviousResults(data.previousStepResults) };
}
