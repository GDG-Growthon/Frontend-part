import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../stores/authStore';

// 로그인해야 들어갈 수 있는 화면(홈, 학습, 테스트 등)을 감싸요.
// 로그인 안 했으면 첫 화면으로 보내요.
export default function RequireAuth() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  if (!isLoggedIn) return <Navigate to="/" replace />;
  return <Outlet />;
}
