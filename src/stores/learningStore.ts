import { create } from 'zustand';

// 오늘의 문장 학습에서 STEP별로 작성한 답변을 모아두는 곳
// 마지막 STEP에서 AI 피드백을 요청할 때 한꺼번에 꺼내 써요.
// 임시저장 기능이 없어서 새로고침하거나 학습을 나가면 사라져요.
// (STEP 2~5 답변은 해당 STEP을 만들 때 추가해요)

interface LearningState {
  step1Thought: string; // STEP 1 나의 생각
  setStep1Thought: (thought: string) => void;
  reset: () => void; // 학습 종료 시 전부 비우기
}

const initialState = {
  step1Thought: '',
};

export const useLearningStore = create<LearningState>((set) => ({
  ...initialState,
  setStep1Thought: (thought) => set({ step1Thought: thought }),
  reset: () => set(initialState),
}));
