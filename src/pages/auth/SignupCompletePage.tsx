import { Navigate, useNavigate } from 'react-router';
import textiStudy from '../../assets/images/character/texti-study.png';
import Button from '../../components/common/Button';
import AuthHeader from '../../components/layout/AuthHeader';
import { useAuthStore } from '../../stores/authStore';
import styles from './SignupCompletePage.module.css';

// 회원가입 완료 (뒤로 돌아갈 곳이 없어서 '<'는 뺐어요)
export default function SignupCompletePage() {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const clearSignup = useAuthStore((state) => state.clearSignup);

  if (!isLoggedIn) return <Navigate to="/" replace />;

  const handleGoHome = () => {
    clearSignup();
    navigate('/home', { replace: true });
  };

  return (
    <>
      <AuthHeader />
      <section className={styles.body}>
        <img className={styles.character} src={textiStudy} alt="" />
        <p className={styles.title}>{'회원가입이 완료되었어요.\n이제 텍티와 함께 학습을 시작해봐요!'}</p>
      </section>
      <div className={styles.footer}>
        <Button onClick={handleGoHome}>홈으로 가기</Button>
      </div>
    </>
  );
}
