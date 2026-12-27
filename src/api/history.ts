import type { LearningType, MonthRecordsResponse } from '../types/api';
import type { MonthRecords, RecordType } from '../types/history';
import { apiClient } from './client';

// 학습기록 API

const RECORD_TYPES: Record<LearningType, RecordType> = {
  DAILY: 'LEARNING',
  WEEKLY: 'WEEKLY_TEST',
  MONTHLY: 'MONTHLY_TEST',
};

// 한 달 기록 (month는 0~11. 서버는 1~12를 써서 1을 더해 보내요)
export async function fetchMonthRecords(year: number, month: number): Promise<MonthRecords> {
  const { data } = await apiClient.get<MonthRecordsResponse>('/api/records', { params: { year, month: month + 1 } });
  return {
    records: data.records.map((record) => ({ ...record, type: RECORD_TYPES[record.type] })),
    todayTestType: data.todayTestType,
  };
}
