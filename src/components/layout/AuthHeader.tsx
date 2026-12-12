import chevronIcon from '../../assets/icons/ic-chevron-right.svg';
import wordmark from '../../assets/images/logo/logo-wordmark.png';
import * as S from './AuthHeader.styles';

interface AuthHeaderProps {
  onBack?: () => void; // 없으면 뒤로가기 버튼을 숨겨요 (가입 완료 화면)
  signupStep?: 1 | 2 | 3; // 있으면 아래에 회원가입 단계 게이지를 보여줘요
}

const SIGNUP_TOTAL_STEPS = 3;

// 로그인·회원가입 상단바: 뒤로가기 + 가운데 textalk 로고 (+ 회원가입 단계 게이지)
export default function AuthHeader({ onBack, signupStep }: AuthHeaderProps) {
  return (
    <>
      <S.Header>
        {onBack ? (
          <S.BackButton type="button" aria-label="뒤로가기" onClick={onBack}>
            <S.BackIcon src={chevronIcon} />
          </S.BackButton>
        ) : (
          <S.Spacer />
        )}
        <S.Wordmark src={wordmark} alt="textalk" />
        <S.Spacer />
      </S.Header>
      {signupStep && (
        <S.Gauge role="progressbar" aria-valuemin={1} aria-valuemax={SIGNUP_TOTAL_STEPS} aria-valuenow={signupStep}>
          <S.GaugeFill style={{ width: `${(signupStep / SIGNUP_TOTAL_STEPS) * 100}%` }} />
        </S.Gauge>
      )}
    </>
  );
}
