import * as S from './CircleBackground.styles';

// 피그마 홈·학습·마이페이지 화면의 반투명 원 배경 (겹치는 부분이 살짝 진해져요)
// tone: 'light'  = 학습 화면 (원 3개, 25%)
//       'strong' = 홈 (원 3개, 보라 55%, 파랑 57%)
//       'mypage' = 마이페이지 (위에서 아래로 옅어지는 파랑·보라 그라데이션 + 위·가운데 원 2개)
const TONES = {
  light: { violet: 0.25, blue: 0.25, bottomCircle: true, gradient: false },
  strong: { violet: 0.55, blue: 0.57, bottomCircle: true, gradient: false },
  mypage: { violet: 0.55, blue: 0.57, bottomCircle: false, gradient: true },
} as const;

type Props = {
  tone?: keyof typeof TONES;
};

export default function CircleBackground({ tone = 'light' }: Props) {
  const config = TONES[tone];
  return (
    <S.Background aria-hidden $gradient={config.gradient}>
      {/* 피그마 레이어 순서대로: 가운데 원이 맨 위 */}
      <S.CircleTop $alpha={config.violet} />
      {config.bottomCircle && <S.CircleBottom $alpha={config.violet} />}
      <S.CircleMiddle $alpha={config.blue} />
    </S.Background>
  );
}
