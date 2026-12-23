import chevronIcon from '../../../assets/icons/ic-chevron-right.svg';
import Icon from '../../../components/common/Icon';
import { colors } from '../../../styles/theme';
import styles from './MonthSelector.module.css';

interface MonthSelectorProps {
  year: number;
  month: number;
  onPrev: () => void;
  onNext: () => void;
  nextDisabled: boolean; // 이번 달이면 다음 달로 못 넘어가요
}

// '< 2026년 1월 >' 알약 모양 월 선택
export default function MonthSelector({ year, month, onPrev, onNext, nextDisabled }: MonthSelectorProps) {
  return (
    <div className={styles.selector}>
      <button type="button" className={styles.arrow} aria-label="이전 달" onClick={onPrev}>
        <Icon src={chevronIcon} size={24} color={colors.blue.normal} className={styles.prevIcon} />
      </button>
      <p className={styles.title}>
        {year}년 {month}월
      </p>
      <button type="button" className={styles.arrow} aria-label="다음 달" onClick={onNext} disabled={nextDisabled}>
        <Icon src={chevronIcon} size={24} color={nextDisabled ? colors.gray.lighter : colors.blue.normal} />
      </button>
    </div>
  );
}
