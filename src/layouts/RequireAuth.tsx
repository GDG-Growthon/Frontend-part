import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../stores/authStore';

// 로그인해야 들어갈 수 있는 화면(홈, 학습, 테스트 등)을 감싸요.
// 로그인 안 했으면 첫 화면으로, 쓰던 중에 로그인이 만료됐으면 로그인 화면으로 보내요.
export default function RequireAuth() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const authError = useAuthStore((state) => state.authError);
  if (!isLoggedIn) return <Navigate to={authError ? '/login' : '/'} replace />;
  return <Outlet />;
}
