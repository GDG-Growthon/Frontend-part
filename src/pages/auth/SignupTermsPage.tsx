import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import checkIcon from '../../assets/icons/ic-check.svg';
import Icon from '../../components/common/Icon';
import { colors } from '../../styles/theme';
import { useAuthStore } from '../../stores/authStore';
import SignupStepFrame from './components/SignupStepFrame';
import styles from './SignupTermsPage.module.css';

const TERMS = [
  { key: 'age', label: '[필수] 만 14세 이상', required: true },
  { key: 'service', label: '[필수] 이용약관 동의', required: true },
  { key: 'privacy', label: '[필수] 개인정보 처리 방침 동의', required: true },
  { key: 'marketing', label: '[선택] 광고성 정보 수신 및 마케팅 활용 동의', required: false },
] as const;

type TermKey = (typeof TERMS)[number]['key'];

// 회원가입 2단계: 약관 동의
// 필수 3개를 모두 체크해야 "다음 단계"를 누를 수 있어요. 약관 전문 보기는 디자인에 없어서 넣지 않았어요.
export default function SignupTermsPage() {
  const navigate = useNavigate();
  const signupDraft = useAuthStore((state) => state.signupDraft);
  const setMarketingAgreed = useAuthStore((state) => state.setMarketingAgreed);
  const [checked, setChecked] = useState<Record<TermKey, boolean>>({
    age: false,
    service: false,
    privacy: false,
    marketing: signupDraft?.marketingAgreed ?? false,
  });

  // 구글 로그인을 거치지 않고 바로 들어오면 회원가입 처음으로
  if (!signupDraft) return <Navigate to="/signup" replace />;

  const allChecked = TERMS.every((term) => checked[term.key]);
  const requiredChecked = TERMS.filter((term) => term.required).every((term) => checked[term.key]);

  const toggle = (key: TermKey) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleAll = () => {
    const next = !allChecked;
    setChecked({ age: next, service: next, privacy: next, marketing: next });
  };

  const handleNext = () => {
    setMarketingAgreed(checked.marketing);
    navigate('/signup/nickname');
  };

  return (
    <SignupStepFrame
      step={2}
      title={'Textalk의 서비스 이용약관에\n동의해주세요.'}
      nextDisabled={!requiredChecked}
      onNext={handleNext}
    >
      <div className={styles.terms}>
        <CheckRow label="모두 동의 (선택 약관 포함)" checked={allChecked} onToggle={toggleAll} isAll />
        <ul className={styles.list}>
          {TERMS.map((term) => (
            <li key={term.key}>
              <CheckRow label={term.label} checked={checked[term.key]} onToggle={() => toggle(term.key)} />
            </li>
          ))}
        </ul>
      </div>
    </SignupStepFrame>
  );
}

interface CheckRowProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  isAll?: boolean; // "모두 동의" 줄은 글자가 더 크고 굵어요
}

// 체크 표시 + 약관 이름 한 줄 (눌러서 체크/해제)
function CheckRow({ label, checked, onToggle, isAll = false }: CheckRowProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      className={`${styles.row} ${isAll ? styles.allRow : ''}`}
      onClick={onToggle}
    >
      <Icon src={checkIcon} color={checked ? colors.blue.normal : colors.info.line} />
      {label}
    </button>
  );
}
