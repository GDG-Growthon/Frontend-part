import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import textiSad from '../../assets/images/character/texti-sad.png';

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
    <Overlay>
      <Box role="dialog" aria-modal="true" aria-label={title}>
        <Character src={character} alt="" />
        <Title>{title}</Title>
        {description && <Description>{description}</Description>}
        <Buttons>
          <PrimaryButton type="button" onClick={onPrimary}>
            {primaryText}
          </PrimaryButton>
          <SecondaryButton type="button" onClick={onSecondary}>
            {secondaryText}
          </SecondaryButton>
        </Buttons>
      </Box>
    </Overlay>,
    document.body,
  );
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(9, 11, 14, 0.4);
`;

const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  padding: 12px 21px 17px;
  border: 1px solid ${({ theme }) => theme.colors.info.line};
  border-radius: 27px;
  background-color: ${({ theme }) => theme.colors.info.background};
  text-align: center;
`;

const Character = styled.img`
  width: 97px;
  height: 78px;
  object-fit: contain;
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.T8_600};
  margin-top: 8px;
  color: ${({ theme }) => theme.colors.gray.dark};
  white-space: pre-line;
`;

const Description = styled.p`
  ${({ theme }) => theme.typography.T9_500};
  margin-top: 6px;
  color: ${({ theme }) => theme.colors.gray.normal};
`;

const Buttons = styled.div`
  display: flex;
  gap: 18px;
  width: 100%;
  margin-top: 14px;
`;

const BaseButton = styled.button`
  flex: 1;
  height: 33px;
  border-radius: 8px;
`;

const PrimaryButton = styled(BaseButton)`
  ${({ theme }) => theme.typography.T9_500};
  background-color: ${({ theme }) => theme.colors.warning.line};
  border: 1px solid ${({ theme }) => theme.colors.warning.background};
  color: ${({ theme }) => theme.colors.black};
`;

const SecondaryButton = styled(BaseButton)`
  ${({ theme }) => theme.typography.T9_600};
  background-color: ${({ theme }) => theme.colors.info.line};
  border: 1px solid ${({ theme }) => theme.colors.info.background};
  color: ${({ theme }) => theme.colors.gray.normalActive};
`;
