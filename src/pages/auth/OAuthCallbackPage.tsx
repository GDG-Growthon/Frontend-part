import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { fetchMe } from '../../api/auth';
import { useAuthStore } from '../../stores/authStore';
import { getErrorMessage } from '../../utils/getErrorMessage';
import { getLoginEntry } from '../../utils/loginEntry';
import styles from './OAuthCallbackPage.module.css';

// 구글 로그인 후 돌아오는 주소 (/oauth/callback?token=...)
// 토큰 저장 → 내 정보 조회 → 로그인이면 홈, 회원가입이면 약관 동의로
// 실패하면 시작했던 화면(로그인·회원가입)으로 돌아가서 오류 모달을 보여줘요.
export default function OAuthCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    let ignore = false; // 화면을 떠났으면 늦게 온 응답은 무시해요
    const { receiveToken, login, startSignup, endSession } = useAuthStore.getState();
    const isSignup = getLoginEntry() === 'SIGNUP';

    // 토큰이 주소창에 남지 않게 바로 지워요 (화면 이동 없이 주소만 바꿔요)
    window.history.replaceState(window.history.state, '', window.location.pathname);

    const finishLogin = async () => {
      try {
        if (!token) throw new Error('구글 로그인에서 토큰을 받지 못했어요.');
        receiveToken(token);
        const user = await fetchMe();
        if (ignore) return;

        if (isSignup) {
          startSignup(user.nickname ?? '');
          navigate('/signup/terms', { replace: true });
        } else {
          login(user);
          navigate('/home', { replace: true });
        }
      } catch (error) {
        if (ignore) return;
        endSession(getErrorMessage(error));
        navigate(isSignup ? '/signup' : '/login', { replace: true });
      }
    };
    finishLogin();

    return () => {
      ignore = true;
    };
  }, [token, navigate]);

  return (
    <p className={styles.message} role="status">
      로그인하고 있어요...
    </p>
  );
}
