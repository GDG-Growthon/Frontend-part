import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import textiCheer from '../../assets/images/character/texti-cheer.png';
import { fetchMe } from '../../api/auth';
import TextiLoading from '../../components/common/TextiLoading';
import { useAuthStore } from '../../stores/authStore';
import { getErrorMessage } from '../../utils/getErrorMessage';

const LOGIN_CANCELED = 'access_denied'; // 사용자가 구글 화면에서 취소했을 때 백엔드가 주는 error 값

// 구글 로그인 후 돌아오는 주소
// - 성공(?token=...): 토큰 저장 → 내 정보 조회 → 신규 회원이면 약관 동의, 가입한 회원이면 홈으로
// - 취소(?error=access_denied): 조용히 로그인 화면으로
// - 실패(?error=그 밖의 값, 내 정보 조회 실패): 로그인 화면으로 돌아가서 오류 모달을 보여줘요
export default function OAuthCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const error = searchParams.get('error');

  useEffect(() => {
    let ignore = false; // 화면을 떠났으면 늦게 온 응답은 무시해요
    const { receiveToken, login, startSignup, endSession } = useAuthStore.getState();

    // 토큰이 주소창에 남지 않게 바로 지워요 (화면 이동 없이 주소만 바꿔요)
    window.history.replaceState(window.history.state, '', window.location.pathname);

    if (error === LOGIN_CANCELED) {
      navigate('/login', { replace: true });
      return;
    }

    const finishLogin = async () => {
      try {
        if (!token) throw new Error('구글 로그인에서 토큰을 받지 못했어요.');
        receiveToken(token);
        const user = await fetchMe();
        if (ignore) return;

        if (user.isNewUser) {
          startSignup(user.nickname ?? '');
          navigate('/signup/terms', { replace: true });
        } else {
          login(user);
          navigate('/home', { replace: true });
        }
      } catch (reason) {
        if (ignore) return;
        endSession(getErrorMessage(reason));
        navigate('/login', { replace: true });
      }
    };
    finishLogin();

    return () => {
      ignore = true;
    };
  }, [token, error, navigate]);

  return <TextiLoading character={textiCheer} title="지금 로그인하고 있어요" />;
}
