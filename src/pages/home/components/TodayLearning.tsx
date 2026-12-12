import { useEffect, useRef, useState } from 'react';
import arrowIcon from '../../../assets/icons/ic-arrow-right.svg';
import educationIcon from '../../../assets/icons/ic-education.svg';
import infoIcon from '../../../assets/icons/ic-info.svg';
import type { TestType } from '../../../types/home';
import styles from './TodayLearning.module.css';

const STEP_LABELS = ['주제\n이해하기', '질문에\n답하기', '직접\n설명 해보기', '생각\n구조화하기', '내 생각\n표현하기'];

interface TodayLearningProps {
  testType: TestType | null;
  completed: boolean; // 오늘 학습을 끝냈으면 동그라미 전부 채우고 "다시 학습하기"
  onStartLearning: () => void;
  onStartTest: () => void;
}

// 홈 '오늘의 학습' (테스트 날에는 '주간 테스트' / '월간 테스트')
// 단계 동그라미는 진행 상황이 아니라 5단계 미리보기예요. (임시저장이 없어서 중간 상태가 없어요)
export default function TodayLearning({ testType, completed, onStartLearning, onStartTest }: TodayLearningProps) {
  const isTest = testType !== null;
  const title = testType === 'WEEKLY' ? '주간 테스트' : testType === 'MONTHLY' ? '월간 테스트' : '오늘의 학습';
  const buttonText = isTest ? '테스트 시작하기' : completed ? '다시 학습하기' : '학습 시작하기';
  const filled = !isTest && completed;

  return (
    <section className={styles.section}>
      <div className={styles.titleRow}>
        <img src={educationIcon} alt="" width={24} height={24} />
        <h2 className={styles.title}>{title}</h2>
        {testType && <TestInfo testType={testType} />}
      </div>

      <div className={styles.stepsCard}>
        <span className={styles.line} aria-hidden />
        <ol className={styles.steps}>
          {STEP_LABELS.map((label, index) => (
            <li key={label} className={styles.step}>
              <span className={`${styles.circle} ${filled ? styles.circleDone : ''}`}>{index + 1}</span>
              <span className={styles.label}>{label}</span>
            </li>
          ))}
        </ol>
      </div>

      <button type="button" className={styles.startButton} onClick={isTest ? onStartTest : onStartLearning}>
        {buttonText}
        <img src={arrowIcon} alt="" width={18} height={18} />
      </button>
    </section>
  );
}

// 테스트 제목 옆 ⓘ: 누르면 안내 말풍선이 열리고, 바깥을 누르면 닫혀요.
function TestInfo({ testType }: { testType: TestType }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  return (
    <span className={styles.infoWrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.infoButton}
        aria-label="테스트 안내 보기"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <img src={infoIcon} alt="" width={14} height={14} />
      </button>
      {open && (
        <span className={styles.tooltip} role="tooltip">
          {testType === 'WEEKLY' ? (
            <>
              테스트에서는 이번주에 ‘<em className={styles.highlight}>보완 필요</em>’가 많았던 문장을 학습해요.
            </>
          ) : (
            '각 단계별로 팁이 사라지고, AI의 질문과 문장의 난이도가 높아져요!'
          )}
        </span>
      )}
    </span>
  );
}
