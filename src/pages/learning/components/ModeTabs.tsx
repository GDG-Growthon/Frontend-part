import type { ExpressMode } from '../../../stores/learningStore';
import styles from './ModeTabs.module.css';

interface ModeTabsProps {
  value: ExpressMode;
  onChange: (mode: ExpressMode) => void;
  disabled?: boolean; // 녹음 중에는 바꿀 수 없게
}

const TABS: { mode: ExpressMode; label: string }[] = [
  { mode: 'SPEAKING', label: '1분 말하기' },
  { mode: 'WRITING', label: '5문장 작문하기' },
];

// STEP 5 말하기 / 글쓰기 고르는 탭 (둘 중 하나만 선택)
export default function ModeTabs({ value, onChange, disabled = false }: ModeTabsProps) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="표현 방법">
      {TABS.map(({ mode, label }) => (
        <button
          key={mode}
          type="button"
          role="tab"
          aria-selected={value === mode}
          className={`${styles.tab} ${value === mode ? styles.selected : ''}`}
          disabled={disabled}
          onClick={() => onChange(mode)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
