import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import fireIcon from '../../assets/icons/ic-fire.svg';
import Header, { HeaderBackButton } from './Header';
import * as S from './LearningHeader.styles';

interface LearningHeaderProps {
  streak?: number; // 연속 학습 일수 (없으면 표시 안 함)
  onBack?: () => void; // 없으면 이전 페이지로 이동
  progress?: ReactNode; // 상단바 아래에 함께 고정할 진행률 바
}

// 학습/테스트 화면 상단바: 뒤로가기 + 🔥 N일 연속 (+ 진행률 바, 같이 고정)
export default function LearningHeader({ streak, onBack, progress }: LearningHeaderProps) {
  const navigate = useNavigate();

  return (
    <Header
      left={<HeaderBackButton onClick={onBack ?? (() => navigate(-1))} />}
      right={
        streak !== undefined && (
          <S.Streak>
            <img src={fireIcon} alt="" width={20} height={20} />
            {streak}일 연속
          </S.Streak>
        )
      }
      below={progress && <S.ProgressArea>{progress}</S.ProgressArea>}
    />
  );
}
