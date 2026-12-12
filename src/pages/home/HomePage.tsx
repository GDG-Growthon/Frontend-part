import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import bellIcon from '../../assets/icons/ic-bell.svg';
import bellDotIcon from '../../assets/icons/ic-bell-dot.svg';
import wordmark from '../../assets/images/logo/logo-wordmark.png';
import textiStudy from '../../assets/images/character/texti-study.png';
import { mockFetchHome } from '../../api/mocks/home';
import NoticeModal from '../../components/common/NoticeModal';
import { useAuthStore } from '../../stores/authStore';
import { useLearningStore } from '../../stores/learningStore';
import type { HomeData } from '../../types/home';
import HomeSkeleton from './components/HomeSkeleton';
import LearningStats from './components/LearningStats';
import StreakBanner from './components/StreakBanner';
import TodayLearning from './components/TodayLearning';
import TodaySentenceCard from './components/TodaySentenceCard';
import styles from './HomePage.module.css';

type Status = 'loading' | 'success' | 'error';

// 홈 (피그마 진입, 홈 화면 > 홈 421:8099 외 테스트 날·정보 없을 때 화면)
export default function HomePage() {
  const navigate = useNavigate();
  const nickname = useAuthStore((state) => state.nickname);
  const resetLearning = useLearningStore((state) => state.reset);
  const [status, setStatus] = useState<Status>('loading');
  const [data, setData] = useState<HomeData | null>(null);
  const [attempt, setAttempt] = useState(0); // 다시 시도할 때마다 +1 → 다시 불러오기

  useEffect(() => {
    let ignore = false;
    mockFetchHome()
      .then((result) => {
        if (ignore) return;
        setData(result);
        setStatus('success');
      })
      .catch(() => {
        if (!ignore) setStatus('error');
      });
    return () => {
      ignore = true;
    };
  }, [attempt]);

  const handleRetry = () => {
    setStatus('loading');
    setAttempt((prev) => prev + 1);
  };

  // 오늘의 문장 학습 시작 (임시저장이 없어서 항상 처음부터)
  const startLearning = () => {
    resetLearning();
    navigate('/learning/1');
  };

  const startTest = () => {
    if (!data?.testType) return;
    navigate(`/test/${data.testType === 'WEEKLY' ? 'weekly' : 'monthly'}/1`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.background} aria-hidden>
        <span className={styles.circleTop} />
        <span className={styles.circleBottom} />
        <span className={styles.circleMiddle} />
      </div>

      <div className={styles.content}>
        <header className={styles.header}>
          <img className={styles.wordmark} src={wordmark} alt="textalk" />
          <Link to="/notifications" aria-label="알림">
            <img src={data?.hasUnreadNotification ? bellDotIcon : bellIcon} alt="" width={24} height={24} />
          </Link>
        </header>

        {status !== 'success' || !data ? (
          <HomeSkeleton />
        ) : (
          <>
            <StreakBanner streak={data.streak} />

            <div className={styles.hero}>
              <div className={styles.heroText}>
                <p className={styles.slogan}>생각은 깊게, 표현은 명확하게.</p>
                <p className={styles.sloganSub}>텍스톡과 함께 생각하는 힘을 키워보세요!</p>
              </div>
              <img className={styles.character} src={textiStudy} alt="" />
              <TodaySentenceCard className={styles.sentenceCard} sentence={data.todaySentence} onStart={startLearning} />
            </div>

            <TodayLearning
              testType={data.testType}
              completed={data.todayCompleted}
              onStartLearning={startLearning}
              onStartTest={startTest}
            />

            <LearningStats
              nickname={nickname}
              topWord={data.stats.topWord}
              completedCount={data.stats.completedCount}
              streak={data.streak}
            />
          </>
        )}
      </div>

      <NoticeModal
        open={status === 'error'}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        actionText="다시 시도"
        onAction={handleRetry}
      />
    </div>
  );
}
