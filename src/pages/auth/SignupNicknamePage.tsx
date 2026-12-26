import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { loginWithNickname } from '../../api/auth';
import { mockRememberSignup } from '../../api/mocks/auth';
import NoticeModal, { NOTICE_AUTO_CLOSE_MS } from '../../components/common/NoticeModal';
import TextField from '../../components/common/TextField';
import { useAuthStore } from '../../stores/authStore';
import { useNicknameInput } from '../../hooks/useNicknameInput';
import { getErrorMessage } from '../../utils/getErrorMessage';
import SignupStepFrame from './components/SignupStepFrame';

// 회원가입 3단계: 닉네임 (구글 이름이 미리 채워져 있어요)
// "다음 단계"를 누르면 가입을 마치고 완료 화면으로 가요.
export default function SignupNicknamePage() {
  const navigate = useNavigate();
  const signupDraft = useAuthStore((state) => state.signupDraft);
  const login = useAuthStore((state) => state.login);
  const { value: nickname, valid, fieldProps } = useNicknameInput(signupDraft?.googleName ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!signupDraft) return <Navigate to="/signup" replace />;

  const handleNext = async () => {
    setSubmitting(true);
    try {
      // TODO(API 연동): 마케팅 동의(signupDraft.marketingAgreed)를 저장하는 API가 생기면 함께 전송
      const user = await loginWithNickname({ nickname });
      mockRememberSignup(user.nickname);
      login(user);
      navigate('/signup/complete', { replace: true });
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
      setSubmitting(false);
    }
  };

  return (
    <SignupStepFrame
      step={3}
      title="닉네임을 정해주세요."
      description="수정 없이 넘어가면 아래 닉네임을 사용해요."
      nextDisabled={!valid || submitting}
      onNext={handleNext}
    >
      <TextField
        label="사용자명"
        placeholder="닉네임을 입력해 주세요."
        {...fieldProps}
      />

      <NoticeModal
        open={errorMessage !== null}
        title={errorMessage ?? ''}
        onClose={() => setErrorMessage(null)}
        autoCloseMs={NOTICE_AUTO_CLOSE_MS}
      />
    </SignupStepFrame>
  );
}
