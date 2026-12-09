import styled from 'styled-components';
import Icon from '../common/Icon';

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 20px;
`;

export const BackButton = styled.button`
  display: flex;
  margin-left: -4px;
  padding: 4px;
  color: ${({ theme }) => theme.colors.black};
`;

export const Streak = styled.div`
  ${({ theme }) => theme.typography.T8_600};
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.black};
`;

// 피그마처럼 오른쪽 화살표(>)를 좌우 반전해서 뒤로가기(<)로 사용
export const BackIcon = styled(Icon)`
  transform: scaleX(-1);
`;
