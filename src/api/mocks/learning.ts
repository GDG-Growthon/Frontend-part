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
