// 닉네임 규칙 (12-12 임시 확정): 2~10자, 한글·영문·숫자만, 중복 확인 없음

export const NICKNAME_MIN = 2;
export const NICKNAME_MAX = 10;

// 입력 중인 한글(ㅇ, 여 등 자모)까지는 허용하고, 그 밖의 글자(공백, 특수기호 등)는 바로 안내
const ALLOWED_WHILE_TYPING = /^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]*$/;
const JAMO = /[ㄱ-ㅎㅏ-ㅣ]/;

export interface NicknameCheck {
  valid: boolean; // 다음 단계로 넘어갈 수 있는지
  message: string | null; // 지금 보여줄 안내 문구
}

// touched: 입력칸 밖을 한 번이라도 눌렀는지 (글자 수 부족·자모 안내는 그 뒤에만 보여줘요)
export function checkNickname(value: string, touched: boolean): NicknameCheck {
  if (!ALLOWED_WHILE_TYPING.test(value)) {
    return { valid: false, message: '한글, 영문, 숫자만 쓸 수 있어요. (띄어쓰기 불가)' };
  }
  if (value.length > NICKNAME_MAX) {
    return { valid: false, message: `${NICKNAME_MAX}자 이하로 입력해 주세요.` };
  }
  if (value.length < NICKNAME_MIN) {
    return { valid: false, message: touched ? `${NICKNAME_MIN}자 이상 입력해 주세요.` : null };
  }
  if (JAMO.test(value)) {
    return { valid: false, message: touched ? '완성된 글자로 입력해 주세요. (예: ㅋㅋ 불가)' : null };
  }
  return { valid: true, message: null };
}
