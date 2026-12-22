import { useState } from 'react';
import Icon from './Icon';
import FeedbackCard from './FeedbackCard';
import FeedbackCriteriaModal from './FeedbackCriteriaModal';
import infoIcon from '../../assets/icons/ic-info.svg';
import type { StepFeedback } from '../../types/learning';
import * as S from './FeedbackList.styles';

interface FeedbackListProps {
  feedbacks: StepFeedback[];
}

// '잘한 점과 개선할 점의 기준이 궁금해요.'(누르면 기준 모달) + STEP별 피드백 카드 목록
// 학습 완료 화면, 학습·테스트 기록 상세에서 같이 써요.
export default function FeedbackList({ feedbacks }: FeedbackListProps) {
  const [criteriaOpen, setCriteriaOpen] = useState(false);

  return (
    <S.Wrapper>
      <S.CriteriaButton type="button" onClick={() => setCriteriaOpen(true)}>
        잘한 점과 개선할 점의 기준이 궁금해요.
        <Icon src={infoIcon} size={12} />
      </S.CriteriaButton>
      <S.Cards>
        {feedbacks.map((feedback) => (
          <FeedbackCard key={feedback.step} feedback={feedback} />
        ))}
      </S.Cards>
      <FeedbackCriteriaModal open={criteriaOpen} onClose={() => setCriteriaOpen(false)} />
    </S.Wrapper>
  );
}
