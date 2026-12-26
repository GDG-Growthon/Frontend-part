import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserResponse } from '../types/api';

// 로그인 상태와 회원가입 중 임시로 들고 있는 값
// 새로고침해도 로그인이 유지되도록 localStorage에 저장해요.

export interface SignupDraft {
  googleName: string; // 구글 계정 이름 (닉네임 칸 기본값)
  marketingAgreed: boolean; // [선택] 광고성 정보 수신 동의
}

type MyInfo = Pick<UserResponse, 'nickname' | 'streakDays'>;

interface AuthState {
  token: string | null; // 서버가 준 로그인 토큰 (api/client.ts가 모든 요청에 붙여요)
  isLoggedIn: boolean; // 회원가입 중에는 토큰이 있어도 false예요 (닉네임까지 정해야 true)
  nickname: string;
  streakDays: number; // 연속 학습일 (학습을 끝내면 서버가 하루에 한 번 올려요)
  profileImage: string | null; // 직접 올린 프로필 사진 주소 (없으면 기본 프로필 사진)
  signupDraft: SignupDraft | null; // 회원가입 진행 중일 때만 값이 있어요
  authError: string | null; // 로그인 실패·만료 안내 문구 (로그인 화면에서 오류 모달로 보여줘요)
  receiveToken: (token: string) => void; // 구글 로그인에서 돌아온 직후. 이전에 로그인한 사람의 값은 비워요
  login: (user: MyInfo) => void; // 회원가입 중이던 값(signupDraft)은 지우지 않아요 (가입 완료 화면으로 넘어가는 동안 닉네임 화면이 튕기지 않게)
  setMyInfo: (user: MyInfo) => void; // 서버에서 내 정보를 다시 받았을 때 (hooks/useRefreshMe)
  endSession: (message: string) => void; // 로그인 실패·만료: 로그인 정보를 모두 지우고 안내 문구를 남겨요
  clearAuthError: () => void;
  setNickname: (nickname: string) => void; // 마이페이지 내 정보 관리에서 변경
  setProfileImage: (url: string) => void;
  startSignup: (googleName: string) => void;
  setMarketingAgreed: (agreed: boolean) => void;
  clearSignup: () => void; // 회원가입을 다 마쳤을 때
}

const LOGGED_OUT = {
  token: null,
  isLoggedIn: false,
  nickname: '',
  streakDays: 0,
  profileImage: null,
  signupDraft: null,
};

const toMyInfo = ({ nickname, streakDays }: MyInfo) => ({ nickname: nickname ?? '', streakDays });

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...LOGGED_OUT,
      authError: null,
      receiveToken: (token) => set({ ...LOGGED_OUT, token, authError: null }),
      login: (user) => set({ isLoggedIn: true, ...toMyInfo(user) }),
      setMyInfo: (user) => set(toMyInfo(user)),
      endSession: (message) => set({ ...LOGGED_OUT, authError: message }),
      clearAuthError: () => set({ authError: null }),
      setNickname: (nickname) => set({ nickname }),
      setProfileImage: (url) => set({ profileImage: url }),
      startSignup: (googleName) => set({ signupDraft: { googleName, marketingAgreed: false } }),
      setMarketingAgreed: (agreed) =>
        set((state) => (state.signupDraft ? { signupDraft: { ...state.signupDraft, marketingAgreed: agreed } } : {})),
      clearSignup: () => set({ signupDraft: null }),
    }),
    {
      name: 'textalk-auth',
      // 닉네임 로그인 때 저장된 값에는 토큰이 없어서, 예전 값이 남아 있으면 버리고 다시 로그인하게 해요.
      version: 2,
      migrate: () => LOGGED_OUT,
      // 프로필 사진은 지금 브라우저 안에서만 쓰는 임시 주소라 저장하지 않아요. (백엔드 연동 후 서버 이미지 주소로 교체)
      partialize: ({ token, isLoggedIn, nickname, streakDays, signupDraft }) => ({
        token,
        isLoggedIn,
        nickname,
        streakDays,
        signupDraft,
      }),
    },
  ),
);
