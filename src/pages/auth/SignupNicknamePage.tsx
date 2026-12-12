import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { mockSignup } from '../../api/mocks/auth';
import NoticeModal from '../../components/common/NoticeModal';
import TextField from '../../components/common/TextField';
import { useAuthStore } from '../../stores/authStore';
import { checkNickname, NICKNAME_MAX } from '../../utils/validateNickname';
import SignupStepFrame from './components/SignupStepFrame';

const ERROR_MODAL_AUTO_CLOSE_MS = 2000;

// 회원가입 3단계: 닉네임 (구글 이름이 미리 채워져 있어요)
// "다음 단계"를 누르면 가입을 마치고 완료 화면으로 가요.
export default function SignupNicknamePage() {
  const navigate = useNavigate();
  const signupDraft = useAuthStore((state) => state.signupDraft);
  const login = useAuthStore((state) => state.login);
  const [nickname, setNickname] = useState(signupDraft?.googleName ?? '');
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);

  if (!signupDraft) return <Navigate to="/signup" replace />;

  const result = checkNickname(nickname, touched);

  const handleNext = async () => {
    setSubmitting(true);
    try {
      // TODO: 백엔드 회원가입 API가 생기면 닉네임 + 마케팅 동의(signupDraft.marketingAgreed) 전송
      await mockSignup(nickname);
      login(nickname);
      navigate('/signup/complete', { replace: true });
    } catch {
      setErrorOpen(true);
      setSubmitting(false);
    }
  };

  return (
    <SignupStepFrame
      step={3}
      title="닉네임을 정해주세요."
      description="수정 없이 넘어가면 아래 닉네임을 사용해요."
      nextDisabled={!result.valid || submitting}
      onNext={handleNext}
    >
      <TextField
        label="사용자명"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        onBlur={() => setTouched(true)}
        maxLength={NICKNAME_MAX}
        placeholder="닉네임을 입력해 주세요."
        errorMessage={result.message}
      />

      <NoticeModal
        open={errorOpen}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        onClose={() => setErrorOpen(false)}
        autoCloseMs={ERROR_MODAL_AUTO_CLOSE_MS}
      />
    </SignupStepFrame>
  );
}
