import { useState } from 'react';
import { useNavigate } from 'react-router';
import { mockDeleteNotification } from '../../api/mocks/notifications';
import { fetchNotifications, markAllAsRead } from '../../api/notifications';
import NoticeModal, { NOTICE_AUTO_CLOSE_MS } from '../../components/common/NoticeModal';
import Skeleton from '../../components/common/Skeleton';
import Header, { HeaderBackButton, HeaderTitle } from '../../components/layout/Header';
import { useAsyncData } from '../../hooks/useAsyncData';
import NotificationCard from './components/NotificationCard';
import styles from './NotificationsPage.module.css';

// 알림 (피그마 디자인완성 > 알림 464:8761): 하단 탭바 없는 화면
export default function NotificationsPage() {
  const navigate = useNavigate();
  const { status, data, retry, updateData } = useAsyncData(async () => {
    const notifications = await fetchNotifications();
    void markAllAsRead(notifications); // 목록을 봤으니 읽음 처리 (끝날 때까지 기다리지 않아요)
    return notifications;
  });
  const [openId, setOpenId] = useState<number | null>(null); // 삭제 버튼이 열린 카드 (한 번에 하나만)
  const [deleteError, setDeleteError] = useState(false);

  const handleDelete = async (id: number) => {
    try {
      await mockDeleteNotification();
      updateData((list) => list.filter((notification) => notification.id !== id));
      setOpenId(null);
    } catch {
      setDeleteError(true);
    }
  };

  return (
    <div className={styles.page}>
      <Header left={<HeaderBackButton onClick={() => navigate(-1)} />} center={<HeaderTitle>알림</HeaderTitle>} />

      {status === 'loading' && (
        <div className={styles.list}>
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} height={84} radius={16} />
          ))}
        </div>
      )}

      {status === 'success' && data && data.length === 0 && <p className={styles.empty}>알림 없음</p>}

      {status === 'success' && data && data.length > 0 && (
        <ul className={styles.list}>
          {data.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              open={openId === notification.id}
              onOpenChange={(open) => setOpenId(open ? notification.id : null)}
              onDelete={() => handleDelete(notification.id)}
            />
          ))}
        </ul>
      )}

      <NoticeModal
        open={status === 'error'}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        actionText="다시 시도"
        onAction={retry}
      />
      <NoticeModal
        open={deleteError}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        onClose={() => setDeleteError(false)}
        autoCloseMs={NOTICE_AUTO_CLOSE_MS}
      />
    </div>
  );
}
