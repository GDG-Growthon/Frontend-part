import { createContext, useContext } from 'react';
import { useNavigate } from 'react-router';
import { MOCK_TEST_SENTENCE } from '../api/mocks/learning';
import { useLearningStore } from '../stores/learningStore';
import type { LearningMode } from '../types/learning';

// 오늘의 문장 학습과 주간·월간 테스트는 같은 STEP 1~5 화면을 써요.
// 다른 부분만 여기 한 곳에 모아 두고, 각 STEP 화면은 useLearningFlow()로 꺼내 써요.
interface LearningModeConfig {
  basePath: string; // 주소 앞부분 (/learning/2, /test/weekly/2 …)
  name: string; // 종료 모달 문구 ('학습을 종료하고…', '테스트를 종료하고…')
  sentence: string | null; // STEP 1 문장 (null이면 학습을 시작할 때 서버가 준 문장) TODO(API 연동): 테스트 문장
  sentenceLabel: string; // STEP 1 문장 카드 제목 (와이어프레임 기준)
  showTips: boolean; // STEP 1·3 작성 TIP 박스 (월간 테스트는 없음)
  canPickQuestion: boolean; // STEP 2 '질문 보기'로 시스템 질문 고르기 (월간 테스트는 질문 2개 모두 직접)
  freeStructure: boolean; // STEP 4 템플릿 없이 한 칸에 쓰기 (월간 테스트)
}

const MODES: Record<LearningMode, LearningModeConfig> = {
  LEARNING: {
    basePath: '/learning',
    name: '학습',
    sentence: null,
    sentenceLabel: '오늘의 문장',
    showTips: true,
    canPickQuestion: true,
    freeStructure: false,
  },
  WEEKLY_TEST: {
    basePath: '/test/weekly',
    name: '테스트',
    sentence: MOCK_TEST_SENTENCE,
    sentenceLabel: '‘보완 필요’가 많았던 문장이에요.',
    showTips: true,
    canPickQuestion: true,
    freeStructure: false,
  },
  MONTHLY_TEST: {
    basePath: '/test/monthly',
    name: '테스트',
    sentence: MOCK_TEST_SENTENCE,
    sentenceLabel: `${new Date().getMonth() + 1}월 문장`,
    showTips: false,
    canPickQuestion: false,
    freeStructure: true,
  },
};

// LearningLayout이 지금 어떤 흐름인지 알려줘요 (App.tsx 라우트에서 mode 지정)
export const LearningModeContext = createContext<LearningMode>('LEARNING');

export function useLearningFlow() {
  const mode = useContext(LearningModeContext);
  const navigate = useNavigate();
  const session = useLearningStore((state) => state.session);
  const config = MODES[mode];

  return {
    mode,
    ...config,
    sentence: config.sentence ?? session?.sentence ?? '',
    isStarted: mode !== 'LEARNING' || session !== null, // 학습은 서버에 세션을 만들어야 시작한 거예요
    goToStep: (step: number) => navigate(`${config.basePath}/${step}`),
    goToFeedback: () => navigate(`${config.basePath}/feedback`),
  };
}
