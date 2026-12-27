import type { NotificationResponse } from '../types/api';
import type { AppNotification } from '../types/notification';
import { apiClient } from './client';

// 알림 API

// 내 알림 목록 (최신순)
export async function fetchNotifications(): Promise<AppNotification[]> {
  const { data } = await apiClient.get<NotificationResponse[]>('/api/notifications');
  return data;
}

// 안 읽은 알림을 모두 읽음으로 바꾸기 (서버에는 하나씩 바꾸는 API만 있어요)
// 실패해도 화면에는 문제가 없고, 다음에 알림 화면에 들어올 때 다시 시도하니까 오류를 보여주지 않아요.
export async function markAllAsRead(notifications: AppNotification[]): Promise<void> {
  const unread = notifications.filter((notification) => !notification.isRead);
  await Promise.allSettled(unread.map(({ id }) => apiClient.patch(`/api/notifications/${id}/read`)));
}

// 홈 종 아이콘의 빨간 점: 확인에 실패해도 홈은 보여야 해서 점만 빼요
export async function hasUnreadNotification(): Promise<boolean> {
  try {
    const notifications = await fetchNotifications();
    return notifications.some((notification) => !notification.isRead);
  } catch {
    return false;
  }
}
