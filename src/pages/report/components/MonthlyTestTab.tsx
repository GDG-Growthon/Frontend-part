import FeedbackCard from '../../../components/common/FeedbackCard';
import QuoteSentenceCard from '../../../components/common/QuoteSentenceCard';
import type { MonthlyTestRecord } from '../../../types/report';
import EmptyTestCard from './EmptyTestCard';
import styles from './MonthlyTestTab.module.css';

interface MonthlyTestTabProps {
  month: number;
  test: MonthlyTestRecord | null;
}

// '월간 테스트' 탭: 문장 카드 + STEP별 피드백 카드 (피그마 517:18021)
// 카드 제목은 디자인의 '이달의 문장' 대신 'N월 문장' (12-23 사용자 확정, 기록 상세와 같게)
export default function MonthlyTestTab({ month, test }: MonthlyTestTabProps) {
  if (!test) return <EmptyTestCard kind="월간" />;

  return (
    <div className={styles.body}>
      <QuoteSentenceCard label={`${month}월 문장`} sentence={test.sentence} />
      <div className={styles.cards}>
        {test.feedbacks.map((feedback) => (
          <FeedbackCard key={feedback.step} feedback={feedback} />
        ))}
      </div>
    </div>
  );
}
