import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

// 모든 API 요청이 함께 쓰는 axios 인스턴스 (서버 주소, 제한 시간, 로그인 토큰을 여기 한 곳에서 관리해요)
const DEFAULT_TIMEOUT_MS = 15_000;
export const AI_TIMEOUT_MS = 120_000; // AI가 답을 만드는 요청은 오래 걸려서 따로 길게 기다려요

const SESSION_EXPIRED_MESSAGE = '로그인이 만료되었어요.\n다시 로그인해주세요.';

// 백엔드 주소. 설정을 빠뜨리면 요청이 프론트 주소로 잘못 가서, 보내기 전에 막아요.
export function getApiBaseUrl(): string {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  if (!baseUrl) {
    throw new Error('VITE_API_BASE_URL이 없어요. .env(배포는 Vercel 환경변수)를 확인해 주세요.');
  }
  return baseUrl;
}

export const apiClient = axios.create({ timeout: DEFAULT_TIMEOUT_MS });

// 보내기 전: 서버 주소를 넣고, 로그인했으면 토큰을 붙여요.
apiClient.interceptors.request.use((config) => {
  config.baseURL = getApiBaseUrl();
  const { token } = useAuthStore.getState();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 받은 뒤: 401(토큰이 없거나 만료)이면 로그인 정보를 지워요. 그러면 RequireAuth가 로그인 화면으로 보내요.
apiClient.interceptors.response.use(undefined, (error: unknown) => {
  const { token, endSession } = useAuthStore.getState();
  if (token && axios.isAxiosError(error) && error.response?.status === 401) endSession(SESSION_EXPIRED_MESSAGE);
  return Promise.reject(error);
});
