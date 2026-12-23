import { useState } from 'react';
import { useNavigate } from 'react-router';
import { mockFetchMonthlyReport } from '../../api/mocks/report';
import NoticeModal from '../../components/common/NoticeModal';
import Skeleton from '../../components/common/Skeleton';
import CircleBackground from '../../components/layout/CircleBackground';
import Header, { HeaderBackButton, HeaderBrandTitle } from '../../components/layout/Header';
import { useAsyncData } from '../../hooks/useAsyncData';
import LearningReportTab from './components/LearningReportTab';
import MonthlyTestTab from './components/MonthlyTestTab';
import MonthSelector from './components/MonthSelector';
import ReportTabs, { type ReportTab } from './components/ReportTabs';
import VocabularyCard from './components/VocabularyCard';
import WeeklyTestTab from './components/WeeklyTestTab';
import styles from './ReportPage.module.css';

// 월간 레포트 (피그마 디자인완성 > 월간 레포트 517:18020)
// 마이페이지 '레포트 보러가기', 홈 '학습 현황 더보기'에서 와요. 탭바 없음.
// 이번 달부터 보여주고, 미래 달로는 못 넘어가요.
export default function ReportPage() {
  const navigate = useNavigate();
  const today = new Date();
  const [yearMonth, setYearMonth] = useState({ year: today.getFullYear(), month: today.getMonth() + 1 });
  const [tab, setTab] = useState<ReportTab>('LEARNING');
  const { year, month } = yearMonth;
  const { status, data, retry } = useAsyncData(() => mockFetchMonthlyReport(year, month), `${year}-${month}`);

  const isThisMonth = year === today.getFullYear() && month === today.getMonth() + 1;
  const moveMonth = (diff: number) => {
    const next = new Date(year, month - 1 + diff, 1);
    setYearMonth({ year: next.getFullYear(), month: next.getMonth() + 1 });
  };

  return (
    <div className={styles.page}>
      <CircleBackground tone="strong" />
      <Header left={<HeaderBackButton onClick={() => navigate(-1)} />} center={<HeaderBrandTitle accent="월간" main="레포트" />} />

      <div className={styles.content}>
        <MonthSelector
          year={year}
          month={month}
          onPrev={() => moveMonth(-1)}
          onNext={() => moveMonth(1)}
          nextDisabled={isThisMonth}
        />

        {status === 'loading' && <ReportSkeleton />}
        {status === 'success' && data && (
          <>
            <VocabularyCard month={month} vocabulary={data.vocabulary} />
            <section className={styles.tabSection}>
              <ReportTabs value={tab} onChange={setTab} />
              {tab === 'LEARNING' && <LearningReportTab report={data.learning} year={year} month={month} />}
              {tab === 'WEEKLY_TEST' && <WeeklyTestTab tests={data.weeklyTests} />}
              {tab === 'MONTHLY_TEST' && <MonthlyTestTab month={month} test={data.monthlyTest} />}
            </section>
          </>
        )}
      </div>

      <NoticeModal
        open={status === 'error'}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        actionText="다시 시도"
        onAction={retry}
      />
    </div>
  );
}

function ReportSkeleton() {
  return (
    <>
      <Skeleton height={114} radius={24} />
      <Skeleton height={42} radius={100} />
      <Skeleton height={122} radius={24} />
      <Skeleton height={300} radius={24} />
    </>
  );
}
