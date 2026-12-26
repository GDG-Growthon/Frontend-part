import { Route, Routes } from 'react-router';
import BasicLayout from './layouts/BasicLayout';
import TabBarLayout from './layouts/TabBarLayout';
import LearningLayout from './layouts/LearningLayout';
import AuthLayout from './layouts/AuthLayout';
import RequireAuth from './layouts/RequireAuth';
import SplashPage from './pages/splash/SplashPage';
import LoginPage from './pages/auth/LoginPage';
import SignupTermsPage from './pages/auth/SignupTermsPage';
import SignupPage from './pages/auth/SignupPage';
import SignupNicknamePage from './pages/auth/SignupNicknamePage';
import SignupCompletePage from './pages/auth/SignupCompletePage';
import OAuthCallbackPage from './pages/auth/OAuthCallbackPage';
import HomePage from './pages/home/HomePage';
import HistoryPage from './pages/history/HistoryPage';
import RecordDetailPage from './pages/history/RecordDetailPage';
import MyPage from './pages/mypage/MyPage';
import ProfileEditPage from './pages/mypage/ProfileEditPage';
import LearningStepPage from './pages/learning/LearningStepPage';
import LearningFeedbackPage from './pages/learning/LearningFeedbackPage';
import ReportPage from './pages/report/ReportPage';
import NotificationsPage from './pages/notifications/NotificationsPage';
import NotFoundPage from './pages/not-found/NotFoundPage';
import ComponentsPage from './pages/dev/ComponentsPage';

export default function App() {
  return (
    <Routes>
      {/* 하단 탭바 없는 화면 */}
      <Route element={<BasicLayout />}>
        {/* 로그인 전: 진입 화면 배경(반투명 원)을 AuthLayout이 깔아줘요 */}
        {/* 회원가입 순서: 구글 로그인 → 약관 동의 → 닉네임 → 완료 */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<SplashPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/signup/terms" element={<SignupTermsPage />} />
          <Route path="/signup/nickname" element={<SignupNicknamePage />} />
          <Route path="/signup/complete" element={<SignupCompletePage />} />
          {/* 구글 로그인 후 백엔드가 돌려보내는 주소 */}
          <Route path="/oauth/callback" element={<OAuthCallbackPage />} />
        </Route>

        {/* 학습, 테스트 등 (로그인해야 들어갈 수 있어요) */}
        <Route element={<RequireAuth />}>
          {/* 학습·테스트 STEP 1~5와 피드백 화면: 상단바·진행률·종료 모달을 LearningLayout이 감싸요 */}
          {/* 주간·월간 테스트도 같은 화면을 쓰고, 다른 부분은 hooks/useLearningFlow 에서 mode별로 정해요 */}
          <Route element={<LearningLayout mode="LEARNING" />}>
            <Route path="/learning/feedback" element={<LearningFeedbackPage />} />
            <Route path="/learning/:step" element={<LearningStepPage />} />
          </Route>
          <Route element={<LearningLayout mode="WEEKLY_TEST" />}>
            <Route path="/test/weekly/feedback" element={<LearningFeedbackPage />} />
            <Route path="/test/weekly/:step" element={<LearningStepPage />} />
          </Route>
          <Route element={<LearningLayout mode="MONTHLY_TEST" />}>
            <Route path="/test/monthly/feedback" element={<LearningFeedbackPage />} />
            <Route path="/test/monthly/:step" element={<LearningStepPage />} />
          </Route>
          <Route path="/report" element={<ReportPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
        </Route>

        {/* 개발용 공통 컴포넌트 미리보기 */}
        <Route path="/dev/components" element={<ComponentsPage />} />

        {/* 없는 주소 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* 하단 탭바 있는 화면 (로그인해야 들어갈 수 있어요) */}
      <Route element={<RequireAuth />}>
        <Route element={<TabBarLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
          {/* 학습기록 캘린더에서 기록 줄을 누르면 가는 상세 (type: learning | weekly | monthly) */}
          <Route path="/history/:type/:recordId" element={<RecordDetailPage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/profile" element={<ProfileEditPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
