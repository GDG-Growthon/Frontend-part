import { useNavigate } from 'react-router';
import styled from 'styled-components';
import Icon from '../common/Icon';
import chevronIcon from '../../assets/icons/ic-chevron-right.svg';
import fireIcon from '../../assets/icons/ic-fire.svg';

interface LearningHeaderProps {
  streak?: number; // 연속 학습 일수 (없으면 표시 안 함)
  onBack?: () => void; // 없으면 이전 페이지로 이동
}

// 학습/테스트 화면 상단바: 뒤로가기 + 🔥 N일 연속
export default function LearningHeader({ streak, onBack }: LearningHeaderProps) {
  const navigate = useNavigate();

  return (
    <Header>
      <BackButton type="button" aria-label="뒤로가기" onClick={onBack ?? (() => navigate(-1))}>
        <BackIcon src={chevronIcon} />
      </BackButton>
      {streak !== undefined && (
        <Streak>
          <img src={fireIcon} alt="" width={20} height={20} />
          {streak}일 연속
        </Streak>
      )}
    </Header>
  );
}

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 20px;
`;

const BackButton = styled.button`
  display: flex;
  margin-left: -4px;
  padding: 4px;
  color: ${({ theme }) => theme.colors.black};
`;

const Streak = styled.div`
  ${({ theme }) => theme.typography.T8_600};
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.black};
`;

// 피그마처럼 오른쪽 화살표(>)를 좌우 반전해서 뒤로가기(<)로 사용
const BackIcon = styled(Icon)`
  transform: scaleX(-1);
`;
