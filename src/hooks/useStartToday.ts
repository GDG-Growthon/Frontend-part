import { useNavigate } from 'react-router';
import { useLearningStore } from '../stores/learningStore';
import type { TestType } from '../types/home';

// 오늘의 학습·테스트 시작 (홈 '오늘의 학습', 학습기록 캘린더 '학습 시작하기'에서 함께 사용)
// 임시저장이 없어서 학습은 항상 처음(STEP 1)부터 시작해요.
export function useStartToday() {
  const navigate = useNavigate();
  const resetLearning = useLearningStore((state) => state.reset);

  const startLearning = () => {
    resetLearning();
    navigate('/learning/1');
  };

  const startTest = (testType: TestType) => {
    resetLearning();
    navigate(`/test/${testType === 'WEEKLY' ? 'weekly' : 'monthly'}/1`);
  };

  // 테스트 날이면 테스트, 아니면 학습
  const start = (testType: TestType | null) => (testType ? startTest(testType) : startLearning());

  return { startLearning, startTest, start };
}

// 시작 버튼 글자: 테스트 날 → 테스트 시작하기, 오늘 학습 끝냄 → 다시 학습하기, 그 외 → 학습 시작하기
export function getStartButtonText(testType: TestType | null, completed: boolean) {
  if (testType) return '테스트 시작하기';
  return completed ? '다시 학습하기' : '학습 시작하기';
}
