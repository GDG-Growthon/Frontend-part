import { Link } from 'react-router';
import bellIcon from '../../assets/icons/ic-bell.svg';
import bellDotIcon from '../../assets/icons/ic-bell-dot.svg';
import textiStudy from '../../assets/images/character/texti-study.png';
import { fetchHome } from '../../api/home';
import ErrorModal from '../../components/common/ErrorModal';
import NoticeModal from '../../components/common/NoticeModal';
import CircleBackground from '../../components/layout/CircleBackground';
import Header, { HeaderWordmark } from '../../components/layout/Header';
import { useAsyncData } from '../../hooks/useAsyncData';
import { getSentenceLabel } from '../../hooks/useLearningFlow';
import { useRefreshMe } from '../../hooks/useRefreshMe';
import { useStartToday } from '../../hooks/useStartToday';
import { useAuthStore } from '../../stores/authStore';
import HomeSkeleton from './components/HomeSkeleton';
import LearningStats from './components/LearningStats';
import StreakBanner from './components/StreakBanner';
import TodayLearning from './components/TodayLearning';
import TodaySentenceCard from './components/TodaySentenceCard';
import styles from './HomePage.module.css';

// 홈 (피그마 진입, 홈 화면 > 홈 421:8099 외 테스트 날·정보 없을 때 화면)
export default function HomePage() {
  const nickname = useAuthStore((state) => state.nickname);
  const streakDays = useAuthStore((state) => state.streakDays);
  const refreshMe = useRefreshMe();
  const { startSession, start, starting, startError, clearStartError } = useStartToday();
  const { status, data, errorMessage, retry } = useAsyncData(async () => {
    const [home] = await Promise.all([fetchHome(), refreshMe()]);
    return home;
  });

  return (
    <div className={styles.page}>
      <CircleBackground tone="strong" />

      <Header
        left={<HeaderWordmark />}
        right={
          <Link to="/notifications" aria-label="알림">
            <img src={data?.hasUnreadNotification ? bellDotIcon : bellIcon} alt="" width={24} height={24} />
          </Link>
        }
      />

      <div className={styles.content}>

        {status !== 'success' || !data ? (
          <HomeSkeleton />
        ) : (
          <>
            <StreakBanner streak={streakDays} />

            <div className={styles.hero}>
              <div className={styles.heroText}>
                <p className={styles.slogan}>생각은 깊게, 표현은 명확하게.</p>
                <p className={styles.sloganSub}>텍스톡과 함께 생각하는 힘을 키워보세요!</p>
              </div>
              <img className={styles.character} src={textiStudy} alt="" />
              <TodaySentenceCard
                className={styles.sentenceCard}
                label={getSentenceLabel(data.sentenceCard.mode)}
                sentence={data.sentenceCard.sentence}
                startDisabled={starting}
                onStart={() => startSession(data.sentenceCard.mode)}
              />
            </div>

            <TodayLearning
              testType={data.testType}
              completed={data.todayCompleted}
              startDisabled={starting}
              onStart={() => start(data.testType)}
            />

            <LearningStats
              nickname={nickname}
              topWord={data.stats.topWord}
              completedCount={data.stats.completedCount}
              streak={streakDays}
            />
          </>
        )}
      </div>

      <NoticeModal
        open={status === 'error'}
        title={errorMessage ?? ''}
        actionText="다시 시도"
        onAction={retry}
      />

      {/* 학습 시작 실패: 닫힌 뒤 버튼을 다시 누를 수 있어요 */}
      <ErrorModal message={startError} onClose={clearStartError} />
    </div>
  );
}
