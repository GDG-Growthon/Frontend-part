import type { UpdateNicknameRequest, UserResponse } from '../types/api';
import { apiClient, getApiBaseUrl } from './client';

// 로그인·내 정보 API

// 구글 로그인 주소: API 요청이 아니라 브라우저가 직접 이동하는 주소예요.
// 로그인이 끝나면 백엔드가 /oauth/callback?token=... 으로 돌려보내요 (OAuthCallbackPage).
export const getGoogleLoginUrl = () => `${getApiBaseUrl()}/oauth2/authorization/google`;

export async function fetchMe(): Promise<UserResponse> {
  const { data } = await apiClient.get<UserResponse>('/api/users/me');
  return data;
}

export async function updateNickname(body: UpdateNicknameRequest): Promise<UserResponse> {
  const { data } = await apiClient.patch<UserResponse>('/api/users/me/nickname', body);
  return data;
}
