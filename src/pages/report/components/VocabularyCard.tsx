import type { VocabularyRank } from '../../../types/report';
import ReportCard from './ReportCard';
import styles from './VocabularyCard.module.css';

interface VocabularyCardProps {
  month: number;
  vocabulary: VocabularyRank[];
}

// 'N월 가장 많이 사용한 어휘' 1~4위 (두 개씩 두 줄)
export default function VocabularyCard({ month, vocabulary }: VocabularyCardProps) {
  return (
    <ReportCard title={`${month}월 가장 많이 사용한 어휘`} className={styles.card}>
      {/* 디자인에 없는 경우라 문구는 임시 */}
      {vocabulary.length === 0 && <p className={styles.empty}>아직 학습 기록이 없어요.</p>}
      <ol className={styles.chips}>
        {vocabulary.map((item, index) => (
          <li key={item.word} className={styles.chip}>
            <span className={styles.rank}>{index + 1}위</span>
            <span className={styles.word}>{item.word}</span>
            <span className={styles.count}>{item.count}회</span>
          </li>
        ))}
      </ol>
    </ReportCard>
  );
}
