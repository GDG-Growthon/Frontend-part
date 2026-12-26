import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserResponse } from '../types/api';

// 로그인 상태와 회원가입 중 임시로 들고 있는 값
// 새로고침해도 로그인이 유지되도록 localStorage에 저장해요. (TODO(API 연동): 구글 로그인이 배포되면 토큰도 저장)

export interface SignupDraft {
  googleName: string; // 구글 계정 이름 (닉네임 칸 기본값)
  marketingAgreed: boolean; // [선택] 광고성 정보 수신 동의
}

interface AuthState {
  isLoggedIn: boolean;
  userId: number | null; // 서버가 준 유저 번호 (학습을 시작할 때 보내요)
  nickname: string;
  profileImage: string | null; // 직접 올린 프로필 사진 주소 (없으면 기본 프로필 사진)
  signupDraft: SignupDraft | null; // 회원가입 진행 중일 때만 값이 있어요
  login: (user: Pick<UserResponse, 'userId' | 'nickname'>) => void; // 회원가입 중이던 값(signupDraft)은 지우지 않아요 (가입 완료 화면으로 넘어가는 동안 닉네임 화면이 튕기지 않게)
  logout: () => void;
  setNickname: (nickname: string) => void; // 마이페이지 내 정보 관리에서 변경
  setProfileImage: (url: string) => void;
  startSignup: (googleName: string) => void;
  setMarketingAgreed: (agreed: boolean) => void;
  clearSignup: () => void; // 회원가입을 다 마쳤을 때
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      userId: null,
      nickname: '',
      profileImage: null,
      signupDraft: null,
      login: ({ userId, nickname }) => set({ isLoggedIn: true, userId, nickname }),
      logout: () => set({ isLoggedIn: false, userId: null, nickname: '', profileImage: null, signupDraft: null }),
      setNickname: (nickname) => set({ nickname }),
      setProfileImage: (url) => set({ profileImage: url }),
      startSignup: (googleName) => set({ signupDraft: { googleName, marketingAgreed: false } }),
      setMarketingAgreed: (agreed) =>
        set((state) => (state.signupDraft ? { signupDraft: { ...state.signupDraft, marketingAgreed: agreed } } : {})),
      clearSignup: () => set({ signupDraft: null }),
    }),
    {
      name: 'textalk-auth',
      // 가짜 로그인 때 저장된 값에는 userId가 없어서, 예전 값이 남아 있으면 버리고 다시 로그인하게 해요.
      version: 1,
      migrate: () => ({ isLoggedIn: false, userId: null, nickname: '', signupDraft: null }),
      // 프로필 사진은 지금 브라우저 안에서만 쓰는 임시 주소라 저장하지 않아요. (백엔드 연동 후 서버 이미지 주소로 교체)
      partialize: ({ isLoggedIn, userId, nickname, signupDraft }) => ({ isLoggedIn, userId, nickname, signupDraft }),
    },
  ),
);
