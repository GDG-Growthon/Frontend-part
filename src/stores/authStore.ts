import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 로그인 상태와 회원가입 중 임시로 들고 있는 값
// 새로고침해도 로그인이 유지되도록 localStorage에 저장해요. (백엔드 로그인 API가 생기면 토큰으로 교체)

export interface SignupDraft {
  googleName: string; // 구글 계정 이름 (닉네임 칸 기본값)
  marketingAgreed: boolean; // [선택] 광고성 정보 수신 동의
}

interface AuthState {
  isLoggedIn: boolean;
  nickname: string;
  signupDraft: SignupDraft | null; // 회원가입 진행 중일 때만 값이 있어요
  login: (nickname: string) => void;
  logout: () => void;
  startSignup: (googleName: string) => void;
  setMarketingAgreed: (agreed: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      nickname: '',
      signupDraft: null,
      login: (nickname) => set({ isLoggedIn: true, nickname, signupDraft: null }),
      logout: () => set({ isLoggedIn: false, nickname: '', signupDraft: null }),
      startSignup: (googleName) => set({ signupDraft: { googleName, marketingAgreed: false } }),
      setMarketingAgreed: (agreed) =>
        set((state) => (state.signupDraft ? { signupDraft: { ...state.signupDraft, marketingAgreed: agreed } } : {})),
    }),
    { name: 'textalk-auth' },
  ),
);
