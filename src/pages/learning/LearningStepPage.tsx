import { Navigate, useParams } from 'react-router';
import PagePlaceholder from '../../components/common/PagePlaceholder';

const STEPS = ['1', '2', '3', '4', '5'];

// 오늘의 문장 학습 STEP 1~5 (/learning/1 ~ /learning/5)
export default function LearningStepPage() {
  const { step } = useParams();

  // 없는 단계(/learning/9 등)로 들어오면 404로 보냄
  if (!step || !STEPS.includes(step)) {
    return <Navigate to="/404" replace />;
  }

  return <PagePlaceholder title={`오늘의 문장 학습 STEP ${step}`} path={`/learning/${step}`} />;
}
