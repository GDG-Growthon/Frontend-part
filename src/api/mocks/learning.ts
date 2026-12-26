import type { StepFeedback } from '../../types/learning';

// 학습기록·레포트 가짜 데이터(mocks/history.ts, report.ts)에서 같이 쓰는 예시
export const mockLearning = {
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

// STEP 3 AI 역질문 예시 (문구는 피그마 디자인 예시)
export const MOCK_STEP3_QUESTION =
  '"나는 \'실패를 돌아봐야 성장한다\'는 말이 아직 잘 와닿지 않아. 단순히 운이 나빠서 실패한 경우도 있지 않을까? 네가 나에게 이해하기 쉽게 설명해 줄 수 있어?"';

// AI 피드백 예시 (STEP 2~5)
export const MOCK_FEEDBACK: StepFeedback[] = [
  {
    step: 2,
    status: 'GOOD',
    comment: "스스로 던진 질문에 대해 '타인과 비교 심리'라는 핵심 원인을 정확히 짚어 논리적으로 연결했어요.",
  },
  {
    step: 3,
    status: 'NEEDS_IMPROVEMENT',
    comment:
      '오프라인 만남이 어려운 학생들에게는 SNS가 위로가 된다는 역질문에 대해, 왜 결국 고립감으로 이어지는지 인과관계를 보완해 보세요.',
  },
  {
    step: 4,
    status: 'GOOD',
    comment:
      'SNS 사용 시간 조절이라는 핵심 주장과 이유, 시험 기간 공부 인증 게시물을 보고 위축됐던 구체적 사례가 모순 없이 이어졌어요.',
  },
  {
    step: 5,
    status: 'NEEDS_IMPROVEMENT',
    comment:
      '현재는 사례만 제시하고 글이 바로 끝나서 여운이 약해요. 마지막 문장에서 맨 앞의 핵심 주장을 다시 한번 강조하며 결론을 닫아주세요. 주장과 사례 사이에 둘을 이어 주는 문장을 한 줄 더 넣으면 듣는 사람이 흐름을 더 쉽게 따라갈 수 있어요.',
  },
];
