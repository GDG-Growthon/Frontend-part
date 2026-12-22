import type { AppNotification } from '../../types/notification';
import { delay } from './delay';

// 알림 가짜 데이터
// TODO(API 연동): 백엔드 알림 API가 생기면 교체 (문구도 임시예요)

// 확인용: true로 바꾸면 '알림 없음' 화면을 볼 수 있어요.
export const MOCK_NOTIFICATIONS_EMPTY = false;

// 오류 화면 확인용: 1로 바꾸면 첫 번째 불러오기가 실패해요.
export const MOCK_NOTIFICATIONS_FAIL_TIMES = 0;
let fetchAttempts = 0;

const hoursAgo = (hours: number) => new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

let notifications: AppNotification[] = MOCK_NOTIFICATIONS_EMPTY
  ? []
  : [
      { id: 1, type: 'LEARNING', message: '오늘의 문장 학습이 아직 완료되지 않았어요!', createdAt: hoursAgo(2) },
      { id: 2, type: 'TEST', message: '이번 주 주간 테스트가 열렸어요!', createdAt: hoursAgo(5) },
      { id: 3, type: 'REPORT', message: '이번 달 월간 레포트가 도착했어요!', createdAt: hoursAgo(26) },
    ];

// 알림 화면에 들어와서 목록을 본 뒤에는 홈 종 아이콘의 빨간 점이 사라져요.
let hasUnread = notifications.length > 0;

export function mockHasUnreadNotification() {
  return hasUnread;
}

export async function mockFetchNotifications(): Promise<AppNotification[]> {
  await delay(500);
  fetchAttempts += 1;
  if (fetchAttempts <= MOCK_NOTIFICATIONS_FAIL_TIMES) {
    throw new Error('알림 불러오기 실패 (가짜)');
  }
  hasUnread = false;
  return notifications;
}

export async function mockDeleteNotification(id: number): Promise<void> {
  await delay(300);
  notifications = notifications.filter((notification) => notification.id !== id);
}
