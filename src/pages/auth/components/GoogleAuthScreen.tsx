import { useNavigate } from 'react-router';
import googleIcon from '../../../assets/icons/ic-google.svg';
import textiCheer from '../../../assets/images/character/texti-cheer.png'; // 주먹 쥐고 웃는 텍티
import ErrorModal from '../../../components/common/ErrorModal';
import AuthHeader from '../../../components/layout/AuthHeader';
import { getGoogleLoginUrl } from '../../../api/auth';
import { useAuthStore } from '../../../stores/authStore';
import { saveLoginEntry, type LoginEntry } from '../../../utils/loginEntry';
import styles from './GoogleAuthScreen.module.css';

interface GoogleAuthScreenProps {
  entry: LoginEntry; // 회원가입이면 게이지 1단계도 표시해요
  title: string; // 줄바꿈은 \n
}

// 기존 회원 로그인 / 신규 회원가입 첫 화면 (둘 다 구글 로그인 버튼 하나)
// 버튼을 누르면 구글로 나갔다가 /oauth/callback 으로 돌아와요. 그다음 갈 곳은 OAuthCallbackPage가 정해요.
export default function GoogleAuthScreen({ entry, title }: GoogleAuthScreenProps) {
  const navigate = useNavigate();
  const authError = useAuthStore((state) => state.authError);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);
  const isSignup = entry === 'SIGNUP';

  const handleGoogleLogin = () => {
    saveLoginEntry(entry);
    window.location.assign(getGoogleLoginUrl());
  };

  return (
    <>
      <AuthHeader onBack={() => navigate('/')} signupStep={isSignup ? 1 : undefined} />

      <section className={`${styles.body} ${isSignup ? styles.withGauge : ''}`}>
        <div className={styles.greeting}>
          <img className={styles.character} src={textiCheer} alt="" />
          <p className={styles.title}>{title}</p>
        </div>
        <button type="button" className={styles.googleButton} onClick={handleGoogleLogin}>
          <img src={googleIcon} alt="" width={27} height={27} />
          Google로 로그인하기
        </button>
      </section>

      <ErrorModal message={authError} onClose={clearAuthError} />
    </>
  );
}
