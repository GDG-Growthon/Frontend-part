// 알림 시간처럼 '방금 전', '5분 전', '2시간 전', '3일 전'으로 보여주기
// 일주일이 넘으면 '12월 3일'처럼 날짜로 보여줘요.
export function formatTimeAgo(isoTime: string, now: Date = new Date()) {
  const time = new Date(isoTime);
  const minutes = Math.floor((now.getTime() - time.getTime()) / 60000);

  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}일 전`;
  return `${time.getMonth() + 1}월 ${time.getDate()}일`;
}
