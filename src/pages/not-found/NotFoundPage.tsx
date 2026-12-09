import { Link } from 'react-router';
import PagePlaceholder from '../../components/common/PagePlaceholder';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <PagePlaceholder title="페이지를 찾을 수 없어요" path="404">
      <Link className={styles.homeLink} to="/home">
        홈으로 가기
      </Link>
    </PagePlaceholder>
  );
}
