import styled from 'styled-components';
import { colors } from '../../styles/theme';

interface CircleSpec {
  left: number;
  top: number;
  width: number;
  height: number;
  color: string;
  opacity: number;
}

// 피그마 Group 337 동그라미 6개 (레이어 순서대로, 위치는 카드 테두리 1.4px 안쪽 기준)
export const CIRCLES: CircleSpec[] = [
  { left: -30.4, top: 2.6, width: 86, height: 88, color: colors.blue.light, opacity: 0.85 },
  { left: 286.6, top: -21.4, width: 89, height: 89, color: colors.blue.light, opacity: 0.86 },
  { left: 11.6, top: -24.4, width: 72, height: 71, color: colors.violet.light, opacity: 0.6 },
  { left: 213.6, top: 9.6, width: 42, height: 42, color: colors.violet.light, opacity: 0.6 },
  { left: 95.6, top: 46.6, width: 32, height: 32, color: colors.blue.light, opacity: 0.6 },
  { left: 311.6, top: 33.6, width: 64, height: 63, color: colors.violet.lightHover, opacity: 0.6 },
];

export const Card = styled.section`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  min-height: 85px;
  padding: 10px 16px;
  border: 1.4px solid ${({ theme }) => theme.colors.blue.light};
  border-radius: 15px;
  background-color: ${({ theme }) => theme.colors.surface.light};
  text-align: center;
`;

export const Circle = styled.span<{ $circle: CircleSpec }>`
  position: absolute;
  left: ${({ $circle }) => $circle.left}px;
  top: ${({ $circle }) => $circle.top}px;
  width: ${({ $circle }) => $circle.width}px;
  height: ${({ $circle }) => $circle.height}px;
  border-radius: 50%;
  background-color: ${({ $circle }) => $circle.color};
  opacity: ${({ $circle }) => $circle.opacity};
`;

export const Label = styled.p`
  position: relative; /* 동그라미 위로 */
  ${({ theme }) => theme.typography.T6_600};
  color: ${({ theme }) => theme.colors.gray.normalActive};
`;

export const Sentence = styled.p`
  position: relative;
  ${({ theme }) => theme.typography.T4_Head3};
  color: ${({ theme }) => theme.colors.gray.dark};
`;
