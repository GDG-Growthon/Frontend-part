import { useLearningStore } from '../stores/learningStore';
import { useSubmit } from './useSubmit';

// STEP 답변을 서버에 저장하고, 성공했을 때만 다음으로 넘어가는 훅 (STEP 1~5 공통)
// 오늘의 학습·주간/월간 테스트 모두 시작할 때 받은 sessionId로 저장해요.
export function useStepSubmit() {
  const session = useLearningStore((state) => state.session);
  const { submit, ...rest } = useSubmit();

  const submitStep = <T>(request: (sessionId: number) => Promise<T>, onSuccess: (result: T) => void) => {
    if (!session) return; // LearningLayout이 막아 줘서 학습 화면에서는 항상 있어요
    submit(() => request(session.sessionId), onSuccess);
  };

  return { ...rest, submitStep };
}
