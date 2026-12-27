import type { DailySentenceResponse, MonthlySentenceResponse } from '../types/api';
import { apiClient } from './client';

// 문장 API

export async function fetchTodaySentence(): Promise<DailySentenceResponse> {
  const { data } = await apiClient.get<DailySentenceResponse>('/api/sentences/today');
  return data;
}

export async function fetchMonthlySentence(): Promise<MonthlySentenceResponse> {
  const { data } = await apiClient.get<MonthlySentenceResponse>('/api/sentences/monthly');
  return data;
}
