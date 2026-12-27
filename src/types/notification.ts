// 알림 데이터

export type NotificationType = 'LEARNING' | 'TEST' | 'REPORT'; // 학습 / 테스트 / 레포트

export interface AppNotification {
  id: number;
  type: NotificationType;
  message: string;
  isRead: boolean; // 알림 화면에서 봤는지 (안 읽은 알림이 있으면 홈 종에 빨간 점)
  createdAt: string; // ISO 시간 (화면에는 '2시간 전'처럼 보여줘요)
}
