import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import textiSad from '../../assets/images/character/texti-sad.png';
import * as S from './NoticeModal.styles';

interface NoticeModalProps {
  open: boolean;
  title: string; // 줄바꿈은 \n
  onClose?: () => void; // 있으면 화면 아무 곳이나 누르면 닫혀요. 없으면 코드에서 닫을 때까지 떠 있어요.
  character?: string; // 캐릭터 이미지 (기본: 시무룩한 텍티)
  actionText?: string; // 있으면 모달 아래에 버튼 한 줄 (예: 홈으로 이동)
  onAction?: () => void;
}

// 버튼 없이 캐릭터 + 안내 문구만 보여주는 모달 (예: STEP 5 녹음 오류)
export default function NoticeModal({ open, title, onClose, character = textiSad, actionText, onAction }: NoticeModalProps) {
  // 모달이 열려 있는 동안 뒤 화면 스크롤 막기
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <S.Overlay onClick={onClose} $closable={!!onClose}>
      <S.Box role="alertdialog" aria-modal="true" aria-label={title} $hasAction={!!actionText}>
        <S.Character src={character} alt="" />
        <S.Title>{title}</S.Title>
        {actionText && (
          <S.ActionButton type="button" onClick={onAction}>
            {actionText}
          </S.ActionButton>
        )}
      </S.Box>
    </S.Overlay>,
    document.body,
  );
}
