import { Navigate, useNavigate } from 'react-router';
import logo from '../../assets/images/logo/logo.png';
import { useAuthStore } from '../../stores/authStore';
import styles from './SplashPage.module.css';

// 첫 화면 (피그마 landingpg): 로고 + 회원가입 / 로그인 버튼
// 이미 로그인한 사람은 바로 홈으로 보내요.
export default function SplashPage() {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  if (isLoggedIn) return <Navigate to="/home" replace />;

  return (
    <section className={styles.wrapper}>
      <img className={styles.logo} src={logo} alt="textalk" />
      <div className={styles.buttons}>
        <button type="button" className={styles.signupButton} onClick={() => navigate('/signup')}>
          회원가입
        </button>
        <button type="button" className={styles.loginButton} onClick={() => navigate('/login')}>
          로그인
        </button>
      </div>
    </section>
  );
}
