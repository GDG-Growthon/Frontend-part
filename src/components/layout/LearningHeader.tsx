import { useNavigate } from 'react-router';
import chevronIcon from '../../assets/icons/ic-chevron-right.svg';
import fireIcon from '../../assets/icons/ic-fire.svg';
import * as S from './LearningHeader.styles';

interface LearningHeaderProps {
  streak?: number; // 연속 학습 일수 (없으면 표시 안 함)
  onBack?: () => void; // 없으면 이전 페이지로 이동
}

// 학습/테스트 화면 상단바: 뒤로가기 + 🔥 N일 연속
export default function LearningHeader({ streak, onBack }: LearningHeaderProps) {
  const navigate = useNavigate();

  return (
    <S.Header>
      <S.BackButton type="button" aria-label="뒤로가기" onClick={onBack ?? (() => navigate(-1))}>
        <S.BackIcon src={chevronIcon} />
      </S.BackButton>
      {streak !== undefined && (
        <S.Streak>
          <img src={fireIcon} alt="" width={20} height={20} />
          {streak}일 연속
        </S.Streak>
      )}
    </S.Header>
  );
}
