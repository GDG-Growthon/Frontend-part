import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/common/Button';
import AuthHeader from '../../../components/layout/AuthHeader';
import styles from './SignupStepFrame.module.css';

interface SignupStepFrameProps {
  step: 2 | 3; // 회원가입 게이지 단계
  title: string; // 줄바꿈은 \n
  description?: string;
  children: ReactNode;
  nextDisabled: boolean;
  onNext: () => void;
}

// 회원가입 약관·닉네임 화면 공통 틀: 상단바+게이지, 제목, 내용, 맨 아래 "다음 단계" 버튼
export default function SignupStepFrame({ step, title, description, children, nextDisabled, onNext }: SignupStepFrameProps) {
  const navigate = useNavigate();

  return (
    <>
      <AuthHeader onBack={() => navigate(-1)} signupStep={step} />
      <section className={styles.body}>
        <div className={styles.heading}>
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {children}
      </section>
      <div className={styles.footer}>
        <Button disabled={nextDisabled} onClick={onNext}>
          다음 단계
        </Button>
      </div>
    </>
  );
}
