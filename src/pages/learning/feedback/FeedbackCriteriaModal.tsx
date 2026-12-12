import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../../../components/common/Icon';
import infoIcon from '../../../assets/icons/ic-info.svg';
import styles from './FeedbackCriteriaModal.module.css';

interface FeedbackCriteriaModalProps {
  open: boolean;
  onClose: () => void;
}

// '잘한 점과 개선할 점의 기준' 안내 모달 (피그마 414:3064). 바깥을 누르면 닫혀요.
export default function FeedbackCriteriaModal({ open, onClose }: FeedbackCriteriaModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.box}
        role="dialog"
        aria-modal="true"
        aria-label="잘한 점과 개선할 점의 기준"
        onClick={(e) => e.stopPropagation()}
      >
        <p className={styles.header}>
          <Icon src={infoIcon} size={12} />
          잘한 점과 개선할 점의 기준이 궁금해요.
        </p>
        <dl className={styles.list}>
          <div className={styles.item}>
            <dt>잘한 점</dt>
            <dd>단계별 평가 항목을 모두 충족하고 논리적 비약이나 요소 누락이 없는 경우 해당 돼요.</dd>
          </div>
          <div className={styles.item}>
            <dt>개선할 점</dt>
            <dd>핵심 의도는 드러나지만, 근거·인과관계·구체성·구조 일관성이 부족하거나 단답·회피한 경우 해당 돼요.</dd>
          </div>
        </dl>
      </div>
    </div>,
    document.body,
  );
}
