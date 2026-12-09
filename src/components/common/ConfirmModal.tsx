import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import textiSad from '../../assets/images/character/texti-sad.png';
import * as S from './ConfirmModal.styles';

interface ConfirmModalProps {
  open: boolean;
  title: string; // 줄바꿈은 \n
  description?: string;
  primaryText: string; // 왼쪽 노란 버튼 (예: 학습 계속하기)
  secondaryText: string; // 오른쪽 회색 버튼 (예: 나가기)
  onPrimary: () => void;
  onSecondary: () => void;
  character?: string; // 캐릭터 이미지 (기본: 시무룩한 텍스톡이)
}

// 확인 모달 (예: 학습 중도 종료 모달)
export default function ConfirmModal({
  open,
  title,
  description,
  primaryText,
  secondaryText,
  onPrimary,
  onSecondary,
  character = textiSad,
}: ConfirmModalProps) {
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
    <S.Overlay>
      <S.Box role="dialog" aria-modal="true" aria-label={title}>
        <S.Character src={character} alt="" />
        <S.Title>{title}</S.Title>
        {description && <S.Description>{description}</S.Description>}
        <S.Buttons>
          <S.PrimaryButton type="button" onClick={onPrimary}>
            {primaryText}
          </S.PrimaryButton>
          <S.SecondaryButton type="button" onClick={onSecondary}>
            {secondaryText}
          </S.SecondaryButton>
        </S.Buttons>
      </S.Box>
    </S.Overlay>,
    document.body,
  );
}
