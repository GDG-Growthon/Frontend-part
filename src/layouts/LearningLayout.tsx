import { useEffect, useState } from 'react';
import { Outlet, useNavigate, useParams } from 'react-router';
import ConfirmModal from '../components/common/ConfirmModal';
import StepProgress from '../components/common/StepProgress';
import LearningHeader from '../components/layout/LearningHeader';
import { mockLearning } from '../api/mocks/learning';
import { useLearningStore } from '../stores/learningStore';
import * as S from './LearningLayout.styles';

const LEARNING_TOTAL_STEPS = 5;

// 오늘의 문장 학습 STEP 1~5 공통 틀
// 상단바(뒤로가기 + 연속 학습일) + 진행률 + 학습 종료 모달
// 각 STEP 내용은 <Outlet /> 자리에 들어가요.
export default function LearningLayout() {
  const { step } = useParams();
  const navigate = useNavigate();
  const resetLearning = useLearningStore((state) => state.reset);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  // STEP이 바뀌면 화면 맨 위부터 보여주기
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  // 임시저장이 없어서 나가면 작성한 내용을 비우고 홈으로 이동
  const handleExit = () => {
    resetLearning();
    navigate('/home', { replace: true });
  };

  return (
    <S.Wrapper>
      <S.Background aria-hidden>
        <S.CircleTop />
        <S.CircleMiddle />
        <S.CircleBottom />
      </S.Background>

      <S.Content>
        <LearningHeader streak={mockLearning.streak} onBack={() => setExitModalOpen(true)} />
        <S.Body>
          <StepProgress current={Number(step)} total={LEARNING_TOTAL_STEPS} />
          <Outlet />
        </S.Body>
      </S.Content>

      <ConfirmModal
        open={exitModalOpen}
        title={'학습을 종료하고\n나가시겠습니까?'}
        description="지금까지 작성한 내용이 사라져요."
        primaryText="학습 계속하기"
        secondaryText="나가기"
        onPrimary={() => setExitModalOpen(false)}
        onSecondary={handleExit}
      />
    </S.Wrapper>
  );
}
