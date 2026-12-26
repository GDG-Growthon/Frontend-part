import { useState, type ChangeEvent } from 'react';
import { checkNickname, NICKNAME_MAX } from '../utils/validateNickname';

// 닉네임 입력칸 공통 훅 (회원가입 닉네임, 마이페이지 내 정보 관리)
// 글자 수 부족 안내는 칸 밖을 한 번 누른 뒤에만, 규칙 위반 안내는 바로 보여줘요.
// fieldProps는 TextField에 그대로 펼쳐 넣으면 돼요: <TextField {...fieldProps} />
export function useNicknameInput(initialValue = '') {
  const [value, setValue] = useState(initialValue);
  const [touched, setTouched] = useState(false);
  const nickname = value.trim(); // 저장할 값: 앞뒤 띄어쓰기는 떼요 (가운데는 유지)
  const check = checkNickname(nickname, touched);

  // 변경 완료 후 입력칸 비우기 등
  const reset = (next = '') => {
    setValue(next);
    setTouched(false);
  };

  return {
    value: nickname,
    valid: check.valid,
    reset,
    fieldProps: {
      value,
      onChange: (event: ChangeEvent<HTMLInputElement>) => setValue(event.target.value),
      onBlur: () => setTouched(true),
      maxLength: NICKNAME_MAX,
      errorMessage: check.message,
    },
  };
}
