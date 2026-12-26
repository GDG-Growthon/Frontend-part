// 백엔드 구글 로그인이 아직 배포되지 않아서 쓰는 가짜 구글 로그인 (유저 생성·로그인은 진짜 API: api/auth.ts)
// TODO(API 연동): 구글 로그인이 배포되면 교체

import { delay } from './delay';

// 오류 화면 확인용: 1로 바꾸면 첫 번째 로그인 시도가 실패해요.
export const MOCK_LOGIN_FAIL_TIMES = 0;
let loginAttempts = 0;

// 이 브라우저에서 가입한 닉네임 기록 (가입한 회원인지 알려주는 API가 없어서 임시로 써요)
const REGISTERED_KEY = 'textalk-mock-registered-nickname';

export interface GoogleLoginResult {
  isRegistered: boolean; // 이미 가입한 회원인지
  nickname: string; // 가입한 회원이면 닉네임
  googleName: string; // 구글 계정 이름 (신규 회원 닉네임 기본값)
}

export async function mockGoogleLogin(): Promise<GoogleLoginResult> {
  await delay(800);
  loginAttempts += 1;
  if (loginAttempts <= MOCK_LOGIN_FAIL_TIMES) {
    throw new Error('구글 로그인 실패 (가짜)');
  }
  const savedNickname = localStorage.getItem(REGISTERED_KEY);
  return { isRegistered: !!savedNickname, nickname: savedNickname ?? '', googleName: '전진혁' };
}

// 가입을 마친 닉네임 기억하기 → 다음에 구글 버튼을 누르면 이 닉네임으로 로그인해요
export function mockRememberSignup(nickname: string): void {
  localStorage.setItem(REGISTERED_KEY, nickname);
}

// 마이페이지 내 정보 관리: 닉네임 변경 (배포된 서버에 API가 없어서 화면에서만 바뀌어요)
// 가입 기록(REGISTERED_KEY)은 바꾸지 않아요. 바꾸면 다시 로그인할 때 서버에 새 유저가 생겨요.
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
