import Button from '../../../components/common/Button';
import FeedbackList from '../../../components/common/FeedbackList';
import TextiBubble, { TextiBubbleLines } from '../../../components/common/TextiBubble';
import type { StepFeedback, StepResult } from '../../../types/learning';
import { buildCompareSummary, buildGoodRatioSummary, buildLearningSummary } from '../../../utils/feedbackSummary';
import styles from './FeedbackResult.module.css';

interface FeedbackResultProps {
  feedbacks: StepFeedback[];
  previousFeedbacks: StepResult[] | null; // 주간 테스트만: 처음 학습 결과 (있으면 비교 말풍선)
  onGoHome: () => void;
}

// 학습·테스트 완료 화면 (피그마 '학습완료' 366:10250, 주간 테스트 학습완료 429:13589)
// 주간 테스트는 위 말풍선이 처음 학습과 비교한 문구이고, 카드 아래에 확성기 텍티 말풍선이 하나 더 있어요.
export default function FeedbackResult({ feedbacks, previousFeedbacks, onGoHome }: FeedbackResultProps) {
  return (
    <>
      <div className={styles.content}>
        {/* 텍티 + 말풍선 */}
        <TextiBubble>
          <TextiBubbleLines
            lines={previousFeedbacks ? buildCompareSummary(feedbacks, previousFeedbacks) : buildLearningSummary(feedbacks)}
          />
        </TextiBubble>
        <FeedbackList feedbacks={feedbacks} />
        {previousFeedbacks && (
          <div className={styles.ratioBubble}>
            <TextiBubble character="megaphone">
              <TextiBubbleLines lines={buildGoodRatioSummary(feedbacks, previousFeedbacks)} />
            </TextiBubble>
          </div>
        )}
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
    </>
  );
}
