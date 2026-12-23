import * as S from './QuoteSentenceCard.styles';

interface QuoteSentenceCardProps {
  label: string; // 오늘의 문장 / 다시 본 문장 / 12월 문장
  sentence: string; // 따옴표 없이 문장만
}

// 연한 동그라미 배경 위에 “문장”을 보여주는 카드
// 기록 상세(피그마 '오늘의 문장' 495:14164)와 월간 레포트의 월간 테스트 탭에서 같이 써요.
// 배경의 동그라미들은 피그마 값(색·투명도·크기·위치)을 그대로 옮겨 코드로 그렸어요.
export default function QuoteSentenceCard({ label, sentence }: QuoteSentenceCardProps) {
  return (
    <S.Card aria-label={label}>
      {S.CIRCLES.map((circle, index) => (
        <S.Circle key={index} aria-hidden $circle={circle} />
      ))}
      <S.Label>{label}</S.Label>
      <S.Sentence>“{sentence}”</S.Sentence>
    </S.Card>
  );
}
