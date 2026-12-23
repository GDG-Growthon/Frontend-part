import styles from './ReportTabs.module.css';

export type ReportTab = 'LEARNING' | 'WEEKLY_TEST' | 'MONTHLY_TEST';

const TABS: { value: ReportTab; label: string }[] = [
  { value: 'LEARNING', label: '오늘의 문장' },
  { value: 'WEEKLY_TEST', label: '주간 테스트' },
  { value: 'MONTHLY_TEST', label: '월간 테스트' },
];

interface ReportTabsProps {
  value: ReportTab;
  onChange: (tab: ReportTab) => void;
}

// 오늘의 문장 / 주간 테스트 / 월간 테스트 3칸 탭 (피그마 '목록')
export default function ReportTabs({ value, onChange }: ReportTabsProps) {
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
