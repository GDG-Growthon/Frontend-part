import axios from 'axios';

const DEFAULT_MESSAGE = '오류가 발생했어요!\n다시 시도해주세요.';
const TIMEOUT_MESSAGE = '응답이 늦어지고 있어요.\n잠시 후 다시 시도해주세요.';
const NETWORK_MESSAGE = '서버에 연결하지 못했어요.\n인터넷 연결을 확인해주세요.';

// API 오류에서 사용자에게 보여줄 문구 고르기 (NoticeModal title에 그대로 넣어요)
// 서버가 보낸 message → 시간 초과 → 연결 실패 → 기본 문구 순서
// 지금 배포된 서버는 message를 보내지 않아서 서버 오류는 기본 문구로 보여요.
export function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError<{ message?: unknown } | undefined>(error)) return DEFAULT_MESSAGE;

  if (error.response) {
    const message = error.response.data?.message;
    return typeof message === 'string' && message ? message : DEFAULT_MESSAGE;
  }
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') return TIMEOUT_MESSAGE;
  if (error.code === 'ERR_NETWORK') return NETWORK_MESSAGE;
  return DEFAULT_MESSAGE;
}
