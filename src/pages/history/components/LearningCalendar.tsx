import chevronIcon from '../../../assets/icons/ic-chevron-right.svg';
import Icon from '../../../components/common/Icon';
import { formatMonthTitle, getMonthCells, toDateKey } from '../../../utils/date';
import styles from './LearningCalendar.module.css';

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export interface DayMarks {
  learning: boolean; // 파란 점: 오늘의 문장 학습
  test: boolean; // 보라 점: 주간·월간 테스트
}

interface LearningCalendarProps {
  year: number;
  month: number; // 0~11
  todayKey: string; // 오늘 'YYYY-MM-DD' (연한 파란 동그라미)
  selectedKey: string | null; // 누른 날짜 (진한 파란 동그라미)
  marks: Record<string, DayMarks>; // 날짜별 점 표시
  onSelect: (dateKey: string) => void;
  onChangeMonth: (diff: -1 | 1) => void;
}

// 피그마 캘린더 (470:11564): 달 이동 화살표 + 요일 + 날짜. 기록이 있는 날은 숫자 아래 점이 찍혀요.
export default function LearningCalendar({
  year,
  month,
  todayKey,
  selectedKey,
  marks,
  onSelect,
  onChangeMonth,
}: LearningCalendarProps) {
  const cells = getMonthCells(year, month);

  return (
    <div className={styles.card}>
      <div className={styles.monthRow}>
        <button type="button" className={styles.monthButton} aria-label="이전 달" onClick={() => onChangeMonth(-1)}>
          <Icon src={chevronIcon} size={18} className={styles.prevIcon} />
        </button>
        <h2 className={styles.monthTitle}>{formatMonthTitle(year, month)}</h2>
        <button type="button" className={styles.monthButton} aria-label="다음 달" onClick={() => onChangeMonth(1)}>
          <Icon src={chevronIcon} size={18} />
        </button>
      </div>

      <div className={styles.weekdays} aria-hidden>
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className={styles.dates}>
        {cells.map((date, index) => {
          if (!date) return <span key={`blank-${index}`} />;
          const key = toDateKey(date);
          const mark = marks[key];
          const isSelected = key === selectedKey;
          const isToday = key === todayKey;
          return (
            <button
              type="button"
              key={key}
              className={`${styles.date} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''}`}
              aria-pressed={isSelected}
              aria-label={`${date.getMonth() + 1}월 ${date.getDate()}일${mark ? ', 기록 있음' : ''}`}
              onClick={() => onSelect(key)}
            >
              {date.getDate()}
              {mark && (
                <span className={styles.dots} aria-hidden>
                  {mark.learning && <span className={`${styles.dot} ${styles.learningDot}`} />}
                  {mark.test && <span className={`${styles.dot} ${styles.testDot}`} />}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
