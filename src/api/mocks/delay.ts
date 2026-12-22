// 가짜 API가 서버처럼 조금 기다렸다가 답하도록 (모든 mock 공통)
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
