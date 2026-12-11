import { create } from 'zustand';

// 오늘의 문장 학습에서 STEP별로 작성한 답변을 모아두는 곳
// 마지막 STEP에서 AI 피드백을 요청할 때 한꺼번에 꺼내 써요.
// 학습을 나가면 비워요. (STEP 5 답변은 해당 STEP을 만들 때 추가해요)

export interface Step4Answers {
  claim: string; // 핵심 주장
  reason: string; // 주장에 대한 이유
  example: string; // 경험 또는 사례
}

export interface Step2Answers {
  question1: string;
  isQuestion1Mine: boolean; // true: 직접 만든 질문, false: 시스템 질문을 고름
  answer1: string;
  question2: string; // 항상 시스템 질문
  answer2: string;
}

interface LearningState {
  step1Thought: string; // STEP 1 나의 생각
  step2: Step2Answers | null; // STEP 2 질문 2개 + 답변 2개
  step3: { aiQuestion: string; explanation: string } | null; // STEP 3 AI 질문 + 내 설명
  step4: Step4Answers | null; // STEP 4 핵심 주장·이유·사례
  setStep1Thought: (thought: string) => void;
  setStep2: (answers: Step2Answers) => void;
  setStep3: (answer: { aiQuestion: string; explanation: string }) => void;
  setStep4: (answers: Step4Answers) => void;
  reset: () => void; // 학습 종료 시 전부 비우기
}

const initialState = {
  step1Thought: '',
  step2: null,
  step3: null,
  step4: null,
};

export const useLearningStore = create<LearningState>((set) => ({
  ...initialState,
  setStep1Thought: (thought) => set({ step1Thought: thought }),
  setStep2: (answers) => set({ step2: answers }),
  setStep3: (answer) => set({ step3: answer }),
  setStep4: (answers) => set({ step4: answers }),
  reset: () => set(initialState),
}));
