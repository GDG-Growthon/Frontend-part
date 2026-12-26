// 마이페이지 내 정보 관리에서 쓰는 가짜 API
// TODO(API 연동): 닉네임 변경은 api/auth.ts updateNickname으로 교체, 사진 올리기는 API가 생기면 교체

import { delay } from './delay';

// 마이페이지 내 정보 관리: 닉네임 변경 (아직 화면에서만 바뀌어요)
// 오류 화면 확인용: 1로 바꾸면 첫 번째 변경이 실패해요.
export const MOCK_UPDATE_NICKNAME_FAIL_TIMES = 0;
let updateNicknameAttempts = 0;

export async function mockUpdateNickname(): Promise<void> {
  await delay(600);
  updateNicknameAttempts += 1;
  if (updateNicknameAttempts <= MOCK_UPDATE_NICKNAME_FAIL_TIMES) {
    throw new Error('닉네임 변경 실패 (가짜)');
  }
}

// 마이페이지 내 정보 관리: 프로필 사진 올리기 → 사진 주소를 돌려줘요
// 지금은 서버가 없어서 브라우저 안에서만 쓰는 임시 주소(새로고침하면 기본 사진으로 돌아가요)
export const MOCK_UPLOAD_PROFILE_FAIL_TIMES = 0;
let uploadProfileAttempts = 0;

export async function mockUploadProfileImage(file: File): Promise<string> {
  await delay(600);
  uploadProfileAttempts += 1;
  if (uploadProfileAttempts <= MOCK_UPLOAD_PROFILE_FAIL_TIMES) {
    throw new Error('프로필 사진 올리기 실패 (가짜)');
  }
  return URL.createObjectURL(file);
}
