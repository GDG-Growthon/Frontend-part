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
  color: ${({ theme }) => theme.colors.black};
`;

// 피그마처럼 오른쪽 화살표(>)를 좌우 반전해서 뒤로가기(<)로 사용
export const BackIcon = styled(Icon)`
  transform: scaleX(-1);
`;

// 로고를 가운데 두기 위해 왼쪽·오른쪽 폭을 맞추는 빈 칸
export const Spacer = styled.span`
  width: 24px;
`;

export const Wordmark = styled.img`
  width: 82.5px;
  height: 20px;
  object-fit: contain;
`;

// 피그마 회원가입 단계 게이지 (330px, 두께 4, 둥근 끝)
export const Gauge = styled.div`
  width: 330px;
  height: 4px;
  margin: 35px auto 0;
  border-radius: 2px;
  background-color: ${({ theme }) => theme.colors.info.line};
  overflow: hidden;
`;

export const GaugeFill = styled.div`
  height: 100%;
  border-radius: 2px;
  background-color: ${({ theme }) => theme.colors.blue.normal};
  transition: width 0.3s;
`;
