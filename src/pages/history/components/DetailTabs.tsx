import styles from './DetailTabs.module.css';

export type DetailTab = 'FEEDBACK' | 'ANSWERS';

const TABS: { value: DetailTab; label: string }[] = [
  { value: 'FEEDBACK', label: 'AI 피드백' },
  { value: 'ANSWERS', label: '내가 작성한 내용' },
];

interface DetailTabsProps {
  value: DetailTab;
  onChange: (tab: DetailTab) => void;
}

// 기록 상세 위쪽 알약 모양 탭 (피그마 482:13950): 고른 탭은 파란 배경 + 흰 글씨
export default function DetailTabs({ value, onChange }: DetailTabsProps) {
  return (
    <div className={styles.tabs} role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          className={`${styles.tab} ${value === tab.value ? styles.selected : ''}`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
