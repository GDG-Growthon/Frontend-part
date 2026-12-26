import type {
  AiQuestionResponse,
  SessionResponse,
  Step1Request,
  Step2Request,
  Step3Request,
  Step4Request,
  Step5Request,
  TranscribeResponse,
} from '../types/api';
import { AI_TIMEOUT_MS, apiClient } from './client';

// 오늘의 학습 API (학습 시작 → STEP별 저장 → 최종 제출)

const sessionPath = (sessionId: number) => `/api/learning/sessions/${sessionId}`;

// 학습 시작: 서버에 학습 세션(학습 한 번의 기록)을 만들어요. 이후 STEP 저장은 받은 sessionId로 해요.
// TODO(API 연동): 구글 로그인이 배포되면 서버가 토큰으로 유저를 알아서 userId를 보내지 않아요.
export async function createSession(userId: number): Promise<SessionResponse> {
  const { data } = await apiClient.post<SessionResponse>('/api/learning/sessions', undefined, { params: { userId } });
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
