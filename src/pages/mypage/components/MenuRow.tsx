import chevronIcon from '../../../assets/icons/ic-chevron-right.svg';
import Icon from '../../../components/common/Icon';
import styles from './MenuRow.module.css';

interface MenuRowProps {
  label: string;
  onClick?: () => void; // 없으면 아직 연결된 화면이 없는 줄 (눌러도 반응 없음)
}

// 마이페이지 메뉴 한 줄: 글자 + 오른쪽 > (피그마 마이페이지 Frame 5005)
export default function MenuRow({ label, onClick }: MenuRowProps) {
  return (
    <button type="button" className={styles.row} onClick={onClick}>
      {label}
      <Icon src={chevronIcon} />
    </button>
  );
}
