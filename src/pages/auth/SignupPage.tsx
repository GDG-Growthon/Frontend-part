import GoogleAuthScreen from './components/GoogleAuthScreen';

// 신규 회원가입 1단계: 구글 로그인
export default function SignupPage() {
  return <GoogleAuthScreen title={'만나서 반가워요!\n텍티와 함께 연속학습에 도전해요.'} signupStep={1} />;
}
