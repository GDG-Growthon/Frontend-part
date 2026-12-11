import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { SystemQuestion } from '../../../api/mocks/learning';
import styles from './QuestionBottomSheet.module.css';

interface QuestionBottomSheetProps {
  open: boolean;
  questions: SystemQuestion[];
  disabledIds: number[]; // 이미 고른 질문 (흐리게, 못 누름)
  selectedId: number | null; // 지금 칸에 들어가 있는 질문 (파랗게)
  onSelect: (question: SystemQuestion) => void;
  onClose: () => void;
}

// STEP 2 "질문 보기"를 누르면 아래에서 올라오는 질문 고르기 창
export default function QuestionBottomSheet({
  open,
  questions,
  disabledIds,
  selectedId,
  onSelect,
  onClose,
}: QuestionBottomSheetProps) {
  // 열려 있는 동안 뒤 화면 스크롤 막고, ESC로 닫기
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label="답변하고 싶은 질문 고르기"
        onClick={(e) => e.stopPropagation()}
      >
        <span className={styles.handle} aria-hidden />
        <p className={styles.title}>답변하고 싶은 질문을 골라보아요.</p>
        <ul className={styles.list}>
          {questions.map((question) => {
            const disabled = disabledIds.includes(question.id);
            const selected = selectedId === question.id;
            return (
              <li key={question.id}>
                <button
                  type="button"
                  className={`${styles.item} ${selected ? styles.selected : ''}`}
                  disabled={disabled}
                  aria-pressed={selected}
                  onClick={() => onSelect(question)}
                >
                  {question.text}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
