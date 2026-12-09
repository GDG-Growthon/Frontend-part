import styled from 'styled-components';
import logoText from './assets/images/logo/logo-text.png';

// 초기 세팅 확인용 임시 화면 (라우팅 작업 때 교체 예정)
export default function App() {
  return (
    <Wrapper>
      <Logo src={logoText} alt="TexTalk" />
      <Title>폰트와 색상 확인</Title>
      <Body>Pretendard 글꼴이 적용되었는지 확인해 주세요.</Body>
      <Swatches>
        <Swatch $color="blue">Blue</Swatch>
        <Swatch $color="violet">Violet</Swatch>
        <Swatch $color="gray">Gray</Swatch>
      </Swatches>
    </Wrapper>
  );
}

const Wrapper = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 40px 20px;
`;

const Logo = styled.img`
  width: 160px;
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.T2_Head1};
  color: ${({ theme }) => theme.colors.blue.normal};
`;

const Body = styled.p`
  ${({ theme }) => theme.typography.T6_400};
  color: ${({ theme }) => theme.colors.gray.normal};
`;

const Swatches = styled.div`
  display: flex;
  gap: 8px;
`;

const Swatch = styled.div<{ $color: 'blue' | 'violet' | 'gray' }>`
  ${({ theme }) => theme.typography.T8_500};
  padding: 8px 12px;
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme, $color }) => theme.colors[$color].normal};
`;
