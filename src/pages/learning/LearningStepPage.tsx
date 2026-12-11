import type { ReactNode } from 'react';
import { Navigate, useParams } from 'react-router';
import PagePlaceholder from '../../components/common/PagePlaceholder';
import Step1Understand from './steps/Step1Understand';
import Step2Question from './steps/Step2Question';
import Step3Explain from './steps/Step3Explain';
import Step4Structure from './steps/Step4Structure';

// 오늘의 문장 학습 STEP 1~5 (/learning/1 ~ /learning/5)
// 상단바·진행률·종료 모달은 layouts/LearningLayout 에 있고, 여기서는 STEP별 내용만 골라 보여줘요.
const STEP_PAGES: Record<string, ReactNode> = {
  '1': <Step1Understand />,
  '2': <Step2Question />,
  '3': <Step3Explain />,
  '4': <Step4Structure />,
  '5': <PagePlaceholder title="STEP 5 (준비 중)" path="/learning/5" />,
};

export default function LearningStepPage() {
  const { step } = useParams();

  // 없는 단계(/learning/9 등)로 들어오면 404로 보냄
  if (!step || !STEP_PAGES[step]) {
    return <Navigate to="/404" replace />;
  }

  return STEP_PAGES[step];
}
