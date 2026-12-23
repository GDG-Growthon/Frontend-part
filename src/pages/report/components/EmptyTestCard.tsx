import ReportCard from './ReportCard';
import styles from './EmptyTestCard.module.css';

interface EmptyTestCardProps {
  kind: '주간' | '월간';
}

// 그 달에 테스트 기록이 없을 때 (피그마 517:18669, 517:18728)
// 안내문은 '응하지' → '응시하지'로 고쳐 씀 (12-23 사용자 확정)
export default function EmptyTestCard({ kind }: EmptyTestCardProps) {
  return (
    <ReportCard className={styles.card}>
      <div className={styles.texts}>
        <p className={styles.title}>{kind} 테스트 정보가 없어요!</p>
        <p className={styles.description}>이번 달은 {kind} 테스트에 응시하지 않았어요.</p>
      </div>
      {kind === '주간' && (
        <div className={styles.criteria}>
          <p className={styles.criteriaTitle}>주간 테스트 제공 기준은 뭔가요?</p>
          <p className={styles.criteriaBody}>
            한 주에 오늘의 문장 학습을 <strong>2회 이상</strong> 완료하고
            <br />
            ‘보완 필요’ 가 있을 때 주간 테스트가 제공돼요!
          </p>
        </div>
      )}
    </ReportCard>
  );
}
