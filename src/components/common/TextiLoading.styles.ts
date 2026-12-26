import styled, { keyframes } from 'styled-components';

// 로딩 화면은 디자인이 없어서 임시로 만든 모양이에요.

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
`;

const shrink = keyframes`
  0%, 100% { transform: scaleX(1); opacity: 1; }
  50% { transform: scaleX(0.7); opacity: 0.6; }
`;

const blink = keyframes`
  0%, 80%, 100% { opacity: 0; }
  40% { opacity: 1; }
`;

export const Wrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 80px;
  text-align: center;
`;

export const CharacterArea = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
`;

export const Character = styled.img`
  width: 140px;
  height: 140px;
  object-fit: contain;
  animation: ${bounce} 1.2s ease-in-out infinite;
`;

// 캐릭터 아래 그림자: 캐릭터가 올라가면 작아져요
export const Shadow = styled.span`
  width: 70px;
  height: 10px;
  margin-top: 4px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.blue.lightHover};
  animation: ${shrink} 1.2s ease-in-out infinite;
`;

export const Title = styled.p`
  ${({ theme }) => theme.typography.T5_600};
  color: ${({ theme }) => theme.colors.gray.normalActive};
`;

export const Dots = styled.span`
  span {
    animation: ${blink} 1.4s infinite;
  }
  span:nth-child(2) {
    animation-delay: 0.2s;
  }
  span:nth-child(3) {
    animation-delay: 0.4s;
  }
`;
