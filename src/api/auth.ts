import type { LoginRequest, UserResponse } from '../types/api';
import { apiClient } from './client';

// 로그인 API

// 닉네임 로그인: 처음 보는 닉네임이면 서버가 새 유저를 만들고, 있던 닉네임이면 그 유저를 돌려줘요.
// TODO(API 연동): 백엔드에 구글 로그인이 배포되면 교체해요.
export async function loginWithNickname(body: LoginRequest): Promise<UserResponse> {
  const { data } = await apiClient.post<UserResponse>('/api/users/login', body);
  return data;
}
