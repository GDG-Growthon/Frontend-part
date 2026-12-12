import { Link } from 'react-router';
import calendarIcon from '../../../assets/icons/ic-calendar-active.svg';
import chevronIcon from '../../../assets/icons/ic-chevron-right.svg';
import Icon from '../../../components/common/Icon';
import { colors } from '../../../styles/theme';
import styles from './LearningStats.module.css';

interface LearningStatsProps {
  nickname: string;
  topWord: string | null; // 없으면 빈 칸
  completedCount: number;
  streak: number;
}

// 홈 'OO님의 학습 현황' (더보기 → 학습기록 탭)
export default function LearningStats({ nickname, topWord, completedCount, streak }: LearningStatsProps) {
  return (
    <section className={styles.section}>
      <div className={styles.titleRow}>
        <div className={styles.titleLeft}>
          <img src={calendarIcon} alt="" width={24} height={24} />
          <h2 className={styles.title}>{nickname}님의 학습 현황</h2>
        </div>
        <Link to="/history" className={styles.more}>
          더보기
          <Icon src={chevronIcon} size={15} color={colors.blue.normal} />
        </Link>
      </div>

      <div className={styles.card}>
        <div className={styles.item}>
          <span className={styles.wordChip}>{topWord}</span>
          <span className={styles.label}>한 달간 많이 쓴 단어</span>
        </div>
        <span className={styles.divider} aria-hidden />
        <div className={styles.item}>
          <span className={styles.value}>{completedCount}회</span>
          <span className={styles.label}>완료한 학습</span>
        </div>
        <span className={`${styles.divider} ${styles.dividerShort}`} aria-hidden />
        <div className={styles.item}>
          <span className={styles.value}>
            {streak}
            <span className={styles.unit}>일째</span>
          </span>
          <span className={styles.label}>연속 학습 중</span>
        </div>
      </div>
    </section>
  );
}
