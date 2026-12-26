import axios from 'axios';

// 모든 API 요청이 함께 쓰는 axios 인스턴스 (서버 주소, 제한 시간을 여기 한 곳에서 관리해요)
// TODO(API 연동): 구글 로그인이 배포되면 토큰을 헤더에 붙이는 처리와 401 공통 처리를 여기에 넣어요.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const DEFAULT_TIMEOUT_MS = 15_000;
export const AI_TIMEOUT_MS = 120_000; // AI가 답을 만드는 요청은 오래 걸려서 따로 길게 기다려요

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: DEFAULT_TIMEOUT_MS,
});

// 주소 설정을 빠뜨리면 요청이 프론트 주소로 잘못 가서, 보내기 전에 막아요.
apiClient.interceptors.request.use((config) => {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL이 없어요. .env(배포는 Vercel 환경변수)를 확인해 주세요.');
  }
  return config;
});
