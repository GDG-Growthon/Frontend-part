// 닉네임 규칙: 2~10자, 한글(ㅋㅋ, ㅠㅠ 같은 자음·모음 포함)·영문·숫자·띄어쓰기만, 특수기호 불가, 중복 확인 없음

export const NICKNAME_MIN = 2;
export const NICKNAME_MAX = 10;

const ALLOWED = /^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9 ]*$/;

export interface NicknameCheck {
  valid: boolean; // 다음 단계로 넘어갈 수 있는지
  message: string | null; // 지금 보여줄 안내 문구
}

// value: 앞뒤 띄어쓰기를 뗀 값 (띄어쓰기만 넣으면 글자 수 부족)
// touched: 입력칸 밖을 한 번이라도 눌렀는지 (글자 수 부족 안내는 그 뒤에만 보여줘요)
export function checkNickname(value: string, touched: boolean): NicknameCheck {
  if (!ALLOWED.test(value)) {
    return { valid: false, message: '한글, 영문, 숫자만 쓸 수 있어요. (특수기호 불가)' };
  }
  if (value.length > NICKNAME_MAX) {
    return { valid: false, message: `${NICKNAME_MAX}자 이하로 입력해 주세요.` };
  }
  if (value.length < NICKNAME_MIN) {
    return { valid: false, message: touched ? `${NICKNAME_MIN}자 이상 입력해 주세요.` : null };
  }
  return { valid: true, message: null };
}
