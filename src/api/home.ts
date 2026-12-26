import type { HomeData } from '../types/home';
import { mockFetchHome } from './mocks/home';
import { fetchTodaySentence } from './sentence';

// 홈 화면 데이터: 오늘의 문장은 서버에서 받고, 나머지(연속 학습일, 통계, 테스트 날, 알림)는 아직 API가 없어서 가짜 데이터예요.
// TODO(API 연동): 백엔드 홈 API가 생기면 mockFetchHome을 교체
export async function fetchHome(): Promise<HomeData> {
  const [sentence, rest] = await Promise.all([fetchTodaySentence(), mockFetchHome()]);
  return { ...rest, todaySentence: sentence.content };
}
