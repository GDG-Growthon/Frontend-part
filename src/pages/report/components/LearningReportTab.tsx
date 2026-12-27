import type { ReactNode } from 'react';
import type { LearningReport, ReportStep } from '../../../types/report';
import { FEEDBACK_STEP_TITLES } from '../../../utils/feedbackSummary';
import { summarizeLearning, toPercent } from '../reportStats';
import ReportCard from './ReportCard';
import { ConvertWords, StatusWord } from './StatusWord';
import styles from './LearningReportTab.module.css';

interface LearningReportTabProps {
  report: LearningReport;
  year: number;
  month: number;
}

// '오늘의 문장' 탭: 학습 횟수 + 핵심 요약 3개 + 단계별 비율 분포
export default function LearningReportTab({ report, year, month }: LearningReportTabProps) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const summary = summarizeLearning(report.steps, report.completedCount);

  return (
    <>
      <ReportCard title={<span className={styles.statTitle}>오늘의 문장 학습</span>}>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <p>
              <span className={`${styles.statValue} ${styles.blue}`}>{report.completedCount}</span>
              <span className={styles.statUnit}>회</span>
            </p>
            <p className={styles.statLabel}>
              {daysInMonth}일 중 {report.learnedDays}일
            </p>
          </div>
          <span className={styles.divider} aria-hidden />
          <div className={styles.stat}>
            <p>
              <span className={`${styles.statValue} ${styles.violet}`}>{report.longestStreak}</span>
              <span className={styles.statUnit}>일</span>
            </p>
            <p className={styles.statLabel}>최장 연속 학습</p>
          </div>
        </div>
      </ReportCard>

      <section className={styles.summary}>
        <h3 className={styles.sectionTitle}>오늘의 문장 핵심 요약</h3>
        <SummaryCard
          chip={
            <>
              <StatusWord status="NEEDS_IMPROVEMENT" />이 가장 많았던 단계
            </>
          }
          chipTone="improve"
          step={summary.improve.step}
          meta={<StatusWord status="NEEDS_IMPROVEMENT" />}
          count={summary.improve.count}
          total={summary.improve.total}
          barTone="improve"
        />
        <SummaryCard
          chip={
            <>
              <StatusWord status="GOOD" />이 가장 많았던 단계
            </>
          }
          chipTone="good"
          step={summary.good.step}
          meta={<StatusWord status="GOOD" />}
          count={summary.good.count}
          total={summary.good.total}
          barTone="good"
        />
        <SummaryCard
          chip={
            <>
              <ConvertWords /> 전환이 가장 많았던 단계
            </>
          }
          chipTone="neutral"
          step={summary.converted.step}
          meta={<ConvertWords />}
          count={summary.converted.count}
          total={summary.converted.total}
          barTone="convert"
        />

        {/* 단계별 비율 분포 (디자인의 복사된 칩·숫자는 빼기로 12-23 사용자 확정) */}
        <ReportCard>
          <h4 className={`${styles.cardTitle} ${styles.plainTitle}`}>단계별 비율 분포</h4>
          <ul className={styles.ratioList}>
            {report.steps.map((s) => (
              <li key={s.step} className={styles.ratioRow}>
                <div className={styles.ratioHead}>
                  <span className={styles.stepChip}>STEP {s.step}</span>
                  <span className={styles.legend}>
                    <span className={`${styles.dot} ${styles.dotGood}`} aria-hidden />
                    잘한 점
                    <span className={`${styles.dot} ${styles.dotImprove}`} aria-hidden />
                    개선할 점
                  </span>
                </div>
                <div className={`${styles.ratioBar} ${s.good + s.improve === 0 ? styles.ratioEmpty : ''}`}>
                  <span className={styles.ratioGood} style={{ width: `${toPercent(s.good, s.good + s.improve)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </ReportCard>
      </section>
    </>
  );
}

interface SummaryCardProps {
  chip: ReactNode;
  chipTone: 'improve' | 'good' | 'neutral';
  step: ReportStep;
  meta: ReactNode;
  count: number;
  total: number;
  barTone: 'improve' | 'good' | 'convert';
}

// 핵심 요약 카드: 칩 + 'STEP N 제목' + 횟수 + 막대
function SummaryCard({ chip, chipTone, step, meta, count, total, barTone }: SummaryCardProps) {
  return (
    <ReportCard>
      <span className={`${styles.chip} ${styles[chipTone]}`}>{chip}</span>
      <div className={styles.cardHead}>
        <h4 className={styles.cardTitle}>
          {/* 한 번도 없으면 특정 STEP을 고를 수 없어요 (디자인에 없는 경우라 문구는 임시) */}
          {count > 0 ? `STEP ${step} ${FEEDBACK_STEP_TITLES[step]}` : '아직 없어요'}
        </h4>
        <span className={styles.meta}>
          {meta}
          <span className={styles.count}>
            {count}/{total}
          </span>
        </span>
      </div>
      <div className={styles.bar}>
        <span className={`${styles.barFill} ${styles[barTone]}`} style={{ width: `${toPercent(count, total)}%` }} />
      </div>
    </ReportCard>
  );
}
