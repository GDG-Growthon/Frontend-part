import type { ReactNode } from 'react';
import bookStarIcon from '../../assets/icons/ic-book-star.svg';
import lightBulbIcon from '../../assets/icons/ic-light-bulb.svg';
import * as S from './TipBox.styles';
import type { TipBoxVariant } from './TipBox.styles';

interface TipBoxProps {
  title?: string;
  children: ReactNode; // 팁 내용
  variant?: TipBoxVariant; // tip: 전구 + 진한 노랑 (기본) / think: 책 아이콘 + 연한 노랑과 테두리 (STEP 3)
}

const ICONS = {
  tip: { src: lightBulbIcon, size: 30 },
  think: { src: bookStarIcon, size: 24 },
};

// 노란 팁 상자 (아이콘 + 제목 + 설명)
export default function TipBox({ title = '작성 TIP!', children, variant = 'tip' }: TipBoxProps) {
  const icon = ICONS[variant];
  return (
    <S.Box $variant={variant}>
      <img src={icon.src} alt="" width={icon.size} height={icon.size} />
      <S.Texts $variant={variant}>
        <S.Title>{title}</S.Title>
        <S.Description>{children}</S.Description>
      </S.Texts>
    </S.Box>
  );
}
