import homeIcon from '../../assets/icons/ic-home.svg';
import homeActiveIcon from '../../assets/icons/ic-home-active.svg';
import calendarIcon from '../../assets/icons/ic-calendar.svg';
import calendarActiveIcon from '../../assets/icons/ic-calendar-active.svg';
import personIcon from '../../assets/icons/ic-person.svg';
import personActiveIcon from '../../assets/icons/ic-person-active.svg';
import * as S from './BottomNav.styles';

// 탭마다 기본 아이콘(선)과 선택됐을 때 아이콘(파랑으로 채워진 것)을 따로 사용
const TABS = [
  { to: '/home', label: '홈', icon: homeIcon, activeIcon: homeActiveIcon },
  { to: '/history', label: '학습기록', icon: calendarIcon, activeIcon: calendarActiveIcon },
  { to: '/mypage', label: '마이페이지', icon: personIcon, activeIcon: personActiveIcon },
];

interface BottomNavProps {
  fixed?: boolean; // false면 화면 아래 고정 없이 그 자리에 표시 (확인용 페이지에서 사용)
}

// 하단 탭바 (홈 / 학습기록 / 마이페이지)
export default function BottomNav({ fixed = true }: BottomNavProps) {
  return (
    <S.Nav $fixed={fixed}>
      {TABS.map((tab) => (
        <S.Tab key={tab.to} to={tab.to}>
          {({ isActive }) => (
            <>
              <img src={isActive ? tab.activeIcon : tab.icon} alt="" width={24} height={24} />
              <S.Label>{tab.label}</S.Label>
            </>
          )}
        </S.Tab>
      ))}
    </S.Nav>
  );
}
