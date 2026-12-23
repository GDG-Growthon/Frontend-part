import type { LengthRule } from '../../utils/validateInput';

// 학습 STEP별 입력칸 글자 수 (기능명세서 기준, 공백 포함)
// 주간·월간 테스트도 같은 기준을 써요.
export const INPUT_RULES = {
  step1: { min: 20, max: 100 },
  step2Question: { min: 10, max: 150 },
  step2Answer: { min: 20, max: 150 },
  step3: { min: 20, max: 200 },
  step4: { min: 20, max: 200 }, // 핵심 주장·이유·사례 칸마다
  step4Free: { min: 60, max: 600 }, // 월간 테스트 한 칸 (기능명세서에 없어 3칸 합으로 임시)
  step5: { min: 70, max: 500 }, // 작문, 또는 말하기 글자를 고쳤을 때
} satisfies Record<string, LengthRule>;
