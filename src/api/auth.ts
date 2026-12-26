import type { UpdateNicknameRequest, UserResponse } from '../types/api';
import { apiClient, getApiBaseUrl } from './client';

// 로그인·내 정보 API

// 구글 로그인 주소: API 요청이 아니라 브라우저가 직접 이동하는 주소예요.
// 로그인이 끝나면 백엔드가 /oauth/callback?token=... 으로 돌려보내요 (OAuthCallbackPage).
// 개발 중(npm run dev)에는 client=local을 붙여야 배포 주소가 아니라 http://localhost:5173 으로 돌아와요.
export const getGoogleLoginUrl = () =>
  `${getApiBaseUrl()}/oauth2/authorization/google${import.meta.env.DEV ? '?client=local' : ''}`;

export async function fetchMe(): Promise<UserResponse> {
  const { data } = await apiClient.get<UserResponse>('/api/users/me');
  return data;
}

export async function updateNickname(body: UpdateNicknameRequest): Promise<UserResponse> {
  const { data } = await apiClient.patch<UserResponse>('/api/users/me/nickname', body);
  return data;
}

// 필수 약관 동의 완료: 불러야 isNewUser가 false가 돼요. 안 부르면 다음 로그인 때 약관부터 다시 해요.
export async function acceptTerms(): Promise<UserResponse> {
  const { data } = await apiClient.patch<UserResponse>('/api/users/me/terms');
  return data;
}
