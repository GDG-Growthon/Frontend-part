import { useEffect, useState } from 'react';
import textiStudy from '../../../assets/images/character/texti-study.png';
import styles from './FeedbackLoading.module.css';

// 기다리는 동안 차례로 바뀌는 안내 문구
const MESSAGES = [
  'STEP 2 질문과 답변을 살펴보고 있어요',
  'STEP 3 설명에 빈틈이 없는지 보고 있어요',
  'STEP 4 주장, 이유, 사례를 확인하고 있어요',
  'STEP 5 표현을 꼼꼼히 읽고 있어요',
];
const MESSAGE_INTERVAL_MS = 2000;

/**
 * AI 피드백을 기다리는 화면 (디자인 없음, 임시로 만든 화면)
 * 공부하는 텍티가 통통 튀고, 아래 문구가 2초마다 바뀌어요.
 */
export default function FeedbackLoading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timerId = window.setInterval(() => setIndex((prev) => (prev + 1) % MESSAGES.length), MESSAGE_INTERVAL_MS);
    return () => window.clearInterval(timerId);
  }, []);

  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.characterArea}>
        <img className={styles.character} src={textiStudy} alt="" />
        <span className={styles.shadow} />
      </div>
      <p className={styles.title}>
        텍티가 오늘의 생각을 읽고 있어요
        <span className={styles.dots} aria-hidden>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
      {/* key가 바뀌면 새로 그려지면서 나타나는 애니메이션이 다시 실행돼요 */}
      <p key={index} className={styles.message}>
        {MESSAGES[index]}
      </p>
      <p className={styles.hint}>잠시만 기다려 주세요. 최대 몇십 초 정도 걸릴 수 있어요.</p>
    </div>
  );
}
