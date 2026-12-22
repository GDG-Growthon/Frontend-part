import styles from './RecordSentenceCard.module.css';

const CIRCLES = ['circle1', 'circle2', 'circle3', 'circle4', 'circle5', 'circle6'];

interface RecordSentenceCardProps {
  label: string; // 오늘의 문장 / 다시 본 문장 / 12월 문장 (와이어프레임 기준, 12-22 사용자 확정)
  sentence: string;
}

// 기록 상세의 문장 카드 (피그마 '오늘의 문장' 495:14164)
// 배경의 연한 동그라미들은 피그마 값(색·투명도·크기·위치)을 그대로 옮겨 코드로 그렸어요.
export default function RecordSentenceCard({ label, sentence }: RecordSentenceCardProps) {
  return (
    <section className={styles.card} aria-label={label}>
      {/* 피그마 Group 337 동그라미 6개 (레이어 순서대로) */}
      {CIRCLES.map((name) => (
        <span key={name} className={`${styles.circle} ${styles[name]}`} aria-hidden />
      ))}
      <p className={styles.label}>{label}</p>
      <p className={styles.sentence}>“{sentence}”</p>
    </section>
  );
}
