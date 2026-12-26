import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { createSession } from '../api/learning';
import { useAuthStore } from '../stores/authStore';
import { useLearningStore } from '../stores/learningStore';
import type { TestType } from '../types/home';
import { getErrorMessage } from '../utils/getErrorMessage';

// 오늘의 학습·테스트 시작 (홈 '오늘의 학습', 학습기록 캘린더 '학습 시작하기'에서 함께 사용)
// 임시저장이 없어서 학습은 항상 처음(STEP 1)부터 시작해요.
// - starting: 서버에 학습을 만드는 중 (버튼을 막아서 두 번 시작되지 않게)
// - startError: 시작에 실패했을 때 오류 모달에 보여줄 문구 (없으면 null)
export function useStartToday() {
  const navigate = useNavigate();
  const userId = useAuthStore((state) => state.userId);
  const logout = useAuthStore((state) => state.logout);
  const resetLearning = useLearningStore((state) => state.reset);
  const setSession = useLearningStore((state) => state.setSession);
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);

  // 기다리는 동안 다른 화면으로 옮겼으면 응답이 와도 학습 화면으로 끌고 가지 않게
  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // 서버에 학습 세션을 만들고, 성공했을 때만 STEP 1로 가요.
  const startLearning = async () => {
    if (starting) return;
    if (userId === null) {
      logout(); // 유저 번호가 없으면 학습을 만들 수 없어서 다시 로그인하게 해요
      return;
    }
    setStarting(true);
    try {
      const { sessionId, sentence } = await createSession(userId);
      if (!mountedRef.current) return;
      resetLearning();
      setSession({ sessionId, sentence });
      navigate('/learning/1');
    } catch (error) {
      setStartError(getErrorMessage(error));
    } finally {
      setStarting(false);
    }
  };

  const startTest = (testType: TestType) => {
    resetLearning();
    navigate(`/test/${testType === 'WEEKLY' ? 'weekly' : 'monthly'}/1`);
  };

  // 테스트 날이면 테스트, 아니면 학습
  const start = (testType: TestType | null) => (testType ? startTest(testType) : startLearning());

  return { startLearning, startTest, start, starting, startError, clearStartError: () => setStartError(null) };
}

// 시작 버튼 글자: 테스트 날 → 테스트 시작하기, 오늘 학습 끝냄 → 다시 학습하기, 그 외 → 학습 시작하기
export function getStartButtonText(testType: TestType | null, completed: boolean) {
  if (testType) return '테스트 시작하기';
  return completed ? '다시 학습하기' : '학습 시작하기';
}
