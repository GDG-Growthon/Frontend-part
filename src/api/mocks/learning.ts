import type { StepFeedback } from '../../types/learning';

// 레포트 가짜 데이터(mocks/report.ts)와 컴포넌트 확인 화면(/dev)에서 쓰는 예시
export const mockLearning = {
  sentence: '실패는 성공의 어머니다.', // 오늘의 문장
};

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
