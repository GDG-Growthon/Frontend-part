import type { ReactNode } from 'react';
import styles from './StepFooter.module.css';

interface StepFooterProps {
  children: ReactNode; // 다음 단계 버튼 등
}

// STEP 화면 맨 아래 버튼 영역 (내용이 짧으면 화면 아래에 붙어요)
export default function StepFooter({ children }: StepFooterProps) {
  return <div className={styles.footer}>{children}</div>;
}
