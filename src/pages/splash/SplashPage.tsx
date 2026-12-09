import { Link } from 'react-router';
import styled from 'styled-components';
import logo from '../../assets/images/logo/logo.png';

// 임시 첫 화면: 로고 + 공통 컴포넌트 확인 페이지 링크
// (스플래시 디자인 작업 때 교체 예정)
export default function SplashPage() {
  return (
    <Wrapper>
      <Logo src={logo} alt="TexTalk" />
      <DevLink to="/dev/components">공통 컴포넌트 확인하기</DevLink>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  min-height: 100dvh;
  padding: 20px;
`;

const Logo = styled.img`
  width: 160px;
`;

const DevLink = styled(Link)`
  ${({ theme }) => theme.typography.T6_500};
  padding: 12px 20px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.blue.light};
  color: ${({ theme }) => theme.colors.blue.normal};
`;
