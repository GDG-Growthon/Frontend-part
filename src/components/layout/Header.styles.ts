import styled from 'styled-components';
import Icon from '../common/Icon';

// 모든 화면 공통 상단바
// 위 여백: 웹에는 폰 상태바가 없어서 화면 높이에 비례해 띄워요
// (피그마 상태바 44px ÷ 화면 844px ≈ 5.2%, 너무 작거나 크지 않게 16~44px)
// 스크롤해도 위에 고정(sticky). 맨 위에선 배경이 투명(피그마처럼 배경 원이 보임), 스크롤되면 흰 배경을 깔아요.
export const Header = styled.header<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: ${({ $scrolled, theme }) => ($scrolled ? theme.colors.white : 'transparent')};
  transition: background-color 0.2s;
  padding: ${({ theme }) => theme.layout.headerTopSpace} 20px 0;
`;

// 상단바 한 줄 (높이 44px)
export const Bar = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr; /* 가운데 칸이 항상 화면 정가운데 */
  align-items: center;
  height: 44px;
`;

export const Left = styled.div`
  display: flex;
  align-items: center;
  justify-self: start;
`;

export const Center = styled.div`
  display: flex;
  align-items: center;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  justify-self: end;
`;

export const BackButton = styled.button`
  display: flex;
  margin-left: -4px; /* 누르는 영역은 넓히고 아이콘 위치는 그대로 */
  padding: 4px;
  color: ${({ theme }) => theme.colors.black};
`;

// 피그마처럼 오른쪽 화살표(>)를 좌우 반전해서 뒤로가기(<)로 사용
export const BackIcon = styled(Icon)`
  transform: scaleX(-1);
`;

export const Wordmark = styled.img`
  width: 82.5px;
  height: 20px;
  object-fit: contain;
`;

// 피그마 알림 화면 상단 제목 (T3_Head2, 진한 회색)
export const Title = styled.h1`
  ${({ theme }) => theme.typography.T3_Head2};
  color: ${({ theme }) => theme.colors.gray.normalActive};
`;

// 두 색 제목 (기록 상세 'Learning History', 월간 레포트)
export const BrandTitle = styled.h1`
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
`;

export const BrandAccent = styled.span`
  ${({ theme }) => theme.typography.T4_Head3};
  color: ${({ theme }) => theme.colors.violet.normal};
`;

export const BrandMain = styled.span`
  ${({ theme }) => theme.typography.T3_Head2};
  color: ${({ theme }) => theme.colors.blue.normal};
`;
