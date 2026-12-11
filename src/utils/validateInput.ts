// 학습 입력칸 공통 검증 (기능명세서 "7. 입력값 검증 및 입력 필드" 기준)
// - 글자 수는 공백 포함
// - 최대 글자 수는 입력칸의 maxLength로 막기 때문에 여기서는 최소 글자 수만 봐요.

export interface LengthRule {
  min: number;
  max: number;
}

export interface ValidationResult {
  isValid: boolean; // true면 다음 단계로 갈 수 있음
  message: string | null; // 입력칸 아래 보여줄 안내 (없으면 null)
  isTooShort: boolean; // 글자 수만 부족한 경우 (칸 밖을 누른 뒤에만 안내를 보여줘요)
}

const HAS_LETTER = /\p{L}/u; // 한글·영어 등 글자가 하나라도 있는지
const HAS_DIGIT = /\d/;
const JAMO_3_IN_A_ROW = /[ㄱ-ㅎㅏ-ㅣ]{3,}/; // ㅋㅋㅋ, ㅏㅓㅗ, ㄱㄴㄱ
const SAME_ALPHABET_3_IN_A_ROW = /([a-z])\1\1/i; // aaa, BBB

export function validateInput(value: string, { min }: LengthRule): ValidationResult {
  // 아무것도 안 썼거나 공백뿐이면 글자 수 부족과 같게 처리 (칸 밖을 누른 뒤에만 안내)
  if (value.trim().length === 0) {
    return { isValid: false, message: `${min}자 이상 입력해 주세요.`, isTooShort: true };
  }

  // 글자 없이 숫자·기호만 있는 경우
  if (!HAS_LETTER.test(value)) {
    const message = HAS_DIGIT.test(value) ? '숫자만으로는 입력할 수 없어요.' : '특수기호만으로는 입력할 수 없어요.';
    return { isValid: false, message, isTooShort: false };
  }

  if (JAMO_3_IN_A_ROW.test(value)) {
    return { isValid: false, message: '자음이나 모음만 3개 이상 이어서 쓸 수 없어요.', isTooShort: false };
  }

  if (SAME_ALPHABET_3_IN_A_ROW.test(value)) {
    return { isValid: false, message: '같은 알파벳을 3번 이상 이어서 쓸 수 없어요.', isTooShort: false };
  }

  if (value.length < min) {
    return { isValid: false, message: `${min}자 이상 입력해 주세요.`, isTooShort: true };
  }

  return { isValid: true, message: null, isTooShort: false };
}

/**
 * 입력칸 아래에 실제로 보여줄 안내
 * - 규칙 위반(숫자만, 특수기호만, ㅋㅋㅋ, aaa)은 바로 보여줘요.
 * - 글자 수 부족은 칸 밖을 한 번 누른 뒤(touched)에만 보여줘요. 다 채우면 자동으로 사라져요.
 */
export function getVisibleMessage(result: ValidationResult, touched: boolean): string | null {
  if (result.isTooShort && !touched) return null;
  return result.message;
}
