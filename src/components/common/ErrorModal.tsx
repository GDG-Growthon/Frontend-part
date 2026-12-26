import NoticeModal, { NOTICE_AUTO_CLOSE_MS } from './NoticeModal';

interface ErrorModalProps {
  message: string | null; // 보여줄 오류 문구 (null이면 닫힌 상태)
  onClose: () => void;
}

// 요청(로그인, 학습 시작, STEP 저장 등)이 실패했을 때 띄우는 오류 모달
// 2초 뒤 저절로 닫히고, 바깥을 눌러도 닫혀요.
export default function ErrorModal({ message, onClose }: ErrorModalProps) {
  return (
    <NoticeModal open={message !== null} title={message ?? ''} onClose={onClose} autoCloseMs={NOTICE_AUTO_CLOSE_MS} />
  );
}
