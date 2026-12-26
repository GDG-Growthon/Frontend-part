import { useEffect, useEffectEvent, useState } from 'react';
import { getErrorMessage } from '../utils/getErrorMessage';

export type AsyncStatus = 'loading' | 'success' | 'error';

interface Result<T> {
  requestKey: string;
  data?: T;
  errorMessage?: string; // 실패했을 때만 값이 있어요
}

// 화면에 들어올 때 서버(일부는 아직 가짜 API)에서 데이터를 불러오는 공통 훅 (홈, 학습기록, 알림 등)
// - status: 'loading'(불러오는 중) / 'success' / 'error'
// - key가 바뀌면 다시 불러와요 (예: 캘린더에서 달을 넘길 때 '2026-11')
// - errorMessage: 실패했을 때 오류 모달에 보여줄 문구
// - retry(): 오류 모달의 '다시 시도'
// - updateData(): 불러온 목록을 화면에서 바로 고칠 때 (예: 알림 삭제)
export function useAsyncData<T>(fetcher: () => Promise<T>, key = '') {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result<T> | null>(null);
  const requestKey = `${key}#${attempt}`;

  // fetcher가 화면이 다시 그려질 때마다 새로 만들어져도 다시 불러오지 않게 (key가 바뀔 때만)
  const load = useEffectEvent(() => fetcher());

  useEffect(() => {
    let ignore = false;
    load()
      .then((data) => {
        if (!ignore) setResult({ requestKey, data });
      })
      .catch((error: unknown) => {
        if (!ignore) setResult({ requestKey, errorMessage: getErrorMessage(error) });
      });
    return () => {
      ignore = true;
    };
  }, [requestKey]);

  const isCurrent = result?.requestKey === requestKey;
  const errorMessage = isCurrent ? (result.errorMessage ?? null) : null;
  const status: AsyncStatus = !isCurrent ? 'loading' : errorMessage !== null ? 'error' : 'success';

  return {
    status,
    data: isCurrent && errorMessage === null ? (result.data as T) : null,
    errorMessage,
    retry: () => setAttempt((prev) => prev + 1),
    updateData: (updater: (prev: T) => T) =>
      setResult((prev) => (prev?.data !== undefined ? { ...prev, data: updater(prev.data) } : prev)),
  };
}
