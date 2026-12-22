import type { LearningRecord, RecordType } from '../../types/history';

// 기록 상세 화면 주소: /history/learning/12, /history/weekly/12, /history/monthly/12 (App.tsx 라우트와 같은 이름)
const RECORD_PATHS: Record<RecordType, string> = {
  LEARNING: 'learning',
  WEEKLY_TEST: 'weekly',
  MONTHLY_TEST: 'monthly',
};

export const getRecordDetailPath = (record: Pick<LearningRecord, 'id' | 'type'>) =>
  `/history/${RECORD_PATHS[record.type]}/${record.id}`;

// 주소의 learning | weekly | monthly → 기록 종류 (모르는 값이면 null)
export const toRecordType = (path: string | undefined): RecordType | null =>
  (Object.keys(RECORD_PATHS) as RecordType[]).find((type) => RECORD_PATHS[type] === path) ?? null;
