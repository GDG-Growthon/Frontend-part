import { delay } from './delay';

// 알림 삭제 (가짜): 화면에서만 사라지고, 알림 화면에 다시 들어오면 돌아와요.
// TODO(API 연동): 백엔드 알림 삭제 API가 생기면 교체
export async function mockDeleteNotification(): Promise<void> {
  await delay(300);
}
