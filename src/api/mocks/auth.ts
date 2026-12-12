// 백엔드 로그인 API가 아직 없어서 쓰는 가짜 구글 로그인
// TODO: 백엔드 구글 로그인(OAuth) API가 생기면 교체

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// 오류 화면 확인용: 1로 바꾸면 첫 번째 로그인 시도가 실패해요.
export const MOCK_LOGIN_FAIL_TIMES = 0;
let loginAttempts = 0;

// 가짜 "가입된 회원" 기록 (진짜로는 백엔드 DB가 알려줘요)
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

export async function mockSignup(nickname: string): Promise<void> {
  await delay(800);
  localStorage.setItem(REGISTERED_KEY, nickname);
}
