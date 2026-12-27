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

export const findSystemQuestion = (text: string) =>
  SYSTEM_QUESTIONS.find((question) => question.text === text) ?? null;
