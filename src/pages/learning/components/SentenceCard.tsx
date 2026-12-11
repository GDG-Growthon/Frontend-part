import styles from './SentenceCard.module.css';

interface SentenceCardProps {
  sentence: string; // 따옴표 없이 문장만
}

// STEP 1 "오늘의 문장" 파란 카드
export default function SentenceCard({ sentence }: SentenceCardProps) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>오늘의 문장</p>
      <p className={styles.sentence}>“{sentence}”</p>
    </div>
  );
}
