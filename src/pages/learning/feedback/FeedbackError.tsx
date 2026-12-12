import Button from '../../../components/common/Button';
import StepFooter from '../components/StepFooter';
import styles from './FeedbackError.module.css';

interface FeedbackErrorProps {
  onRetry: () => void;
}

// AI 피드백을 못 받아왔을 때 화면 (피그마 'ai 피드백 오류창' 421:3178)
export default function FeedbackError({ onRetry }: FeedbackErrorProps) {
  return (
    <>
      <div className={styles.wrapper}>
        <p className={styles.title}>AI 피드백이 잠시 지연되고 있어요</p>
        <p className={styles.description}>
          {'통신이 불안정해 AI 피드백을 불러오지 못했어요.\n무료 플랜 사용자의 경우, AI 피드백을 받지 못할 경우 횟수는 차감되지 않아요'}
        </p>
      </div>
      <StepFooter>
        <Button onClick={onRetry}>피드백 다시 불러오기</Button>
      </StepFooter>
    </>
  );
}
