import { useState } from 'react';
import doubleChevronIcon from '../../assets/icons/ic-double-chevron-down.svg';
import type { FeedbackStatus, StepFeedback } from '../../types/learning';
import * as S from './FeedbackCard.styles';

// 카드 제목 (실제 STEP 화면 제목과 같게)
const FEEDBACK_STEP_TITLES: Record<StepFeedback['step'], string> = {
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

// STEP별 AI 피드백 카드: 제목 + 배지 + 코멘트 (길면 접기/펼치기)
// 학습 완료 화면, 학습·테스트 기록 상세에서 같이 써요.
export default function FeedbackCard({ feedback }: FeedbackCardProps) {
  const [isLong, setIsLong] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // 화면에 안 보이는 복사본으로 전체 줄 수를 재서 네 줄 이상인지 확인해요
  const measure = (el: HTMLParagraphElement | null) => {
    if (el) setIsLong(el.scrollHeight > LINE_HEIGHT * MAX_LINES + 1);
  };

  const collapsed = isLong && !expanded;

  return (
    <S.Card>
      <S.Title>
        STEP {feedback.step} {FEEDBACK_STEP_TITLES[feedback.step]}
      </S.Title>
      <S.Row>
        <S.Badge $status={feedback.status}>{STATUS_LABELS[feedback.status]}</S.Badge>
        <S.CommentArea>
          <S.Comment $oneLine={collapsed}>{feedback.comment}</S.Comment>
          <S.Measure ref={measure} aria-hidden>
            {feedback.comment}
          </S.Measure>
        </S.CommentArea>
      </S.Row>
      {isLong && (
        <S.Toggle
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={expanded ? '피드백 접기' : '피드백 펼치기'}
          aria-expanded={expanded}
        >
          <S.ToggleIcon src={doubleChevronIcon} size={24} $flipped={expanded} />
        </S.Toggle>
      )}
    </S.Card>
  );
}
