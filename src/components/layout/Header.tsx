import type { ReactNode } from 'react';
import { useScrolled } from '../../hooks/useScrolled';
import chevronIcon from '../../assets/icons/ic-chevron-right.svg';
import wordmark from '../../assets/images/logo/logo-wordmark.png';
import * as S from './Header.styles';

interface HeaderProps {
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  below?: ReactNode; // 상단바 아래에 함께 고정할 내용 (학습 진행률, 회원가입 단계 게이지 등)
}

// 모든 화면 공통 상단바: 왼쪽·가운데·오른쪽 칸에 화면마다 다른 내용을 끼워요. 스크롤해도 위에 고정돼요.
// 높이와 위 여백은 여기 한 곳에서만 정해요.
export default function Header({ left, center, right, below }: HeaderProps) {
  const scrolled = useScrolled();
  return (
    <S.Header $scrolled={scrolled}>
      <S.Bar>
        <S.Left>{left}</S.Left>
        <S.Center>{center}</S.Center>
        <S.Right>{right}</S.Right>
      </S.Bar>
      {below}
    </S.Header>
  );
}

// 상단바에 자주 넣는 것들
export function HeaderBackButton({ onClick }: { onClick: () => void }) {
  return (
    <S.BackButton type="button" aria-label="뒤로가기" onClick={onClick}>
      <S.BackIcon src={chevronIcon} />
    </S.BackButton>
  );
}

export function HeaderWordmark() {
  return <S.Wordmark src={wordmark} alt="textalk" />;
}

// 가운데 두 색 제목: 보라 + 파랑 (예: Learning History, 월간 레포트)
export function HeaderBrandTitle({ accent, main }: { accent: string; main: string }) {
  return (
    <S.BrandTitle>
      <S.BrandAccent>{accent}</S.BrandAccent>
      <S.BrandMain>{main}</S.BrandMain>
    </S.BrandTitle>
  );
}

// 가운데 글자 제목 (예: 알림)
export function HeaderTitle({ children }: { children: ReactNode }) {
  return <S.Title>{children}</S.Title>;
}
