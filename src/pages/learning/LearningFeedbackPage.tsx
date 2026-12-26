import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import NoticeModal from '../../components/common/NoticeModal';
import { createFeedback } from '../../api/learning';
import { mockRequestFeedback } from '../../api/mocks/learning';
import { useLearningFlow } from '../../hooks/useLearningFlow';
import { useLearningStore } from '../../stores/learningStore';
import type { FeedbackResultData } from '../../types/learning';
import FeedbackError from './feedback/FeedbackError';
import FeedbackLoading from './feedback/FeedbackLoading';
import FeedbackResult from './feedback/FeedbackResult';

type Status = 'loading' | 'success' | 'error';

const MAX_ATTEMPTS = 2; // 처음 요청 1번 + '피드백 다시 불러오기' 1번

/**
 * 학습·테스트 완료 (STEP 6 AI 피드백) 화면 /learning/feedback, /test/weekly/feedback, /test/monthly/feedback
 * STEP 5에서 'AI 피드백 받기'를 누르면 이 화면으로 와서 피드백을 요청해요.
 * 로딩 → 성공이면 결과, 실패면 오류 화면 → 다시 불러오기 1번 → 또 실패하면 홈 이동 모달
 */
export default function LearningFeedbackPage() {
  const navigate = useNavigate();
  const { mode } = useLearningFlow();
  const sessionId = useLearningStore((state) => state.session?.sessionId ?? null);
  const hasAnswers = useLearningStore((state) => state.step5 !== null);
  const resetLearning = useLearningStore((state) => state.reset);

  const [status, setStatus] = useState<Status>('loading');
  const [attempt, setAttempt] = useState(1); // 몇 번째 요청인지 (바뀌면 다시 요청)
  const [result, setResult] = useState<FeedbackResultData | null>(null);
  const [homeModalOpen, setHomeModalOpen] = useState(false);

  // 개발 모드(StrictMode)는 useEffect를 두 번 실행해서, 같은 시도면 보낸 요청을 다시 써요 (AI 피드백이 두 번 만들어지지 않게)
  const requestRef = useRef<{ attempt: number; promise: Promise<FeedbackResultData> } | null>(null);

  // 피드백 요청 (attempt가 바뀔 때마다)
  useEffect(() => {
    if (!hasAnswers) return;
    let ignore = false; // 화면을 떠났거나 다시 요청하면 이전 응답은 무시

    // 답변은 STEP마다 서버에 저장해 둬서 sessionId만 보내요. 주간·월간 테스트는 아직 API가 없어서 가짜예요.
    const request = async (): Promise<FeedbackResultData> => {
      if (mode !== 'LEARNING' || sessionId === null) return mockRequestFeedback(mode, attempt);
      return { feedbacks: await createFeedback(sessionId), previousFeedbacks: null };
    };
    if (requestRef.current?.attempt !== attempt) {
      requestRef.current = { attempt, promise: request() };
    }

    requestRef.current.promise
      .then((response) => {
        if (ignore) return;
        setResult(response);
        setStatus('success');
      })
      .catch(() => {
        if (ignore) return;
        setStatus('error');
        if (attempt >= MAX_ATTEMPTS) setHomeModalOpen(true);
      });
    return () => {
      ignore = true;
    };
  }, [attempt, hasAnswers, mode, sessionId]);

  const goHome = () => {
    navigate('/home', { replace: true });
    resetLearning();
  };

  const handleRetry = () => {
    setStatus('loading');
    setAttempt((prev) => prev + 1);
  };

  // 새로고침 등으로 답변이 없으면 피드백을 받을 수 없어서 홈으로
  if (!hasAnswers) return <Navigate to="/home" replace />;

  return (
    <>
      {status === 'loading' && <FeedbackLoading />}
      {status === 'success' && result && (
        <FeedbackResult feedbacks={result.feedbacks} previousFeedbacks={result.previousFeedbacks} onGoHome={goHome} />
      )}
      {status === 'error' && <FeedbackError onRetry={handleRetry} />}

      <NoticeModal
        open={homeModalOpen}
        title="AI 피드백을 불러오지 못했어요."
        actionText="홈으로 이동"
        onAction={goHome}
      />
    </>
  );
}
