import { Navigate, useNavigate } from 'react-router';
import { acceptTerms, updateNickname } from '../../api/auth';
import ErrorModal from '../../components/common/ErrorModal';
import TextField from '../../components/common/TextField';
import { useAuthStore } from '../../stores/authStore';
import { useNicknameInput } from '../../hooks/useNicknameInput';
import { useSubmit } from '../../hooks/useSubmit';
import SignupStepFrame from './components/SignupStepFrame';

// 회원가입 3단계: 닉네임 (구글 이름이 미리 채워져 있어요)
// "다음 단계"를 누르면 가입을 마치고 완료 화면으로 가요.
export default function SignupNicknamePage() {
  const navigate = useNavigate();
  const signupDraft = useAuthStore((state) => state.signupDraft);
  const login = useAuthStore((state) => state.login);
  const { value: nickname, valid, fieldProps } = useNicknameInput(signupDraft?.googleName ?? '');
  const { submitting, errorMessage, clearError, submit } = useSubmit();

  if (!signupDraft) return <Navigate to="/signup" replace />;

  // TODO(API 연동): 마케팅 동의(signupDraft.marketingAgreed)를 저장하는 API가 생기면 함께 전송
  const handleNext = () =>
    submit(
      async () => {
        await updateNickname({ nickname });
        return acceptTerms(); // 마지막에 불러야 중간에 나갔을 때 다음 로그인에서 약관부터 다시 해요
      },
      (user) => {
        login(user);
        navigate('/signup/complete', { replace: true });
      },
    );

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

      <ErrorModal message={errorMessage} onClose={clearError} />
    </SignupStepFrame>
  );
}
