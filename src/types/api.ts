// 백엔드 API 요청·응답 타입 (필드 이름을 백엔드와 똑같이 맞춰요)
// 기준: 지금 배포된 서버의 명세 (/v3/api-docs). 화면용 타입은 types/home.ts, learning.ts 등에 따로 있어요.

// ---- 유저 ----
export interface LoginRequest {
  nickname: string;
}

export interface UserResponse {
  userId: number;
  nickname: string;
  streakDays: number;
}

// ---- 문장 ----
export interface DailySentenceResponse {
  id: number;
  date: string; // 'YYYY-MM-DD'
  content: string;
}

// ---- 학습 ----
export interface SessionResponse {
  sessionId: number;
  dailySentenceId: number;
  sentence: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  currentStep: number;
}
