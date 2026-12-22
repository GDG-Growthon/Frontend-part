import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { mockFetchRecordDetail } from '../../api/mocks/history';
import FeedbackList from '../../components/common/FeedbackList';
import NoticeModal from '../../components/common/NoticeModal';
import Skeleton from '../../components/common/Skeleton';
import TextiBubble, { TextiBubbleLines } from '../../components/common/TextiBubble';
import CircleBackground from '../../components/layout/CircleBackground';
import Header, { HeaderBackButton } from '../../components/layout/Header';
import { useAsyncData } from '../../hooks/useAsyncData';
import type { RecordDetail, RecordType } from '../../types/history';
import DetailTabs, { type DetailTab } from './components/DetailTabs';
import RecordSentenceCard from './components/RecordSentenceCard';
import WrittenAnswerList from './components/WrittenAnswerList';
import { toRecordType } from './recordPaths';
import { buildCompareSummary, buildGoodRatioSummary } from './testSummary';
import styles from './RecordDetailPage.module.css';

// 문장 카드 제목 (와이어프레임 기준, 12-22 사용자 확정)
function getSentenceLabel({ type, date }: RecordDetail) {
  if (type === 'WEEKLY_TEST') return '다시 본 문장';
  if (type === 'MONTHLY_TEST') return `${Number(date.slice(5, 7))}월 문장`;
  return '오늘의 문장';
}

// 학습·테스트 기록 상세 (피그마 디자인완성 > '학습, 테스트 기록' 464:8760)
// 캘린더에서 기록 줄을 누르면 와요. 그날 받은 AI 피드백과 내가 작성한 내용을 탭으로 나눠 보여줘요.
// 주소: /history/learning/:recordId, /history/weekly/:recordId, /history/monthly/:recordId
export default function RecordDetailPage() {
  const params = useParams();
  const type = toRecordType(params.type);
  const recordId = Number(params.recordId);

  // 주소가 잘못됐으면 캘린더로
  if (!type || !Number.isInteger(recordId)) return <Navigate to="/history" replace />;
  return <RecordDetailView key={`${type}-${recordId}`} type={type} recordId={recordId} />;
}

function RecordDetailView({ type, recordId }: { type: RecordType; recordId: number }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<DetailTab>('FEEDBACK');
  const { status, data, retry } = useAsyncData(() => mockFetchRecordDetail(type, recordId));

  return (
    <div className={styles.page}>
      <CircleBackground />
      <Header
        left={<HeaderBackButton onClick={() => navigate('/history')} />}
        center={
          <h1 className={styles.title}>
            {/* 학습은 Learning History, 테스트는 Test History (와이어프레임 기준) */}
            <span className={styles.titleKind}>{type === 'LEARNING' ? 'Learning' : 'Test'}</span>
            <span className={styles.titleHistory}>History</span>
          </h1>
        }
        below={
          // 탭도 상단바와 함께 위에 고정돼서, 길게 스크롤해도 바로 바꿀 수 있어요
          <div className={styles.tabsArea}>
            <DetailTabs value={tab} onChange={setTab} />
          </div>
        }
      />

      <div className={styles.content}>

        {status === 'loading' && <DetailSkeleton />}
        {status === 'success' && data && (tab === 'FEEDBACK' ? <FeedbackTab record={data} /> : <AnswersTab record={data} />)}
      </div>

      <NoticeModal
        open={status === 'error'}
        title={'오류가 발생했어요!\n다시 시도해주세요.'}
        actionText="다시 시도"
        onAction={retry}
      />
    </div>
  );
}

// AI 피드백 탭
// - 오늘의 문장 학습: 말풍선에 학습한 문장 + 피드백 카드
// - 월간 테스트: 문장 카드 + 위와 같음
// - 주간 테스트: 문장 카드 + 처음 학습과 비교한 말풍선 + 피드백 카드 + 잘한 점 비율 말풍선
function FeedbackTab({ record }: { record: RecordDetail }) {
  const { type, sentence, feedbacks, previousFeedbacks } = record;
  const isTest = type !== 'LEARNING';

  return (
    <div className={`${styles.tabBody} ${isTest ? styles.withCard : ''}`}>
      {isTest && <RecordSentenceCard label={getSentenceLabel(record)} sentence={sentence} />}

      <div className={styles.feedbackArea}>
        <TextiBubble>
          {previousFeedbacks ? (
            <TextiBubbleLines lines={buildCompareSummary(feedbacks, previousFeedbacks)} />
          ) : (
            <>
              <p className={styles.sentenceIntro}>학습한 문장은</p>
              <p className={styles.sentenceLine}>
                <span className={styles.quotedSentence}>
                  “<strong>{sentence}</strong>”
                </span>
                였어요.
              </p>
            </>
          )}
        </TextiBubble>
        <FeedbackList feedbacks={feedbacks} />
      </div>

      {previousFeedbacks && (
        <TextiBubble>
          <TextiBubbleLines lines={buildGoodRatioSummary(feedbacks, previousFeedbacks)} />
        </TextiBubble>
      )}
    </div>
  );
}

// 내가 작성한 내용 탭: 문장 카드 + STEP 1~5 답
function AnswersTab({ record }: { record: RecordDetail }) {
  return (
    <div className={`${styles.tabBody} ${styles.withCard} ${styles.answersBody}`}>
      <RecordSentenceCard label={getSentenceLabel(record)} sentence={record.sentence} />
      <WrittenAnswerList answers={record.answers} />
    </div>
  );
}

// 불러오는 동안
function DetailSkeleton() {
  return (
    <div className={`${styles.tabBody} ${styles.withCard}`}>
      <Skeleton height={85} radius={15} />
      <Skeleton height={215} radius={12} />
      <Skeleton height={300} radius={12} />
    </div>
  );
}
