import Skeleton from '../../../components/common/Skeleton';
import styles from './HomeSkeleton.module.css';

// 홈을 불러오는 동안 보여주는 회색 사각형 (와이어프레임 '홈 화면 스켈레톤' 기준, 디자인 없음)
export default function HomeSkeleton() {
  return (
    <div className={styles.skeleton} aria-busy="true" aria-label="홈 화면을 불러오는 중">
      <Skeleton height={40} radius={18} />
      <div className={styles.hero}>
        <div className={styles.heroTexts}>
          <Skeleton width={170} height={20} />
          <Skeleton width={140} height={12} />
        </div>
        <Skeleton width={56} height={56} radius={16} />
      </div>
      <Skeleton height={102} radius={20} />

      <div className={styles.section}>
        <Skeleton width={110} height={22} />
        <div className={styles.stepsCard}>
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className={styles.step}>
              <Skeleton width={29} height={29} radius={15} />
              <Skeleton width={44} height={22} />
            </div>
          ))}
        </div>
        <Skeleton height={40} radius={12} />
      </div>

      <div className={styles.section}>
        <Skeleton width={160} height={22} />
        <Skeleton height={92} radius={18} />
      </div>
    </div>
  );
}
