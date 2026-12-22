import type { ButtonHTMLAttributes } from 'react';
import arrowIcon from '../../assets/icons/ic-arrow-right.svg';
import * as S from './StartButton.styles';

// '학습 시작하기 →' 버튼 (홈 '오늘의 학습', 학습기록 캘린더에서 사용)
// 피그마 primary button: 높이 40px, 굵은 15px 글자 + 오른쪽 화살표
export default function StartButton({ children, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <S.Button type={type} {...rest}>
      {children}
      <img src={arrowIcon} alt="" width={18} height={18} />
    </S.Button>
  );
}
