import { useParams } from 'react-router';
import PagePlaceholder from '../../components/common/PagePlaceholder';

// 학습·테스트 기록 상세 (피그마 '학습, 테스트 기록' 487:14163, 하단 탭바 없음)
// 그날 학습(테스트)을 마치면 나오는 결과(AI 피드백·내가 작성한 내용)를 다시 보여주는 화면이에요.
// TODO: 화면 구현은 다음 작업. 지금은 주소(라우팅)만 연결해 뒀어요.
// 주소: /history/learning/:recordId, /history/weekly/:recordId, /history/monthly/:recordId
export default function RecordDetailPage() {
  const { type, recordId } = useParams();
  return <PagePlaceholder title="기록 상세" path={`/history/${type}/${recordId}`} />;
}
