import * as S from './Skeleton.styles';

interface SkeletonProps {
  width?: number | string; // 숫자면 px (기본 100%)
  height: number | string;
  radius?: number; // 모서리 둥글기 px (기본 8)
  className?: string;
}

// 불러오는 동안 내용 자리에 보여주는 회색 사각형 (천천히 깜빡여요)
// 와이어프레임 "홈, 캘린더, 학습기록 스켈레톤" 기준
export default function Skeleton({ width = '100%', height, radius = 8, className }: SkeletonProps) {
  return <S.Block aria-hidden $width={width} $height={height} $radius={radius} className={className} />;
}
