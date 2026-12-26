import { useState } from 'react';
import { mockFetchMonthRecords } from '../../api/mocks/history';
import NoticeModal, { NOTICE_AUTO_CLOSE_MS } from '../../components/common/NoticeModal';
import StartButton from '../../components/common/StartButton';
import Header, { HeaderWordmark } from '../../components/layout/Header';
import { useAsyncData } from '../../hooks/useAsyncData';
import { getStartButtonText, useStartToday } from '../../hooks/useStartToday';
import type { LearningRecord } from '../../types/history';
import { toDateKey } from '../../utils/date';
import LearningCalendar, { type DayMarks } from './components/LearningCalendar';
import RecordList from './components/RecordList';
import styles from './HistoryPage.module.css';

// 학습기록 (피그마 디자인완성 > 캘린더 464:8758)
// 처음엔 오늘만 연하게 표시되고, 날짜를 누르면 그날의 기록 목록(없으면 '학습 기록이 없어요.')이 나와요.
// 기록 없는 오늘을 누르면 '학습 시작하기' 버튼이 나와요.
export default function HistoryPage() {
  const { start, starting, startError, clearStartError } = useStartToday();
  const today = new Date();
  const todayKey = toDateKey(today);

  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const { status, data, retry } = useAsyncData(
    () => mockFetchMonthRecords(view.year, view.month),
    `${view.year}-${view.month}`,
  );

  const records = data?.records ?? [];
  const marks = getMarks(records);
  const selectedRecords = records.filter((record) => record.date === selectedKey);

  const changeMonth = (diff: -1 | 1) => {
    const next = new Date(view.year, view.month + diff, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
    setSelectedKey(null);
  };

  return (
    <div className={styles.page}>
      {/* 탭 화면이라 뒤로가기 '<'는 없어요 (12-22 사용자 확정) */}
      <Header center={<HeaderWordmark />} />

      <div className={styles.content}>
        <LearningCalendar
          year={view.year}
          month={view.month}
          todayKey={todayKey}
          selectedKey={selectedKey}
          marks={marks}
          onSelect={setSelectedKey}
          onChangeMonth={changeMonth}
        />

        {selectedKey && status === 'success' && data && (
          <div className={styles.dayDetail}>
            {selectedRecords.length > 0 ? (
              <RecordList records={selectedRecords} />
            ) : (
              <>
                <p className={styles.empty}>학습 기록이 없어요.</p>
                {selectedKey === todayKey && (
                  <div className={styles.startButton}>
                    <StartButton disabled={starting} onClick={() => start(data.todayTestType)}>
                      {getStartButtonText(data.todayTestType, false)}
                    </StartButton>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <NoticeModal
        open={status === 'error'}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        actionText="다시 시도"
        onAction={retry}
      />

      {/* 학습 시작 실패: 2초 뒤 저절로 닫히고, 버튼을 다시 누를 수 있어요 */}
      <NoticeModal
        open={startError !== null}
        title={startError ?? ''}
        onClose={clearStartError}
        autoCloseMs={NOTICE_AUTO_CLOSE_MS}
      />
    </div>
  );
}

// 날짜별로 학습 점·테스트 점을 찍을지 모으기
function getMarks(records: LearningRecord[]) {
  const marks: Record<string, DayMarks> = {};
  records.forEach((record) => {
    const mark = (marks[record.date] ??= { learning: false, test: false });
    if (record.type === 'LEARNING') mark.learning = true;
    else mark.test = true;
  });
  return marks;
}
