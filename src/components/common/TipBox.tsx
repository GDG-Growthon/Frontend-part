import type { ReactNode } from 'react';
import lightBulbIcon from '../../assets/icons/ic-light-bulb.svg';
import * as S from './TipBox.styles';

interface TipBoxProps {
  title?: string;
  children: ReactNode; // 팁 내용
}

// 노란 팁 상자 (전구 아이콘 + 작성 TIP!)
export default function TipBox({ title = '작성 TIP!', children }: TipBoxProps) {
  return (
    <S.Box>
      <img src={lightBulbIcon} alt="" width={30} height={30} />
      <S.Texts>
        <S.Title>{title}</S.Title>
        <S.Description>{children}</S.Description>
      </S.Texts>
    </S.Box>
  );
}
