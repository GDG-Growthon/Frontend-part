// 날짜 계산 모음 (학습기록 캘린더 등)

// 2026-12-09 같은 'YYYY-MM-DD' 글자 (서버와 주고받는 날짜 형식, 같은 날 비교에도 사용)
export function toDateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// 달력 한 달 칸 목록: 1일 앞의 빈칸(일요일 시작)은 null, 그 뒤로 1일~말일
// month는 0~11 (JavaScript Date와 같아요)
export function getMonthCells(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1).getDay(); // 0 = 일요일
  const lastDate = new Date(year, month + 1, 0).getDate();
  const blanks = Array.from({ length: firstDay }, () => null);
  const days = Array.from({ length: lastDate }, (_, index) => new Date(year, month, index + 1));
  return [...blanks, ...days];
}

// 'December 2026' 처럼 영어 달 이름 + 연도 (피그마 캘린더 머리글)
export function formatMonthTitle(year: number, month: number) {
  return new Date(year, month, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}
