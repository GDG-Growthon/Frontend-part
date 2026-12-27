import arrowIcon from '../../../assets/icons/ic-arrow-right.svg';
import calendarIcon from '../../../assets/icons/ic-calendar.svg';
import Icon from '../../../components/common/Icon';
import { colors } from '../../../styles/theme';
import styles from './TodaySentenceCard.module.css';

interface TodaySentenceCardProps {
  label: string; // 오늘의 문장 / 12월 문장 (월간 테스트 날)
  sentence: string;
  onStart: () => void; // 오른쪽 → 버튼을 누르면 학습 시작
  startDisabled?: boolean; // 학습을 시작하는 중이면 버튼 막기
  className?: string;
}

// 오늘의 문장 파란 카드
// 피그마에서는 그림 한 장(image 7)이라, 문장을 매일 바꿔 넣을 수 있게 그림과 비슷하게 코드로 만들었어요.
// 문장 이름 칩은 누를 수 없고(꺾쇠 없음), → 버튼만 학습 시작으로 이어져요.
export default function TodaySentenceCard({ label, sentence, onStart, startDisabled, className }: TodaySentenceCardProps) {
  return (
    <section className={`${styles.card} ${className ?? ''}`} aria-label={label}>
      <span className={styles.chip}>
        <Icon src={calendarIcon} size={16} color={colors.white} />
        {label}
      </span>
      <p className={styles.sentence}>{sentence}</p>
      <p className={styles.guide}>이 문장에 대해 나의 생각을 표현해 보세요!</p>
      <button
        type="button"
        className={styles.startButton}
        aria-label={`${label} 학습 시작하기`}
        disabled={startDisabled}
        onClick={onStart}
      >
        <Icon src={arrowIcon} size={14} color={colors.gray.dark} />
      </button>
    </section>
  );
}
