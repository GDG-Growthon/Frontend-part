import styled from 'styled-components';

interface IconProps {
  src: string; // assets/icons 안의 svg 파일
  size?: number;
  color?: string; // 지정하지 않으면 글자색(currentColor)을 따라감
  className?: string;
}

// 한 가지 색으로 된 svg 아이콘을 원하는 색으로 칠해서 보여주는 컴포넌트
// svg 파일만 교체하면 쓰는 곳 전체에 반영돼요.
export default function Icon({ src, size = 24, color, className }: IconProps) {
  return <Mask aria-hidden $src={src} $size={size} $color={color} className={className} />;
}

const Mask = styled.span<{ $src: string; $size: number; $color?: string }>`
  display: inline-block;
  flex-shrink: 0;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  background-color: ${({ $color }) => $color ?? 'currentColor'};
  /* 작은 svg는 Vite가 data URL로 바꾸는데, 안에 따옴표·공백이 있어서 ""로 감싸야 깨지지 않아요 */
  mask: url("${({ $src }) => $src}") center / contain no-repeat;
  -webkit-mask: url("${({ $src }) => $src}") center / contain no-repeat;
`;
