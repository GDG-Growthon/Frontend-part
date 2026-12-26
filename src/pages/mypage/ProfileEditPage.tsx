import { useRef, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router';
import { updateNickname } from '../../api/auth';
import { mockUploadProfileImage } from '../../api/mocks/auth';
import Button from '../../components/common/Button';
import NoticeModal, { NOTICE_AUTO_CLOSE_MS } from '../../components/common/NoticeModal';
import ProfileImage from '../../components/common/ProfileImage';
import TextField from '../../components/common/TextField';
import CircleBackground from '../../components/layout/CircleBackground';
import Header, { HeaderBackButton, HeaderWordmark } from '../../components/layout/Header';
import { useNicknameInput } from '../../hooks/useNicknameInput';
import { useAuthStore } from '../../stores/authStore';
import styles from './ProfileEditPage.module.css';

// 프로필 사진 규칙 (임시, 기획 확인 중): jpg·png, 5MB 이하
const IMAGE_TYPES = ['image/jpeg', 'image/png'];
const IMAGE_MAX_BYTES = 5 * 1024 * 1024;

const ERROR_TITLES = {
  general: '오류가 발생했어요!\n잠시 기다려주세요.',
  image: '이미지 용량, 형식 오류가 발생했어요!\n잠시 기다려주세요.',
};

// 마이페이지 > 내 정보 관리 (피그마 마이페이지 내정보관리 478:12918 외 오류 화면)
// - 연필 버튼: 사진을 고르면 바로 바뀌어요 (규칙에 안 맞으면 '이미지 용량, 형식 오류' 모달)
// - 변경하기: 새 닉네임이 규칙에 맞고 지금 닉네임과 다를 때만 눌려요
export default function ProfileEditPage() {
  const navigate = useNavigate();
  const nickname = useAuthStore((state) => state.nickname);
  const profileImage = useAuthStore((state) => state.profileImage);
  const setMyInfo = useAuthStore((state) => state.setMyInfo);
  const setProfileImage = useAuthStore((state) => state.setProfileImage);

  const newNickname = useNicknameInput();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<keyof typeof ERROR_TITLES | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canSubmit = newNickname.valid && newNickname.value !== nickname && !submitting;

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      setMyInfo(await updateNickname({ nickname: newNickname.value }));
      newNickname.reset(); // 위 '현재 사용자명' 칸에 바뀐 닉네임이 보이고, 아래 칸은 비워요
    } catch {
      setError('general');
    } finally {
      setSubmitting(false);
    }
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ''; // 같은 사진을 다시 골라도 동작하게
    if (!file) return;

    if (!IMAGE_TYPES.includes(file.type) || file.size > IMAGE_MAX_BYTES) {
      setError('image');
      return;
    }
    try {
      setProfileImage(await mockUploadProfileImage(file));
    } catch {
      setError('general');
    }
  };

  return (
    <div className={styles.page}>
      <CircleBackground tone="mypage" />
      <Header left={<HeaderBackButton onClick={() => navigate('/mypage')} />} center={<HeaderWordmark />} />

      <div className={styles.content}>
        <div className={styles.photo}>
          <ProfileImage size={120} src={profileImage} onEdit={() => fileInputRef.current?.click()} />
          <input
            ref={fileInputRef}
            type="file"
            accept={IMAGE_TYPES.join(',')}
            className={styles.fileInput}
            onChange={handleImageChange}
          />
        </div>

        <div className={styles.fields}>
          <TextField variant="large" label="현재 사용자명" value={nickname} disabled />
          <TextField variant="large" label="변경할 사용자명" placeholder="사용자명을 입력하세요" {...newNickname.fieldProps} />
        </div>

        <div className={styles.submit}>
          <Button size="medium" disabled={!canSubmit} onClick={handleSubmit}>
            변경하기
          </Button>
        </div>
      </div>

      <NoticeModal
        open={error !== null}
        title={error ? ERROR_TITLES[error] : ''}
        onClose={() => setError(null)}
        autoCloseMs={NOTICE_AUTO_CLOSE_MS}
      />
    </div>
  );
}
