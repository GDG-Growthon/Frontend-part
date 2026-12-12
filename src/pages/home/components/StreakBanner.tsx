import logoSymbol from '../../../assets/images/logo/logo-symbol.png';
import styles from './StreakBanner.module.css';

interface StreakBannerProps {
  streak: number;
}

// 홈 맨 위 연속 학습 띠
export default function StreakBanner({ streak }: StreakBannerProps) {
  return (
    <div className={styles.banner}>
      <img className={styles.logo} src={logoSymbol} alt="" />
      <p className={styles.texts}>
        <strong className={styles.streak}>연속 학습 {streak}일째!</strong>
        <span className={styles.message}>{streak > 0 ? '오늘도 연속 학습을 이어가 볼까요?' : '학습을 시작해볼까요?'}</span>
      </p>
    </div>
  );
}
