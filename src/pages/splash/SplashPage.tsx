import { Link } from 'react-router';
import styled from 'styled-components';
import logo from '../../assets/images/logo/logo.png';

// 개발 중 화면 이동 확인용 링크 (스플래시 디자인 작업 때 삭제)
const DEV_LINKS = [
  '/dev/components',
  '/login',
  '/signup/terms',
  '/signup',
  '/signup/nickname',
  '/signup/complete',
  '/home',
  '/history',
  '/mypage',
  '/learning/1',
  '/learning/5',
  '/learning/feedback',
  '/test/weekly/1',
  '/test/monthly/1',
  '/report',
  '/notifications',
  '/없는주소',
];

export default function SplashPage() {
  return (
    <Wrapper>
      <Logo src={logo} alt="TexTalk" />
      <LinkList>
        {DEV_LINKS.map((to) => (
          <li key={to}>
            <DevLink to={to}>{to}</DevLink>
          </li>
        ))}
      </LinkList>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 40px 20px;
`;

const Logo = styled.img`
  width: 140px;
`;

const LinkList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const DevLink = styled(Link)`
  ${({ theme }) => theme.typography.T7_400};
  display: block;
  padding: 8px 12px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.info.background};
  color: ${({ theme }) => theme.colors.gray.dark};
`;
