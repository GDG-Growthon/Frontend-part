import { useEffect, useRef, useState } from 'react';
import { getErrorMessage } from '../utils/getErrorMessage';

// 버튼을 눌러 서버에 요청을 보내는 공통 훅 (학습 시작, STEP 저장)
// - submitting: 요청 중 (버튼을 막아서 두 번 보내지 않게)
// - errorMessage: 실패했을 때 ErrorModal에 보여줄 문구 (없으면 null)
// - submit(요청, 성공했을 때 할 일): 성공했을 때만 두 번째 함수를 불러요
export function useSubmit() {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // 기다리는 동안 다른 화면으로 옮겼으면 응답이 와도 성공 처리(화면 이동 등)를 하지 않게
  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const submit = async <T>(request: () => Promise<T>, onSuccess: (result: T) => void) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const result = await request();
      if (mountedRef.current) onSuccess(result);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return { submitting, errorMessage, clearError: () => setErrorMessage(null), submit };
}
