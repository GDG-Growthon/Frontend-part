import { useState } from 'react';
import Icon from '../../../components/common/Icon';
import doubleChevronIcon from '../../../assets/icons/ic-double-chevron-down.svg';
import type { FeedbackStatus, StepFeedback } from '../../../types/learning';
import styles from './FeedbackCard.module.css';

// 카드 제목 (실제 STEP 화면 제목과 같게)
const STEP_TITLES: Record<StepFeedback['step'], string> = {
  2: '스스로 질문하고 답하기',
  3: '직접 설명해보기',
  4: '생각 구조화하기',
  5: '내 생각 표현하기',
};

const STATUS_LABELS: Record<FeedbackStatus, string> = {
  GOOD: '잘한 점',
  NEEDS_IMPROVEMENT: '개선할 점',
};

const LINE_HEIGHT = 15; // 코멘트 글자 줄 높이 (T9)
const MAX_LINES = 3; // 피그마 댓글: 네 줄 이상이면 접어서 첫 줄만 보여주기

interface FeedbackCardProps {
  feedback: StepFeedback;
}

// STEP별 피드백 카드: 제목 + 배지 + 코멘트 (길면 접기/펼치기)
export default function FeedbackCard({ feedback }: FeedbackCardProps) {
  const [isLong, setIsLong] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // 화면에 안 보이는 복사본으로 전체 줄 수를 재서 네 줄 이상인지 확인해요
  const measure = (el: HTMLParagraphElement | null) => {
    if (el) setIsLong(el.scrollHeight > LINE_HEIGHT * MAX_LINES + 1);
  };

  const collapsed = isLong && !expanded;

  return (
    <div className={styles.card}>
      <p className={styles.title}>
        STEP {feedback.step} {STEP_TITLES[feedback.step]}
      </p>
      <div className={styles.row}>
        <span className={`${styles.badge} ${feedback.status === 'GOOD' ? styles.good : styles.improve}`}>
          {STATUS_LABELS[feedback.status]}
        </span>
        <div className={styles.commentArea}>
          <p className={`${styles.comment} ${collapsed ? styles.oneLine : ''}`}>{feedback.comment}</p>
          <p ref={measure} className={`${styles.comment} ${styles.measure}`} aria-hidden>
            {feedback.comment}
          </p>
        </div>
      </div>
      {isLong && (
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={expanded ? '피드백 접기' : '피드백 펼치기'}
          aria-expanded={expanded}
        >
          <Icon src={doubleChevronIcon} size={24} className={expanded ? styles.flipped : undefined} />
        </button>
      )}
    </div>
  );
}
