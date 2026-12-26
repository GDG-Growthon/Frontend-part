// 구글 로그인을 다녀오는 동안 어느 버튼으로 시작했는지 기억해요. (이 탭 안에서만 유지)
// 백엔드가 신규 회원인지 알려주지 않아서, 회원가입 버튼으로 왔으면 약관·닉네임, 로그인 버튼으로 왔으면 홈으로 보내요.
// TODO(API 연동): 신규 회원인지 알려주는 값이 생기면 그 값으로 바꾸고 이 파일은 지워요.
export type LoginEntry = 'LOGIN' | 'SIGNUP';

const STORAGE_KEY = 'textalk-login-entry';

export const saveLoginEntry = (entry: LoginEntry) => sessionStorage.setItem(STORAGE_KEY, entry);

// 기억한 값이 없으면 로그인으로 봐요.
export const getLoginEntry = (): LoginEntry =>
  sessionStorage.getItem(STORAGE_KEY) === 'SIGNUP' ? 'SIGNUP' : 'LOGIN';
