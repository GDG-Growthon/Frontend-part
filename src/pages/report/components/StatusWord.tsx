import arrowIcon from '../../../assets/icons/ic-arrow-right.svg';
import Icon from '../../../components/common/Icon';
import { colors } from '../../../styles/theme';
import type { FeedbackStatus } from '../../../types/learning';
import styles from './StatusWord.module.css';

// 레포트 곳곳의 색 글자: 주황 ‘개선할 점’ / 초록 ‘잘한 점’
export function StatusWord({ status }: { status: FeedbackStatus }) {
  return status === 'GOOD' ? (
    <span className={styles.good}>‘잘한 점’</span>
  ) : (
    <span className={styles.improve}>‘개선할 점’</span>
  );
}

// ‘개선할 점’ → ‘잘한 점’
export function ConvertWords() {
  return (
    <span className={styles.convert}>
      <StatusWord status="NEEDS_IMPROVEMENT" />
      <Icon src={arrowIcon} size={12} color={colors.blue.normal} />
      <StatusWord status="GOOD" />
    </span>
  );
}
