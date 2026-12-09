import { Navigate, useParams } from 'react-router';
import PagePlaceholder from '../../components/common/PagePlaceholder';

const TYPES = { weekly: '주간', monthly: '월간' } as const;
const STEPS = ['1', '2', '3', '4', '5'];

// 주간/월간 테스트 (/test/weekly/1, /test/monthly/3 등)
export default function TestStepPage() {
  const { type, step } = useParams();

  if (!type || !(type in TYPES) || !step || !STEPS.includes(step)) {
    return <Navigate to="/404" replace />;
  }

  const label = TYPES[type as keyof typeof TYPES];
  return <PagePlaceholder title={`${label} 테스트 STEP ${step}`} path={`/test/${type}/${step}`} />;
}
