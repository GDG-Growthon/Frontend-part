import { useState } from 'react';
import Button from '../../../components/common/Button';
import Icon from '../../../components/common/Icon';
import textiHappy from '../../../assets/images/character/texti-happy.png';
import infoIcon from '../../../assets/icons/ic-info.svg';
import type { StepFeedback } from '../../../types/learning';
import FeedbackCard from './FeedbackCard';
import FeedbackCriteriaModal from './FeedbackCriteriaModal';
import styles from './FeedbackResult.module.css';

interface FeedbackResultProps {
  feedbacks: StepFeedback[];
  onGoHome: () => void;
}

// 문구 조각: strong이면 파란 굵은 글씨 (STEP 번호 강조)
type Part = { text: string; strong?: boolean };

const stepsText = (steps: number[]) => `STEP ${steps.join(', ')}`;

// 맨 위 말풍선 문구: 배지 결과로 만들어요 (전부 잘했거나 전부 보완 필요일 때 문구는 임시)
function buildSummary(feedbacks: StepFeedback[]): Part[][] {
  const improve = feedbacks.filter((f) => f.status === 'NEEDS_IMPROVEMENT').map((f) => f.step);
  const good = feedbacks.filter((f) => f.status === 'GOOD').map((f) => f.step);

  if (improve.length > 0 && good.length > 0) {
    return [
      [{ text: '오늘은 ' }, { text: stepsText(improve), strong: true }, { text: '에서 보완이 필요한 부분을 찾았어요!' }],
      [{ text: stepsText(good), strong: true }, { text: '에서 잘한 점도 같이 보아요!' }],
    ];
  }
  if (improve.length === 0) {
    return [[{ text: '오늘은 ' }, { text: '모든 STEP', strong: true }, { text: '을 잘 해냈어요!' }], [{ text: '잘한 점을 하나씩 같이 보아요!' }]];
  }
  return [
    [{ text: '오늘은 ' }, { text: stepsText(improve), strong: true }, { text: '에서 보완이 필요한 부분을 찾았어요!' }],
    [{ text: '하나씩 같이 살펴보며 다듬어 보아요!' }],
  ];
}

// 학습 완료 화면 (피그마 '학습완료' 366:10250)
export default function FeedbackResult({ feedbacks, onGoHome }: FeedbackResultProps) {
  const [criteriaOpen, setCriteriaOpen] = useState(false);
  const summary = buildSummary(feedbacks);

  return (
    <>
      <div className={styles.content}>
        {/* 텍티 + 말풍선 */}
        <div className={styles.hero}>
          <div className={styles.bubble}>
            {summary.map((line, i) => (
              <p key={i}>
                {line.map((part, j) =>
                  part.strong ? (
                    <strong key={j} className={styles.strong}>
                      {part.text}
                    </strong>
                  ) : (
                    part.text
                  ),
                )}
              </p>
            ))}
            <svg className={styles.tail} width="20" height="13" viewBox="0 0 20 13" aria-hidden>
              <path d="M1 0V10.2C1 11.6 2.5 12.4 3.6 11.6L19 0" />
            </svg>
          </div>
          <img className={styles.character} src={textiHappy} alt="" />
        </div>

        <div className={styles.feedbackArea}>
          <button type="button" className={styles.criteriaButton} onClick={() => setCriteriaOpen(true)}>
            잘한 점과 개선할 점의 기준이 궁금해요.
            <Icon src={infoIcon} size={12} />
          </button>
          <div className={styles.cards}>
            {feedbacks.map((feedback) => (
              <FeedbackCard key={feedback.step} feedback={feedback} />
            ))}
          </div>
        </div>
      </div>

      {/* 아래 완료 문구 + 홈으로 */}
      <div className={styles.footer}>
        <div className={styles.footerTexts}>
          <p className={styles.doneTitle}>오늘의 생각 정리 완료!</p>
          <p className={styles.doneDescription}>내일도 새로운 주제로 연습해 보세요.</p>
        </div>
        <Button variant="text" className={styles.homeButton} onClick={onGoHome}>
          홈으로 돌아가기
        </Button>
      </div>

      <FeedbackCriteriaModal open={criteriaOpen} onClose={() => setCriteriaOpen(false)} />
    </>
  );
}
