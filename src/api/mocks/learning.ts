// 오늘의 문장 학습 임시 데이터
// TODO(API 연동): 백엔드 API 명세가 나오면 api/ 아래 요청 함수로 교체해요.
// 아래 구조는 임시로 정한 것이라 실제 응답 구조와 다를 수 있어요.

export const mockLearning = {
  streak: 3, // 연속 학습 일수
  sentence: '실패는 성공의 어머니다.', // 오늘의 문장
};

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
