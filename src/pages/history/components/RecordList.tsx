import { Link } from 'react-router';
import type { LearningRecord, RecordType } from '../../../types/history';
import { getRecordDetailPath } from '../recordPaths';
import styles from './RecordList.module.css';

const LABELS: Record<RecordType, string> = {
  LEARNING: '오늘의 문장 학습',
  WEEKLY_TEST: '주간 테스트',
  MONTHLY_TEST: '월간 테스트',
};

const ORDER: RecordType[] = ['LEARNING', 'WEEKLY_TEST', 'MONTHLY_TEST'];

// 캘린더에서 고른 날짜의 기록 목록 (피그마 캘린더/특정날짜 선택 475:11848)
// 줄을 누르면 그날 학습(테스트) 결과를 보여주는 상세 화면으로 가요.
export default function RecordList({ records }: { records: LearningRecord[] }) {
  const sorted = [...records].sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type));

  return (
    <ul className={styles.list}>
      {sorted.map((record) => (
        <li key={record.id}>
          <Link to={getRecordDetailPath(record)} className={styles.row}>
            <span className={styles.title}>
              <span className={`${styles.dot} ${record.type === 'LEARNING' ? styles.learningDot : styles.testDot}`} />
              {LABELS[record.type]}
            </span>
            <span className={styles.sentence}>
              문장
              <span className={styles.divider} aria-hidden />
              <span className={styles.sentenceText}>{record.sentence}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
