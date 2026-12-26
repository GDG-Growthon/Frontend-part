import { fetchMe } from '../api/auth';
import { useAuthStore } from '../stores/authStore';

// 내 정보(닉네임, 연속 학습일)를 서버에서 다시 받아 authStore에 넣는 훅
// 홈에 들어올 때와 학습을 끝냈을 때 불러요. 화면들은 authStore 값을 보여줘서 어디서나 숫자가 같아요.
export function useRefreshMe() {
  const setMyInfo = useAuthStore((state) => state.setMyInfo);

  return async () => setMyInfo(await fetchMe());
}
