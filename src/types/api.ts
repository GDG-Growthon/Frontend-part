// 백엔드 API 요청·응답 타입 (필드 이름을 백엔드와 똑같이 맞춰요)
// 기준: 지금 배포된 서버의 명세 (/v3/api-docs). 화면용 타입은 types/home.ts, learning.ts 등에 따로 있어요.

// ---- 유저 ----
export interface UpdateNicknameRequest {
  nickname: string;
}

export interface UserResponse {
  userId: number;
  email: string;
  nickname: string | null; // 처음엔 구글 계정 이름이에요 (이름이 없는 계정이면 null)
  picture: string | null; // 구글 프로필 사진 주소 (쓰지 않아요. 프로필 사진은 기본 텍티 사진으로 정했어요)
  streakDays: number;
  isNewUser: boolean; // 아직 약관 동의를 마치지 않은 신규 회원
}

// ---- 문장 ----
export interface DailySentenceResponse {
  id: number;
  date: string; // 'YYYY-MM-DD'
  content: string;
}

// 월간 테스트 문장 (한 달에 하나, 모든 사용자가 같아요)
export interface MonthlySentenceResponse {
  id: number;
  testMonth: string; // 'YYYY-MM'
  content: string;
}

// ---- 홈 ----
export interface HomeResponse {
  streak: number;
  todayCompleted: boolean; // 오늘의 문장 학습만 세요 (주간·월간 테스트는 안 들어가요)
  testType: 'WEEKLY' | 'MONTHLY' | null; // 날짜로만 정해져서, 테스트를 끝내도 그날은 그대로예요
  completedCount: number;
  topWord: string | null; // 아직 서버가 항상 null을 줘요
}

// ---- 학습기록 ----
export interface LearningRecordResponse {
  id: number; // 학습 세션 id
  date: string; // 'YYYY-MM-DD' (학습·테스트를 한 날)
  type: LearningType;
  sentence: string;
}

export interface MonthRecordsResponse {
  records: LearningRecordResponse[]; // 완료한 기록만 와요
  todayTestType: 'WEEKLY' | 'MONTHLY' | null;
}

// 기록 상세의 STEP 한 개. 그 STEP에 없는 값은 null이에요
export interface RecordStepResponse {
  step: number;
  answer: string | null; // STEP 1·3·5 답변 (STEP 2·4는 아래처럼 나눠서도 와요)
  feedbackStatus: FeedbackStatusResponse | null; // STEP 1이거나 AI 피드백을 못 받았으면 null
  feedbackComment: string | null;
  // STEP 2
  question1: string | null;
  answer1: string | null;
  question2: string | null;
  answer2: string | null;
  // STEP 3 (AI 질문을 저장하기 전인 2026-12-27 저녁까지의 기록은 null)
  aiQuestion: string | null;
  // STEP 4 (월간 테스트는 content만, 나머지는 claim·reason·example)
  claim: string | null;
  reason: string | null;
  example: string | null;
  content: string | null;
  // STEP 5
  mode: 'SPEAKING' | 'WRITING' | null;
}

export interface RecordDetailResponse {
  sessionId: number;
  date: string; // 'YYYY-MM-DD'
  type: LearningType;
  sentence: string;
  steps: RecordStepResponse[]; // STEP 1~5
  previousStepResults: Record<string, FeedbackStatusResponse>; // 주간 테스트만, 그 외엔 빈 객체
}

// ---- 월간 레포트 ----
export interface MonthlyReportResponse {
  year: number;
  month: number; // 1~12
  completedCount: number; // 그 달에 완료한 오늘의 문장 학습 횟수
  longestStreak: number; // 그 달의 최장 연속 학습일
  topWord: string | null;
  topWords: { word: string; count: number }[]; // 많이 쓴 순서로 최대 4개
  steps: { step: number; good: number; needsWork: number; goodRate: number }[]; // 피드백을 받은 STEP만 와요 (STEP 1 포함)
}

// ---- 알림 ----
export interface NotificationResponse {
  id: number;
  type: 'LEARNING' | 'TEST' | 'REPORT';
  message: string;
  isRead: boolean;
  createdAt: string; // '2026-12-27T15:00:00' (시간대 정보는 없어요)
}

// ---- 학습 ----
export type LearningType = 'DAILY' | 'WEEKLY' | 'MONTHLY'; // 오늘의 학습 / 주간 테스트 / 월간 테스트

export interface StartSessionRequest {
  learningType: LearningType;
}

export interface SessionResponse {
  sessionId: number;
  dailySentenceId: number | null; // 월간 테스트면 null
  monthlySentenceId: number | null; // 월간 테스트만 값이 있어요
  learningType: LearningType;
  sentence: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  currentStep: number;
}

export interface Step1Request {
  explanation: string;
}

// 질문 1은 직접 쓰면 myQuestion, 시스템 질문을 고르면 templateQ1에 넣고 나머지는 null
export interface Step2Request {
  myQuestion: string | null;
  templateQ1: string | null;
  answer1: string;
  templateQ2: string;
  answer2: string;
}

export interface AiQuestionResponse {
  question: string;
}

export interface Step3Request {
  userAnswer: string;
}

// 오늘의 학습·주간 테스트는 3칸, 월간 테스트는 한 칸(content)만 보내요. 섞어 보내면 서버가 400으로 답해요.
export type Step4Request = { claim: string; reason: string; example: string } | { content: string };

export interface PresentationSituationResponse {
  situation: string;
}

export interface TranscribeResponse {
  text: string;
}

// 말하기면 speechText, 글쓰기면 writing에 넣고 나머지는 null
export interface Step5Request {
  mode: 'SPEAKING' | 'WRITING';
  writing: string | null;
  speechText: string | null;
}

export type FeedbackStatusResponse = 'GOOD' | 'NEEDS_WORK';

export interface FeedbackItemResponse {
  stepNo: number;
  status: FeedbackStatusResponse;
  comment: string;
  score: number;
}

export interface FeedbackResponse {
  status: 'DONE' | 'SKIPPED'; // SKIPPED: AI가 피드백을 만들지 못했어요 (200으로 오지만 feedbacks가 비어 있어요)
  totalScore: number | null;
  feedbacks: FeedbackItemResponse[];
  // 주간 테스트만: 같은 문장을 처음 학습했을 때 결과 ({ step2: 'GOOD', ... }). 그 외엔 빈 객체
  previousStepResults: Record<string, FeedbackStatusResponse>;
}
