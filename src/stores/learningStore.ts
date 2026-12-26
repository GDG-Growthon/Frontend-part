import { create } from 'zustand';
import type { LearningMode } from '../types/learning';

// 오늘의 문장 학습·주간/월간 테스트에서 STEP별로 작성한 답변을 모아두는 곳
// 마지막 STEP에서 AI 피드백을 요청할 때 한꺼번에 꺼내 써요.
// 학습을 나가면 비워요.

export interface Step4Answers {
  claim: string; // 핵심 주장
  reason: string; // 주장에 대한 이유
  example: string; // 경험 또는 사례
}

// 월간 테스트 STEP 4: 템플릿 없이 주장·이유·사례를 한 칸에 써요
export interface Step4FreeAnswer {
  text: string;
}

export type Step4Answer = Step4Answers | Step4FreeAnswer;

export type ExpressMode = 'SPEAKING' | 'WRITING'; // 백엔드 Step5Request.mode 와 같은 값

export interface Step5Answer {
  mode: ExpressMode;
  text: string; // 작문 글, 또는 말하기를 글자로 바꾼 내용(고친 경우 고친 글)
}

export interface Step2Answers {
  question1: string;
  isQuestion1Mine: boolean; // true: 직접 만든 질문, false: 시스템 질문을 고름
  answer1: string;
  question2: string;
  isQuestion2Mine: boolean; // 월간 테스트만 true (두 번째 질문도 직접 만들어요). 그 외엔 시스템 질문
  answer2: string;
}

// 학습·테스트를 시작할 때 서버가 만들어 준 정보
export interface LearningSession {
  mode: LearningMode; // 오늘의 학습 / 주간 / 월간
  sessionId: number;
  sentence: string; // 오늘의 문장 또는 테스트 문장 (서버가 골라 줘요)
}

interface LearningState {
  session: LearningSession | null; // 시작하지 않았으면 null
  step1Thought: string; // STEP 1 나의 생각
  step2: Step2Answers | null; // STEP 2 질문 2개 + 답변 2개
  aiQuestion: string | null; // STEP 3 AI 역질문 (STEP 2를 저장한 뒤 서버에서 받아요)
  step3: { aiQuestion: string; explanation: string } | null; // STEP 3 AI 질문 + 내 설명
  step4: Step4Answer | null; // STEP 4 핵심 주장·이유·사례 (월간 테스트는 한 칸)
  presentationSituation: string | null; // STEP 5 발표 상황 (STEP 4를 저장할 때 서버에서 받아요)
  step5: Step5Answer | null; // STEP 5 말하기 또는 글쓰기
  setSession: (session: LearningSession) => void;
  setStep1Thought: (thought: string) => void;
  setStep2: (answers: Step2Answers) => void;
  setAiQuestion: (question: string) => void;
  setStep3: (answer: { aiQuestion: string; explanation: string }) => void;
  setStep4: (answers: Step4Answer) => void;
  setPresentationSituation: (situation: string) => void;
  setStep5: (answer: Step5Answer) => void;
  reset: () => void; // 학습 종료 시 전부 비우기
}

const initialState = {
  session: null,
  step1Thought: '',
  step2: null,
  aiQuestion: null,
  step3: null,
  step4: null,
  presentationSituation: null,
  step5: null,
};

export const useLearningStore = create<LearningState>((set) => ({
  ...initialState,
  setSession: (session) => set({ session }),
  setStep1Thought: (thought) => set({ step1Thought: thought }),
  setStep2: (answers) => set({ step2: answers }),
  setAiQuestion: (question) => set({ aiQuestion: question }),
  setStep3: (answer) => set({ step3: answer }),
  setStep4: (answers) => set({ step4: answers }),
  setPresentationSituation: (situation) => set({ presentationSituation: situation }),
  setStep5: (answer) => set({ step5: answer }),
  reset: () => set(initialState),
}));
