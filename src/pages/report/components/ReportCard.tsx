import type { ReactNode } from 'react';
import styles from './ReportCard.module.css';

interface ReportCardProps {
  title?: ReactNode;
  className?: string;
  children: ReactNode;
}

// 월간 레포트의 흰 카드 (둥근 24px + 연한 파랑 테두리)
export default function ReportCard({ title, className, children }: ReportCardProps) {
  return (
    <section className={`${styles.card} ${className ?? ''}`}>
      {title && <h3 className={styles.title}>{title}</h3>}
      {children}
    </section>
  );
}
