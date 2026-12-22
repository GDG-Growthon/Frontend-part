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
  profileImage: string | null; // 직접 올린 프로필 사진 주소 (없으면 기본 프로필 사진)
  signupDraft: SignupDraft | null; // 회원가입 진행 중일 때만 값이 있어요
  login: (nickname: string) => void; // 회원가입 중이던 값(signupDraft)은 지우지 않아요 (가입 완료 화면으로 넘어가는 동안 닉네임 화면이 튕기지 않게)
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
      nickname: '',
      profileImage: null,
      signupDraft: null,
      login: (nickname) => set({ isLoggedIn: true, nickname }),
      logout: () => set({ isLoggedIn: false, nickname: '', profileImage: null, signupDraft: null }),
      setNickname: (nickname) => set({ nickname }),
      setProfileImage: (url) => set({ profileImage: url }),
      startSignup: (googleName) => set({ signupDraft: { googleName, marketingAgreed: false } }),
      setMarketingAgreed: (agreed) =>
        set((state) => (state.signupDraft ? { signupDraft: { ...state.signupDraft, marketingAgreed: agreed } } : {})),
      clearSignup: () => set({ signupDraft: null }),
    }),
    {
      name: 'textalk-auth',
      // 프로필 사진은 지금 브라우저 안에서만 쓰는 임시 주소라 저장하지 않아요. (백엔드 연동 후 서버 이미지 주소로 교체)
      partialize: ({ isLoggedIn, nickname, signupDraft }) => ({ isLoggedIn, nickname, signupDraft }),
    },
  ),
);
