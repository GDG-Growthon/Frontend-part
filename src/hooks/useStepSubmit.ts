import { useLearningStore } from '../stores/learningStore';
import { useLearningFlow } from './useLearningFlow';
import { useSubmit } from './useSubmit';

// STEP 답변을 서버에 저장하고, 성공했을 때만 다음으로 넘어가는 훅 (STEP 1~5 공통)
// 주간·월간 테스트는 아직 API가 없어서 저장하지 않고 바로 넘어가요. (이때 result는 null)
export function useStepSubmit() {
  const { mode } = useLearningFlow();
  const session = useLearningStore((state) => state.session);
  const { submit, ...rest } = useSubmit();

  const submitStep = <T>(request: (sessionId: number) => Promise<T>, onSuccess: (result: T | null) => void) => {
    if (mode !== 'LEARNING' || !session) {
      onSuccess(null);
      return;
    }
    submit(() => request(session.sessionId), onSuccess);
  };

  return { ...rest, submitStep };
}
