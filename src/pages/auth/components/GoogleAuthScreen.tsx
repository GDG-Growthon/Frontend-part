import { useState } from 'react';
import { useNavigate } from 'react-router';
import googleIcon from '../../../assets/icons/ic-google.svg';
import textiCheer from '../../../assets/images/character/texti-cheer.png'; // 주먹 쥐고 웃는 텍티
import NoticeModal from '../../../components/common/NoticeModal';
import AuthHeader from '../../../components/layout/AuthHeader';
import { mockGoogleLogin } from '../../../api/mocks/auth';
import { useAuthStore } from '../../../stores/authStore';
import styles from './GoogleAuthScreen.module.css';

const ERROR_MODAL_AUTO_CLOSE_MS = 2000;

interface GoogleAuthScreenProps {
  title: string; // 줄바꿈은 \n
  signupStep?: 1; // 회원가입 화면이면 게이지 1단계 표시
}

// 기존 회원 로그인 / 신규 회원가입 첫 화면 (둘 다 구글 로그인 버튼 하나)
// - 이미 가입한 회원이면: 로그인하고 홈으로
// - 가입하지 않은 회원이면: 회원가입(약관 동의)으로
export default function GoogleAuthScreen({ title, signupStep }: GoogleAuthScreenProps) {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const startSignup = useAuthStore((state) => state.startSignup);
  const [loading, setLoading] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await mockGoogleLogin();
      if (result.isRegistered) {
        login(result.nickname);
        navigate('/home', { replace: true });
      } else {
        startSignup(result.googleName);
        navigate('/signup/terms');
      }
    } catch {
      setErrorOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeader onBack={() => navigate('/')} signupStep={signupStep} />

      <section className={`${styles.body} ${signupStep ? styles.withGauge : ''}`}>
        <div className={styles.greeting}>
          <img className={styles.character} src={textiCheer} alt="" />
          <p className={styles.title}>{title}</p>
        </div>
        <button type="button" className={styles.googleButton} onClick={handleGoogleLogin} disabled={loading}>
          <img src={googleIcon} alt="" width={27} height={27} />
          Google로 로그인하기
        </button>
      </section>

      {/* 오류 모달은 2초 뒤 저절로 닫혀요 (바깥을 눌러도 닫혀요) */}
      <NoticeModal
        open={errorOpen}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        onClose={() => setErrorOpen(false)}
        autoCloseMs={ERROR_MODAL_AUTO_CLOSE_MS}
      />
    </>
  );
}
