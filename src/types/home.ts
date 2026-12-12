// 홈 화면 데이터 (임시 구조, 백엔드 홈 API가 나오면 맞춰서 수정)

export type TestType = 'WEEKLY' | 'MONTHLY'; // 주간 / 월간 테스트

export interface HomeData {
  streak: number; // 연속 학습 일수 (0이면 "학습을 시작해볼까요?")
  todaySentence: string; // 오늘의 문장
  todayCompleted: boolean; // 오늘 학습을 끝냈는지 (끝냈으면 단계 동그라미 전부 채우고 "다시 학습하기")
  testType: TestType | null; // 오늘이 테스트 날이면 주간/월간, 아니면 null
  hasUnreadNotification: boolean; // 알림 종 빨간 점
  stats: {
    topWord: string | null; // 한 달간 많이 쓴 단어 (없으면 빈 칸)
    completedCount: number; // 완료한 학습 횟수
  };
}
