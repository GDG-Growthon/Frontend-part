import arrowIcon from '../../../assets/icons/ic-arrow-right.svg';
import Icon from '../../../components/common/Icon';
import { colors } from '../../../styles/theme';
import type { WeeklyTestRecord } from '../../../types/report';
import { summarizeWeekly, toPercent } from '../reportStats';
import EmptyTestCard from './EmptyTestCard';
import ReportCard from './ReportCard';
import { StatusWord } from './StatusWord';
import styles from './WeeklyTestTab.module.css';

// '주간 테스트' 탭: 결과 요약 + 주차별 카드 (피그마 517:18255)
export default function WeeklyTestTab({ tests }: { tests: WeeklyTestRecord[] }) {
  if (tests.length === 0) return <EmptyTestCard kind="주간" />;
  const result = summarizeWeekly(tests);

  return (
    <>
      <ReportCard title={<span className={styles.resultTitle}>주간 테스트 결과</span>}>
        <div className={styles.resultBoxes}>
          <div className={`${styles.resultBox} ${styles.improveBox}`}>
            <p className={styles.resultLabel}>개선할 점</p>
            <p>
              <span className={styles.resultValue}>{toPercent(result.improveAfter, result.total)}</span>
              <span className={styles.resultUnit}>%</span>
            </p>
            <p className={styles.resultDescription}>
              총 {result.total}단계 중 {result.improveAfter}단계가 보완이 필요했어요.
            </p>
          </div>
          <div className={`${styles.resultBox} ${styles.goodBox}`}>
            <p className={styles.resultLabel}>잘한 점</p>
            <p>
              <span className={styles.resultValue}>{toPercent(result.converted, result.improveBefore)}</span>
              <span className={styles.resultUnit}>%</span>
            </p>
            <p className={styles.resultDescription}>
              ‘개선할 점’이었던 {result.improveBefore}단계 중 {result.converted}단계가 ‘잘한 점’으로 전환!
            </p>
          </div>
        </div>
      </ReportCard>

      <section className={styles.weeks}>
        <h3 className={styles.sectionTitle}>주차별 주제 &amp; 단계 개선 비교</h3>
        {tests.map((test) => (
          <WeekCard key={test.week} test={test} />
        ))}
      </section>
    </>
  );
}

// N주차 카드: 문장 + S2~S5 칸 (윗줄 = 처음 학습 때, 아랫줄 = 테스트 결과)
function WeekCard({ test }: { test: WeeklyTestRecord }) {
  const improveCount = test.steps.filter((s) => s.before === 'NEEDS_IMPROVEMENT').length;

  return (
    <ReportCard>
      <div className={styles.weekHead}>
        <p className={styles.weekTitle}>
          <span className={styles.week}>{test.week}주차</span>
          <span className={styles.date}>{test.date.slice(5).replace('-', '.')}</span>
        </p>
        <span className={styles.improveChip}>
          <StatusWord status="NEEDS_IMPROVEMENT" />
          <span className={styles.improveCount}>{improveCount}개</span>
        </span>
      </div>
      <p className={styles.sentence}>“{test.sentence}”</p>
      <ul className={styles.steps}>
        {test.steps.map(({ step, before, after }) => {
          const wasImprove = before === 'NEEDS_IMPROVEMENT';
          return (
            <li key={step} className={`${styles.stepTile} ${wasImprove ? styles.wasImprove : ''}`}>
              <span className={styles.stepName}>S{step}</span>
              <span className={styles.stepResult}>
                {wasImprove ? <span className={styles.improveText}>보완</span> : <span className={styles.keepText}>유지</span>}
                <span className={styles.afterRow}>
                  {wasImprove && after === 'GOOD' && <Icon src={arrowIcon} size={12} color={colors.blue.normal} />}
                  {after === 'GOOD' ? (
                    <span className={styles.goodText}>잘함</span>
                  ) : (
                    <span className={styles.improveText}>보완</span>
                  )}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </ReportCard>
  );
}
