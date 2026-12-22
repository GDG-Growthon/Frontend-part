import { useNavigate } from 'react-router';
import ProfileImage from '../../components/common/ProfileImage';
import CircleBackground from '../../components/layout/CircleBackground';
import Header, { HeaderWordmark } from '../../components/layout/Header';
import { useAuthStore } from '../../stores/authStore';
import MenuRow from './components/MenuRow';
import styles from './MyPage.module.css';

// 마이페이지 (피그마 디자인완성 > 마이페이지 476:12487)
// TODO(디자인 없음): 계정 정보, 버전 정보, 결제 수단 정보는 화면이 나오면 연결
export default function MyPage() {
  const navigate = useNavigate();
  const nickname = useAuthStore((state) => state.nickname);
  const profileImage = useAuthStore((state) => state.profileImage);
  const goProfile = () => navigate('/mypage/profile');

  return (
    <div className={styles.page}>
      <CircleBackground tone="mypage" />
      <Header center={<HeaderWordmark />} />

      <div className={styles.content}>
        <section className={styles.profile}>
          <ProfileImage size={70} src={profileImage} onEdit={goProfile} />
          <div className={styles.profileText}>
            <p className={styles.name}>
              <strong className={styles.nickname}>{nickname}</strong>님
            </p>
            <p className={styles.slogan}>
              <em className={styles.think}>생각</em>은 깊게, <em className={styles.express}>표현</em>은 명확하게!
            </p>
          </div>
        </section>

        <div className={styles.menus}>
          <div className={styles.rows}>
            <MenuRow label="레포트 보러가기" onClick={() => navigate('/report')} />
            <MenuRow label="학습 기록 보러가기" onClick={() => navigate('/history')} />
          </div>

          <section className={styles.group}>
            <h2 className={styles.groupTitle}>내 정보 관리</h2>
            {/* 피그마 글자는 '학습 기록 보러가기'(복사 실수로 보여요) → 임시로 '프로필 수정' */}
            <MenuRow label="프로필 수정" onClick={goProfile} />
          </section>

          <section className={styles.group}>
            <h2 className={styles.groupTitle}>환경설정</h2>
            <div className={styles.rows}>
              <MenuRow label="계정 정보" />
              <MenuRow label="버전 정보" />
              <MenuRow label="결제 수단 정보" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
