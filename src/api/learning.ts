import type { SessionResponse } from '../types/api';
import { apiClient } from './client';

// 오늘의 학습 API

// 학습 시작: 서버에 학습 세션(학습 한 번의 기록)을 만들어요. 이후 STEP 저장은 받은 sessionId로 해요.
// TODO(API 연동): 구글 로그인이 배포되면 서버가 토큰으로 유저를 알아서 userId를 보내지 않아요.
export async function createSession(userId: number): Promise<SessionResponse> {
  const { data } = await apiClient.post<SessionResponse>('/api/learning/sessions', undefined, { params: { userId } });
  return data;
}
