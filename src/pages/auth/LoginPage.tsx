import GoogleAuthScreen from './components/GoogleAuthScreen';

// 기존 회원 로그인
export default function LoginPage() {
  return <GoogleAuthScreen entry="LOGIN" title={'돌아오셨군요!\n다시 만나 반가워요 :)'} />;
}
