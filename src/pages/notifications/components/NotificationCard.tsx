import { useRef, useState, type PointerEvent } from 'react';
import closeIcon from '../../../assets/icons/ic-close.svg';
import Icon from '../../../components/common/Icon';
import type { AppNotification, NotificationType } from '../../../types/notification';
import { formatTimeAgo } from '../../../utils/time';
import styles from './NotificationCard.module.css';

const LABELS: Record<NotificationType, string> = { LEARNING: '학습', TEST: '테스트', REPORT: '레포트' };
const TYPE_COLORS: Record<NotificationType, string> = {
  LEARNING: styles.learning,
  TEST: styles.test,
  REPORT: styles.report,
};

const DELETE_WIDTH = 64; // 카드를 왼쪽으로 밀면 나오는 빨간 삭제 버튼 폭 (피그마 64px)
const DRAG_START = 6; // 이만큼 옆으로 움직여야 밀기로 봐요 (살짝 누른 건 밀기 아님)

interface NotificationCardProps {
  notification: AppNotification;
  open: boolean; // 삭제 버튼이 보이게 밀려 있는지
  onOpenChange: (open: boolean) => void;
  onDelete: () => void;
}

// 알림 카드 (피그마 알림 / 종류별 479:13627, 슬라이드 닫기 480:13673)
// 왼쪽으로 밀면 빨간 X 버튼이 나오고, X를 누르면 삭제돼요. 다시 오른쪽으로 밀거나 카드를 누르면 닫혀요.
// 카드를 눌렀을 때 이동은 아직 없어요 (12-22 기획: 일단 없음)
export default function NotificationCard({ notification, open, onOpenChange, onDelete }: NotificationCardProps) {
  const [dragX, setDragX] = useState<number | null>(null); // 미는 중일 때만 값이 있어요
  const drag = useRef({ startX: 0, startOffset: 0, moved: false });

  const offset = dragX ?? (open ? -DELETE_WIDTH : 0);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { startX: event.clientX, startOffset: open ? -DELETE_WIDTH : 0, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const dx = event.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(dx) < DRAG_START) return;
    drag.current.moved = true;
    setDragX(Math.min(0, Math.max(-DELETE_WIDTH, drag.current.startOffset + dx)));
  };

  const handlePointerUp = () => {
    if (drag.current.moved && dragX !== null) {
      onOpenChange(dragX < -DELETE_WIDTH / 2); // 반 넘게 밀었으면 열기
    } else if (open) {
      onOpenChange(false); // 열린 카드를 누르면 닫기
    }
    setDragX(null);
  };

  return (
    <li className={styles.item}>
      <button
        type="button"
        className={styles.deleteButton}
        aria-label={`${LABELS[notification.type]} 알림 삭제`}
        tabIndex={open ? 0 : -1}
        onClick={onDelete}
      >
        <Icon src={closeIcon} />
      </button>

      <div
        className={`${styles.card} ${dragX === null ? styles.animated : ''}`}
        style={{ transform: `translateX(${offset}px)` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => setDragX(null)}
      >
        <p className={`${styles.type} ${TYPE_COLORS[notification.type]}`}>{LABELS[notification.type]}</p>
        <p className={styles.message}>{notification.message}</p>
        <time className={styles.time} dateTime={notification.createdAt}>
          {formatTimeAgo(notification.createdAt)}
        </time>
      </div>
    </li>
  );
}
