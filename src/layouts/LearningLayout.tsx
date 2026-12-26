import { useEffect, useState } from 'react';
import { Navigate, Outlet, useNavigate, useParams } from 'react-router';
import ConfirmModal from '../components/common/ConfirmModal';
import StepProgress from '../components/common/StepProgress';
import CircleBackground from '../components/layout/CircleBackground';
import LearningHeader from '../components/layout/LearningHeader';
import { LearningModeContext, useLearningFlow } from '../hooks/useLearningFlow';
import { useAuthStore } from '../stores/authStore';
import { useLearningStore } from '../stores/learningStore';
import type { LearningMode } from '../types/learning';
import { scrollAppToTop } from '../utils/scroll';
import * as S from './LearningLayout.styles';

const LEARNING_TOTAL_STEPS = 5;

// 오늘의 문장 학습·주간/월간 테스트 STEP 1~5 + 피드백(완료) 화면 공통 틀
// 상단바(뒤로가기 + 연속 학습일) + 진행률 + 종료 모달
// 각 STEP 내용은 <Outlet /> 자리에 들어가요. mode로 학습/주간/월간을 구분해요 (App.tsx).
export default function LearningLayout({ mode }: { mode: LearningMode }) {
  return (
    <LearningModeContext value={mode}>
      <LearningFrame />
    </LearningModeContext>
  );
}

function LearningFrame() {
  const { step } = useParams();
  const navigate = useNavigate();
  const { name, isStarted } = useLearningFlow();
  const streakDays = useAuthStore((state) => state.streakDays);
  const resetLearning = useLearningStore((state) => state.reset);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const isFinished = step === undefined; // /learning/feedback 처럼 STEP 번호가 없으면 마친 화면

  // STEP이 바뀌면 화면 맨 위부터 보여주기
  useEffect(() => {
    scrollAppToTop();
  }, [step]);

  // 임시저장이 없어서 나가면 작성한 내용을 비우고 홈으로 이동
  const handleExit = () => {
    resetLearning();
    navigate('/home', { replace: true });
  };

  // 학습 중에는 종료 모달, 학습을 마친 뒤에는 바로 홈으로
  const handleBack = () => (isFinished ? handleExit() : setExitModalOpen(true));

  // 새로고침하거나 주소로 바로 들어오면 학습 정보가 없어서 홈에서 다시 시작해요. (임시저장 없음)
  if (!isStarted) return <Navigate to="/home" replace />;

  return (
    <S.Wrapper>
      <CircleBackground tone="light" />

      <S.Content>
        <LearningHeader
          streak={streakDays}
          onBack={handleBack}
          progress={<StepProgress current={Number(step)} total={LEARNING_TOTAL_STEPS} finished={isFinished} />}
        />
        <S.Body>
          <Outlet />
        </S.Body>
      </S.Content>

      <ConfirmModal
        open={exitModalOpen}
        title={`${name}을 종료하고\n나가시겠습니까?`}
        description="지금까지 작성한 내용이 사라져요."
        primaryText={`${name} 계속하기`}
        secondaryText="나가기"
        onPrimary={() => setExitModalOpen(false)}
        onSecondary={handleExit}
      />
    </S.Wrapper>
  );
}
