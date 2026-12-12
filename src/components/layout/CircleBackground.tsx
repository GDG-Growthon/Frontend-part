import * as S from './CircleBackground.styles';

// 피그마 홈·학습 화면의 반투명 원 3개 배경 (겹치는 부분이 살짝 진해져요)
// tone: 'light' = 학습 화면(25%), 'strong' = 홈(보라 55%, 파랑 57%)
const ALPHA = {
  light: { violet: 0.25, blue: 0.25 },
  strong: { violet: 0.55, blue: 0.57 },
} as const;

type Props = {
  tone?: keyof typeof ALPHA;
};

export default function CircleBackground({ tone = 'light' }: Props) {
  const alpha = ALPHA[tone];
  return (
    <S.Background aria-hidden>
      {/* 피그마 레이어 순서대로: 가운데 원이 맨 위 */}
      <S.CircleTop $alpha={alpha.violet} />
      <S.CircleBottom $alpha={alpha.violet} />
      <S.CircleMiddle $alpha={alpha.blue} />
    </S.Background>
  );
}
