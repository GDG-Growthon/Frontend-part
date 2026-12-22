// 알림 데이터 (임시 구조, 백엔드 API가 나오면 맞춰서 수정)

export type NotificationType = 'LEARNING' | 'TEST' | 'REPORT'; // 학습 / 테스트 / 레포트

export interface AppNotification {
  id: number;
  type: NotificationType;
  message: string;
  createdAt: string; // ISO 시간 (화면에는 '2시간 전'처럼 보여줘요)
}
