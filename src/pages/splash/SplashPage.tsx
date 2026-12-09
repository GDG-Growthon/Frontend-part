import { Link } from 'react-router';
import logo from '../../assets/images/logo/logo.png';
import styles from './SplashPage.module.css';

// 임시 첫 화면: 로고 + 공통 컴포넌트 확인 페이지 링크
// (스플래시 디자인 작업 때 교체 예정)
export default function SplashPage() {
  return (
    <section className={styles.wrapper}>
      <img className={styles.logo} src={logo} alt="TexTalk" />
      <Link className={styles.devLink} to="/dev/components">
        공통 컴포넌트 확인하기
      </Link>
    </section>
  );
}
