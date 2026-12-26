import type { DailySentenceResponse } from '../types/api';
import { apiClient } from './client';

// 문장 API

export async function fetchTodaySentence(): Promise<DailySentenceResponse> {
  const { data } = await apiClient.get<DailySentenceResponse>('/api/sentences/today');
  return data;
}
