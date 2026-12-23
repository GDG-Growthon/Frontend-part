import styles from './SentenceCard.module.css';

interface SentenceCardProps {
  label: string; // 오늘의 문장 / '보완 필요'가 많았던 문장이에요. / 12월 문장
  sentence: string; // 따옴표 없이 문장만
}

// STEP 1 문장 파란 카드
export default function SentenceCard({ label, sentence }: SentenceCardProps) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.sentence}>“{sentence}”</p>
    </div>
  );
}
